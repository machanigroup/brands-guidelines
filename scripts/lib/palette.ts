/** Reads a brand's colors/palette.md: its colour tables and its contrast table. */

export type PaletteGroup = 'brand' | 'light' | 'dark' | 'inverted' | 'inverted.light' | 'inverted.dark';
export interface PaletteRow { group: PaletteGroup; token: string; hex: string; rgb: string; usage: string }
export interface ContrastRow { text: string; background: string; theme: string; ratio: number }

/** palette.md's section headings (and the contrast table's Theme column) and the tokens.json groups they list. */
export const GROUPS: Record<string, PaletteGroup> = {
  Brand: 'brand',
  'Light theme': 'light',
  'Dark theme': 'dark',
  Inverted: 'inverted',
  'Inverted on light': 'inverted.light',
  'Inverted on dark': 'inverted.dark',
};
const cells = (line: string) => line.slice(1, -1).split(' | ').map((c) => c.trim().replace(/^`|`$/g, ''));

export function parsePalette(md: string): { colors: PaletteRow[]; contrast: ContrastRow[] } {
  const colors: PaletteRow[] = [];
  const contrast: ContrastRow[] = [];
  for (const section of md.split(/\n## /).slice(1)) {
    const [heading = '', ...lines] = section.split('\n');
    const table = lines.filter((l) => l.startsWith('| ')).slice(2).map(cells);
    const group = GROUPS[heading.trim()];
    if (group) for (const [token = '', hex = '', rgb = '', usage = ''] of table) colors.push({ group, token, hex, rgb, usage });
    if (heading.trim() === 'Contrast pairs')
      for (const [text = '', background = '', theme = '', ratio = ''] of table) contrast.push({ text, background, theme, ratio: Number.parseFloat(ratio) });
  }
  return { colors, contrast };
}

/** [r, g, b] for #rrggbb; [r, g, b, alpha] (alpha to two decimals) for #rrggbbaa. */
export const hexToRgb = (hex: string) => {
  const rgb = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  return hex.length === 9 ? [...rgb, Math.round((Number.parseInt(hex.slice(7, 9), 16) / 255) * 100) / 100] : rgb;
};
/** A colour with transparency laid over an opaque background, as #rrggbb. */
export function composite(fg: string, bg: string): string {
  if (fg.length !== 9) return fg;
  const a = Number.parseInt(fg.slice(7, 9), 16) / 255;
  const [f, b] = [fg, bg].map((h) => [1, 3, 5].map((i) => Number.parseInt(h.slice(i, i + 2), 16)));
  return `#${[0, 1, 2].map((i) => Math.round((f?.[i] ?? 0) * a + (b?.[i] ?? 0) * (1 - a)).toString(16).padStart(2, '0')).join('')}`;
}

const channel = (v: number) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
const luminance = (hex: string) => { const [r = 0, g = 0, b = 0] = hexToRgb(hex).map(channel); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
/** WCAG 2 contrast ratio of text a on background b (#rrggbb; a may be #rrggbbaa, laid over b). */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(composite(a, b)), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}
