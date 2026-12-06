import { describe, expect, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { brands, ROOT } from '../scripts/lib/brands';
import { flatten } from '../scripts/lib/tokens';

const SECTIONS = ['## Logo', '## Colour', '### Contrast pairs', '## Typography', '### Headings', '## Imagery', '## Voice and tone', '## Do', "## Don't", '## Reading tokens.json'];
const frontmatter = (md: string) => Object.fromEntries((md.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '').split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));

test('the shared skill exists and lists every brand', () => {
  const md = readFileSync(join(ROOT, 'skills/machani-brand/SKILL.md'), 'utf8');
  expect(frontmatter(md).name).toBe('machani-brand');
  for (const b of brands()) expect(md).toContain(`\`${b.slug}\``);
});

for (const brand of brands()) {
  describe(`skills/${brand.slug}`, () => {
    const path = join(ROOT, 'skills', brand.slug, 'SKILL.md');
    test('exists', () => expect(existsSync(path)).toBe(true));
    if (!existsSync(path)) return;
    const md = readFileSync(path, 'utf8');
    const tokens = [...flatten(JSON.parse(readFileSync(join(ROOT, brand.dir, 'tokens.json'), 'utf8'))).values()];
    test('has a name matching its folder and a description', () => {
      const fm = frontmatter(md);
      expect(fm.name).toBe(brand.slug);
      expect(fm.description?.length).toBeGreaterThan(80);
    });
    test('has every required section', () => {
      for (const s of SECTIONS) expect(md, s).toContain(`\n${s}\n`);
    });
    test('names only colours that are in tokens.json', () => {
      const colours = new Set(tokens.filter((t) => t.type === 'color').map((t) => String(t.value).toLowerCase()));
      for (const [hex] of md.matchAll(/#[0-9a-fA-F]{6}\b/g)) expect(colours.has(hex.toLowerCase()), `${hex} is not in tokens.json`).toBe(true);
    });
    test('names every typeface in tokens.json', () => {
      for (const t of tokens.filter((t) => t.type === 'fontFamily')) {
        const first = (Array.isArray(t.value) ? t.value[0] : t.value) as string;
        expect(md, t.path).toContain(first);
      }
    });
    test('points at its brand folder', () => expect(md).toContain(`\`${brand.dir}/`));
    test('has no emojis', () => expect(md).not.toMatch(/\p{Extended_Pictographic}/u));
  });
}
