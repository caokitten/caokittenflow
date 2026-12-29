# Split and verify mixed changes

Use when the final tree works but intermediate commits may depend on later edits. Follow the project's [Git rules](../../standards/version-control/git.md). For a plan, describe the split without staging.

Group by what can be understood and reverted together. Keep a fix with its regression test. Put prerequisites first. If two changes share a file, separate owned hunks only when their intent is clear. Keep inseparable changes together.

Check the exact staged snapshot in [isolation](../../standards/engineering/testing.md). Unstaged files can mask a missing dependency. If a test needs a later entry point, move that assertion with the entry point or revise the split. Preserve unrelated staging throughout.

[Reuse valid evidence](../../standards/engineering/development.md#evidence-and-delivery). Widen checks for shared inputs. Honor required gates at their specified stages. Verify the resulting commits against the intended changes and account for remaining work.

In a local trial, separating an entry-point assertion from shared routing tests let the earlier snapshot pass without the new skill. This does not establish a speedup for other projects.
