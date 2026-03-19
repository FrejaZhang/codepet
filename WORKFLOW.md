# Workflow Guide

This document defines how the project is built, documented, and reviewed. It links to the spec and agent instructions to keep the process consistent.

## Daily Development Loop

1. Read `SPEC.md` for current scope.
2. Implement changes in small steps.
3. Update docs if behavior or commands change.
4. Run validation commands.
5. Request a review per `AGENTS.md`.

## Build and Run

- Install dependencies: `npm install`
- Compile once: `npm run compile`
- Watch mode: `npm run watch`
- Debug in VS Code: press `F5` (Extension Development Host)

## Asset Generation

- Pet SVG can be generated with Python:
  `python scripts/generate_pet.py media/pet.svg`
- Keep generated assets in `media/` and ensure they load offline.

## Documentation Updates

- Update `README.md` when commands, behavior, or UI change.
- Update `SPEC.md` when scope or acceptance criteria change.
- Update `AGENTS.md` when the workflow or review roles change.

## Related Docs

- `SPEC.md`
- `README.md`
- `AGENTS.md`
