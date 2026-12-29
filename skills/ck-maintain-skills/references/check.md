# Choose checks by impact

Inspect the source and applicable project rules. Before editing caokittenflow read AGENTS.md and docs/maintenance.md. Preserve unrelated work and a reversible baseline.

- For feedback reproduce the smallest sanitized case. Check intended use, a near miss and a boundary. Fix the owner. Keep preferences in profiles and host behavior in adapters.
- For shared guidance check [direct and embedded use](../../../standards/prompting/skills.md). For disputed or costly instructions consider [targeted ablation](evaluate.md#targeted-ablation).
- For workflows revisit [discovery](../../../workflows/INDEX.md) and [admission](evaluate.md#workflow-admission). Keep cases and index in sync.
- For host changes check installed help, official docs, discovery and permissions. Record version, date, source and limits. Use [portability checks](evaluate.md#cross-model-and-host-checks) for model or host comparisons. Read [past hook experiments](agent-hooks.md) only when reconsidering hooks.

For material changes, regressions or requested comparisons use [comparison rules](evaluate.md#compare-only-the-variable-in-question). Reuse existing tests. In caokittenflow run `node --test tests/*.mjs` and select relevant [cases](../../../tests/cases/). Separate offline checks from model behavior. Report uncertainty and revert only your own regressions.
