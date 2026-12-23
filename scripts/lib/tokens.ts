/**
 * W3C design tokens (https://www.designtokens.org/tr/drafts/format/): validation, flattening and references.
 * One deliberate extension: a dimension may be a CSS expression (clamp(), min(), max(), calc()) for fluid sizes.
 */

export type TokenType = 'color' | 'dimension' | 'duration' | 'cubicBezier' | 'fontFamily' | 'fontWeight' | 'number' | 'typography' | 'gradient';
export interface Token { path: string; type: TokenType; value: unknown; description?: string }

const TYPES: TokenType[] = ['color', 'dimension', 'duration', 'cubicBezier', 'fontFamily', 'fontWeight', 'number', 'typography', 'gradient'];
/** #rrggbb, or #rrggbbaa for a colour with transparency (text at 85% on a band, say). */
const HEX = /^#[0-9a-f]{6}([0-9a-f]{2})?$/;
const DIMENSION = /^(0|-?\d*\.?\d+(px|rem|em|vw|vh|svh|dvh|%)|(clamp|min|max|calc)\(.+\))$/;
const DURATION = /^\d*\.?\d+(ms|s)$/;
const REF = /^\{([^{}]+)\}$/;
/** The groups every brand's tokens.json has. */
export const REQUIRED_GROUPS = ['color', 'font', 'radius', 'motion'];

/** Every token, with its group's $type applied, keyed by its dotted path. */
export function flatten(tree: Record<string, unknown>): Map<string, Token> {
  const out = new Map<string, Token>();
  const walk = (node: Record<string, unknown>, path: string[], inherited?: TokenType) => {
    const type = (node.$type as TokenType | undefined) ?? inherited;
    if ('$value' in node) {
      out.set(path.join('.'), { path: path.join('.'), type: type as TokenType, value: node.$value, description: node.$description as string | undefined });
      return;
    }
    for (const [key, child] of Object.entries(node)) {
      if (key.startsWith('$')) continue;
      if (child && typeof child === 'object' && !Array.isArray(child)) walk(child as Record<string, unknown>, [...path, key], type);
    }
  };
  walk(tree, []);
  return out;
}

/** Problems with a tokens.json tree; empty when it is valid. */
export function validate(tree: unknown): string[] {
  const problems: string[] = [];
  if (!tree || typeof tree !== 'object' || Array.isArray(tree)) return ['tokens.json must be an object'];
  const root = tree as Record<string, unknown>;
  for (const group of REQUIRED_GROUPS) if (!(group in root)) problems.push(`missing group "${group}"`);
  const checkNames = (node: Record<string, unknown>, path: string[]) => {
    for (const [key, child] of Object.entries(node)) {
      if (key.startsWith('$')) {
        if (!['$type', '$value', '$description', '$extensions', '$schema'].includes(key)) problems.push(`${[...path, key].join('.')}: unknown property`);
        if (key === '$type' && !TYPES.includes(child as TokenType)) problems.push(`${path.join('.')}: unknown $type "${child}"`);
        continue;
      }
      if (/[.{}]/.test(key)) problems.push(`${[...path, key].join('.')}: a name may not contain ".", "{" or "}"`);
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(key)) problems.push(`${[...path, key].join('.')}: names are lowercase and hyphenated`);
      if (child && typeof child === 'object' && !Array.isArray(child) && !('$value' in child)) checkNames(child as Record<string, unknown>, [...path, key]);
      else if (child && typeof child === 'object' && '$value' in child) checkNames(Object.fromEntries(Object.entries(child).filter(([k]) => k.startsWith('$'))), [...path, key]);
      else problems.push(`${[...path, key].join('.')}: expected a group or a token`);
    }
  };
  checkNames(root, []);
  if ('$extensions' in root) problems.push(...checkExtensions(root.$extensions));
  problems.push(...checkInverted(root));
  problems.push(...checkFontFallbacks(root));
  const tokens = flatten(root);
  for (const t of tokens.values()) {
    if (!t.type) { problems.push(`${t.path}: no $type (on the token or a group above it)`); continue; }
    problems.push(...checkValue(t.type, t.value, tokens).map((p) => `${t.path}: ${p}`));
  }
  return problems;
}

/**
 * The brand's rules for the sites' UI suite, in `$extensions["com.machanigroup"]`, as astro-site-kit's `brand` option
 * reads them (0.11.0, src/brand.ts BrandRules): defaultTheme, headings.shortWords, headings.lastWordRatio and tapTarget
 * (a number of CSS px).
 */
