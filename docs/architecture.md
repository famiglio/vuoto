# Architecture

The repository is a pnpm workspace. Turborepo runs the tasks of its packages, and the root holds only the tools that check the whole repository.

## Layout

| Path                  | What it holds                                                                                |
| --------------------- | -------------------------------------------------------------------------------------------- |
| `apps/`               | Apps that are deployed or run, never installed by others. Create it with the first app       |
| `packages/`           | Packages that apps install or that are published: `vuoto` and `eslint-plugin-vuoto`          |
| `schemas/`            | The JSON and YAML schemas of the `vuoto` configuration, copied into the package by `prepack` |
| `package.json`        | The private root, `@famiglio/vuoto-workspace`, with the scripts                              |
| `pnpm-workspace.yaml` | The workspace folders, the catalog of versions, and the pnpm settings                        |
| `turbo.json`          | The Turborepo tasks                                                                          |
| `.config/`            | The configuration of the tools that can read it from there                                   |

Each package declares its own dependencies, with versions from the catalog (`catalog:`), and depends on other packages with `workspace:*`.

## Tasks

Turborepo runs these tasks in every package that defines them, from the root scripts:

| Task         | Depends on                  | Cached | Outputs   |
| ------------ | --------------------------- | ------ | --------- |
| `build`      | `build` of its dependencies | Yes    | `dist/**` |
| `dev`        | Nothing                     | No     | None      |
| `lint:types` | `build` of its dependencies | Yes    | None      |
| `test`       | `build` of its dependencies | Yes    | None      |

`pnpm lint:types` also type-checks the root configuration files (`*.config.mjs`) with `tsconfig.json`.

## Tools

| Tool         | Configuration                                      | Preset                        |
| ------------ | -------------------------------------------------- | ----------------------------- |
| ESLint       | `eslint.config.mjs`                                | `@famiglio/eslint-plugin`     |
| Prettier     | `prettier.config.mjs`, `.prettierignore`           | `@famiglio/prettier-config`   |
| CSpell       | `.config/cspell.yaml`, `.config/cspell/`           | `@famiglio/cspell-config`     |
| TypeScript   | `tsconfig.json`                                    | `@famiglio/typescript-config` |
| Commitlint   | `commitlint.config.mjs`                            | `@famiglio/commitlint-config` |
| czg          | `cz.config.mjs`                                    | `@famiglio/cz-config`         |
| Lefthook     | `.config/lefthook.yml`                             | None                          |
| EditorConfig | `.editorconfig`                                    | `@famiglio/editorconfig`      |
| VS Code      | `.vscode/settings.json`, `.vscode/extensions.json` | `@famiglio/vscode-config`     |
| Renovate     | `.github/renovate.json5`                           | `config:recommended`          |

The repository uses two TypeScript versions. `typescript` is TypeScript 6, because `typescript-eslint` does not support TypeScript 7. Its command is `tsc6`. The catalog also has `@typescript/native`, a TypeScript 7 beta, for packages that need it.

## Checks

`pnpm lint:check` runs every read-only check, in this order:

1. ESLint on the whole repository.
2. `pnpm format:check`: Prettier.
3. `pnpm lint:spelling`: CSpell.
4. `pnpm lint:types`: TypeScript.

`pnpm lint:fix` fixes what ESLint and Prettier can fix.

## Git hooks

Lefthook installs the hooks when you run `pnpm install` (the `prepare` script):

| Hook            | What it does                                                              |
| --------------- | ------------------------------------------------------------------------- |
| `pre-commit`    | Fixes the staged files with ESLint and Prettier, then checks the spelling |
| `commit-msg`    | Checks the commit message with Commitlint                                 |
| `post-merge`    | Runs `pnpm install` when a pull or merge changes `pnpm-lock.yaml`         |
| `post-checkout` | Runs `pnpm install` when a branch has a different `pnpm-lock.yaml`        |

## Dependency updates

Renovate opens pull requests before 6 AM on Mondays, for releases that are at least 3 days old. It groups the minor and patch updates of npm packages, and uses the `build:` and `ci:` commit types without a scope, so Commitlint accepts them. The [Dependency Dashboard](https://github.com/famiglio/vuoto/issues/15) lists the pending updates.

Renovate holds back:

- `prettier` at 3.10.1, the version that `@famiglio/prettier-config` requires.
- The TypeScript 6 alias below 6.1.0, the range that `typescript-eslint` supports.
- The `engines` range of Node.js, which states the oldest supported version.
