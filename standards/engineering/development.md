# Development

Establish intended behavior, constraints and observable acceptance evidence. Respect prior decisions. Trace affected callers, contracts, configuration and tests in proportion to risk. Fix the cause with the smallest complete change, preserving safeguards and unrelated behavior.

Inherit valid decisions. Before implementation, consult [relevant domains and workflows](../INDEX.md) for open, nontrivial choices. Apply relevant checks even when the plan is settled.

## Compose by need

Reuse context, decisions and valid evidence. Use a reference for a rule, a skill for additional judgment, and a script for a deterministic check. Follow only relevant links. In an embedded task, inherit the caller's scope and permissions, fill the gap and return the useful delta. Avoid restarting discovery, planning or reporting.

- For material uncertainty use [ck-grill](../../skills/ck-grill/SKILL.md). Reopen only affected decisions.
- For a new long-lived project, missing version control or a meaningful commit boundary, consult [Git](../version-control/git.md). Use [ck-git](../../skills/ck-git/SKILL.md) for repository workflows. Workers leave shared history and delivery to the coordinator unless explicitly assigned.
- Respect [file lifetimes](../files.md). Use [ck-files](../../skills/ck-files/SKILL.md) for ambiguous ownership or cleanup. Sync affected docs and indexes unless excluded. For a costly finding, apply just [Lessons](../documentation/quality.md#lessons) while evidence is fresh. Use [ck-docs](../../skills/ck-docs/SKILL.md) for substantive maintenance.
- Use [ck-handoff](../../skills/ck-handoff/SKILL.md) only for material continuity gaps that the host cannot cover. Use [ck-resume](../../skills/ck-resume/SKILL.md) when resuming interrupted work. On completion retire any active owned snapshot per the [continuity policy](../context/continuity.md).

## Evidence and delivery

Verify changed behavior using [appropriate checks](testing.md). Reuse results when the tested revision, environment and coverage still support the claim. After a change, recheck affected paths and integration points. Respect mandatory project checks and user requests. Diagnose failures before retrying. Report any unverified outcome.

Use [ck-review](../../skills/ck-review/SKILL.md) for systematic assessment when requested or justified by residual risk, such as a changed public contract or unclear coverage. Keep review separate from authorized implementation. No automatic full review or extra review round.

Summarize the result, evidence and remaining risks once. If a hard-won method clearly transfers, briefly suggest [distillation](../../skills/ck-distill/SKILL.md) once at delivery. Wait for a request before distilling. Keep commits, pushes and releases within authorization.