export const RULE_KEYS = ['defaultTheme', 'headings', 'tapTarget'];
export function checkExtensions(ext: unknown): string[] {
  if (!ext || typeof ext !== 'object' || Array.isArray(ext)) return ['$extensions must be an object'];
  const ours = (ext as Record<string, unknown>)['com.machanigroup'];
  if (ours === undefined) return [];
  const at = '$extensions.com.machanigroup';
  if (!ours || typeof ours !== 'object' || Array.isArray(ours)) return [`${at} must be an object`];
  const r = ours as Record<string, unknown>;
  const problems: string[] = [];
  for (const key of Object.keys(r)) if (!RULE_KEYS.includes(key)) problems.push(`${at}.${key}: unknown rule (the kit reads ${RULE_KEYS.join(', ')})`);
  if ('defaultTheme' in r && r.defaultTheme !== 'light' && r.defaultTheme !== 'dark') problems.push(`${at}.defaultTheme: "${r.defaultTheme}" is not light or dark`);
  if ('headings' in r) {
    const h = r.headings;
    if (!h || typeof h !== 'object' || Array.isArray(h)) problems.push(`${at}.headings must be an object`);
    else {
      const { shortWords, lastWordRatio, ...other } = h as Record<string, unknown>;
      for (const key of Object.keys(other)) problems.push(`${at}.headings.${key}: unknown rule (shortWords, lastWordRatio)`);
      if (shortWords !== undefined && !(Number.isInteger(shortWords) && (shortWords as number) >= 1))
        problems.push(`${at}.headings.shortWords: ${JSON.stringify(shortWords)} is not a whole number of words, 1 or more`);
      if (lastWordRatio !== undefined && !(typeof lastWordRatio === 'number' && lastWordRatio > 0 && lastWordRatio <= 1))
        problems.push(`${at}.headings.lastWordRatio: ${JSON.stringify(lastWordRatio)} is not a share above 0 and up to 1`);
    }
  }
  if ('tapTarget' in r && !(typeof r.tapTarget === 'number' && r.tapTarget >= 24 && r.tapTarget <= 96))
    problems.push(`${at}.tapTarget: ${JSON.stringify(r.tapTarget)} is not a number of px from 24 to 96 (write 40, not "40px")`);
  return problems;
}

function checkValue(type: TokenType, value: unknown, tokens: Map<string, Token>): string[] {
  if (typeof value === 'string' && REF.test(value)) {
    const target = tokens.get(value.slice(1, -1));
    if (!target) return [`reference ${value} does not resolve`];
    return target.type === type ? [] : [`reference ${value} is a ${target.type}, not a ${type}`];
  }
  switch (type) {
    case 'color':
      return typeof value === 'string' && HEX.test(value) ? [] : [`colour "${value}" is not lowercase #rrggbb or #rrggbbaa`];
    case 'dimension':
      return typeof value === 'string' && DIMENSION.test(value) ? [] : [`dimension "${value}" is not a CSS length or expression`];
    case 'duration':
      return typeof value === 'string' && DURATION.test(value) ? [] : [`duration "${value}" is not ms or s`];
    case 'cubicBezier': {
      const ok = Array.isArray(value) && value.length === 4 && value.every((n) => typeof n === 'number') && value[0] >= 0 && value[0] <= 1 && value[2] >= 0 && value[2] <= 1;
      return ok ? [] : [`cubicBezier ${JSON.stringify(value)} needs four numbers with x1 and x2 in 0..1`];
    }
    case 'fontFamily': {
      const ok = (typeof value === 'string' && value.length > 0) || (Array.isArray(value) && value.length > 0 && value.every((s) => typeof s === 'string' && s.length > 0));
      return ok ? [] : ['fontFamily must be a name or a non-empty list of names'];
    }
    case 'fontWeight':
      return typeof value === 'number' && value >= 1 && value <= 1000 ? [] : [`fontWeight ${value} is not 1..1000`];
    case 'number':
      return typeof value === 'number' ? [] : [`${value} is not a number`];
    case 'gradient': {
      if (!Array.isArray(value) || value.length < 2) return ['gradient must be a list of two or more stops'];
      const problems: string[] = [];
      let last = -1;
      value.forEach((stop, i) => {
        if (!stop || typeof stop !== 'object' || Array.isArray(stop)) { problems.push(`gradient stop ${i} must be { color, position }`); return; }
        const { color, position, ...other } = stop as Record<string, unknown>;
        for (const key of Object.keys(other)) problems.push(`gradient stop ${i}: unknown property ${key} (color, position)`);
        problems.push(...checkValue('color', color, tokens).map((p) => `gradient stop ${i}: ${p}`));
        if (!(typeof position === 'number' && position >= 0 && position <= 1)) problems.push(`gradient stop ${i}: position ${JSON.stringify(position)} is not a number from 0 to 1`);
        else if (position < last) problems.push(`gradient stop ${i}: position ${position} comes before the stop above it`);
        else last = position;
      });
      return problems;
    }
    case 'typography': {
      if (!value || typeof value !== 'object') return ['typography must be an object'];
      const v = value as Record<string, unknown>;
      const problems: string[] = [];
      for (const key of ['fontFamily', 'fontSize', 'lineHeight', 'letterSpacing', 'fontWeight']) if (!(key in v)) problems.push(`typography is missing ${key}`);
      if ('fontFamily' in v) problems.push(...checkValue('fontFamily', v.fontFamily, tokens));
      if ('fontSize' in v) problems.push(...checkValue('dimension', v.fontSize, tokens));
      if ('letterSpacing' in v) problems.push(...checkValue('dimension', v.letterSpacing, tokens));
      if ('lineHeight' in v) problems.push(...checkValue('number', v.lineHeight, tokens));
      if ('fontWeight' in v) problems.push(...checkValue('fontWeight', v.fontWeight, tokens));
      return problems;
    }
    default:
      return []; // an unknown $type is reported where it is declared
  }
}

