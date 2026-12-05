# Configuring VS Code: local differences

## No `js/ts.tsdk.path`

`.vscode/settings.json` does not set `js/ts.tsdk.path`, so VS Code uses its bundled TypeScript.

**Reason:** `node_modules/typescript` is the `@typescript/typescript6` package, which has no `tsserver.js`. VS Code cannot load it. The command line, `pnpm lint:types`, is the reference for type errors.
