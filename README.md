# vuoto

A pnpm and Turborepo monorepo with the Famiglio tooling. _Vuoto_ is Italian for "empty".

| Package                                                         | What it is                                                        |
| --------------------------------------------------------------- | ----------------------------------------------------------------- |
| [`vuoto`](packages/vuoto/README.md)                             | A command-line tool that finds and fixes invisible Unicode spaces |
| [`eslint-plugin-vuoto`](packages/eslint-plugin-vuoto/README.md) | The ESLint rules of `vuoto`                                       |

The repository checks code, formatting, spelling, types, and commit messages. Add apps in `apps/` and packages in `packages/`.

## Agent skills

The repository ships [Agent Skills](https://agentskills.io) for coding agents such as Claude Code, Codex, Cursor, and GitHub Copilot:

| Skill                                                                            | What it does                                                                       |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| [`normalize-whitespace`](skills/normalize-whitespace/SKILL.md)                   | Finds and fixes invisible Unicode whitespace with the `vuoto` CLI, in hooks and CI |
| [`configure-eslint-plugin-vuoto`](skills/configure-eslint-plugin-vuoto/SKILL.md) | Sets up the ESLint rules of `eslint-plugin-vuoto`                                  |

Install them in a project with the [`skills`](https://github.com/vercel-labs/skills) command:

```bash
npx skills add famiglio/vuoto
```

## Get started

You need Node.js 26 (see `.nvmrc`) and pnpm 12.26.0 (see `packageManager` in `package.json`).

```bash
curl -fsSL https://get.pnpm.io/install.sh | env PNPM_VERSION=12.26.0 sh -
nvm install
pnpm install
```

The first command installs pnpm. For other ways, see [Installation](docs/installation.md#install-pnpm).

`pnpm install` also installs the Git hooks.

## Commands

| Command           | What it does                                                 |
| ----------------- | ------------------------------------------------------------ |
| `pnpm build`      | Builds every package                                         |
| `pnpm test`       | Runs the tests of every package                              |
| `pnpm lint:check` | Runs ESLint, the format check, the spelling, and type checks |
| `pnpm lint:fix`   | Fixes what ESLint and Prettier can fix                       |
| `pnpm commit`     | Writes a commit message with the czg prompt                  |

## Documentation

See [`docs/`](docs/README.md) for the architecture, the installation, the releases, and the standards that the repository applies. To contribute, read [`CONTRIBUTING.md`](CONTRIBUTING.md). To report a vulnerability, read [`SECURITY.md`](SECURITY.md).
