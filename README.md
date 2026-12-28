# Upwind Cloud plugin

Connects coding agents to [Upwind Cloud](https://console.upwind.cloud): the Upwind MCP server, plus a
skill that teaches the agent how to set up, deploy and troubleshoot services.

You sign in with your Upwind account in the browser. There is no API key. You choose there
whether the agent may change services, and whether it may deploy, start and stop them.

## Install

**Claude Code**

```sh
claude plugin marketplace add sonyynosification/upwind-cloud-plugin
claude plugin install upwind-cloud@upwind-cloud
```

Then run `/mcp` in Claude Code, pick **upwind** and sign in.

**Antigravity**

```sh
agy plugin install https://github.com/sonyynosification/upwind-cloud-plugin
```

Then run `/mcp`, pick **upwind** and choose **Authenticate**.

**Other agents**: these commands add the MCP server without the skill.

```sh
# OpenCode
opencode mcp add upwind --url https://processor.upwind.cloud/mcp
opencode mcp auth upwind

# Pi
pi mcp add upwind --url https://processor.upwind.cloud/mcp
pi mcp login upwind

# Codex
codex mcp add upwind --url https://processor.upwind.cloud/mcp
codex mcp login upwind
```

For Cursor, add this to `~/.cursor/mcp.json`:

```json
{ "mcpServers": { "upwind": { "url": "https://processor.upwind.cloud/mcp" } } }
```

To add the skill to one of these, copy `skills/upwind` into the agent's skills folder.

## Changing the plugin

The JSON manifests are generated. Edit `scripts/build.mjs`, run `node scripts/build.mjs`, and raise
`version` there with every release.

## License

[MIT](LICENSE)
