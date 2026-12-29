# Documentation ownership

Follow conventions in the selected project. Use these fallbacks only when needed. Create no empty hierarchy.

| Information | Default home | Maintenance trigger |
|---|---|---|
| Purpose, quick start, docs entry | README.md | Usage or onboarding changes |
| Navigation | Existing index or docs/README.md | Add, move or retire durable docs |
| Domain vocabulary | GLOSSARY.md | A disputed term becomes clear |
| Intended behavior, acceptance and exclusions | docs/specs/ | Requirements change |
| Current structure and dependencies | docs/architecture/ | Module boundaries change |
| Hard-to-reverse trade-offs | docs/adr/ | Preserve rationale, link superseding decisions |
| Procedures and troubleshooting | docs/guides/ | Commands, prerequisites or recovery change |
| [Lessons](quality.md#lessons) without another durable owner | docs/lessons.md | A costly finding would otherwise be lost |
| Release impact | Existing changelog | User-visible or breaking change |

Prefer the owning package for module details. Link from the wider project only if needed and authorized. Keep the root concise. Reference the canonical owner instead of copying content. Update a generator or its inputs for generated docs. Keep draft plans, transcripts, test output and handoffs temporary unless explicitly retained.

Before a requested move, map old to new paths, check inbound links, anchors, asset references, published URLs and naming collisions. Preserve history and concurrent edits. Recheck navigation after the move. Never change agent rules or impose this table on unrelated projects as a side effect.
