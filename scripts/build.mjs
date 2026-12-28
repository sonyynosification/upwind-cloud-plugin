// Writes every agent's manifest from the values below. Run `node scripts/build.mjs` after a change;
// `--check` only reports files that are out of date.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const name = "upwind-cloud";
const displayName = "Upwind Cloud";
const version = "0.2.0";
const description =
  "Work with your Upwind Cloud projects: set up, deploy, start and stop services, explain failed deploys, and read logs, health and metrics.";
const author = { name: displayName, url: "https://console.upwind.cloud" };
const homepage = "https://console.upwind.cloud";
const repository = "https://github.com/sonyynosification/upwind-cloud-plugin";
const keywords = ["upwind", "cloud", "hosting", "deploy", "logs", "mcp"];

const server = "upwind";
const url = "https://processor.upwind.cloud/mcp";
const auth = "https://authorization.upwind.cloud/oauth2";

const base = { name, version, description, author, homepage, repository, license: "MIT", keywords };
const marketplace = {
  name,
  owner: { name: displayName },
  plugins: [{ name, source: "./", description }],
};

const files = {
  // Claude Code
  ".claude-plugin/plugin.json": base,
  ".claude-plugin/marketplace.json": { ...marketplace, description },
  ".mcp.json": { mcpServers: { [server]: { type: "http", url } } },
  // Cursor (reads mcp.json below)
  ".cursor-plugin/plugin.json": { ...base, logo: "icon.png" },
  ".cursor-plugin/marketplace.json": marketplace,
  // Antigravity
  ".antigravity-plugin/plugin.json": {
    $schema: "https://antigravity.google/schemas/v1/plugin.json",
    ...base,
    displayName,
    logo: "icon.png",
    suggestedPrompts: [
      "Why did my last Upwind deploy fail?",
      "Set up this repository as a service on Upwind",
      "Is any of my Upwind services running out of memory?",
    ],
  },
  "mcp_config.json": { mcpServers: { [server]: { serverUrl: url } } },
  // Portable format (agent-plugins.org), used by Codex
  "plugin.json": { $schema: "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json", ...base },
  "mcp.json": {
    $schema: "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
    mcpServers: {
      [server]: {
        type: "streamable-http",
        url,
        extensions: {
          "com.openai": {
            auth: {
              type: "oauth",
              authorizationUrl: `${auth}/authorize`,
              tokenUrl: `${auth}/token`,
              registrationUrl: `${auth}/register`,
              client: { mode: "dcr" },
            },
          },
        },
      },
    },
  },
};

const root = new URL("../", import.meta.url);
const check = process.argv.includes("--check");
for (const [path, value] of Object.entries(files)) {
  const file = new URL(path, root);
  const text = JSON.stringify(value, null, 2) + "\n";
  if (existsSync(file) && readFileSync(file, "utf8") === text) continue;
  console.log(`${check ? "out of date" : "wrote"}: ${path}`);
  if (check) process.exitCode = 1;
  else writeFileSync(file, text);
}
