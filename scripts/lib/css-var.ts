/** The CSS custom property for a token path. */
export function cssVar(path: string): string {
  const [group = '', ...rest] = path.split('.');
  const name = rest.at(-1) ?? '';
  if (group === 'color') {
    if (rest[0] === 'brand') return `--color-brand-${name}`;
    if (rest[0] === 'inverted') return `--color-inverted-${name}`;
    return `--color-${name}`;
  }
  if (group === 'font') return `--font-${name}`;
  if (group === 'typography') return `--text-${name}`;
  if (group === 'spacing') return `--spacing-${name}`;
  if (group === 'radius') return `--radius-${name}`;
  if (group === 'gradient') return `--gradient-${name}`;
  if (group === 'motion') {
    if (name.startsWith('duration')) return `--duration-${name.replace(/^duration-?/, '') || 'default'}`;
    return `--ease-${name.replace(/^ease-?/, '') || 'default'}`;
  }
  return `--${path.replaceAll('.', '-')}`;
}
