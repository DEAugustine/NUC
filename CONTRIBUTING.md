# Contributing

Thanks for helping improve NUC.

Before making changes, read `NUC.md`. It is the project's working center and should explain the current goal, constraints, and non-goals.

## Development

Run the test suite:

```sh
npm test
```

Run the checker against this repo:

```sh
node bin/nuc.js check
```

## Guidelines

- Keep the core convention simple and readable as plain Markdown.
- Keep the CLI dependency-free unless there is a clear reason to change that.
- Add or update tests for behavior changes.
- Update `NUC.md` when the active project goal changes.
- Update `CHANGELOG.md` for user-facing changes.

