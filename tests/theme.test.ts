/**
 * Which theme <html> gets, for every way a site can store the choice, evaluated on the built tokens.css with a small
 * cascade: the selectors the build writes (:root, [attr], [attr="v"], .class, :not(...)), @media (prefers-color-scheme)
 * and specificity, then source order. Covers: no choice (the device), .light / .dark, data-theme="light" / "dark", and
 * data-theme="system" / class="system" (the device).
 */
import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build, defaultTheme } from '../scripts/build';
import { ROOT } from '../scripts/lib/brands';
import { flatten, resolve } from '../scripts/lib/tokens';

interface Html { attrs: Record<string, string>; classes: string[] }
interface Rule { selectors: string[]; media?: string; decls: [string, string][] }

/** Top-level rules, @theme (as :root) and rules inside @media; @layer blocks (the Inverted helper) are skipped. */
function parse(css: string): Rule[] {
  const src = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const rules: Rule[] = [];
  const walk = (s: string, media?: string) => {
    let i = 0;
    while (i < s.length) {
      const open = s.indexOf('{', i);
      if (open < 0) break;
      const head = s.slice(i, open).trim();
      let depth = 1;
      let j = open + 1;
      for (; j < s.length && depth; j++) depth += s[j] === '{' ? 1 : s[j] === '}' ? -1 : 0;
      const body = s.slice(open + 1, j - 1);
      if (head.startsWith('@media')) walk(body, head.slice(6).trim());
      else if (head === '@theme' || !head.startsWith('@')) {
        const decls = body.split(';').map((d) => d.trim()).filter(Boolean).map((d) => [d.slice(0, d.indexOf(':')).trim(), d.slice(d.indexOf(':') + 1).trim()] as [string, string]);
        rules.push({ selectors: head === '@theme' ? [':root'] : splitTop(head), media, decls }); // Tailwind writes @theme's values on :root
      }
      i = j;
    }
  };
  walk(src);
  return rules;
}
const splitTop = (s: string) => {
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of s) {
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; continue; }
    depth += ch === '(' ? 1 : ch === ')' ? -1 : 0;
    cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
};

/** [matches, specificity] for a compound selector on <html>; throws on syntax this test does not know. */
function match(sel: string, html: Html): [boolean, number] {
  let rest = sel.trim();
  let ok = true;
  let spec = 0;
  while (rest) {
    let m: RegExpMatchArray | null;
    if ((m = rest.match(/^:root/))) spec += 10;
    else if ((m = rest.match(/^\.([\w-]+)/))) { ok &&= html.classes.includes(m[1] ?? ''); spec += 10; }
    else if ((m = rest.match(/^\[([\w-]+)(?:="([^"]*)")?\]/))) {
      const v = html.attrs[m[1] ?? ''];
      ok &&= m[2] === undefined ? v !== undefined : v === m[2];
      spec += 10;
    } else if ((m = rest.match(/^:not\(/))) {
      let depth = 1;
      let j = 5;
      for (; depth; j++) depth += rest[j] === '(' ? 1 : rest[j] === ')' ? -1 : 0;
      const inner = splitTop(rest.slice(5, j - 1)).map((s) => match(s, html));
      ok &&= !inner.some(([hit]) => hit);
      spec += Math.max(...inner.map(([, s]) => s));
      rest = rest.slice(j);
      continue;
    } else throw new Error(`unknown selector syntax: ${rest}`);
    rest = rest.slice(m[0].length);
  }
  return [ok, spec];
}

/** The custom properties <html> ends up with. */
function computed(rules: Rule[], html: Html, device: 'light' | 'dark'): Map<string, string> {
  const hits: { spec: number; order: number; decls: [string, string][] }[] = [];
  rules.forEach((r, order) => {
    if (r.media && !r.media.includes(`prefers-color-scheme: ${device}`)) return;
    const specs = r.selectors.map((s) => match(s, html)).filter(([ok]) => ok).map(([, s]) => s);
    if (specs.length) hits.push({ spec: Math.max(...specs), order, decls: r.decls });
  });
  hits.sort((a, b) => a.spec - b.spec || a.order - b.order);
  const out = new Map<string, string>();
  for (const h of hits) for (const [k, v] of h.decls) out.set(k, v);
  return out;
}

const CHOICES: { name: string; html: Html; theme?: 'light' | 'dark' }[] = [
  { name: 'nothing chosen', html: { attrs: {}, classes: [] } },
  { name: 'class="light"', html: { attrs: {}, classes: ['light'] }, theme: 'light' },
  { name: 'class="dark"', html: { attrs: {}, classes: ['dark'] }, theme: 'dark' },
  { name: 'data-theme="light"', html: { attrs: { 'data-theme': 'light' }, classes: [] }, theme: 'light' },
  { name: 'data-theme="dark"', html: { attrs: { 'data-theme': 'dark' }, classes: [] }, theme: 'dark' },
  { name: 'data-theme="system"', html: { attrs: { 'data-theme': 'system' }, classes: [] } },
  { name: 'class="system"', html: { attrs: {}, classes: ['system'] } },
];

let out = '';
beforeAll(() => {
  out = mkdtempSync(join(tmpdir(), 'brand-theme-'));
  build(out);
}, 60_000);
afterAll(() => rmSync(out, { recursive: true, force: true }));

// A brand that starts dark (machanigroup) and one that starts light (svasa-homes).
for (const slug of ['machanigroup', 'svasa-homes']) {
  const dir = slug === 'machanigroup' ? 'group' : 'companies/real-estate/svasa-homes';
  const tree = JSON.parse(readFileSync(join(ROOT, dir, 'tokens.json'), 'utf8'));
  const tokens = flatten(tree);
  const role = 'canvas';
  const expected = (theme: 'light' | 'dark') => String(resolve(tokens.get(`color.${theme}.${role}`)?.value, tokens));
  describe(`${slug} (starts ${defaultTheme(tree)}): --color-${role}`, () => {
    for (const file of ['tokens.css', 'theme.css'])
      for (const c of CHOICES)
        for (const device of ['light', 'dark'] as const) {
          const want = c.theme ?? device;
          test(`${file}, ${c.name}, device ${device}: ${want}`, () => {
            const rules = parse(readFileSync(join(out, slug, file), 'utf8'));
            const props = computed(rules, c.html, device);
            expect(props.get(`--color-${role}`)).toBe(expected(want));
            expect(props.get('color-scheme')).toBe(want);
          });
        }
  });
}
