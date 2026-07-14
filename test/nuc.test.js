const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { REQUIRED_SECTIONS, checkNuc, initNuc, validateNuc } = require("../src/nuc");

function withTempDir(callback) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "nuc-test-"));
  try {
    callback(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test("init creates a NUC.md template", () => {
  withTempDir((dir) => {
    const result = initNuc([dir]);
    const filePath = path.join(dir, "NUC.md");

    assert.equal(result.filePath, filePath);
    assert.equal(fs.existsSync(filePath), true);

    const markdown = fs.readFileSync(filePath, "utf8");
    for (const section of REQUIRED_SECTIONS) {
      assert.match(markdown, new RegExp(`^## ${section}$`, "m"));
    }
  });
});

test("check reports placeholder goal and success criteria", () => {
  withTempDir((dir) => {
    initNuc([dir]);
    const result = checkNuc([dir]);

    assert.equal(result.ok, false);
    assert.deepEqual(result.messages.slice(1), [
      "Section needs real content: Current Goal",
      "Section needs real content: Success Criteria"
    ]);
  });
});

test("validate accepts a completed NUC.md", () => {
  const markdown = `# NUC.md

## Objective

Build a shared project context convention.

## Current Goal

Ship the first CLI and template.

## Success Criteria

- Developers can run init and check.
- Agents can identify the active project goal.

## Non-Goals

- Hosted sync.

## Constraints

- No runtime dependencies.

## Project Context

This is a Node.js CLI.

## Operating Rules

- Keep the file short.

## Agent Instructions

- Read NUC.md first.

## Open Questions

- Should metadata be required?

## Decision Log

- 2026-07-14: Created the first implementation.
`;

  assert.deepEqual(validateNuc(markdown), { ok: true, messages: [] });
});

test("validate reports missing required sections", () => {
  const result = validateNuc(`# NUC.md

## Objective

Build something useful.
`);

  assert.equal(result.ok, false);
  assert.equal(result.messages.includes("Missing section: Current Goal"), true);
  assert.equal(result.messages.includes("Missing section: Decision Log"), true);
});

