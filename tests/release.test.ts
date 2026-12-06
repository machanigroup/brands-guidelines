import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../scripts/lib/brands';
import { type RepoState, releaseNotes, releaseProblems, tagFor, tarballName } from '../scripts/lib/release';

const ok: RepoState = { version: '0.2.0', branch: 'main', status: '', head: 'abc', originMain: 'abc', tagCommit: '', releaseExists: false };

describe('release', () => {
  test('names: the tag and the tarball bun pm pack writes', () => {
    expect(tagFor('0.2.0')).toBe('v0.2.0');
    expect(tarballName('0.2.0')).toBe('machanigroup-brand-guidelines-0.2.0.tgz');
  });
  test('bun run release runs scripts/release.ts', () => {
    expect(JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).scripts.release).toBe('bun scripts/release.ts');
  });
  test('an up-to-date, clean main with a new version can release', () => expect(releaseProblems(ok)).toEqual([]));
  test('re-running after the tag was pushed (same commit) can finish the release', () => expect(releaseProblems({ ...ok, tagCommit: 'abc' })).toEqual([]));
  test('refuses: another branch, changes, behind origin, a tag elsewhere, a release that exists, a bad version', () => {
    expect(releaseProblems({ ...ok, branch: 'feat/x' }).join()).toContain('release from main');
    expect(releaseProblems({ ...ok, status: ' M package.json' }).join()).toContain('working tree');
    expect(releaseProblems({ ...ok, originMain: 'def' }).join()).toContain('origin/main');
    expect(releaseProblems({ ...ok, tagCommit: 'def' }).join()).toContain('bump version');
    expect(releaseProblems({ ...ok, releaseExists: true }).join()).toContain('exists already');
    expect(releaseProblems({ ...ok, version: '0.2' }).join()).toContain('not X.Y.Z');
  });
  test('notes: the changes, how to vendor the tarball, its checksum', () => {
    const notes = releaseNotes('0.2.0', 'v0.1.0', ['Add the starter brand'], 'f'.repeat(64));
    expect(notes).toContain('## Changes since v0.1.0\n\n- Add the starter brand');
    expect(notes).toContain("gh release download v0.2.0 -R machanigroup/brands-guidelines -p 'machanigroup-brand-guidelines-0.2.0.tgz' -D vendor");
    expect(notes).toContain('bun run brand:vendor v0.2.0');
    expect(notes).toContain('f'.repeat(64));
    expect(notes).not.toMatch(/\p{Extended_Pictographic}/u);
  });
});
