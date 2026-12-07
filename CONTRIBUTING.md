# Contributing

Thank you for helping with vuoto. This guide explains how to set up the repository and how a change reaches `main`.

## Set up

You need Node.js 26 (see `.nvmrc`) and pnpm 12.26.0 (see `packageManager` in `package.json`). Then:

```bash
nvm install
pnpm install
```

`pnpm install` also installs the Git hooks. See [Installation](docs/installation.md) for details.

## Make a change

1. **Open an issue** that describes the bug or the feature, or comment on an existing one, before you start a large change.
2. **Create a branch** from an up-to-date `main`, named `<type>/<slug>`, such as `fix/nbsp-in-comments`.
3. **Make small commits** that each hold one change. Write the messages in the [Conventional Commits](https://www.conventionalcommits.org) format, such as `fix: keep the BOM in binary files`. `pnpm commit` writes one with a prompt, and a Git hook checks every message.
4. **Add tests** for the behavior you change, in the `tests/` folder of the package.
5. **Add a changeset** when a published package changes for its users. See [Releasing](docs/releasing.md).
6. **Run the checks** before you push:

   ```bash
   pnpm lint:fix
   pnpm lint:check
   pnpm build
   pnpm test
   ```

7. **Open a pull request** that says what changes and why, and links the issue with `Closes #<number>`. Keep it focused on one topic.

## Review

`main` accepts changes only through pull requests, and they are squash-merged: the title of the pull request becomes the commit message, so write it in the Conventional Commits format too. CodeRabbit reviews each pull request when it is ready, against the rules in [`rules/`](rules/). A maintainer reviews it and merges it.

## Conventions

The repository follows the [rede](https://github.com/famiglio/rede) standards in [`docs/standards/`](docs/standards/README.md). Coding agents start from [`AGENTS.md`](AGENTS.md).

## Security

Never report a vulnerability in a public issue. Read [`SECURITY.md`](SECURITY.md).
