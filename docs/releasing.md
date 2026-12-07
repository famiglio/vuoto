# Releasing

The packages are versioned with [Changesets](https://github.com/changesets/changesets). `vuoto` and `eslint-plugin-vuoto` share one version: a bump of one bumps both.

## Add a changeset

Each pull request that changes a package for its users adds a file in `.changeset/`, such as `.changeset/add-dry-run.md`:

```markdown
---
'vuoto': minor
---

Add a `--dry-run` flag that shows the result without changing files.
```

Choose `major` for a breaking change, `minor` for a new feature, and `patch` for a fix. Changes to tests, CI, or the documentation of the repository need no changeset. `pnpm changeset` writes the file with a prompt.

## Release

1. Check the plan: `pnpm exec changeset status`.
2. Bump the versions and write the changelogs on a branch: `GITHUB_TOKEN=$(gh auth token) pnpm exec changeset version`. It deletes the changesets.
3. Open a pull request with the result, and squash-merge it.
4. Publish from `main`: `pnpm exec changeset publish`. It also creates the Git tags: push them with `git push --follow-tags`.
