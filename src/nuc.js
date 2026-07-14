const fs = require("node:fs");
const path = require("node:path");

const REQUIRED_SECTIONS = [
  "Objective",
  "Current Goal",
  "Success Criteria",
  "Non-Goals",
  "Constraints",
  "Project Context",
  "Operating Rules",
  "Agent Instructions",
  "Open Questions",
  "Decision Log"
];

const PLACEHOLDER_PATTERNS = [
  /^\s*$/,
  /^\s*TBD\.?\s*$/i,
  /^\s*TODO\.?\s*$/i,
  /^\s*None yet\.?\s*$/i,
  /^\s*Write .+\.\s*$/i,
  /^\s*Add .+\.\s*$/i,
  /^\s*Describe .+\.\s*$/i
];

function usage() {
  return [
    "Usage:",
    "  nuc init [path] [--force]",
    "  nuc check [path]",
    "",
    "Commands:",
    "  init   Create a NUC.md template in the target directory.",
    "  check  Validate the target directory's NUC.md structure.",
    ""
  ].join("\n");
}

function parseArgs(args) {
  const options = { force: false, targetDir: process.cwd() };

  for (const arg of args) {
    if (arg === "--force") {
      options.force = true;
    } else {
      options.targetDir = path.resolve(arg);
    }
  }

  return options;
}

function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

function template(projectName = "Project") {
  const date = todayIsoDate();

  return `---
nuc_version: 1
project: ${projectName}
status: active
owner: TBD
updated: ${date}
---

# NUC.md

The nucleus of this project: the compact source of truth that keeps humans, admins, developers, and agents aligned.

## Objective

Describe what this project exists to accomplish.

## Current Goal

TBD

## Success Criteria

TBD

## Non-Goals

- TBD

## Constraints

- TBD

## Project Context

Add the important architecture notes, repo conventions, links, and operational facts contributors need before acting.

## Operating Rules

- Read this file before doing meaningful work.
- Keep changes aligned with the current goal.
- Update this file when project direction changes.

## Agent Instructions

- Read this file before taking action.
- Prefer work that directly supports the current goal.
- Avoid expanding scope beyond the non-goals.
- Record meaningful implementation choices in the decision log.
- Add unresolved ambiguity to open questions.

## Open Questions

- TBD

## Decision Log

- ${date}: Created NUC.md.
`;
}

function initNuc(args = []) {
  const options = parseArgs(args);
  fs.mkdirSync(options.targetDir, { recursive: true });

  const filePath = path.join(options.targetDir, "NUC.md");
  if (fs.existsSync(filePath) && !options.force) {
    throw new Error(`NUC.md already exists at ${filePath}. Use --force to replace it.`);
  }

  const projectName = path.basename(options.targetDir);
  fs.writeFileSync(filePath, template(projectName), "utf8");

  return { filePath, message: `Created ${filePath}` };
}

function extractSections(markdown) {
  const sections = new Map();
  const headingPattern = /^##\s+(.+?)\s*$/gm;
  const headings = [];
  let match;

  while ((match = headingPattern.exec(markdown)) !== null) {
    headings.push({
      title: match[1].trim(),
      contentStart: headingPattern.lastIndex,
      headingStart: match.index
    });
  }

  for (let index = 0; index < headings.length; index += 1) {
    const current = headings[index];
    const next = headings[index + 1];
    const contentEnd = next ? next.headingStart : markdown.length;
    sections.set(current.title, markdown.slice(current.contentStart, contentEnd).trim());
  }

  return sections;
}

function isPlaceholder(content) {
  const normalized = content
    .split("\n")
    .map((line) => line.replace(/^[-*]\s+/, "").trim())
    .filter(Boolean)
    .join("\n");

  return PLACEHOLDER_PATTERNS.some((pattern) => pattern.test(normalized));
}

function validateNuc(markdown) {
  const messages = [];
  const sections = extractSections(markdown);

  for (const section of REQUIRED_SECTIONS) {
    if (!sections.has(section)) {
      messages.push(`Missing section: ${section}`);
    }
  }

  for (const section of ["Current Goal", "Success Criteria"]) {
    if (sections.has(section) && isPlaceholder(sections.get(section))) {
      messages.push(`Section needs real content: ${section}`);
    }
  }

  return {
    ok: messages.length === 0,
    messages
  };
}

function checkNuc(args = []) {
  const options = parseArgs(args);
  const filePath = path.join(options.targetDir, "NUC.md");

  if (!fs.existsSync(filePath)) {
    return {
      ok: false,
      messages: [`Missing NUC.md at ${filePath}. Run nuc init first.`]
    };
  }

  const markdown = fs.readFileSync(filePath, "utf8");
  const result = validateNuc(markdown);

  if (result.ok) {
    return {
      ok: true,
      messages: [`NUC.md looks good: ${filePath}`]
    };
  }

  return {
    ok: false,
    messages: [`NUC.md needs attention: ${filePath}`, ...result.messages]
  };
}

module.exports = {
  REQUIRED_SECTIONS,
  checkNuc,
  extractSections,
  initNuc,
  template,
  usage,
  validateNuc
};

