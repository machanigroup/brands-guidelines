/**
 * Releases the package without GitHub Actions: tests, builds dist/, packs the tarball, tags the release and creates the
 * GitHub release with the tarball attached. Sites vendor that tarball (README, "Releasing").
 *
 *   bun run release             release package.json's version from an up-to-date main (needs gh, signed in)
 *   bun run release --dry-run   test, build and pack into release/ only: no tag, no push, no GitHub release
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { $ } from 'bun';
import { ROOT } from './lib/brands';
import { releaseNotes, releaseProblems, tagFor, tarballName } from './lib/release';

const dryRun = process.argv.includes('--dry-run');
const sh = (strings: TemplateStringsArray, ...values: unknown[]) => $(strings, ...values).cwd(ROOT).quiet().nothrow();
const out = async (p: ReturnType<typeof sh>) => (await p).stdout.toString().trim();

const version = String((JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')) as { version?: string }).version ?? '');
const tag = tagFor(version);
const file = tarballName(version);

if (!dryRun) {
  await sh`git fetch --quiet --tags origin`;
  const state = {
    version,
    branch: await out(sh`git rev-parse --abbrev-ref HEAD`),
    status: await out(sh`git status --porcelain`),
    head: await out(sh`git rev-parse HEAD`),
    originMain: await out(sh`git rev-parse origin/main`),
    tagCommit: await out(sh`git rev-parse --verify --quiet ${`${tag}^{commit}`}`),
    releaseExists: (await sh`gh release view ${tag} --json tagName`).exitCode === 0,
  };
  const problems = releaseProblems(state);
  if (problems.length) {
    console.error(`Can't release ${tag}:\n  ${problems.join('\n  ')}`);
    process.exit(1);
  }
}

const step = async (name: string, p: ReturnType<typeof sh>) => {
  const r = await p;
  if (r.exitCode !== 0) {
    console.error(`${name} failed:\n${r.stdout}${r.stderr}`);
    process.exit(1);
  }
  console.error(`${name}: ok`);
};
await step('bun test', sh`bun test`);
await step('build', sh`bun scripts/build.ts`);
const dest = join(ROOT, 'release');
rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
await step('pack', sh`bun pm pack --ignore-scripts --destination ${dest}`);
const tarball = join(dest, file);
if (!existsSync(tarball)) {
  console.error(`pack wrote no ${file} in release/`);
  process.exit(1);
}
const listing = await out(sh`tar -tzf ${tarball}`);
for (const must of ['package/package.json', 'package/dist/index.json'])
  if (!listing.split('\n').includes(must)) {
    console.error(`${file} has no ${must}`);
    process.exit(1);
  }
const sha256 = createHash('sha256').update(readFileSync(tarball)).digest('hex');
// The last release before this one (excluding this version's tag, which a re-run finds at HEAD).
const previousTag = await out(sh`git describe --tags --abbrev=0 --exclude ${tag} HEAD`);
const subjects = (await out(previousTag ? sh`git log --no-merges --format=%s ${`${previousTag}..HEAD`}` : sh`git log --no-merges --format=%s`)).split('\n').filter(Boolean);
const notes = releaseNotes(version, previousTag, subjects, sha256);
writeFileSync(join(dest, 'notes.md'), notes);
console.error(`release/${file} (sha256 ${sha256}), notes in release/notes.md`);

if (dryRun) {
  console.error(`Dry run: ${tag} not tagged, nothing pushed, no GitHub release.`);
  process.exit(0);
}

const head = await out(sh`git rev-parse HEAD`);
if (!(await out(sh`git rev-parse --verify --quiet ${`${tag}^{commit}`}`))) await step(`tag ${tag}`, sh`git tag -a ${tag} -m ${tag} ${head}`);
await step(`push ${tag}`, sh`git push origin ${tag}`);
await step(
  `GitHub release ${tag}`,
  sh`gh release create ${tag} ${tarball} --verify-tag --title ${tag} --notes-file ${join(dest, 'notes.md')}`,
);
console.error(`Released ${tag}: ${await out(sh`gh release view ${tag} --json url --jq .url`)}`);
