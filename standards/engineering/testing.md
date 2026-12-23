# Isolated verification

- Minimal and maintainable. Reuse the existing harness and test observable outcomes. Avoid redundant fixtures and assertions coupled to internals.
- Realistic. Prefer actual local execution and contract boundaries. Substitute uncontrolled external services. Identify mocks and distinguish static analysis, simulated checks and integration results.
- Safe and isolated. Follow [file policy](../files.md). Inspect commands and hooks first. Run even existing suites in a disposable copy if they may write caches or snapshots. Use synthetic data, throwaway storage, independent ports and a fresh browser profile. Redirect writes away from the source. No live credentials, production mutations, costs or external notifications. If isolation is uncertain, skip and explain.
- Reproducible. Control seeds, time and dependencies when relevant. Capture steps and expected versus actual behavior. Stop test processes and clean owned scratch. Retain tests only with explicit permission.
