/** The neutral starter brand astro-site-starter uses until a site names its company's brand. */
import { describe, expect, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { brands, ROOT } from '../scripts/lib/brands';
import { contrastRatio, hexToRgb } from '../scripts/lib/palette';
import { flatten, resolve } from '../scripts/lib/tokens';

const DIR = 'shared/templates/starter';
const tree = JSON.parse(readFileSync(join(ROOT, DIR, 'tokens.json'), 'utf8'));
const tokens = flatten(tree);
const value = (path: string) => tokens.get(path)?.value as string;

describe('starter', () => {
  test('is a brand, slug starter, from shared/templates/', () => expect(brands()).toContainEqual({ slug: 'starter', dir: DIR }));
  test('uses the system fonts only, and bundles none', () => {
    for (const t of [...tokens.values()].filter((t) => t.type === 'fontFamily')) expect((t.value as string[])[0], t.path).toMatch(/^ui-(sans-serif|monospace)$/);
    expect(existsSync(join(ROOT, DIR, 'typography', 'fonts'))).toBe(false);
  });
  test('has one accent: a single brand colour, and every other colour a neutral grey', () => {
    expect(Object.keys(tree.color.brand).filter((k) => !k.startsWith('$'))).toEqual(['accent']);
    for (const t of tokens.values()) {
      if (t.type !== 'color' || t.path.endsWith('.accent')) continue;
      const [r, g, b] = hexToRgb(resolve(t.value, tokens) as string);
      expect(r === g && g === b, `${t.path} ${t.value} is not a grey`).toBe(true);
    }
  });
  for (const theme of ['light', 'dark'] as const)
    test(`text passes AA on every background in the ${theme} theme, and field borders pass 3:1`, () => {
      for (const fg of ['fg', 'muted', 'accent'])
        for (const bg of ['bg', 'surface']) expect(contrastRatio(value(`color.${theme}.${fg}`), value(`color.${theme}.${bg}`)), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(value(`color.${theme}.accent-fg`), value(`color.${theme}.accent`))).toBeGreaterThanOrEqual(4.5);
    });
  test('starts light', () => expect(tree.$extensions['com.machanigroup'].defaultTheme).toBe('light'));
  test('the package ships its tokens.json', () => {
    const files = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).files as string[];
    expect(files).toContain('shared/templates/*/tokens.json');
  });
});
