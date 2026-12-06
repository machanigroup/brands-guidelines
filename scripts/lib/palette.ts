/** Reads a brand's colors/palette.md: its colour tables and its contrast table. */

export interface PaletteRow { group: 'brand' | 'light' | 'dark'; token: string; hex: string; rgb: string; usage: string }
export interface ContrastRow { text: string; background: string; theme: string; ratio: number }

const GROUPS: Record<string, PaletteRow['group']> = { Brand: 'brand', 'Light theme': 'light', 'Dark theme': 'dark' };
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

export const hexToRgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));

const channel = (v: number) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
const luminance = (hex: string) => { const [r = 0, g = 0, b = 0] = hexToRgb(hex).map(channel); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
/** WCAG 2 contrast ratio between two #rrggbb colours. */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}
