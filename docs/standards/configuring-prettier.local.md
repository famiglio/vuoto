# Configuring Prettier: local differences

## Prettier is pinned to 3.10.1

The catalog pins `prettier: 3.10.1` instead of a range.

**Reason:** `@famiglio/prettier-config` 2.0.0 requires exactly Prettier 3.10.1 as a peer dependency. With 3.10.2, `pnpm peers check` fails. A Renovate rule in `.github/renovate.json5` holds Prettier back. Remove the pin and the rule when a release of `@famiglio/prettier-config` accepts a newer Prettier.
