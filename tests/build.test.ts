import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build, cssVar } from '../scripts/build';
import { fontInfo } from '../scripts/lib/font-info';
import { LATIN } from '../scripts/lib/latin';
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
  test('the other theme follows data-theme, a class and the device setting (also when "system" is chosen)', () => {
    const css = readFileSync(join(out, 'xarpie-labs', 'tokens.css'), 'utf8');
    expect(css).toContain(':root[data-theme="dark"], :root.dark {');
    expect(css).toContain('@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"], [data-theme="dark"], .light, .dark) {');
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
  test('every bundled font ships as WOFF2, with a Latin subset that loads first', () => {
    for (const b of built) {
      const path = join(out, b.slug, 'fonts.css');
      if (!existsSync(path)) continue;
      const css = readFileSync(path, 'utf8');
      const faces = css.split('@font-face').slice(1);
      for (const source of faces.flatMap((f) => [...f.matchAll(/url\("\.\/([^"]+\.(?:ttf|otf))"\)/g)].map((m) => m[1] ?? ''))) {
        const stem = source.replace(/\.(ttf|otf)$/, '');
        const full = faces.findIndex((f) => f.includes(`${stem}.woff2") format("woff2"),\n    url("./${source}")`));
        expect(full, `${b.slug} ${source}: WOFF2 first, the source file as a fallback`).toBeGreaterThanOrEqual(0);
        expect(readFileSync(join(out, b.slug, `${stem}.woff2`)).subarray(0, 4).toString('latin1'), stem).toBe('wOF2');
        const latin = faces.findIndex((f) => f.includes(`${stem}-latin.woff2"`));
        if (latin < 0) continue; // a font with no Latin letters (Noto Serif Kannada) has no Latin file
        expect(latin, `${stem}: the Latin face comes after the whole font, so it wins for Latin text`).toBeGreaterThan(full);
        expect(faces[latin]).toContain(`unicode-range: ${LATIN};`);
        expect(statSync(join(out, b.slug, `${stem}-latin.woff2`)).size).toBeLessThan(statSync(join(out, b.slug, `${stem}.woff2`)).size);
      }
    }
  });
  test('every source font in the repository has its WOFF2 beside it (bash scripts/fonts.sh)', () => {
    const sources = readdirSync(ROOT, { recursive: true, encoding: 'utf8' }).filter((p) => /typography\/fonts\/.+\.(ttf|otf)$/.test(p) && !p.startsWith('node_modules'));
    expect(sources.length).toBeGreaterThan(0);
    for (const p of sources) expect(existsSync(join(ROOT, p.replace(/\.(ttf|otf)$/, '.woff2'))), p).toBe(true);
  });
  test('Machani Group: fonts.css has the "Figtree Fallback" face', () => {
    const css = readFileSync(join(out, 'machanigroup', 'fonts.css'), 'utf8');
    expect(css).toContain('@font-face {\n  font-family: "Figtree Fallback";\n  src: local("Arial"), local("Roboto");\n  size-adjust: 101.53%;\n  ascent-override: 93.57%;\n  descent-override: 24.62%;\n  line-gap-override: 0%;\n}');
    expect(css).toContain('font-family: "Figtree";');
  });
  test('Machani Group: the colour is canvas, and --color-base stays as a deprecated alias outside @theme', () => {
    const theme = readFileSync(join(out, 'machanigroup', 'theme.css'), 'utf8');
    const atTheme = theme.slice(theme.indexOf('@theme {'), theme.indexOf('}', theme.indexOf('@theme {')));
    expect(atTheme).toContain('--color-canvas: #000000;');
    expect(theme).not.toMatch(/--color-base: #/);
    expect(atTheme).not.toContain('--color-base');
    for (const file of ['tokens.css', 'theme.css']) {
      const css = readFileSync(join(out, 'machanigroup', file), 'utf8');
      expect(css).toContain(':root,\n.tone-inverted,\n[data-tone="inverted"] {\n  --color-base: var(--color-canvas);');
      expect(css).toContain('--color-inverted-base: var(--color-inverted-canvas);');
      expect(css).toContain('--color-canvas: var(--color-inverted-canvas);');
    }
    const preset = readFileSync(join(out, 'machanigroup', 'tailwind-preset.js'), 'utf8');
    expect(preset).toContain('"canvas": "var(--color-canvas)"');
    expect(preset).not.toContain('"base"');
  });
  test('Azara Beach House: the type style is body-copy, and --text-body stays as a deprecated alias', () => {
    const theme = readFileSync(join(out, 'azara-beach-house', 'theme.css'), 'utf8');
    expect(theme).toContain('--text-body-copy: 1rem;');
    expect(theme).toContain('--text-body: var(--text-body-copy);');
    expect(theme).toContain('--text-body--line-height: var(--text-body-copy--line-height);');
    expect(theme.slice(0, theme.indexOf('}'))).not.toMatch(/--text-body:/);
  });
  test('Xarpie Labs: the CXO brand, with mist, violet, teal, the accent gradient and ink bands dark in both themes', async () => {
    const theme = readFileSync(join(out, 'xarpie-labs', 'theme.css'), 'utf8');
    const atTheme = theme.slice(theme.indexOf('@theme {'), theme.indexOf('}', theme.indexOf('@theme {')));
    for (const d of ['--color-brand-blue: #3b5bdb;', '--color-brand-violet: #7c3aed;', '--color-brand-teal: #0ea5a4;', '--color-bg: #f6f7fa;', '--color-surface: #ffffff;', '--color-mist: #eef0f4;', '--color-ink: #121826;', '--color-mute: #414b5c;', '--color-violet: #7c3aed;', '--color-teal: #0ea5a4;', '--color-inverted-bg: #121826;', '--font-serif: Sora, "IBM Plex Sans", system-ui, sans-serif;', '--radius-card: 16px;', '--radius-pill: 999px;'])
      expect(atTheme, d).toContain(d);
    expect(atTheme).toContain('--gradient-accent: linear-gradient(90deg, #3b5bdb 0%, #7c3aed 55%, #0ea5a4 100%);');
    expect(atTheme).toContain('--gradient-accent-stops: #3b5bdb 0%, #7c3aed 55%, #0ea5a4 100%;');
    const dark = theme.slice(theme.indexOf(':root[data-theme="dark"], :root.dark {'));
    expect(dark.slice(0, dark.indexOf('}'))).toContain('--color-inverted-bg: #070a14;');
    expect(theme).toContain('--color-violet: var(--color-inverted-violet);');
    const preset = (await import(join(out, 'xarpie-labs', 'tailwind-preset.js'))).default;
    expect(preset.theme.extend.backgroundImage['gradient-accent']).toBe('var(--gradient-accent)');
    expect(preset.theme.extend.colors.mist).toBe('var(--color-mist)');
    const fonts = readFileSync(join(out, 'xarpie-labs', 'fonts.css'), 'utf8');
    for (const f of ['Sora', 'IBM Plex Sans', 'IBM Plex Mono']) expect(fonts).toContain(`font-family: "${f}";`);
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
