/**
 * @file czg commit prompt configuration for the vuoto monorepo.
 * Documentation: https://cz-git.qbb.sh/config/
 */

import { definePrompt } from 'czg';
import { config } from '@famiglio/cz-config';

/**
 * The commit prompt of `@famiglio/cz-config`, with the emoji after the type,
 * such as `feat: ✨ add a page`. Run it with `pnpm commit`.
 */
export default definePrompt({
  ...config,
  useEmoji: true,
});
