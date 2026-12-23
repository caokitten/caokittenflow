---
name: ck-docs
description: Manage documentation in the active project or selected module. Use when organizing project files, finding authoritative docs, updating indexes, or syncing specifications, guides and decisions after changes.
---

Work in the project the user is working on. Resolve the scope from the user's target, active workspace, applicable project instructions and module boundaries. Keep relative project paths anchored there. The skill installation and caokittenflow repository are resource locations only, unless explicitly selected as the target. Never infer the target from a script location. Ask only if multiple plausible targets would change what gets edited.

## Map before editing

Read local conventions, entry points, relevant changes and linked documents. For a large or unfamiliar project, optionally run node "<skill-directory>/scripts/inventory.mjs" "<absolute-target-directory>" to list candidate paths. It reads names only and skips links. Inspect relevant content yourself. Respect nested project ownership and never follow a write path outside the authorized scope.

## Maintain the smallest useful set

- For a bare invocation or audit, report misplaced, duplicate, stale, missing or conflicting information with paths and a proposed disposition. Leave files unchanged.
- For an authorized update, maintain the existing authoritative document first. For a new document or reorganization use [placement rules](references/placement.md). Respect the [file policy](../../standards/files.md) relative to this skill's real path. Scope routine development updates to the changed behavior.
- Check claims against source, tests and user decisions. Distinguish intended behavior from observed behavior. Surface unresolved conflicts rather than rewriting intent. Do not silently delete, relocate, overwrite or archive user documents.
- Verify changed links, indexes, examples and scope against the initial state. Report changed paths, evidence, remaining gaps and the next reading entry point. No persistent audit report by default. Do not delegate.
