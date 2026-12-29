# Agent hooks · 2026-12-23

Defer Agent hooks. Keep Git checks and adapter guards. Revisit only for a recurring gap after retesting the installed build with isolated probes.

- Codex 0.180.0-alpha.5, CLI with local mock and trusted test commands. SessionStart, UserPromptSubmit and PostToolUse injected context. PreToolUse denied execution. Blocking Stop once raised requests from 3 to 4.
- Antigravity CLI 1.6.3 listed the workspace SessionStart hook. No marker on restart or /clear. Execution and return semantics unverified.
- DSH 0.2.0-rc.2, installed Codex bridge with simulated host events. Context injection worked. This patched build parsed deny but called next, and Stop block did not steer. Never rely on it for enforcement.
