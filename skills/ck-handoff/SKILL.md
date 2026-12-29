---
name: ck-handoff
description: Prepare a focused transfer, pause a task, or preserve hard-to-recover context when a session change, compaction or interruption threatens continuity.
---

Resolve skill links from `dirname(realpath(SKILL.md))` before joining paths. Use the [continuity policy](../../standards/context/continuity.md). Stay in the current agent.

Prefer native continuity. Create a proactive checkpoint only when losing specific context would materially affect the next decision and the host or existing records cannot reliably restore it. Do not mirror conversations, checkpoint on a timer or assume a pre-compaction event.

Tailor the delta to the recipient. For a worker, send only the assigned goal, boundaries, accessible evidence and expected result through the existing channel. Preserve independent judgment. For a full transfer or pause, include unresolved intent, rationale and a verifiable next action. Separate hypotheses from observations. Never dispatch a new agent or send data externally on the strength of a handoff request alone.

For a write, refresh the task's one owned snapshot only if meaningful context changed. Apply the project handoff budget before delivery. Otherwise return compact copyable text or an existing reference. Identify anything the recipient cannot access.
