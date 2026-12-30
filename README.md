# caokittenflow

English · [简体中文](README.zh-CN.md) · [MIT](LICENSE)

Composable Markdown skills for AI agents. Plan, build, write, review and hand off projects.

Try this in Codex.

```text
$ck-grill I want search on my blog. Check what we can reuse and recommend a plan.
Ask me only about choices that affect readers, maintenance costs or permissions.
Don't change any files yet.
```

## Quick start

Clone into a directory you intend to keep. You need Git and Node.js 20+. No npm dependencies are required.

```sh
git clone https://github.com/caokitten/caokittenflow.git
cd caokittenflow
node scripts/install.mjs
```

Describe a goal to `ck-help` in your project. It suggests a next step without changing anything.

- [Antigravity CLI](https://antigravity.google/docs/skills/) — Run `/skills reload` in a trusted workspace, then try `/ck-help Can I reuse a style from a screenshot?`
- [Codex](https://developers.openai.com/codex/skills/) — Type `$` or open `/skills`. Start a fresh session if needed, then try `$ck-help How can I keep project notes short?`

The installer links each skill into `~/.agents/skills/` using junctions on Windows. It stops on name conflicts. After updating, rerun it to link new skills and refresh your session. Before moving or uninstalling, remove only links pointing to this checkout. Other hosts must resolve references from the real `SKILL.md` path and preserve the repository layout.

## Skills

**ck-** runs in the current agent. **cks** and **cks-** require an explicit request for collaboration. The coordinator prefers native workers using the current model and reports any missing contributions.

| Task | Antigravity | Codex |
|---|---|---|
| [Find a skill, workflow or customization](skills/ck-help/SKILL.md) | /ck-help | $ck-help |
| [Take over an existing project](skills/ck-align/SKILL.md) | /ck-align | $ck-align |
| [Clarify decisions](skills/ck-grill/SKILL.md) | /ck-grill | $ck-grill |
| [Break a cycle of fixes or over-optimization](skills/ck-rethink/SKILL.md) | /ck-rethink | $ck-rethink |
| [Review independently](skills/ck-review/SKILL.md) | /ck-review | $ck-review |
| [Coordinate agents](skills/cks/SKILL.md) | /cks | $cks |
| [Review as a team](skills/cks-review/SKILL.md) | /cks-review | $cks-review |
| [Build or extend software](skills/ck-develop/SKILL.md) | /ck-develop | $ck-develop |
| [Manage Git, contributions and releases](skills/ck-git/SKILL.md) | /ck-git | $ck-git |
| [Organize project files](skills/ck-files/SKILL.md) | /ck-files | $ck-files |
| [Plan, draft or revise an article](skills/ck-write/SKILL.md) | /ck-write | $ck-write |
| [Maintain documentation](skills/ck-docs/SKILL.md) | /ck-docs | $ck-docs |
| [Develop as a team](skills/cks-develop/SKILL.md) | /cks-develop | $cks-develop |
| [Learn and practice](skills/ck-learn/SKILL.md) | /ck-learn | $ck-learn |
| [Explain a concept](skills/ck-explain/SKILL.md) | /ck-explain | $ck-explain |
| [Hand off work](skills/ck-handoff/SKILL.md) | /ck-handoff | $ck-handoff |
| [Resume a task](skills/ck-resume/SKILL.md) | /ck-resume | $ck-resume |
| [Distill a reusable method](skills/ck-distill/SKILL.md) | /ck-distill | $ck-distill |
| [Maintain skills and workflows](skills/ck-maintain-skills/SKILL.md) | /ck-maintain-skills | $ck-maintain-skills |

## Example workflow

Pick the steps you need. In Antigravity, replace the leading `$` with `/`.

```text
$ck-align I'm taking over this blog. What should I preserve and verify before changing search?
$ck-grill Compare a local index with hosted search. Consider mobile use and empty results.
$ck-develop Build the agreed title search. Verify that body-only matches are excluded.
$ck-rethink Faster indexing hasn't fixed stale results. Pause changes and recommend the next check.
$ck-explain Explain an inverted index using this feature. Leave the plan unchanged.
$cks-review Review the diff for stale results and mobile issues. Keep it read-only.
$ck-git Check the target branch and draft a PR in chat. Don't push or post.
$ck-handoff Save only what tomorrow's developer will need.
$ck-resume Check the current state and report back without resuming development.
$ck-write Turn my search notes into a retrospective. Start with two possible openings in chat.
$ck-distill What made our search fix work? Draft a reusable method and its limits in chat.
```

`$ck-rethink` pauses work for read-only advice, even during a repair. To continue immediately, ask for it in the same request.

For a solo review use `$ck-review`. Open a native side conversation first to keep explanations out of the main thread. Handoffs prefer native continuity and use [snapshots](standards/context/continuity.md) only for gaps.

Under the [Git policy](standards/version-control/git.md), authorized development may include local initialization for a new standalone long-term project and verified milestone commits. Initializing existing projects, remote writes, merges and releases need corresponding permission.

## Design principles

- **Adapt to the project.** `ck-align` starts read-only. Routine work reuses [local conventions](standards/alignment.md) without a separate onboarding step. Wider assessment never grants editing rights.
- **Ask about consequential choices.** Trace a real user journey, surface omissions and explain the trade-offs behind a recommendation.
- **Reuse before building.** During design or before unplanned work, compare [relevant workflows](workflows/INDEX.md) with native and [upstream options](standards/reuse.md). Carry decisions forward while assumptions hold.
- **Preserve useful evidence.** `ck-docs` uses [Lessons](standards/documentation/quality.md#lessons) for gaps in project records. Request `ck-distill` for a sanitized draft across sessions. [Check transfer](skills/ck-maintain-skills/references/evaluate.md#workflow-admission) before adding a method. Saving and publishing require separate authorization.
- **Load guidance on demand.** A mobile layout fix may need a browser check without a full review. Select relevant [domains](standards/INDEX.md) and reuse evidence while the revision, environment and coverage still match.
- **Write for readers.** [Writing guidance](standards/writing/content.md) covers continuity and selects the author profile for Chinese work by caokitten. See [explanations](standards/writing/explanation.md) for difficult reasoning. Skills can [offer](standards/INDEX.md#offering-options) contrasting passages to explore [preferences](profiles/INDEX.md). Saving and changing defaults need separate permission.

## Permissions, privacy and cost

Reviews default to read-only. Temporary tests belong in isolation. Saving reports, making lasting changes or sending material to another service requires permission. Host controls enforce isolation.

Optional [CLI adapters](adapters/agents/invoke.md) support Codex and Gemini subscription reviews. These checks run without inference. DSH only checks local compatibility. Paid execution is disabled.

```sh
node adapters/agents/review.mjs codex --check
node adapters/agents/review.mjs gemini --check
node adapters/agents/review.mjs dsh --check
```

Both quota windows must have at least 20% left. Codex requires ChatGPT Plus or Pro with no extra credits. For Gemini, manually confirm Use AI Credits is off. Live reviews consume quota without paid fallback. [Compare each model and host pairing with its own baseline](skills/ck-maintain-skills/references/evaluate.md#cross-model-and-host-checks).

## Repository layout

```text
skills/<name>/SKILL.md   Purpose, instructions and permissions
              references/  Optional guidance
              scripts/     Skill-specific checks
standards/               Shared domain guidance
workflows/              Short index and reusable methods
profiles/                Preferences and document budgets
adapters/                Model CLIs, Git, GitHub and preference adaptation
scripts/                 Installation
tests/                   Offline tests and behavior cases
docs/                    Maintenance and document checks
experiments/             Earlier workflow prototypes
```

[cks-review](skills/cks-review/SKILL.md) combines [cks](skills/cks/SKILL.md) coordination and [ck-review](skills/ck-review/SKILL.md) methods.

## Maintenance

Run `node --test tests/*.mjs` from the repository root for offline checks. To [evaluate gains over native behavior](skills/ck-maintain-skills/references/evaluate.md), use `$ck-maintain-skills` with [representative cases](tests/cases/).

Listing or reading private feedback requires explicit permission, even in audits. Saving needs separate approval. Sanitized records stay in this checkout's Git-ignored `.ck/feedback/` as plaintext. Unsafe directory permissions prevent storage.

[Maintenance guide](docs/maintenance.md) · [Document checks](docs/doc-check.md) · [Changelog](CHANGELOG.md) (Chinese)

## License

[MIT](LICENSE) © 2026 caokitten
