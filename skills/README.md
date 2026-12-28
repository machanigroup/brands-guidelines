# Claude skills

Skills that teach Claude (Claude Code, the Agent SDK and claude.ai) each brand's rules: logo, colour and contrast, typography and heading rules, imagery, voice, do and don't, and how to read `tokens.json`.

| Skill | For |
| --- | --- |
| [`machani-brand`](machani-brand/SKILL.md) | The rules every group website shares, and this repository's structure. Load it with a company skill. |
| [`machanigroup`](machanigroup/SKILL.md) | Machani Group ([`group/`](../group/)) |
| [`svasa-life`](svasa-life/SKILL.md) | Svasa Life ([`companies/real-estate/svasa-life/`](../companies/real-estate/svasa-life/)) |
| [`svasa-homes`](svasa-homes/SKILL.md) | Svasa Homes ([`companies/real-estate/svasa-homes/`](../companies/real-estate/svasa-homes/)) |
| [`tresa-motors`](tresa-motors/SKILL.md) | Tresa Motors ([`companies/venture-studios/tresa-motors/`](../companies/venture-studios/tresa-motors/)) |
| [`azara-beach-house`](azara-beach-house/SKILL.md) | Azara Beach House ([`companies/hospitality/azara-beach-house/`](../companies/hospitality/azara-beach-house/)) |
| [`regalium`](regalium/SKILL.md) | Regalium by Svasa ([`companies/real-estate/regalium/`](../companies/real-estate/regalium/)) |
| [`xarpie-labs`](xarpie-labs/SKILL.md) | Xarpie Labs ([`companies/venture-studios/xarpie-labs/`](../companies/venture-studios/xarpie-labs/)) |
| [`the-next-new`](the-next-new/SKILL.md) | The Next New ([`companies/venture-studios/the-next-new/`](../companies/venture-studios/the-next-new/)) |
| [`starter`](starter/SKILL.md) | Starter, the neutral placeholder brand of astro-site-starter ([`shared/templates/starter/`](../shared/templates/starter/)) |

## Install

For yourself, in every project (from a clone of this repository):

```sh
mkdir -p ~/.claude/skills && cp -R skills/*/ ~/.claude/skills/
```

For one website repository, so everyone working on it gets them: copy the company's skill and `machani-brand` into its `.claude/skills/` and commit them.

```sh
mkdir -p .claude/skills && cp -R ../brand-guidelines/skills/{machani-brand,svasa-homes} .claude/skills/
```

Claude picks a skill up when a task matches its description; you can also ask for it by name ("use the svasa-homes skill").

## Keeping them current

Each company skill restates its brand folder (palette, typography, guidelines, logo table). When you change a brand, update its skill in the same pull request. `bun test` fails when a skill names a colour or typeface that is not in the brand's `tokens.json`, or misses a required section.

> [!NOTE]
> The files in the brand folders win over a skill. A skill says so when it is used, so a stale skill is noticed rather than followed.