/**
 * Inverted sections: `color.inverted` holds the colours a section band set to Inverted takes, under the same role names as
 * the page's colours, so the band can remap them (build.ts writes a .tone-inverted helper). A role is either stable (one
 * value in both themes, `color.inverted.<role>`) or themed (`color.inverted.light.<role>` is the band on a light page,
 * `color.inverted.dark.<role>` on a dark one). The group's `$extensions["com.machanigroup"]` names the roles that paint the
 * band: `background` and `text`.
 */
export interface InvertedBand { roles: string[]; themed: string[]; stable: string[]; background: string; text: string }
const isGroup = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v) && !('$value' in v);
const tokenKeys = (g: unknown) => (isGroup(g) ? Object.keys(g).filter((k) => !k.startsWith('$')) : []);

/** The inverted band a tokens.json declares, or undefined when it has none. */
export function invertedBand(tree: Record<string, unknown>): InvertedBand | undefined {
  const inv = (tree.color as Record<string, unknown> | undefined)?.inverted;
  if (!isGroup(inv)) return undefined;
  const themed = tokenKeys(inv.light);
  const stable = tokenKeys(inv).filter((k) => k !== 'light' && k !== 'dark');
  const ext = ((inv.$extensions as Record<string, unknown> | undefined)?.['com.machanigroup'] ?? {}) as Record<string, unknown>;
  return { roles: [...stable, ...themed], themed, stable, background: String(ext.background ?? ''), text: String(ext.text ?? '') };
}

export function checkInverted(root: Record<string, unknown>): string[] {
  const color = (root.color ?? {}) as Record<string, unknown>;
  const inv = color.inverted;
  if (inv === undefined) return [];
  const at = 'color.inverted';
  if (!isGroup(inv)) return [`${at} must be a group`];
  const problems: string[] = [];
  const band = invertedBand(root) as InvertedBand;
  const light = tokenKeys(inv.light).sort();
  const dark = tokenKeys(inv.dark).sort();
  if ('light' in inv || 'dark' in inv) {
    if (!('light' in color && 'dark' in color)) problems.push(`${at}.light and .dark need the brand's own color.light and color.dark themes`);
    if (JSON.stringify(light) !== JSON.stringify(dark)) problems.push(`${at}.light and ${at}.dark must set the same roles`);
  }
  for (const role of band.stable) if (light.includes(role) || dark.includes(role)) problems.push(`${at}.${role} is set both for every theme and per theme`);
  if (band.roles.length === 0) problems.push(`${at} has no colours`);
  const ext = (inv.$extensions as Record<string, unknown> | undefined)?.['com.machanigroup'];
  if (!ext || typeof ext !== 'object') problems.push(`${at}.$extensions.com.machanigroup must name the band's background and text roles`);
  else {
    for (const key of Object.keys(ext)) if (key !== 'background' && key !== 'text') problems.push(`${at}.$extensions.com.machanigroup.${key}: unknown (background, text)`);
    for (const key of ['background', 'text'] as const)
      if (!band.roles.includes(band[key])) problems.push(`${at}.$extensions.com.machanigroup.${key}: "${band[key]}" is not one of the band's roles (${band.roles.join(', ')})`);
  }
  return problems;
}

