# Reusable workflows

Match by goal, constraints and failure signals. Read only plausible matches. Compare with project conventions and simpler native options. If useful, briefly recommend the method and any adaptation in the plan or before implementation. Otherwise continue silently unless asked. Reuse the assessment across stages and agents until relevant assumptions change. A match grants no permission to act, publish or delegate.

- [Split and verify mixed changes](engineering/split-changes.md) when one working tree contains several fixes or features that need separate commits, review or rollback. Skip routine single commits.
- [Check whether a regression test catches the fault](engineering/test-sensitivity.md) when tests stay green after a suspected regression, a boundary changes or a safeguard may go untested. Use ordinary debugging for a known failing test.
