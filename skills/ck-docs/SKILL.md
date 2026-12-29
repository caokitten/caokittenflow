---
name: ck-docs
description: Maintain concise, safe, current documentation in the active project. Use for plans, progress, decisions, tests, indexes and documentation affected by development changes.
---

Use the user's project or selected module. Resolve skill links from `dirname(realpath(SKILL.md))` before joining paths. Read local conventions, relevant diffs, indexes and .ck/docs.json if present. Respect [file lifetimes](../../standards/files.md). Never delegate.

A bare invocation or audit is read-only. Only an explicit ck-docs request for comprehensive cleanup expands to project-wide edits. Normal development includes synchronizing directly affected documentation and indexes. Condense or split a document by topic when needed for this change, preserving intent, examples and inbound links. Leave unrelated debt alone. Respect any narrower user scope. Do not silently delete, relocate or archive material.

Prefer the [canonical owner](../../standards/documentation/placement.md). Follow [type-specific guidance](../../standards/documentation/quality.md). Separate intended behavior from observed implementation. Reconcile stale claims with evidence. Flag unresolved conflicts. Never invent decisions.

Verify changes, examples, links, scope and [character limits](../../docs/doc-check.md). Deduplicate and reorganize overlong material before rechecking. Do not truncate or evade limits. Never install hooks, stage files or change limits just to pass. Report verified changes, outstanding issues and the reading entry point.
