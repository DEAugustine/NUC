# NUC

NUC is a tiny project convention: a `NUC.md` file at the root of a project that acts as its nucleus.

It keeps humans, admins, developers, and agents aligned on the project's objective, current goal, constraints, and decisions without requiring a larger process or platform.

Package: [@deaugustine/nuc](https://www.npmjs.com/package/@deaugustine/nuc)

## Why It Exists

Projects drift when context is scattered across tickets, chat threads, old docs, and memory. `NUC.md` gives every contributor one compact place to start.

Use it to answer:

- What are we trying to accomplish?
- What is the current goal?
- What does done mean?
- What is intentionally out of scope?
- What should agents read before acting?
- What decisions changed the direction of the work?

## Quick Start

Create a `NUC.md` file in the current directory:

```sh
npx @deaugustine/nuc init
```

Check that the file has the expected structure:

```sh
npx @deaugustine/nuc check
```

During local development in this repo:

```sh
npm test
node bin/nuc.js init /path/to/project
node bin/nuc.js check /path/to/project
```

See [examples/basic/NUC.md](examples/basic/NUC.md) for a filled-out example.

## The Contract

Every project using NUC should treat `NUC.md` as the required starting context.

- Read it before doing meaningful work.
- Keep `Current Goal` active and specific.
- Keep `Success Criteria` concrete enough to verify.
- Put tempting-but-wrong work in `Non-Goals`.
- Record meaningful direction changes in `Decision Log`.
- Make agent rules explicit in `Agent Instructions`.

## Required Sections

The default NUC template includes:

- `Objective`
- `Current Goal`
- `Success Criteria`
- `Non-Goals`
- `Constraints`
- `Project Context`
- `Operating Rules`
- `Agent Instructions`
- `Open Questions`
- `Decision Log`

The checker requires these sections and verifies that `Current Goal` and `Success Criteria` are filled with real content.

## License

The NUC CLI and source code are licensed under the MIT License.

`NUC.md` files generated from this tool or copied from the template belong to the projects that use them. You may use, modify, and distribute generated `NUC.md` files without attribution to this project.
