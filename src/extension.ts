import * as path from "path";
import * as fs from "fs";
import * as vscode from "vscode";
import { spawn } from "child_process";

const PET_SVG_NAME = "pet.svg";

export function activate(context: vscode.ExtensionContext) {
  ensurePetAsset(context.extensionPath);

  const provider = new PetViewProvider(context.extensionUri);
  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider("petView", provider)
  );
}

export function deactivate() {
  // no-op
}

class PetViewProvider implements vscode.WebviewViewProvider {
  constructor(private readonly extensionUri: vscode.Uri) {}

  resolveWebviewView(webviewView: vscode.WebviewView): void {
    webviewView.webview.options = {
      enableScripts: false,
      localResourceRoots: [
        vscode.Uri.joinPath(this.extensionUri, "media")
      ]
    };

    const petUri = webviewView.webview.asWebviewUri(
      vscode.Uri.joinPath(this.extensionUri, "media", PET_SVG_NAME)
    );

    webviewView.webview.html = getWebviewHtml(petUri.toString());
  }
}

function getWebviewHtml(petUri: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pet</title>
  <style>
    :root {
      --panel-bg: rgba(20, 20, 20, 0.06);
      --pet-size: 96px;
    }
    body {
      margin: 0;
      padding: 12px;
      font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
      background: var(--panel-bg);
    }
    .wrap {
      display: flex;
      align-items: flex-end;
      justify-content: flex-start;
      height: 100vh;
    }
    img {
      width: var(--pet-size);
      height: var(--pet-size);
      image-rendering: pixelated;
    }
    .caption {
      margin-left: 10px;
      font-size: 12px;
      opacity: 0.7;
    }
  </style>
</head>
<body>
  <div class="wrap">
    <img src="${petUri}" alt="Left pet" />
    <div class="caption">Pet is chilling on the left.</div>
  </div>
</body>
</html>`;
}

function ensurePetAsset(extensionPath: string): void {
  const mediaDir = path.join(extensionPath, "media");
  const petPath = path.join(mediaDir, PET_SVG_NAME);

  if (fs.existsSync(petPath)) {
    return;
  }

  fs.mkdirSync(mediaDir, { recursive: true });
  const scriptPath = path.join(extensionPath, "scripts", "generate_pet.py");

  runPythonScript(scriptPath, petPath);
}

function runPythonScript(scriptPath: string, outputPath: string): void {
  const candidates = ["python", "python3"];

  for (const cmd of candidates) {
    try {
      const child = spawn(cmd, [scriptPath, outputPath], { stdio: "ignore" });
      child.on("error", () => {
        // ignore and try the next candidate
      });
      child.on("exit", (code) => {
        if (code === 0) {
          return;
        }
      });
      return;
    } catch {
      // try next candidate
    }
  }
}
