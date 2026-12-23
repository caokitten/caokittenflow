# Project files and directories

Apply across domains and hosts when creating, moving, generating or removing files. Respect user intent, authorization, project rules and ownership. Resolve conflicts before acting.

- Inspect nearby files, manifests, ignore rules and existing changes. Resolve actual destinations including symlinks. Reuse canonical locations. Avoid duplicate sources, speculative folders and root-level scratch files.
- Keep durable deliverables beside their owners. Without existing conventions prefer src/ for implementation, tests/ for retained tests, docs/ for maintained guidance, scripts/ for reusable utilities and assets/ for source media. Create only necessary paths. Separate generated output and caches. Use descriptive portable names, relative links and consistent casing.
- For review or exploration use a unique private OS temporary directory outside the project per worker. Isolate copied inputs, databases, caches, logs and outputs. Avoid links back to live files. No permanent reports, dependency changes, fixtures or ignore edits without explicit permission.
- Keep secrets and private data out of tracked files and logs. Store machine settings locally. Avoid broad ignore rules. For retained artifacts identify destination and lifetime.
- Before moving or deleting, verify ownership, references, resolved paths and collision risk. Preserve unrelated changes. Update links and manifests on authorized moves. Remove only your scratch after checking containment. Report retained evidence or unsafe cleanup.
- Compare final state with the baseline including untracked files. A read-only review should leave the project unchanged. Report unexpected changes without reverting others' work.
