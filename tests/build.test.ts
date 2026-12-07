import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build, cssVar } from '../scripts/build';
import { fontInfo } from '../scripts/lib/font-info';
import { flatten } from '../scripts/lib/tokens';
import { ROOT } from '../scripts/lib/brands';

let out = '';
let built: { slug: string; dir: string }[] = [];
beforeAll(() => {
  out = mkdtempSync(join(tmpdir(), 'brand-build-'));
  built = build(out);
}, 60_000); // copies every brand's fonts: slower than bun's 5s default on a busy machine
afterAll(() => rmSync(out, { recursive: true, force: true }));

describe('build', () => {
  test('writes every brand and an index', () => {
    const index = JSON.parse(readFileSync(join(out, 'index.json'), 'utf8'));
    expect(index.map((b: { slug: string }) => b.slug)).toEqual(built.map((b) => b.slug));
    for (const b of built) for (const f of ['tokens.css', 'theme.css', 'tailwind-preset.js', 'tokens.json']) expect(existsSync(join(out, b.slug, f)), `${b.slug}/${f}`).toBe(true);
  });
  test('tokens.css declares every token', () => {
    for (const b of built) {
      const css = readFileSync(join(out, b.slug, 'tokens.css'), 'utf8');
      for (const t of flatten(JSON.parse(readFileSync(join(ROOT, b.dir, 'tokens.json'), 'utf8'))).values())
        expect(css, `${b.slug} ${t.path}`).toContain(`${cssVar(t.path)}: `);
    }
  });
  test('the other theme follows data-theme, a class and the device setting', () => {
    const css = readFileSync(join(out, 'xarpie-labs', 'tokens.css'), 'utf8');
    expect(css).toContain(':root[data-theme="dark"], :root.dark {');
    expect(css).toContain('@media (prefers-color-scheme: dark)');
    expect(readFileSync(join(out, 'azara-beach-house', 'tokens.css'), 'utf8')).toContain(':root[data-theme="light"], :root.light {');
  });
  test('Inverted bands: themed values follow the theme, stable ones sit on :root, and the helper remaps the roles', () => {
    const homes = readFileSync(join(out, 'svasa-homes', 'tokens.css'), 'utf8');
    const [root = '', dark = ''] = [homes.indexOf(':root {'), homes.indexOf(':root[data-theme="dark"], :root.dark {')].map((i) => homes.slice(i, homes.indexOf('}', i)));
    expect(root).toContain('--color-inverted-canvas: #000000;'); // a light page: the dark theme's canvas
    expect(root).toContain('--color-inverted-fg: #f4f3ee;');
    expect(dark).toContain('--color-inverted-canvas: #f3efe5;'); // a dark page: the light theme's canvas
    expect(homes).toContain('@layer components {\n  .tone-inverted,\n  [data-tone="inverted"] {');
    expect(homes).toContain('--color-canvas: var(--color-inverted-canvas);');
    expect(homes).toContain('background-color: var(--color-inverted-canvas);');
    expect(homes).toContain('color: var(--color-inverted-fg);');
    const regalium = readFileSync(join(out, 'regalium', 'theme.css'), 'utf8');
    expect(regalium).toMatch(/@theme \{[^}]*--color-inverted-paper: #010f1a;[^}]*--color-inverted-body-copy: #ffffffd9;/);
    expect(regalium).toContain('--color-brand-gold: #bb924d;');
    expect(regalium).toContain('--color-gold-ink: var(--color-inverted-gold-ink);');
    expect(regalium).toContain('background-color: var(--color-inverted-paper);');
    const tresa = readFileSync(join(out, 'tresa-motors', 'tokens.css'), 'utf8');
    expect(tresa).toContain('--color-inverted-text: #000000b3;');
    expect(tresa).toContain('color: var(--color-inverted-text);');
  });
  test('the Tailwind preset names inverted colours inverted-*', async () => {
    const preset = (await import(join(out, 'svasa-homes', 'tailwind-preset.js'))).default;
    expect(preset.theme.extend.colors['inverted-canvas']).toBe('var(--color-inverted-canvas)');
    expect(preset.theme.extend.colors.canvas).toBe('var(--color-canvas)');
  });
  test('theme.css is a Tailwind v4 @theme', () => {
    expect(readFileSync(join(out, 'svasa-homes', 'theme.css'), 'utf8')).toMatch(/^\/\*.*\*\/\n@theme \{/);
  });
  test('the Tailwind preset is a module with theme.extend', async () => {
    const preset = (await import(join(out, 'tresa-motors', 'tailwind-preset.js'))).default;
    expect(preset.theme.extend.colors['brand-ink']).toBe('var(--color-brand-ink)');
    expect(preset.theme.extend.fontSize.display[0]).toBe('var(--text-display)');
  });
  test('fonts.css points at files it copied, with their licence', () => {
    for (const b of built) {
      const path = join(out, b.slug, 'fonts.css');
      if (!existsSync(path)) continue;
      for (const [, url] of readFileSync(path, 'utf8').matchAll(/url\("\.\/([^"]+)"\)/g)) {
        expect(existsSync(join(out, b.slug, url ?? '')), url).toBe(true);
        expect(existsSync(join(out, b.slug, (url ?? '').replace(/[^/]+$/, 'license-ofl.txt')))).toBe(true);
      }
    }
  });
  test('the starter brand builds, with no fonts.css (system fonts)', () => {
    expect(existsSync(join(out, 'starter', 'tokens.css'))).toBe(true);
    expect(existsSync(join(out, 'starter', 'fonts.css'))).toBe(false);
    expect(readFileSync(join(out, 'starter', 'tokens.css'), 'utf8')).toContain('--color-accent: #1d4ed8;');
  });
  test('Tresa Motors ships no Excon files (ITF licence)', () => {
    expect(readFileSync(join(out, 'tresa-motors', 'fonts.css'), 'utf8')).not.toContain('Excon');
  });
});

describe('fontInfo', () => {
  test('reads a variable font\'s weight range and a static font\'s weight', () => {
    expect(fontInfo(join(ROOT, 'group/typography/fonts/figtree/figtree-wght.ttf'))).toEqual({ weight: '300 900', italic: false, variable: true });
    expect(fontInfo(join(ROOT, 'group/typography/fonts/figtree/figtree-italic-wght.ttf')).italic).toBe(true);
    expect(fontInfo(join(ROOT, 'companies/venture-studios/tresa-motors/typography/fonts/poppins/poppins-semibold.ttf')).weight).toBe('600');
  });
});
