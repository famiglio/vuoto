# AGENTS.md

Instructions for AI agents that work on this repository, such as Claude Code and GitHub Copilot.

## Start of every session

Before you ask questions or edit files:

1. Read the state:

   ```bash
   git status --short
   git branch --show-current
   gh issue list --state open
   gh pr list --state open
   ```

2. If issues are open, finish them first. A new request waits until every issue of the current plan is closed.
3. For a new request, create one issue for each atomic change, then a branch from an up-to-date `main`, named `<type>/<slug>`.
4. After the first push, open a pull request with `Closes #N` for each issue. After each issue, commit, push, and close the issue.
5. `main` accepts only pull requests, merged with a squash merge.

## Rules

The rules come from [rede](https://github.com/famiglio/rede) 0.3.0. Read the whole rule before you apply it.

- [`rules/accessibility.md`](rules/accessibility.md): build interfaces that meet WCAG 2.2 AA - native elements, keyboard access, visible focus, accessible names, contrast, reduced motion, and target sizes.
- [`rules/api-errors.md`](rules/api-errors.md): return every HTTP API error as RFC 9457 Problem Details with an accurate status code, and never expose internal details.
- [`rules/architecture-decisions.md`](rules/architecture-decisions.md): record hard-to-reverse architecture decisions as numbered MADR files in docs/adr/, and never rewrite an accepted one.
- [`rules/atomic-commits.md`](rules/atomic-commits.md): keep Git commits atomic, stage explicit paths, exclude secrets, protect shared history, and preserve hooks.
- [`rules/commit-messages.md`](rules/commit-messages.md): write commit messages in the Conventional Commits format, following the repository's Commitlint and czg configuration.
- [`rules/file-names.md`](rules/file-names.md): name new files and folders in lowercase kebab-case with lowercase extensions, keep the standard uppercase names, and rename case-only changes in two steps.
- [`rules/github-actions-security.md`](rules/github-actions-security.md): harden GitHub Actions workflows - least-privilege permissions, actions pinned to commit SHAs, no persisted credentials, no untrusted input in scripts, and no pull request code under pull_request_target.
- [`rules/input-validation.md`](rules/input-validation.md): validate untrusted data where it enters the system with strict schemas, limit its size, and block path traversal, injection, and forged webhooks.
- [`rules/issue-workflow.md`](rules/issue-workflow.md): plan each request as atomic GitHub issues, and close all of them before planning the next request, so any agent or person can resume interrupted work.
- [`rules/jsdoc.md`](rules/jsdoc.md): document TypeScript modules and public exports with short JSDoc that does not repeat the types.
- [`rules/jsr.md`](rules/jsr.md): keep TypeScript packages publishable on JSR - explicit types on public exports, no global augmentation, pure ESM, and portable file names.
- [`rules/logging.md`](rules/logging.md): write service logs as one-line JSON with a time, a level, a static message, the service, and a trace ID, and redact secrets and personal data.
- [`rules/pull-requests.md`](rules/pull-requests.md): keep pull requests focused and self-reviewed, report checks truthfully, and review with Conventional Comments that say what blocks the merge.
- [`rules/quality-checks.md`](rules/quality-checks.md): run the project's fixers after editing, and pass its read-only checks before committing or marking a pull request ready.
- [`rules/repository-baseline.md`](rules/repository-baseline.md): keep the repository easy to clone, set up, and understand - baseline files, pinned runtimes, a tidy root, and no committed build output.
- [`rules/runtime-configuration.md`](rules/runtime-configuration.md): keep settings that change between environments outside the code, read and validate them in one module at startup, and never give secrets a default.
- [`rules/script-names.md`](rules/script-names.md): name package.json scripts action:target:modifier, ending in check or fix, keep them sorted, and name files under scripts/ in kebab-case.
- [`rules/secrets.md`](rules/secrets.md): keep secrets out of Git, logs, and browser bundles, keep .env.example up to date, and rotate any secret that leaked.
- [`rules/supply-chain.md`](rules/supply-chain.md): protect dependencies and releases - committed lock files, frozen installs, approved build scripts, a release delay, audits, few dependencies, and provenance.
- [`rules/typescript-errors.md`](rules/typescript-errors.md): handle TypeScript errors explicitly - throw Error objects, narrow unknown catch values, keep the cause, and never swallow errors.
- [`rules/typescript-modules.md`](rules/typescript-modules.md): write TypeScript as ES modules that match the project's compiler options - .js extensions in relative imports, node: built-ins, import type, and explicit types on exports.
- [`rules/versioning.md`](rules/versioning.md): choose SemVer release levels, tag releases safely, and write changelogs for the people who use the package.
- [`rules/workflow-names.md`](rules/workflow-names.md): name each GitHub Actions workflow file after what it does, in kebab-case, starting with a verb.

## Project

- A pnpm monorepo with Turborepo: the packages are in `packages/`. Node.js and pnpm versions are in `.nvmrc` and the `packageManager` field of `package.json`.
- Install the dependencies with `pnpm install`.
- After editing, run `pnpm lint:fix`. Before each commit, run `pnpm lint:check` and `pnpm test`.
- Write commits with `pnpm commit`, or by hand in the format of `commitlint.config.mjs`.
- The documentation is in [`docs/`](docs/README.md), and the standards it applies in [`docs/standards/`](docs/standards/README.md).
