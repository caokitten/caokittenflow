# Evidence for a maintenance decision

Start at the actual source, not an installed cache. In caokittenflow read AGENTS.md and docs/maintenance.md. Preserve unrelated work. Use a Git diff or a private backup outside the target project.

Choose checks by impact:
- Model change: on the same representative input compare baseline with one smaller variant. Look for lost coverage, extra turns, repeated tools and total loaded context. A shorter prompt alone proves nothing.
- Harness change: verify affected versions through installed help and relevant official docs. Record the date, source and limits of the observation. Prefer host-specific changes in adapters. Check discovery, trigger boundaries and permissions where affected.
- Feedback: reproduce the smallest sanitized case. Compare intended use, a nearby non-trigger and a meaningful edge. Fix the owner: behavior in skills, reusable standards in references, aliases and interfaces in adapters, confirmed preferences in profiles. Keep project rules local to their owner.
- In caokittenflow use node --test tests/*.mjs and relevant tests/cases/ examples. Separate static or simulated results from actual model runs. Use live comparisons only within permission and cost limits.

Avoid new evaluation infrastructure for isolated failures. If a change regresses, revert only your change. If evidence is incomplete, document the uncertainty in the response. Preserve public invocation behavior unless explicitly authorized.
