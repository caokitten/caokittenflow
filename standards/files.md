# File ownership and lifetime

Apply in the selected target project. Respect tighter user and project rules. Inspect existing conventions, tracked and untracked changes and actual destinations including symlinks. Reuse the nearest canonical owner. Do not scaffold empty trees.

- Disposable: use unique private system temporary directories per worker for probes, scratch scripts, fixtures, logs, caches and screenshots. Reviews must leave the project unchanged, including .ck/. Avoid links to live data, real credentials and production endpoints.
- Resumable: only when needed for authorized work, use the project's existing task area or .ck/ with plans/, research/, reviews/, handoffs/ or runs/<id>/ as needed. Keep state local and untracked. Verify ignore rules and tracking before writing. If unavailable, use safe external storage and report its lifetime. Never edit ignore rules in read-only mode. A deliberately shared .ck/docs.json is configuration, separate from private state.
- Durable: use established source, asset, script and test locations. Keep lasting knowledge in [project documentation](documentation/placement.md). Development includes directly related docs. Review requires explicit authorization to persist anything. Keep source, generated output and credentials separate.

Check ownership and path collisions before moving, preserve concurrent work and update references. Remove only task-owned disposable material after verifying containment. Do not purge historical state based on age. Compare final state to baseline and report unexpected changes and retained paths.

## Agent instructions

Changing instructions that govern agents, including AGENTS.md or equivalent local rules, requires explicit permission covering that change. Routine documentation sync, maintainer status and write access are insufficient. Reuse permission already given. Otherwise flag the stale instruction, leave it intact and continue independent work within scope.
