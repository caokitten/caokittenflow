# Isolated verification

- Minimal and maintainable. Reuse the existing harness and test observable outcomes. Avoid redundant fixtures and assertions coupled to internals. For critical logic, when practical show the test fails on the original bug or a plausible fault in a disposable copy, then passes on the intended behavior.
- Realistic. Prefer actual local execution and contract boundaries. Substitute uncontrolled external services. Identify mocks and distinguish static analysis, simulated checks and integration results.
- Safe and isolated. Follow [file policy](../files.md). Inspect commands and hooks first. Run even existing suites in a disposable copy if they may write caches or snapshots. Use synthetic data, throwaway storage, independent ports and a fresh browser profile. Redirect writes away from the source. No live credentials, production mutations, costs or external notifications. If isolation is uncertain, skip and explain.
- Reproducible. Control seeds, time and dependencies when relevant. Capture steps and expected versus actual behavior. Stop test processes and clean owned scratch. Retain tests only with explicit permission.

## Optional test-driven development

Use TDD when requested or when a concrete example clarifies a contract or reproduces a defect. Observe one test fail for the expected reason, implement enough to pass, and refactor when useful while keeping checks green. For exploratory or visual work, choose direct feedback when it gives better evidence. Preserve required project checks.
