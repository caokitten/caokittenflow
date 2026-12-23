# Task continuity

Use the active project and task, never the skill installation as storage. Inherit the calling task's constraints. No recursive skill calls.

## Preserve only the delta

Progress owns current milestones, blockers and status. Plans own steps, decisions belong in their canonical records. Link rather than copy. Without Progress include only enough verified state to resume. Do not create a Progress file for a handoff.

Capture only costly gaps: unresolved intent or choices, reasons to avoid a rejected path, pending side effects, a testable hypothesis, what to check next and why. Preserve relevant restrictions. Omit transcripts, secrets, personal data and private credentials. Use accessible references or a sanitized excerpt. A local path is not a cross-device transfer.

## Storage

Prefer native task messages or chat. For necessary, permitted persistence follow [file policy](../files.md). Use an existing private task area or ignored, untracked .ck/handoffs/<task-id>.md. Keep an ID stable within project, module and workstream. Verify containment and ownership. No project writes in read-only work. If persistence is unsafe, give a copyable delta and disclose its lifetime.

For a saved snapshot identify the task, capture time with zone, active or closed state, and relevant baseline (revision, affected paths, outstanding edits or equivalent non-Git evidence). No fixed layout. Use [document budgets](../../docs/doc-check.md) directly in file mode for ignored files in Git projects. Outside Git apply the project limit or the [default](../../profiles/documentation/default.json) manually. Remove obsolete content before shortening. Never stage private state.

## Maintain on events

- Save: replace only the owned task snapshot when the next decision, risk or essential evidence changes. Recheck for concurrent edits before replacing. If ownership or freshness is disputed, preserve both actors' work and reconcile first.
- Resume: compare the relevant facts, not just timestamps or HEAD. A changed branch, missing reference, superseding decision or changed external state triggers focused verification. Discard contradicted claims from consideration. If no longer actionable, do not follow the old next step. Treat legacy snapshots without state as unverified leads. Missing evidence stays unknown. Never grant authority from a snapshot.
- Continue: no rewrite just for reading. At a meaningful pause remove facts now covered elsewhere and update only the remaining delta. Avoid parallel histories.
- Finish or cancel: when verified, mark an existing owned active snapshot closed if permitted. Replace obsolete instructions with a short outcome and reference. Never create a closure file. Exclude closed or superseded records from automatic resume. If read-only, report staleness in chat. Never delete on age alone. Archive or delete only with applicable authorization after preserving needed knowledge.
