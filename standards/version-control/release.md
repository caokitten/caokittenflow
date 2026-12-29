# Version ownership

Identify the release unit, supported line, version source and publisher. A repository, its plugins and their host compatibility may have separate versions. Follow existing automation. Without a policy, favor one release owner or pipeline per unit and line for teams. Contributors describe compatibility impact and defer final numbering to release time. Use semantic versioning when a public contract supports it.

Before publishing, reconcile the intended commit, current version, remote tags, release records and relevant package registry. Coordinate concurrent publishers through the project's serialized or create-only release mechanism. On collision or partial success, verify what exists and where it points. Never move a published version tag, replace an artifact or blindly retry. Stop on conflicting evidence.

Verify each authorized destination independently. Link release notes to the exact revision, user impact and migration needs. For fixes assess other supported lines and verify any authorized backport on its own base.
