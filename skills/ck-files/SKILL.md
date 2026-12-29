---
name: ck-files
description: Organize files in the active project, choose locations for generated materials, manage scratch and task state, or audit directory layout.
---

Anchor paths to the user's selected workspace or module. Respect local instructions, ownership, symlinks and existing changes. Resolve skill links from `dirname(realpath(SKILL.md))` before joining paths. Apply the [file policy](../../standards/files.md). Never delegate.

On a bare invocation, inventory and recommend without editing. List candidate docs with node "<skill>/scripts/inventory.mjs" "<absolute-target-directory>". Both modes skip dot paths, links, nested repos, common build and dependency folders, and Git-ignored untracked paths when available. --all widens file types only. Check relevant omissions without exposing secrets.

During authorized work, reuse existing locations and classify by lifetime before creating anything. For cross-session state, verify the destination is private and ignored. For durable knowledge apply [ck-docs](../ck-docs/SKILL.md). Do not start a second inventory. Review tasks remain read-only. Verify references, report retained materials and clean up only owned disposable files.
