https://learn-mcp-step-01.qurat-mcp-2026.workers.dev/mcp

# Step 01: Hello World MCP Server

A minimal remote MCP server on Cloudflare Workers with two tools: `greet` and `get_time`.

## How to run locally
1. `npm install`
2. `npm run dev` (server runs at http://127.0.0.1:8787/mcp)
3. In another terminal: `npx @modelcontextprotocol/inspector`, add a Streamable HTTP server with the URL above, connect and call the tools.

## How to test
- `npm run typecheck` runs `wrangler types` and `tsc`.
- Tested with the MCP Inspector locally: `greet` works.

## How to deploy
1. `npx wrangler login`
2. `npm run deploy`

## Design notes
- `createServer()` builds a new McpServer on every request, so the server keeps no state between requests.
- Inputs are validated with zod.
- `get_time` returns an error message for an unknown timezone instead of crashing.

## Status
- Deployed and reachable (browser shows a JSON-RPC "Method not allowed" for GET, which is expected).
- Works in Claude (custom connector, no sign-in): `greet` called successfully, see claude.png.
- Works in ChatGPT (custom MCP server, no authentication): `greet` called successfully, see chatgpt.png.
- Not done yet: Vitest concurrency test (build instruction 5).