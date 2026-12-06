/** The pure parts of scripts/release.ts: names, the checks before a release, and the release notes. */

export const PACKAGE = '@machanigroup/brand-guidelines';
export const tagFor = (version: string) => `v${version}`;
/** The file `bun pm pack` writes for a version (scope and slash become "machanigroup-"). */
export const tarballName = (version: string) => `machanigroup-brand-guidelines-${version}.tgz`;

export interface RepoState {
  version: string;
  branch: string;
  /** `git status --porcelain` output; empty when the tree is clean. */
  status: string;
  head: string;
  originMain: string;
  /** The commit the tag points at, locally or on origin; empty when the tag does not exist. */
  tagCommit: string;
  /** True when a GitHub release for the tag exists already. */
  releaseExists: boolean;
}

/** Why a release can't be made from this state; empty when it can. */
export function releaseProblems(s: RepoState): string[] {
  const problems: string[] = [];
  if (!/^\d+\.\d+\.\d+$/.test(s.version)) problems.push(`package.json version "${s.version}" is not X.Y.Z`);
  if (s.branch !== 'main') problems.push(`on branch "${s.branch}": release from main`);
  if (s.status.trim()) problems.push('the working tree has changes: commit or stash them');
  if (s.head !== s.originMain) problems.push('main is not origin/main: pull (or push) first');
  if (s.tagCommit && s.tagCommit !== s.head) problems.push(`${tagFor(s.version)} already exists at another commit: bump version in package.json`);
  if (s.releaseExists) problems.push(`the GitHub release ${tagFor(s.version)} exists already`);
  return problems;
}

/** Release notes: what changed since the previous tag, the tarball's checksum and how sites install it. */
export function releaseNotes(version: string, previousTag: string, subjects: string[], sha256: string): string {
  const tag = tagFor(version);
  const file = tarballName(version);
  return [
    `## Changes since ${previousTag || 'the first commit'}`,
    '',
    ...(subjects.length ? subjects.map((s) => `- ${s}`) : ['- No commits']),
    '',
    '## Install',
    '',
    `The attached \`${file}\` is the built package (\`dist/\` with every brand's tokens.css, theme.css, tailwind-preset.js and fonts). Vendor it into a site:`,
    '',
    '```sh',
    `gh release download ${tag} -R machanigroup/brands-guidelines -p '${file}' -D vendor`,
    `bun add ${PACKAGE}@file:./vendor/${file}`,
    '```',
    '',
    `In astro-site-starter and the sites made from it: \`bun run brand:vendor ${tag}\`.`,
    '',
    `SHA-256 of \`${file}\`: \`${sha256}\``,
    '',
  ].join('\n');
}
