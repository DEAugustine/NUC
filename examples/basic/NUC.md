---
nuc_version: 1
project: Example Task Board
status: active
owner: Product Team
updated: 2026-07-14
---

# NUC.md

The nucleus of this project: the compact source of truth that keeps humans, admins, developers, and agents aligned.

## Objective

Build a lightweight internal task board that helps a small operations team see active work, owners, blockers, and due dates in one place.

## Current Goal

Ship a private beta that supports creating tasks, assigning owners, changing status, and filtering by blocker state.

## Success Criteria

- Team members can create, edit, and archive tasks.
- Each task has an owner, status, due date, and blocker flag.
- The default view makes blocked work visible without extra clicks.
- Admins can export the current task list as CSV.
- Private beta users can complete their daily planning workflow without using a spreadsheet.

## Non-Goals

- Public signup or billing.
- Mobile app store release.
- Complex automation rules.
- Replacing long-form project documentation.

## Constraints

- Must use the existing company SSO provider.
- Must be usable on laptop and tablet screens.
- Must not expose customer data in logs or exports.
- Private beta should stay under two weeks of engineering effort.

## Project Context

The first version is a single-page web app backed by the existing internal API.

Important conventions:

- Use the existing design system components.
- Prefer server-side authorization checks.
- Keep exports small enough to generate synchronously.

## Operating Rules

- Read this file before changing scope.
- Optimize for the private beta workflow.
- Put new scope requests in open questions before implementing them.
- Update the decision log when product direction changes.

## Agent Instructions

- Read `NUC.md` before editing code or proposing plans.
- Keep work aligned to the current goal.
- Do not add public auth, billing, or mobile-only features.
- Prefer existing project conventions over new abstractions.
- Add open questions when requirements are ambiguous.

## Open Questions

- Should archived tasks be restorable by admins only or by all task owners?
- What fields are required in the first CSV export?

## Decision Log

- 2026-07-14: Chose private beta scope before public launch.
- 2026-07-14: Made blocked work a first-class filter for the first version.
