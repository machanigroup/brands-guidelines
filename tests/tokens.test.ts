import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cssVar } from '../scripts/build';
import { brands, ROOT } from '../scripts/lib/brands';
import { checkExtensions, flatten, fontFallbacks, invertedBand, validate } from '../scripts/lib/tokens';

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
        if (/^color\.(inverted\.)?dark\./.test(t.path)) continue; // the dark theme re-sets the light theme's properties on purpose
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
    test('has colours for Inverted section bands, painted by two of its roles', () => {
      const band = invertedBand(tree);
      expect(band, 'color.inverted').toBeDefined();
      expect(band?.roles).toContain(band?.background);
      expect(band?.roles).toContain(band?.text);
    });
    test("a themed band refers only to a theme's colour of the same role, or sets its own", () => {
      const inv = tree.color.inverted;
      if (!inv?.light) return;
      for (const theme of ['light', 'dark'])
        for (const [role, t] of Object.entries(inv[theme]).filter(([k]) => !k.startsWith('$'))) {
          const v = (t as { $value: string }).$value;
          // Usually the other theme's colour ({color.dark.bg} on a light page). A band that stays dark in both themes
          // (Xarpie Labs' ink zones) sets its own colours, or takes the dark theme's for both.
          if (v.startsWith('{')) expect(v, `color.inverted.${theme}.${role}`).toMatch(new RegExp(`^\\{color\\.(light|dark)\\.${role}\\}$`));
          else expect(v, `color.inverted.${theme}.${role}`).toMatch(/^#[0-9a-f]{6}([0-9a-f]{2})?$/);
        }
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

type Tok = { $value: string };
interface InvertedTree { $extensions?: Record<string, Record<string, string>>; light: Record<string, Tok>; dark: Record<string, Tok>; [role: string]: unknown }
interface ThemedTree { color: { $type: string; light?: Record<string, Tok>; dark?: Record<string, Tok>; inverted: InvertedTree } }

describe('color.inverted', () => {
  const themed = (): ThemedTree => ({
    ...structuredClone(baseTree),
    color: {
      $type: 'color',
      light: { bg: { $value: '#ffffff' }, fg: { $value: '#000000' } },
      dark: { bg: { $value: '#000000' }, fg: { $value: '#ffffff' } },
      inverted: { $extensions: { 'com.machanigroup': { background: 'bg', text: 'fg' } }, light: { bg: { $value: '{color.dark.bg}' }, fg: { $value: '{color.dark.fg}' } }, dark: { bg: { $value: '{color.light.bg}' }, fg: { $value: '{color.light.fg}' } } },
    },
  });
  test('accepts themed and stable roles', () => {
    expect(validate(themed())).toEqual([]);
    const t = themed();
    t.color.inverted.rule = { $value: '#0000001a' };
    expect(validate(t)).toEqual([]);
  });
  test('accepts #rrggbbaa', () => expect(validate({ ...structuredClone(baseTree), color: { $type: 'color', ink: { $value: '#ffffffd9' } } })).toEqual([]));
  test('rejects light and dark with different roles', () => {
    const t = themed();
    delete t.color.inverted.dark.fg;
    expect(validate(t).join()).toContain('must set the same roles');
  });
  test('rejects a role set both ways', () => {
    const t = themed();
    t.color.inverted.bg = { $value: '#123456' };
    expect(validate(t).join()).toContain('both for every theme and per theme');
  });
  test('rejects per-theme roles in a brand without themes', () => {
    const t = themed();
    delete t.color.light;
    delete t.color.dark;
    t.color.inverted.light = { bg: { $value: '#000000' } };
    t.color.inverted.dark = { bg: { $value: '#ffffff' } };
    expect(validate(t).join()).toContain("need the brand's own color.light and color.dark");
  });
  test('needs the background and text roles, and only those', () => {
    const t = themed();
    t.color.inverted.$extensions = { 'com.machanigroup': { background: 'canvas', text: 'fg', border: 'fg' } };
    const p = validate(t).join();
    expect(p).toContain('"canvas" is not one of the band\'s roles');
    expect(p).toContain('border: unknown');
    delete t.color.inverted.$extensions;
    expect(validate(t).join()).toContain("must name the band's background and text roles");
  });
});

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

describe('gradients', () => {
  const tree = (value: unknown) => ({ ...structuredClone(baseTree), color: { $type: 'color', ink: { $value: '#000000' }, blue: { $value: '#3b5bdb' } }, gradient: { $type: 'gradient', accent: { $value: value } } });
  test('accepts stops with colours or colour references, in order', () =>
    expect(validate(tree([{ color: '{color.blue}', position: 0 }, { color: '#7c3aed', position: 0.55 }, { color: '{color.ink}', position: 1 }]))).toEqual([]));
  test('rejects one stop, a stop out of order, a position outside 0..1, a bad colour and an unknown property', () => {
    expect(validate(tree([{ color: '#000000', position: 0 }])).join()).toContain('two or more stops');
    expect(validate(tree([{ color: '#000000', position: 0.6 }, { color: '#ffffff', position: 0.2 }])).join()).toContain('comes before');
    expect(validate(tree([{ color: '#000000', position: 0 }, { color: '#ffffff', position: 100 }])).join()).toContain('not a number from 0 to 1');
    expect(validate(tree([{ color: 'blue', position: 0 }, { color: '#ffffff', position: 1 }])).join()).toContain('not lowercase #rrggbb');
    expect(validate(tree([{ color: '{font.sans}', position: 0 }, { color: '#ffffff', position: 1 }])).join()).toContain('is a fontFamily, not a color');
    expect(validate(tree([{ color: '#000000', position: 0, offset: 1 }, { color: '#ffffff', position: 1 }])).join()).toContain('unknown property offset');
  });
  test('the CSS names are --gradient-*', () => expect(cssVar('gradient.accent')).toBe('--gradient-accent'));
});

describe('font fallback faces', () => {
  const tree = (fallback: unknown) => ({ color: { $type: 'color', ink: { $value: '#000000' } }, radius: { $type: 'dimension', none: { $value: '0' } }, motion: { fast: { $type: 'duration', $value: '200ms' } }, font: { $type: 'fontFamily', sans: { $value: ['Figtree', 'Figtree Fallback', 'sans-serif'], $extensions: { 'com.machanigroup': { fallback } } } } });
  const good = { family: 'Figtree Fallback', local: ['Arial', 'Roboto'], sizeAdjust: '101.53%', ascentOverride: '93.57%', descentOverride: '24.62%' };
  test('accepts a fallback the stack names', () => {
    expect(validate(tree(good))).toEqual([]);
    expect(fontFallbacks(tree(good))).toEqual([{ font: 'Figtree', ...good }]);
  });
  test('rejects a family the stack does not name, a missing local font, a bare number and an unknown key', () => {
    expect(validate(tree({ ...good, family: 'Other' })).join()).toContain('is not in the font.sans stack');
    expect(validate(tree({ ...good, local: [] })).join()).toContain('local');
    expect(validate(tree({ ...good, sizeAdjust: 1.0153 })).join()).toContain('sizeAdjust');
    expect(validate(tree({ ...good, lineGap: '0%' })).join()).toContain('lineGap: unknown');
  });
  test('the Machani Group stack has "Figtree Fallback" with the documented metrics', () => {
    const [f] = fontFallbacks(JSON.parse(readFileSync(join(ROOT, 'group/tokens.json'), 'utf8')));
    expect(f).toMatchObject({ font: 'Figtree', family: 'Figtree Fallback', sizeAdjust: '101.53%', ascentOverride: '93.57%', descentOverride: '24.62%' });
  });
});
