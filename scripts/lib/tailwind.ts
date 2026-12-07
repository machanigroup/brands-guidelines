/**
 * Tailwind CSS v4 collisions. theme.css puts every token in Tailwind's @theme, where each namespace makes utilities:
 * --color-x makes text-x, bg-x, border-x and more; --text-x makes text-x (a font size); --font-x makes font-x (a family).
 * When one class name comes out of two namespaces, or out of a namespace and one of Tailwind's own utilities, Tailwind
 * emits both, and the class sets two different properties. A colour named "base" did this: text-base became a font size
 * and a colour, and text set in text-base took the background colour. collisions() finds these before a release.
 *
 * Same-property overlaps are not collisions: a brand's --text-base or --ease-out replaces Tailwind's on purpose.
 */
import { cssVar } from './css-var';
import type { Token } from './tokens';

/** Tailwind's default font sizes (--text-*), which text-<colour> would also hit. */
const SIZES = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl', '8xl', '9xl'];
/** Tailwind's default shadow sizes (shadow-*, inset-shadow-*, drop-shadow-*, text-shadow-*). */
const SHADOWS = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', 'none', 'inner'];
const LINE_STYLES = ['solid', 'dashed', 'dotted', 'double', 'hidden', 'none'];

/**
 * For each utility prefix a colour feeds, the names Tailwind already uses for something other than a colour. A name
 * ending in "-*" is a prefix (text-shadow-md), so any colour starting with it collides too.
 */
const COLOUR_PREFIXES: Record<string, string[]> = {
  text: [...SIZES, 'left', 'center', 'right', 'justify', 'start', 'end', 'wrap', 'nowrap', 'balance', 'pretty', 'ellipsis', 'clip', 'shadow', 'shadow-*'],
  bg: ['fixed', 'local', 'scroll', 'clip-*', 'origin-*', 'repeat', 'repeat-*', 'no-repeat', 'cover', 'contain', 'auto', 'center', 'top', 'bottom', 'left', 'right', 'none', 'linear-*', 'radial', 'radial-*', 'conic', 'conic-*', 'blend-*', 'position-*', 'size-*', 'left-*', 'right-*'],
  border: [...LINE_STYLES, 'collapse', 'separate', 'x', 'y', 't', 'r', 'b', 'l', 's', 'e', 'spacing', 'spacing-*'],
  outline: [...LINE_STYLES, 'offset-*'],
  decoration: [...LINE_STYLES, 'wavy', 'auto', 'from-font', 'clone', 'slice'],
  shadow: SHADOWS,
  'inset-shadow': SHADOWS,
  'drop-shadow': SHADOWS,
  ring: ['inset'],
  divide: [...LINE_STYLES, 'x', 'y', 'x-*', 'y-*', 'reverse'],
  fill: ['none'],
  stroke: ['none'],
  accent: ['auto'],
};
/** font-<family> next to Tailwind's font weights, font-stretch-* and font-features-*. */
const FONT = ['thin', 'extralight', 'light', 'normal', 'medium', 'semibold', 'bold', 'extrabold', 'black', 'stretch-*', 'features-*'];
/** text-<size> next to Tailwind's other text-* utilities (alignment, wrapping, overflow, text-shadow). */
const TEXT = COLOUR_PREFIXES.text?.filter((n) => !SIZES.includes(n)) ?? [];
/** Spacing names that read as an axis or side (gap-x, inset-x, space-x-reverse, translate-x, scroll-mt). */
const SPACING = ['x', 'y', 'z', 's', 'e', 't', 'r', 'b', 'l', 'reverse', 'x-*', 'y-*'];
/** rounded-<side> (rounded-t-lg). */
const RADIUS = ['t', 'r', 'b', 'l', 's', 'e', 'ss', 'se', 'es', 'ee', 'tl', 'tr', 'br', 'bl', 't-*', 'r-*', 'b-*', 'l-*', 's-*', 'e-*', 'ss-*', 'se-*', 'es-*', 'ee-*', 'tl-*', 'tr-*', 'br-*', 'bl-*'];

const hits = (name: string, reserved: string[]) =>
  reserved.some((r) => (r.endsWith('-*') ? name.startsWith(r.slice(0, -1)) : name === r));

/** The utility name a token gets in its Tailwind namespace (bg-<name>, text-<name>, font-<name>...), or undefined. */
export function utilityName(t: Token): { namespace: 'color' | 'text' | 'font' | 'spacing' | 'radius'; name: string } | undefined {
  const v = cssVar(t.path);
  for (const ns of ['color', 'text', 'font', 'spacing', 'radius'] as const) if (v.startsWith(`--${ns}-`)) return { namespace: ns, name: v.slice(ns.length + 3) };
  return undefined;
}

/** Every class name a brand's tokens would make that also means something else in Tailwind v4. Empty when none. */
export function collisions(tokens: Iterable<Token>): string[] {
  const names = { color: new Set<string>(), text: new Set<string>(), font: new Set<string>(), spacing: new Set<string>(), radius: new Set<string>() };
  for (const t of tokens) {
    const u = utilityName(t);
    if (u) names[u.namespace].add(u.name);
  }
  const out: string[] = [];
  for (const c of names.color) {
    for (const [prefix, reserved] of Object.entries(COLOUR_PREFIXES))
      if (hits(c, reserved)) out.push(`colour "${c}" (--color-${c}): ${prefix}-${c} is already a Tailwind utility that is not a colour`);
    if (names.text.has(c)) out.push(`colour "${c}" (--color-${c}) and type style "${c}" (--text-${c}): text-${c} would set both the colour and the font size`);
  }
  for (const s of names.text) if (hits(s, TEXT)) out.push(`type style "${s}" (--text-${s}): text-${s} is already a Tailwind utility that is not a font size`);
  for (const f of names.font) if (hits(f, FONT)) out.push(`font "${f}" (--font-${f}): font-${f} is already a Tailwind utility that is not a font family`);
  for (const s of names.spacing) if (hits(s, SPACING)) out.push(`spacing "${s}" (--spacing-${s}): it reads as an axis or side (gap-${s}, inset-${s})`);
  for (const r of names.radius) if (hits(r, RADIUS)) out.push(`radius "${r}" (--radius-${r}): rounded-${r} is already a Tailwind side utility`);
  return out;
}
