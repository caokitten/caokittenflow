# Reconsider a stalled approach

Preserve work and the caller's limits. Advice stays read-only. Use existing evidence first. Before running checks apply [test isolation](engineering/testing.md), including indirect writes. If isolation is uncertain, describe the missing check and stop there.

## Check the premise

Compare the result and acceptance criteria with the user's goal. Would you choose this approach today? Weigh what works, compatibility and switching costs before proposing replacement.

- When fixes undo each other, challenge the common assumption with a counterexample. Retry only on new grounds or to distinguish plausible causes.
- When local gains displace delivery, compare the next gain with the next unmet priority. Defer optional polish. Keep explicit quality goals and required checks.

Only for a gap that changes the choice, consult the relevant [engineering decision](engineering/maintenance.md) or [Lesson](documentation/quality.md#lessons). Recheck changed assumptions. Leave authorized updates to the caller. Progress holds the next step. Skip attempt logs.

## Return to the task

Return the smallest useful adjustment or recommend staying the course. During authorized work the caller may make low-risk reversible changes. Changes in direction or scope, significant costs and destructive actions require user agreement.

Stop when the next step and its verification are clear. If blocked, name the missing evidence or use only [decision guidance](../skills/ck-grill/SKILL.md#decide-and-hand-back) for a consequential choice, then return. Never recurse. Reuse the conclusion until new evidence or intent could change it.
