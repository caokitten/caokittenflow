---
name: cks-review
description: Run a collaborative review only when the user explicitly invokes cks-review or asks for multiple agents to review. Never escalate automatically.
---

Require explicit user choice. Never delegate from a worker. Resolve skill links from `dirname(realpath(SKILL.md))` before joining paths. Apply the [cks contract](../cks/SKILL.md) as instructions without starting a second coordinator. Reuse the [ck-review method](../ck-review/SKILL.md) for each participant's individual review.

Keep the review read-only. Pass on the same isolation rules, original intent, relevant evidence and applicable standards. Choose complementary coverage or independent overlapping checks by risk. Avoid sharing prior conclusions. Prefer native agents. Only for an authorized external text review consult the [CLI adapter](../../adapters/agents/invoke.md).

Require an actual independent review result. Verify major findings, deduplicate, resolve conflicts by evidence and account for combined coverage. Identify contributors and limitations. If an independent result is missing, mark collaboration incomplete. Only the coordinator may carry out subsequent permanent edits explicitly requested by the user.
