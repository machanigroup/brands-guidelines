/**
 * Every brand folder that has a tokens.json: the group (group/), each company (companies/<vertical>/<company>/) and the
 * neutral template brands (shared/templates/<name>/, such as starter for astro-site-starter).
 */
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const ROOT = join(import.meta.dir, '..', '..');

export interface Brand {
  /** dist/<slug>/: the company or template folder's name, or "machanigroup" for group/. */
  slug: string;
  /** The brand folder, relative to the repository root. */
  dir: string;
}

export function brands(root = ROOT): Brand[] {
  const found: Brand[] = [];
  if (existsSync(join(root, 'group', 'tokens.json'))) found.push({ slug: 'machanigroup', dir: 'group' });
  const companies = join(root, 'companies');
  for (const vertical of readdirSync(companies).sort()) {
    const vdir = join(companies, vertical);
    if (vertical.startsWith('.')) continue;
    for (const company of readdirSync(vdir).sort()) {
      if (existsSync(join(vdir, company, 'tokens.json'))) found.push({ slug: company, dir: `companies/${vertical}/${company}` });
    }
  }
  const templates = join(root, 'shared', 'templates');
  for (const name of existsSync(templates) ? readdirSync(templates).sort() : []) {
    if (existsSync(join(templates, name, 'tokens.json'))) found.push({ slug: name, dir: `shared/templates/${name}` });
  }
  return found;
}
