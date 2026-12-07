---
name: configure-eslint-plugin-vuoto
description: Set up eslint-plugin-vuoto in an ESLint flat config, so ESLint reports and fixes zero-width spaces, non-breaking spaces, the BOM, and other irregular Unicode whitespace in JavaScript and TypeScript - choose a preset, override a rule, and allow intentional characters in strings, templates, comments, or JSX text with the skip options. Use when adding the plugin to eslint.config.*, when a vuoto/* rule reports an error, or when a file needs a character that a rule removes.
license: MIT
compatibility: Requires ESLint 10 or later with a flat config (eslint.config.js, .mjs, or .ts).
metadata:
  author: famiglio
  category: tooling
---

# Configure eslint-plugin-vuoto

Make ESLint report and fix irregular Unicode whitespace in JavaScript and TypeScript, with [eslint-plugin-vuoto](https://www.npmjs.com/package/eslint-plugin-vuoto).

## Prerequisites

- ESLint 10 or later, with a flat config. Read the existing `eslint.config.*` first.
- If the project already uses a shared config, check that it does not include the vuoto rules: `@famiglio/eslint-plugin` does, in its `recommended` and `nextjs` configurations. Never add them a second time.

## Procedure

1. **Install the plugin:**

   ```bash
   pnpm add -D eslint-plugin-vuoto
   ```

2. **Add a preset to the config.** Each preset is an array that registers the `vuoto` plugin, so spread it:

   ```js
   import { defineConfig } from 'eslint/config';
   import vuoto from 'eslint-plugin-vuoto';

   export default defineConfig([...vuoto.configs.recommended]);
   ```

   `recommended`, `strict`, and `all` turn on the 13 rules as errors. `off` turns them all off. Each rule has the name of what it finds, such as `vuoto/zero-width`, `vuoto/non-breaking-space`, `vuoto/byte-order-mark`, or `vuoto/line-separator`.

3. **Allow intentional characters where they belong,** never everywhere. Every rule takes `skipComments`, `skipStrings`, `skipTemplates`, and `skipJSXText`, all `false` by default. Add an override after the preset, limited to the files that need it:

   ```js
   {
     files: ['src/locales/**/*.ts'],
     rules: {
       'vuoto/non-breaking-space': ['error', { skipStrings: true, skipTemplates: true }],
     },
   },
   ```

   To turn a rule off for test data, set it to `'off'` for that folder only.

4. **Fix the existing files and review the result:**

   ```bash
   pnpm exec eslint --fix .
   git diff
   ```

   Every rule can fix what it finds: it removes zero-width characters and the BOM, and replaces irregular spaces with a space and separators with newlines.

5. **For other files,** such as Markdown, JSON, and YAML, use the vuoto CLI with the `normalize-whitespace` skill.

## Verification

```bash
pnpm exec eslint --print-config src/index.ts | grep -c '"vuoto/'
pnpm exec eslint .
```

The first command counts the vuoto rules for that file: 13 with a preset. The second reports no `vuoto/*` error.
