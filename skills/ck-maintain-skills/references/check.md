# Evidence for a maintenance decision

Start at the actual source, not an installed cache. In caokittenflow read AGENTS.md and docs/maintenance.md. Preserve unrelated work. Use a Git diff or a private backup outside the target project.

Choose checks by impact:
- For material edits, model or harness changes, regressions or requested comparisons, [evaluate affected behavior](evaluate.md). When a capability is shared, check [direct and embedded use](../../../standards/prompting/skills.md) before changing callers. Skip unrelated trials.
- For a [workflow](../../../workflows/INDEX.md), revisit its assumptions and [admission evidence](evaluate.md#workflow-admission). Adapt, merge or retire it with authorization. Keep its index entry and relevant cases in sync.
- Harness change: verify affected versions through installed help and relevant official docs. Record the date, source and limits of the observation. Prefer host-specific changes in adapters. Check discovery, trigger boundaries and permissions where affected.
- Feedback: reproduce the smallest sanitized case. Compare intended use, a nearby non-trigger and a meaningful edge. Fix the owner: behavior in skills, reusable standards in references, aliases and interfaces in adapters, confirmed preferences in profiles. Keep project rules local to their owner.
- In caokittenflow use node --test tests/*.mjs and relevant tests/cases/ examples. Separate static or simulated results from actual model runs. Use live comparisons only within permission and cost limits.

Avoid new evaluation infrastructure for isolated failures. If a change regresses, revert only your change. If evidence is incomplete, document the uncertainty in the response. Preserve public invocation behavior unless explicitly authorized.

## Agent hooks · 2026-12-23

Defer Agent hooks. Keep Git checks and adapter guards. Revisit only for a recurring gap after retesting the installed build with isolated probes.

- Codex 0.180.0-alpha.5, CLI with local mock and trusted test commands. SessionStart, UserPromptSubmit and PostToolUse injected context. PreToolUse denied execution. Blocking Stop once raised requests from 3 to 4.
- Antigravity CLI 1.6.3 listed the workspace SessionStart hook. No marker on restart or /clear. Execution and return semantics unverified.
- DSH 0.2.0-rc.2, installed Codex bridge with simulated host events. Context injection worked. This patched build parsed deny but called next, and Stop block did not steer. Never rely on it for enforcement.
