import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cssVar } from '../scripts/build';
import { brands, ROOT } from '../scripts/lib/brands';
import { flatten, validate } from '../scripts/lib/tokens';

/** Every brand with a deployed CMS website has tokens. */
const DEPLOYED = ['machanigroup', 'svasa-life', 'svasa-homes', 'tresa-motors', 'azara-beach-house', 'regalium', 'xarpie-labs'];

test('every deployed brand has a tokens.json', () => {
  expect(brands().map((b) => b.slug).sort()).toEqual(expect.arrayContaining([...DEPLOYED].sort()));
});

for (const brand of brands()) {
  describe(brand.dir, () => {
    const tree = JSON.parse(readFileSync(join(ROOT, brand.dir, 'tokens.json'), 'utf8'));
    test('tokens.json is valid', () => expect(validate(tree)).toEqual([]));
    test('gives one CSS custom property per token (no two collide)', () => {
      const names = new Map<string, string>();
      for (const t of flatten(tree).values()) {
        if (t.path.startsWith('color.dark.')) continue; // the dark theme re-sets the light theme's properties on purpose
        const name = cssVar(t.path);
        expect(names.get(name), `${t.path} and ${names.get(name)} are both ${name}`).toBeUndefined();
        names.set(name, t.path);
      }
    });
    test('the dark theme sets the same colours as the light theme', () => {
      const keys = (g: string) => Object.keys(tree.color[g] ?? {}).filter((k) => !k.startsWith('$')).sort();
      if (tree.color.light || tree.color.dark) expect(keys('dark')).toEqual(keys('light'));
    });
  });
}

describe('validate', () => {
  const base = { color: { $type: 'color', ink: { $value: '#000000' } }, font: { $type: 'fontFamily', sans: { $value: ['Inter'] } }, radius: { $type: 'dimension', none: { $value: '0' } }, motion: { fast: { $type: 'duration', $value: '200ms' } } };
  const variant = (patch: (t: any) => void) => { const t = structuredClone(base) as any; patch(t); return validate(t); };
  test('accepts a minimal brand', () => expect(validate(base)).toEqual([]));
  test('rejects a missing group', () => expect(variant((t) => delete t.motion)).toContain('missing group "motion"'));
  test('rejects a colour that is not #rrggbb', () => expect(variant((t) => (t.color.ink.$value = 'black')).join()).toContain('not lowercase #rrggbb'));
  test('rejects upper-case hex', () => expect(variant((t) => (t.color.ink.$value = '#FFFFFF')).length).toBe(1));
  test('rejects a token with no type', () => expect(variant((t) => (t.spacing = { m: { $value: '1rem' } })).join()).toContain('no $type'));
  test('rejects an unknown type', () => expect(variant((t) => (t.motion.fast.$type = 'speed')).join()).toContain('unknown $type'));
  test('rejects a reference that does not resolve', () =>
    expect(variant((t) => (t.typography = { body: { $type: 'typography', $value: { fontFamily: '{font.serif}', fontSize: '1rem', lineHeight: 1.5, letterSpacing: '0', fontWeight: 400 } } })).join()).toContain('does not resolve'));
  test('rejects a reference of the wrong type', () =>
    expect(variant((t) => (t.typography = { body: { $type: 'typography', $value: { fontFamily: '{color.ink}', fontSize: '1rem', lineHeight: 1.5, letterSpacing: '0', fontWeight: 400 } } })).join()).toContain('is a color, not a fontFamily'));
  test('accepts fluid sizes', () => expect(variant((t) => (t.spacing = { $type: 'dimension', g: { $value: 'clamp(8px, 1vw, 14px)' } }))).toEqual([]));
  test('rejects a bad duration and a bad curve', () => {
    expect(variant((t) => (t.motion.fast.$value = 'fast')).length).toBe(1);
    expect(variant((t) => (t.motion.curve = { $type: 'cubicBezier', $value: [2, 0, 0.5, 1] })).length).toBe(1);
  });
  test('rejects names that are not lowercase and hyphenated', () => expect(variant((t) => (t.color.Ink = { $value: '#000000' })).join()).toContain('lowercase and hyphenated'));
});
