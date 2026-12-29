---
name: ck-files
description: Organize files in the active project, choose locations for generated materials, manage scratch and task state, or audit directory layout.
---

Anchor paths to the user's selected workspace or module. Respect local instructions, ownership, symlinks and existing changes. Resolve skill links from `dirname(realpath(SKILL.md))` before joining paths. Apply the [file policy](../../standards/files.md). Never delegate.

On a bare invocation, inventory and recommend without editing. List candidate docs with node "<skill>/scripts/inventory.mjs" "<absolute-target-directory>". Both modes skip dot paths, links, nested repos, common build and dependency folders, and Git-ignored untracked paths when available. --all widens file types only. Check relevant omissions without exposing secrets.

In authorized work, reuse existing locations and classify by lifetime before creating anything. Verify that cross-session state is private and ignored. For durable content use [ck-docs](../ck-docs/SKILL.md) only when editorial judgment is needed. Pass on known owners and scope. Skip repeat inventories. Reviews stay read-only. Verify references and clean up only owned disposable files. Report retained materials.
