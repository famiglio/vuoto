# Configuring Commitlint: local differences

## No pull request title check in CI

The repository has no CI workflow yet, so nothing checks the pull request titles, which become the commit messages on `main`.

**Reason:** CI is not set up yet. Until it is, check a title with:

```bash
printf '%s\n' 'docs: add the readme' | pnpm exec commitlint
```

Remove this difference when a `check-pr-title.yml` workflow exists.
