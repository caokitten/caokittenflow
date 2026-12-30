# Maintain meaning with less text

## Verify a claim

Check the example, path, setting or migration step against the contract and available evidence. A command can succeed without checking anything. If execution is necessary, inspect indirect effects and apply [test isolation](../engineering/testing.md) first. If unsafe, report the gap. Resolve conflicting intent before proposing a correction.

## Document types

Write for the intended reader. For substantive drafting, restructuring or comprehension issues, use [writing guidance](../writing/content.md).

Keep one topic per document and one owner per fact. Remove filler and redundant explanations. Preserve useful repetition, rationale, warnings and examples when readers need them to enter a section directly, make a decision or act safely. Link to stable source material. Redact secrets, private data and unnecessary logs.

- Plan: goal, approach, dependencies, acceptance and open questions. Reference the spec. Avoid transcripts and speculative code.
- Progress: replace the current snapshot with verified state, blockers, next action and references. Keep history in commits or issues.
- Specs and guides: describe observable behavior, boundaries, prerequisites and usable steps. Update public examples after interface changes.
- Testing: keep durable instructions near the test suite or docs/testing/. Record setup, isolation, command, expected result, coverage and known gaps. Keep temporary tests, screenshots and execution logs outside the project during review.
- Handoffs: preserve only the [missing context](../context/continuity.md) needed for recovery. Link to Progress.
- Reviews: order findings by impact, cite evidence, distinguish unresolved concerns and unverified paths. Avoid duplicating the plan.
- Architecture and decisions: separate current structure from historical reasoning. For [engineering trade-offs](../engineering/maintenance.md), link superseding decisions and retain their original context.

Check freshness when behavior, dependencies, paths or decisions change. Age alone is not proof. Correct confirmed drift within scope, flag uncertain intent, and preserve historical context. On completion extract durable knowledge from task materials only when useful. Retire superseded files only within explicit authority.

## Lessons

Within authorized project documentation, preserve a verified finding only if it would change a future choice. Prefer its existing guide, decision, test or issue. If already covered, link only as needed and stop. Use [Lessons](placement.md) for durable gaps. Skip routine fixes and session logs.

Keep conditions and versions, the failed assumption, observed result and a way to recheck. Mark uncertainty. Omit sensitive details. Use portable references and revise the same entry as evidence changes. Keep current status and next action in Progress.
