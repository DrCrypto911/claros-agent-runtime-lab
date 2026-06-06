# Agent Runtime Lab

Public-safe patterns for building practical AI-agent infrastructure: capability audits, handoff reports, and runtime readiness checks.

This repo intentionally contains only generic examples and test fixtures. It is a clean public demonstration of the operating style: verify what exists, separate functional from blocked, and turn agent ideas into repeatable checks.

## What this demonstrates

- A tiny Node CLI for evaluating agent-system capabilities.
- A machine-readable JSON capability matrix.
- Markdown reporting for human handoffs.
- Tests and CI so the repo is not just vibes.
- A simple standard: if it has not run, do not call it live.

## Quick start

```bash
npm install
npm test
npm run check
```

Example output:

```bash
node src/cli.js examples/capabilities.json --format markdown
```

## Capability model

Each capability has checks with one of four statuses:

- `pass` — verified functional.
- `fail` — installed or expected, but not working yet.
- `blocked` — external dependency/auth/credits/human action required.
- omitted/empty — unknown.

A capability is only `functional` when every check passes. A system is only `ready` when every capability is functional.

## Why this exists

Most agent demos blur the line between:

1. installed,
2. configured,
3. actually functional,
4. safe to automate.

This repo keeps those separate. It is small on purpose: the useful habit is the audit discipline, not the amount of code.

## Public/private boundary

Safe to publish:

- generic patterns
- toy examples
- public-safe architecture notes
- tests and CI

Never publish:

- `.env` files
- auth tokens
- personal information
- customer or user information
- internal production details
- production gateway configs

## License

MIT
