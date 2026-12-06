# Installation

## Requirements

| Tool    | Version                                     | Where it is set                       |
| ------- | ------------------------------------------- | ------------------------------------- |
| Node.js | 26.14.0 for development, 26 or later to run | `.nvmrc`, `engines` in `package.json` |
| pnpm    | 12.26.0                                     | `packageManager` in `package.json`    |

## Install pnpm

Install pnpm 12.26.0 with the standalone script, as the [pnpm documentation](https://pnpm.io/installation) recommends. It needs no Node.js:

```bash
curl -fsSL https://get.pnpm.io/install.sh | env PNPM_VERSION=12.26.0 sh -
```

- Without `curl`, use `wget -qO- https://get.pnpm.io/install.sh | env PNPM_VERSION=12.26.0 sh -`.
- With npm, run `npm install --global pnpm@12.26.0`.
- Never run `pnpm self-update` in the repository: there it changes the `packageManager` pin in `package.json` instead of your installed pnpm. Renovate updates that pin.

## Set up the repository

```bash
git clone https://github.com/famiglio/vuoto.git
cd vuoto
nvm install
pnpm install
```

- `nvm install` installs the Node.js version in `.nvmrc`.
- `pnpm install` installs the dependencies and the Git hooks.

Check that the hooks are installed, and that the checks pass:

```bash
pnpm exec lefthook check-install
pnpm lint:check
```

## Add a package

1. Create the folder: `packages/<name>` for a package, `apps/<name>` for an app. Name the package after the folder, such as `vuoto` in `packages/vuoto`.
2. Write its `package.json` with the scripts that Turborepo runs: `build`, `lint:types`, and `test`.
3. Declare each dependency with `catalog:` when the catalog in `pnpm-workspace.yaml` has it. Add a missing version to the catalog first:

   ```json
   "devDependencies": { "typescript": "catalog:" }
   ```

4. Depend on another package of the workspace with `workspace:*`.
5. Run `pnpm install`, and commit `pnpm-lock.yaml` with the change.

## Update the dependencies

Renovate opens the pull requests for updates. To change a version yourself, edit it in the catalog of `pnpm-workspace.yaml`, then run:

```bash
pnpm install
pnpm lint:check
```

Commit `pnpm-workspace.yaml` and `pnpm-lock.yaml` together.
