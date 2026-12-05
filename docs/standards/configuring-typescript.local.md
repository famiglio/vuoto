# Configuring TypeScript: local differences

## `typescript` is TypeScript 6, run with `tsc6`

The catalog sets `typescript: npm:@typescript/typescript6@^6.0.2`, and `lint:types` runs `tsc6`, not `tsc`.

**Reason:** `@famiglio/eslint-plugin` uses `typescript-eslint`, which supports TypeScript `>=4.8.4 <6.1.0`. The `@typescript/typescript6` package provides its command as `tsc6`. A Renovate rule keeps it below 6.1.0. The catalog also has `@typescript/native` (`npm:typescript@7.1.0-beta`) for packages that need TypeScript 7.

## The root `tsconfig.json` checks the configuration files

The root has no `src/`. Its `tsconfig.json` extends `check/node-app.json` and checks `*.config.mjs` with `allowJs` and `checkJs`. There is no `tests/` project at the root.

**Reason:** The root holds only the tool configuration. Each package has its own `tsconfig.json` and `tests/`.
