---
nuc_version: 1
project: NUC
status: active
owner: Dom
updated: 2026-07-14
---

# NUC.md

The nucleus of this project: the compact source of truth that keeps humans, admins, developers, and agents aligned.

## Objective

Build a simple, portable project context convention centered on a root-level `NUC.md` file.

The convention should help teams and agents quickly understand what a project is trying to accomplish, what matters now, what is out of scope, and how to make decisions without drifting.

## Current Goal

Use the published `@deaugustine/nuc` package in real projects and collect feedback on whether the template and checker keep teams aligned without adding process overhead.

## Success Criteria

- A project can run `nuc init` to create a useful `NUC.md` template.
- A project can run `nuc check` to verify the required sections exist.
- The checker catches placeholder `Current Goal` and `Success Criteria` content.
- The repository includes tests for the core parser and validator behavior.
- The repository's own `NUC.md` passes `nuc check`.
- The repository includes a changelog, contribution guide, GitHub Actions CI, and a filled-out example.
- The published npm package can be installed and run with `npx @deaugustine/nuc`.

## Non-Goals

- Hosted collaboration, sync, or accounts.
- Replacing full documentation, ticketing systems, or architecture decision records.
- Enforcing one rigid project management methodology.
- Requiring non-Markdown formats for normal human use.

## Constraints

- Keep the file readable as plain Markdown.
- Keep the first CLI dependency-free.
- Prefer a small convention that can spread by copy/paste.
- Do not make the validator so strict that it discourages real-world use.

## Project Context

This repository currently contains a Node.js CLI with no runtime dependencies.

The implementation lives in:

- `bin/nuc.js` for the executable entrypoint.
- `src/nuc.js` for template creation, parsing, and validation.
- `test/nuc.test.js` for Node's built-in test runner coverage.

## Operating Rules

- Treat `NUC.md` as required starting context before changing this project.
- Keep the public convention compact and memorable.
- Prefer practical validation over elaborate schema design.
- Update this file when the active goal or project direction changes.

## Agent Instructions

- Read `NUC.md` before taking action in this repository.
- Align changes to the current goal unless the user explicitly changes direction.
- Avoid adding dependencies without a clear need.
- Preserve the plain Markdown convention as the center of the product.
- Record meaningful direction changes in the decision log.

## Open Questions

- Should the package name remain `nuc` or use a scoped package name before publishing?
- Should future versions support JSON output for agent and CI integrations?
- Should metadata frontmatter remain optional or become part of the formal spec?

## Decision Log

- 2026-07-14: Chose `NUC.md`, short for nucleus, as the project context file name.
- 2026-07-14: Started with a Markdown convention and dependency-free CLI rather than a hosted product.
- 2026-07-14: Chose MIT licensing and clarified that generated `NUC.md` files belong to their projects.
- 2026-07-14: Scoped the npm package as `@deaugustine/nuc` for future publishing.
- 2026-07-14: Published `@deaugustine/nuc@0.1.0` to npm.
