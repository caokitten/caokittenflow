---
name: ck-docs
description: Maintain concise project documentation, including plans, progress, decisions, tests, indexes and lessons from significant discoveries.
---

Use the user's project or selected module. Resolve skill links from `dirname(realpath(SKILL.md))` before joining paths. Reuse known conventions, diffs and indexes. Never delegate.

Keep audits and bare invocations read-only. Inherit narrower limits. Sync only affected docs and indexes during development. [Agent instructions require explicit permission](../../standards/files.md#agent-instructions). Only an explicit ck-docs cleanup request expands to project-wide edits. Preserve intent, examples and inbound links when condensing or splitting. Never silently delete, move or archive material.

Use [writing guidance](../../standards/writing/content.md) for substantive drafting or revision of reader-facing docs.

For a factual check go directly to [claim verification](../../standards/documentation/quality.md#verify-a-claim). For a costly discovery use [Lessons](../../standards/documentation/quality.md#lessons) while evidence is fresh. Consult other [document types](../../standards/documentation/quality.md#document-types) only for unresolved questions.

Keep known owners. Check [placement](../../standards/documentation/placement.md) only if unclear and [file policy](../../standards/files.md) before creating or moving files. For a preview, return the proposed change and stop.

Verify edits, examples, links and project character limits. In Git run the [checker](scripts/check-docs.mjs) with Node on changed docs from the target project. Deduplicate and reorganize before rechecking. Never truncate or evade limits. Report verified changes, open issues and the reading entry point.

For repeated drift or mismatched types, [consider offering](../../standards/INDEX.md#offering-options) [project limits or commit checks](../../docs/doc-check.md). In clean CI pass file paths. Use `--staged` only for staged changes. Never install hooks, stage files or change limits to pass.
