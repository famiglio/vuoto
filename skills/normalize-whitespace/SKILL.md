---
name: normalize-whitespace
description: Find and fix invisible and irregular Unicode whitespace - zero-width spaces, non-breaking spaces, BOM, line and paragraph separators, form feeds, vertical tabs - in any text file with the vuoto CLI, configure what it ignores in .config/vuoto.yml, and run it in Git hooks and CI. Use when a diff, compiler, parser, or search breaks on characters you cannot see, when text is pasted from a browser, a PDF, or a word processor, or when adding a whitespace check to a project.
license: MIT
compatibility: Requires Node.js and the vuoto package from npm (npx vuoto, or a dev dependency).
metadata:
  author: famiglio
  category: tooling
---

# Normalize Whitespace

Find the invisible and irregular Unicode whitespace in a project, and replace it with plain spaces and newlines, with [vuoto](https://www.npmjs.com/package/vuoto).

## Prerequisites

- Node.js. Run vuoto once with `npx vuoto`, or add it to the project with `pnpm add -D vuoto` (or `npm install --save-dev vuoto`) and run `pnpm exec vuoto`.
- The working tree is committed or stashed, so `git diff` shows exactly what `--fix` changed.

## Procedure

1. **Check first, without changing files:**

   ```bash
   npx vuoto --verbose
   ```

   With no patterns, vuoto checks the current folder, and skips binary files, the built-in ignores, and the patterns of the root `.gitignore`. Pass files or globs to check less: `npx vuoto "src/**/*.ts" "docs/**/*.md"`. `--verbose` prints the line, the column, the code point, and the name of each character. The command exits with code 1 when it finds an issue.

2. **Decide which characters are intentional.** Some files need them, such as translations with `U+00A0` before punctuation, test fixtures, or minified files. Exclude them with `--exclude`, or permanently in the config (step 4). Never fix a file whose characters are its test data.

3. **Fix the rest, then review the diff:**

   ```bash
   npx vuoto --fix
   git diff
   ```

   vuoto removes zero-width characters and the BOM, replaces non-breaking and wide spaces with a space, replaces `U+2028`, form feeds, and vertical tabs with a newline, and `U+2029` with two newlines. Run the project's formatter and tests after the fix.

4. **Keep the exceptions in a config.** `npx vuoto init` writes `.config/vuoto.yml`, and does nothing when a config exists:

   ```yaml
   # yaml-language-server: $schema=../node_modules/vuoto/schemas/vuoto.schema.json
   ignore:
     - '**/fixtures/**'
     - '*.min.js'
   useGitIgnore: true
   ```

   `ignore` adds globs to the built-in ignores and `.gitignore`. vuoto also reads a `vuoto` key in `package.json`, `.vuotorc*`, and `vuoto.config.*`. `--config <path>` loads one file and skips the search.

5. **Check every commit.** With Lefthook, fix the staged files and stage the result:

   ```yaml
   pre-commit:
     commands:
       whitespace:
         glob: '*.{js,ts,jsx,tsx,json,md,yml,yaml}'
         run: pnpm exec vuoto --fix {staged_files}
         stage_fixed: true
   ```

6. **Check every pull request** with a CI step after the install, which fails when an issue is left:

   ```yaml
   - run: pnpm exec vuoto --silent
   ```

7. **For JavaScript and TypeScript in the editor,** add the ESLint rules too, with the `configure-eslint-plugin-vuoto` skill.

## Verification

```bash
npx vuoto
```

It exits with code 0 and reports no issues.
