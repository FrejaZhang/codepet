# Pet Panel (VS Code Extension)

A minimal, cross-platform VS Code extension that adds a bottom panel view showing a left-aligned pet. The pet asset is local and can be regenerated with Python for quick iteration.

## Features

- Bottom panel container named "Pet"
- Webview showing a left-aligned pet image
- Offline-friendly assets in `media/`

## Project Structure

```
src/        # extension host code
media/      # webview assets
scripts/    # python tools
```

## Development

- Install dependencies: `npm install`
- Compile once: `npm run compile`
- Watch mode: `npm run watch`
- Launch for debugging: `F5` in VS Code

## Asset Generation (Python)

Regenerate the pet SVG:

```
python scripts/generate_pet.py media/pet.svg
```

If Python is unavailable, the bundled `media/pet.svg` will still load.

## Docs

- Spec: `SPEC.md`
- Workflow: `WORKFLOW.md`
- Agent process: `AGENTS.md`
