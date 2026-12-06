import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cssVar } from '../scripts/build';
import { brands, ROOT } from '../scripts/lib/brands';
import { checkExtensions, flatten, validate } from '../scripts/lib/tokens';

/** Every brand with a deployed CMS website has tokens. */
const DEPLOYED = ['machanigroup', 'svasa-life', 'svasa-homes', 'tresa-motors', 'azara-beach-house', 'regalium', 'xarpie-labs'];

/** The UI suite's thresholds, as astro-site-kit 0.11.0's brand option reads them (src/brand.ts BrandRules). */
const SUITE_RULES = { headings: { shortWords: 4, lastWordRatio: 0.6 }, tapTarget: 40 };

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
    test("sets the UI suite's heading rules and tap target where the site kit reads them", () => {
      const rules = tree.$extensions?.['com.machanigroup'] ?? {};
      expect({ headings: rules.headings, tapTarget: rules.tapTarget }).toEqual(SUITE_RULES);
    });
    test('the dark theme sets the same colours as the light theme', () => {
      const keys = (g: string) => Object.keys(tree.color[g] ?? {}).filter((k) => !k.startsWith('$')).sort();
      if (tree.color.light || tree.color.dark) expect(keys('dark')).toEqual(keys('light'));
    });
  });
}

describe('$extensions["com.machanigroup"]', () => {
  const rules = (r: unknown) => checkExtensions({ 'com.machanigroup': r });
  test('accepts the rules the kit reads', () => expect(rules({ defaultTheme: 'dark', ...SUITE_RULES })).toEqual([]));
  test('accepts no rules, and other vendors\' extensions', () => {
    expect(rules({})).toEqual([]);
    expect(checkExtensions({ 'org.example': { anything: true } })).toEqual([]);
  });
  test('a tap target is a number of px, not a CSS string', () => expect(rules({ tapTarget: '40px' }).join()).toContain('write 40, not "40px"'));
  test('rejects a tap target out of range', () => expect(rules({ tapTarget: 4 }).length).toBe(1));
  test('rejects a ratio outside 0..1 and a word count that is not whole', () => {
    expect(rules({ headings: { lastWordRatio: 60 } }).join()).toContain('lastWordRatio');
    expect(rules({ headings: { shortWords: 0 } }).join()).toContain('shortWords');
    expect(rules({ headings: { shortWords: 3.5 } }).join()).toContain('shortWords');
  });
  test('rejects names the kit does not read (a typo would be ignored silently)', () => {
    expect(rules({ tap_target: 40 }).join()).toContain('unknown rule');
    expect(rules({ headings: { shortwords: 4 } }).join()).toContain('unknown rule');
  });
  test('rejects a theme that is not light or dark', () => expect(rules({ defaultTheme: 'dim' }).length).toBe(1));
  test('validate reports them', () => expect(validate({ ...structuredClone(baseTree), $extensions: { 'com.machanigroup': { tapTarget: '40px' } } }).length).toBe(1));
});

const baseTree = { color: { $type: 'color', ink: { $value: '#000000' } }, font: { $type: 'fontFamily', sans: { $value: ['Inter'] } }, radius: { $type: 'dimension', none: { $value: '0' } }, motion: { fast: { $type: 'duration', $value: '200ms' } } };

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
