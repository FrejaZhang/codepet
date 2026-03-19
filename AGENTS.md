# Agent Guide

This repository uses two coordinated agents: a Builder (code generation) and a Reviewer (code review). Each change should follow this loop to keep quality high and decisions traceable.

## Roles

- Builder: implements features, updates docs, and keeps the project runnable.
- Reviewer: inspects changes for bugs, regressions, missing tests, and spec drift.

## Required Workflow

1. Builder reads `SPEC.md` and `WORKFLOW.md` before coding.
2. Builder implements the change and updates `README.md` or `SPEC.md` if behavior changes.
3. Reviewer performs a targeted review using `SPEC.md` as the baseline.
4. Builder addresses review notes or records accepted risks in `WORKFLOW.md`.

## Review Checklist

- Behavior matches `SPEC.md` and user-facing docs.
- Cross-platform assumptions are valid (Windows/macOS/Linux).
- Python usage is optional or clearly documented.
- Webview assets load without network access.
- Commands in `README.md` are accurate.

## Documentation Links

- Project spec: `SPEC.md`
- Workflow doc: `WORKFLOW.md`
- Usage guide: `README.md`
