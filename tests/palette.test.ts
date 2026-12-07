import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { brands, ROOT } from '../scripts/lib/brands';
import { contrastRatio, GROUPS, hexToRgb, parsePalette } from '../scripts/lib/palette';
import { flatten, resolve } from '../scripts/lib/tokens';

for (const brand of brands()) {
  describe(`${brand.dir}/colors/palette.md`, () => {
    const { colors, contrast } = parsePalette(readFileSync(join(ROOT, brand.dir, 'colors', 'palette.md'), 'utf8'));
    const tokens = flatten(JSON.parse(readFileSync(join(ROOT, brand.dir, 'tokens.json'), 'utf8')));
    const colourTokens = [...tokens.values()].filter((t) => t.type === 'color');

    test('lists every colour in tokens.json, with the same HEX (a reference as the colour it points at)', () => {
      const listed = colors.map((c) => `color.${c.group}.${c.token} ${c.hex.toLowerCase()}`).sort();
      expect(listed).toEqual(colourTokens.map((t) => `${t.path} ${resolve(t.value, tokens)}`).sort());
    });
    test('writes HEX in capitals and RGB that matches it', () => {
      for (const c of colors) {
        expect(c.hex).toMatch(/^#[0-9A-F]{6}([0-9A-F]{2})?$/);
        expect(c.rgb, c.token).toBe(hexToRgb(c.hex).join(', '));
      }
    });
    test('gives every colour a usage note', () => {
      for (const c of colors) expect(c.usage.length, c.token).toBeGreaterThan(3);
    });
    test('states contrast ratios that match the colours', () => {
      expect(contrast.length).toBeGreaterThan(0);
      for (const row of contrast) {
        const g = GROUPS[row.theme];
        const fg = resolve(tokens.get(`color.${g}.${row.text}`)?.value, tokens) as string;
        const bg = resolve(tokens.get(`color.${g}.${row.background}`)?.value, tokens) as string;
        expect(fg && bg, `${row.text} on ${row.background} (${row.theme})`).toBeTruthy();
        expect(Math.abs(contrastRatio(fg, bg) - row.ratio), `${row.text} on ${row.background}`).toBeLessThan(0.006);
      }
    });
    test('body text pairs pass WCAG AA (4.5:1)', () => {
      for (const row of contrast) expect(row.ratio, `${row.text} on ${row.background} (${row.theme})`).toBeGreaterThanOrEqual(4.5);
    });
  });
}
