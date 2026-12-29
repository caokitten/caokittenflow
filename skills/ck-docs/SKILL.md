---
name: ck-docs
description: Maintain concise project documentation, including plans, progress, decisions, tests, indexes and lessons from significant discoveries.
---

Use the user's project or selected module. Resolve skill links from `dirname(realpath(SKILL.md))` before joining paths. Reuse known conventions, diffs and indexes. Never delegate.

A bare invocation or audit is read-only. Only an explicit ck-docs request for comprehensive cleanup expands to project-wide edits. Normal development includes synchronizing directly affected documentation and indexes. Condense or split a document by topic when needed for this change, preserving intent, examples and inbound links. Leave unrelated debt alone. Respect any narrower user scope. Do not silently delete, relocate or archive material.

For a costly discovery use just the [Lessons section](../../standards/documentation/quality.md#lessons) when the evidence is fresh. For other work consult only the relevant [document type](../../standards/documentation/quality.md). Distinguish intended behavior from observations and flag unresolved conflicts.

Check [placement](../../standards/documentation/placement.md) if ownership is unclear and [file policy](../../standards/files.md) before creating or moving files. Keep established project locations.

Verify edits, examples, links and project character limits. In Git run the [checker](scripts/check-docs.mjs) with Node on changed docs from the target project. Consult [instructions](../../docs/doc-check.md) only for setup, overrides or manual checks. Deduplicate and reorganize before rechecking. Never truncate or evade limits. Never install hooks, stage files or change limits to pass. Report verified changes, open issues and the reading entry point.
