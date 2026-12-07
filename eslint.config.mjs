/**
 * @file ESLint configuration of the repository.
 */

import { defineConfig, globalIgnores } from 'eslint/config';
import famiglio from '@famiglio/eslint-plugin';

/**
 * The recommended rules of `@famiglio/eslint-plugin`, for every file of the
 * repository. A package configuration replaces this one. The standards in
 * `docs/standards/`, the rules in `rules/`, and the GitHub Copilot files in
 * `.github/instructions/` are copied from rede, so ESLint does not check them.
 */
export default defineConfig([
  globalIgnores(['docs/standards/', 'rules/', '.github/instructions/']),
  famiglio.configs.recommended,
]);