/** A gradient token as CSS: its stops ("#3b5bdb 0%, #7c3aed 55%") and a linear-gradient at the given angle. */
export function gradientStops(value: unknown, tokens: Map<string, Token>): string {
  return (value as { color: string; position: number }[]).map((s) => `${resolve(s.color, tokens)} ${+(s.position * 100).toFixed(2)}%`).join(', ');
}
export const gradientCss = (value: unknown, tokens: Map<string, Token>, angle = '90deg') => `linear-gradient(${angle}, ${gradientStops(value, tokens)})`;

/** A value with its references replaced by what they point to. */
export function resolve(value: unknown, tokens: Map<string, Token>): unknown {
  if (typeof value === 'string' && REF.test(value)) return resolve(tokens.get(value.slice(1, -1))?.value, tokens);
  return value;
}

/**
 * A metric-matched fallback face for a font stack, in the font token's `$extensions["com.machanigroup"].fallback`: a local
 * system font resized to the brand font's metrics, so text keeps its place while the brand font loads. The build writes it
 * into fonts.css as an @font-face named `family`, which the stack lists after the brand font.
 */
export interface FontFallback { font: string; family: string; local: string[]; sizeAdjust: string; ascentOverride: string; descentOverride: string; lineGapOverride?: string }
const PERCENT = /^\d+(\.\d+)?%$/;
const FALLBACK_KEYS = ['family', 'local', 'sizeAdjust', 'ascentOverride', 'descentOverride', 'lineGapOverride'];

function fallbackEntries(root: Record<string, unknown>): { path: string; stack: unknown; fallback: unknown }[] {
  const font = root.font;
  if (!isGroup(font)) return [];
  return Object.entries(font)
    .filter(([k, v]) => !k.startsWith('$') && v && typeof v === 'object' && '$value' in v)
    .map(([k, v]) => {
      const tok = v as Record<string, unknown>;
      const ext = (tok.$extensions as Record<string, unknown> | undefined)?.['com.machanigroup'] as Record<string, unknown> | undefined;
      return { path: `font.${k}`, stack: tok.$value, fallback: ext?.fallback };
    })
    .filter((e) => e.fallback !== undefined);
}

/** Every fallback face the brand declares, with the brand font it stands in for (the stack's first name). */
export function fontFallbacks(root: Record<string, unknown>): FontFallback[] {
  const seen = new Set<string>();
  const out: FontFallback[] = [];
  for (const { stack, fallback } of fallbackEntries(root)) {
    const f = fallback as Omit<FontFallback, 'font'>;
    if (seen.has(f.family)) continue;
    seen.add(f.family);
    out.push({ font: String(Array.isArray(stack) ? stack[0] : stack), ...f });
  }
  return out;
}

export function checkFontFallbacks(root: Record<string, unknown>): string[] {
  const problems: string[] = [];
  for (const { path, stack, fallback } of fallbackEntries(root)) {
    const at = `${path}.$extensions.com.machanigroup.fallback`;
    if (!fallback || typeof fallback !== 'object' || Array.isArray(fallback)) { problems.push(`${at} must be an object`); continue; }
    const f = fallback as Record<string, unknown>;
    for (const key of Object.keys(f)) if (!FALLBACK_KEYS.includes(key)) problems.push(`${at}.${key}: unknown (${FALLBACK_KEYS.join(', ')})`);
    const names = Array.isArray(stack) ? stack : [stack];
    if (typeof f.family !== 'string' || !names.includes(f.family)) problems.push(`${at}.family: ${JSON.stringify(f.family)} is not in the ${path} stack`);
    if (!(Array.isArray(f.local) && f.local.length > 0 && f.local.every((n) => typeof n === 'string' && n.length > 0))) problems.push(`${at}.local: a list of local font names`);
    for (const key of ['sizeAdjust', 'ascentOverride', 'descentOverride', 'lineGapOverride'])
      if ((key !== 'lineGapOverride' || key in f) && !(typeof f[key] === 'string' && PERCENT.test(f[key] as string))) problems.push(`${at}.${key}: ${JSON.stringify(f[key])} is not a percentage such as "101.53%"`);
  }
  return problems;
}
