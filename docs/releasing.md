# Releasing

`vuoto` and `eslint-plugin-vuoto` are released together from
[`release-packages.yml`](../.github/workflows/release-packages.yml), with one
version for both (`fixed` in [`.changeset/config.json`](../.changeset/config.json)).

## Every change

Add a changeset to each pull request that changes a package for its users
(RL-8). Run `pnpm changeset`, or write the file in `.changeset/` by hand:

```md
---
'vuoto': minor
---

Add the `--json` option to the CLI.
```

Changes that users don't see, such as CI or docs, need no changeset.

## A release

1. On every push to `main`, the **Version packages** job opens or updates the
   pull request `chore(release): ♻️ version packages`. It bumps the versions
   and writes the changelogs from the changesets, with `pnpm release:version`.
2. A person reviews and merges that pull request.
3. The next push to `main` finds that the version has no `v<version>` tag. The
   **Publish to npm** job waits for a person's approval in the `npm`
   environment (RL-15), then publishes with trusted publishing and provenance
   (RL-11).
4. The **Tag the release** job creates the `v<version>` tag and the GitHub
   release (RL-9).

## Setup, once

These settings live on GitHub and npm, not in the repository. A person with
admin access makes them (AG-10):

1. Create the `npm` and `release` environments, deployed only from `main`,
   with you as the approver of `npm`:

   ```sh
   pnpm apply:settings:environments --dry-run
   pnpm apply:settings:environments
   ```

2. Create a GitHub App with **Contents** and **Pull requests** write access,
   install it on this repository, and store its client ID and private key in
   the `release` environment. Pull requests opened with `GITHUB_TOKEN` don't
   start workflows, so the required checks would never run on the version
   pull request.

   ```sh
   gh variable set RELEASE_APP_CLIENT_ID --env release --body <client ID>
   gh secret set RELEASE_APP_PRIVATE_KEY --env release < <private key file>
   ```

3. On npm, set the trusted publisher of `vuoto` and `eslint-plugin-vuoto` to
   the repository `famiglio/vuoto`, the workflow `release-packages.yml` and the
   environment `npm`. Never create a publish token.
