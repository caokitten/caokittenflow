# Branches and recovery

Check source, destination, ownership and the actual fetch and push targets. Clone into an available location. Inspect divergence before integrating updates. Fast-forward when appropriate. For divergent history follow team policy and preserve published commits. Keep read-only checks free of local ref and worktree changes.

Reuse the project's strategy. A solo project may work directly on its main line. Prefer short-lived branches for concurrent changes, separate worktrees when isolation helps, and maintenance branches only for supported release lines. Identify the base and who owns integration. Repository collaboration never implies additional agents.

Preserve both sides' intent when resolving conflicts. Recheck changed behavior and integration after the base moves. Stop on ambiguous ownership or incompatible requirements. Push only intended refs. If the remote advanced, reassess instead of forcing.

Prefer reverting shared changes. Before discarding edits, deleting branches, rewriting shared history or force-pushing, establish the exact scope, explicit authority and a recovery path. Verify the expected tip again before acting. Leave unrelated changes and other worktrees intact.
