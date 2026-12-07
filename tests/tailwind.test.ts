import { describe, expect, test } from 'bun:test';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from '../scripts/build';
import { brands, ROOT } from '../scripts/lib/brands';
import { collisions } from '../scripts/lib/tailwind';
import { flatten } from '../scripts/lib/tokens';

const tokens = (tree: unknown) => flatten(tree as Record<string, unknown>).values();
const colour = (name: string) => ({ color: { light: { $type: 'color', [name]: { $value: '#000000' } } } });

describe('Tailwind v4 collisions', () => {
  for (const b of brands())
    test(`${b.slug}: no token name clashes with a Tailwind utility`, () => {
      expect(collisions(tokens(JSON.parse(readFileSync(join(ROOT, b.dir, 'tokens.json'), 'utf8'))))).toEqual([]);
    });

  test('a colour named after a font size (the machanigroup "base" bug)', () => {
    const found = collisions(tokens(colour('base')));
    expect(found.join('\n')).toContain('text-base');
  });
  test('a colour named after another text-*, bg-*, border-* or shadow-* utility', () => {
    for (const name of ['center', 'balance', 'shadow-soft', 'cover', 'dashed', 'sm', 'none']) expect(collisions(tokens(colour(name))), name).not.toEqual([]);
  });
  test('a colour and a type style with the same name (text-body would be both)', () => {
    const tree = { ...colour('body'), typography: { body: { $type: 'typography', $value: { fontFamily: 'x', fontSize: '1rem', lineHeight: 1, letterSpacing: '0', fontWeight: 400 } } } };
    expect(collisions(tokens(tree)).join('\n')).toContain('text-body would set both');
  });
  test('a font named after a font weight, a type style after text alignment, an axis-like spacing, a side-like radius', () => {
    expect(collisions(tokens({ font: { $type: 'fontFamily', bold: { $value: ['X'] } } }))).toHaveLength(1);
    expect(collisions(tokens({ typography: { center: { $type: 'typography', $value: {} } } }))).toHaveLength(1);
    expect(collisions(tokens({ spacing: { $type: 'dimension', x: { $value: '1rem' } } }))).toHaveLength(1);
    expect(collisions(tokens({ radius: { $type: 'dimension', tl: { $value: '1rem' } } }))).toHaveLength(1);
  });
  test('names that replace Tailwind\'s own value for the same property are allowed', () => {
    const tree = {
      ...colour('canvas'),
      typography: { base: { $type: 'typography', $value: {} } },
      font: { $type: 'fontFamily', sans: { $value: ['X'] }, mono: { $value: ['Y'] } },
      radius: { $type: 'dimension', none: { $value: '0' }, full: { $value: '9999px' } },
      motion: { 'ease-out': { $type: 'cubicBezier', $value: [0, 0, 0.58, 1] } },
    };
    expect(collisions(tokens(tree))).toEqual([]);
  });
  test('the build fails on a collision', () => {
    const root = mkdtempSync(join(tmpdir(), 'brand-clash-'));
    try {
      mkdirSync(join(root, 'companies'));
      cpSync(join(ROOT, 'group'), join(root, 'group'), { recursive: true });
      const tree = JSON.parse(readFileSync(join(root, 'group', 'tokens.json'), 'utf8'));
      tree.color.light.base = tree.color.light.canvas;
      writeFileSync(join(root, 'group', 'tokens.json'), JSON.stringify(tree));
      expect(() => build(join(root, 'dist'), root)).toThrow(/clash with Tailwind v4 utilities[\s\S]*text-base/);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
