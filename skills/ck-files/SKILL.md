---
name: ck-files
description: Organize files in the active project, choose locations for generated materials, manage scratch and task state, or audit directory layout.
---

Anchor paths to the user's selected workspace or module. Respect local instructions, ownership, symlinks and existing changes. Resolve skill resources from the real installation path. Apply the [file policy](../../standards/files.md). Never delegate.

On a bare invocation, inventory and recommend without editing. Optionally list candidate document paths with node "<skill>/scripts/inventory.mjs" "<absolute-target-directory>" or append --all for regular files. This excludes hidden, dependency, build and nested repository paths. Inspect relevant omissions manually, without exposing secrets.

During authorized work, reuse existing locations and classify by lifetime before creating anything. For cross-session state, verify the destination is private and ignored. For durable knowledge apply [ck-docs](../ck-docs/SKILL.md). Do not start a second inventory. Review tasks remain read-only. Verify references, report retained materials and clean up only owned disposable files.
