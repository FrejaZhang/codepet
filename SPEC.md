# Spec: Pet Panel Extension

## Goal

Create a cross-platform VS Code extension that adds a bottom panel view showing a left-aligned pet. The extension should work offline, and use Python where practical (asset generation or tooling), while keeping the extension itself compatible with the VS Code runtime.

## In Scope (MVP)

- A new panel view container titled "Pet" with a single view.
- A webview that renders a left-aligned pet image.
- A Python script that can generate or overwrite the pet SVG asset.
- Documentation that links between `README.md`, `WORKFLOW.md`, and `AGENTS.md`.

## Out of Scope (MVP)

- Complex animation loops or interactive pets.
- Downloading assets over the network at runtime.
- Marketplace publishing flow.

## Technical Notes

- Extension host code is TypeScript (`src/extension.ts`).
- Assets are stored in `media/` and loaded via `asWebviewUri`.
- Python is optional at runtime; the extension should still work if the script is not executed.

## Acceptance Criteria

- Opening the bottom panel shows the pet view.
- The pet image is left-aligned and visible without network access.
- Docs reference each other and describe the workflow.

## Related Docs

- `README.md`
- `WORKFLOW.md`
- `AGENTS.md`
