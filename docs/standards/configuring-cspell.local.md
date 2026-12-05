# Configuring CSpell: local differences

## The `cspell` catalog key is quoted

`pnpm-workspace.yaml` writes `'cspell': ^10.7.0`, with quotes.

**Reason:** CSpell reads an unquoted `cspell:` as one of its own directives, and `--validate-directives` fails. Keep the quotes when you edit the catalog.
