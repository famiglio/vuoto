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

[drpx](https://www.npmjs.com/package/@famiglio/drpx) runs the release with the Changesets engine. Its settings are in `.config/drpx.json`.

1. Switch to an up-to-date `main` with a clean working tree, and sign in to npm: `npm whoami`.
2. Check the plan: `pnpm release:check`. It is a dry run: it shows the next version, the tag, and the publish commands, and changes nothing.
3. Release: `GITHUB_TOKEN=$(gh auth token) pnpm release:publish`. drpx:
   1. runs `changeset version` with the pending changesets. With none, it writes one from the Conventional Commits since the last tag.
   2. builds the packages.
   3. commits `chore(release): bump to vX.Y.Z`, creates the tag `vX.Y.Z`, and pushes both to `main`.
   4. publishes `vuoto`, then `eslint-plugin-vuoto`, with `pnpm publish`, which replaces `workspace:*` with the version.

The push to `main` skips the pull request, so only a repository admin, who can bypass the ruleset, can run the release. If npm asks for a one-time password, drpx prompts for it, or stages the publish and prints the `npm stage approve` command.
