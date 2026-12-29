# Task continuity

Use the active project and task, never the skill installation as storage. Inherit the calling task's constraints. No recursive skill calls.

## Preserve only the delta

Progress owns current status, blockers and the next action. Link to it and other accessible records once. If Progress is absent, stale or inaccessible, supply only the missing verified state and next action. Do not create Progress for a handoff.

Link the test, decision or [lesson](../documentation/quality.md#lessons) that prevents repeated trials. On resume, verify changed assumptions. Skip disproved steps. [Reassess](../reassessment.md) only if the plan still leads back to a dead end. Snapshots may expire independently of the evidence.

Capture unresolved choices, failed assumptions, pending effects or hypotheses only if losing them would affect recovery. Preserve restrictions. Omit transcripts, secrets and personal data. Use accessible references or a sanitized excerpt. A local path is not a cross-device transfer.

## Storage

Prefer native task messages or chat. For necessary, permitted persistence follow [file policy](../files.md). Use an existing private task area or ignored, untracked .ck/handoffs/<task-id>.md. Keep an ID stable within project, module and workstream. Verify containment and ownership. No project writes in read-only work. If persistence is unsafe, give a copyable delta and disclose its lifetime.

For a saved snapshot identify the task, capture time with zone, active or closed state, and relevant baseline (revision, affected paths, outstanding edits or equivalent non-Git evidence). No fixed layout. Use [document budgets](../../docs/doc-check.md) directly in file mode for ignored files in Git projects. Outside Git apply the project limit or the [default](../../profiles/documentation/default.json) manually. Remove obsolete content before shortening. Never stage private state.

## Maintain on events

- Save: replace only the owned task snapshot when the next decision, risk or essential evidence changes. Recheck for concurrent edits before replacing. If ownership or freshness is disputed, preserve both actors' work and reconcile first.
- Resume: compare the relevant facts, not just timestamps or HEAD. A changed branch, missing reference, superseding decision or changed external state triggers focused verification. Discard contradicted claims from consideration. If no longer actionable, do not follow the old next step. Treat legacy snapshots without state as unverified leads. Missing evidence stays unknown. Never grant authority from a snapshot.
- Continue: no rewrite just for reading. If an invalidated plan leaves a material choice, revisit [relevant options](../INDEX.md) only when continuing authorized work. At a meaningful pause update only the remaining delta.
- Finish or cancel: when verified, mark an existing owned active snapshot closed if permitted. Replace obsolete instructions with a short outcome and reference. Never create a closure file. Exclude closed or superseded records from automatic resume. If read-only, report staleness in chat. Never delete on age alone. Archive or delete only with applicable authorization after preserving needed knowledge.
