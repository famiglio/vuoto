/**
 * @file ESLint configuration of the repository.
 */

import { defineConfig } from 'eslint/config';
import famiglio from '@famiglio/eslint-plugin';

/**
 * The recommended rules of `@famiglio/eslint-plugin`, for every file of the
 * repository. A package configuration replaces this one.
 */
export default defineConfig([famiglio.configs.recommended]);
