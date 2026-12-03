import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

// Yeh function HAR request pe chalta hai aur naya server banata hai.
function createServer() {
  const server = new McpServer({
    name: "learn-mcp-step-01",
    version: "1.0.0",
  });

  server.registerTool(
    "greet",
    {
      description: "Greet a person by name with a friendly message.",
      inputSchema: z.object({
        name: z.string().min(1).describe("The name of the person to greet"),
      }),
    },
    async ({ name }) => ({
      content: [{ type: "text", text: `Hello, ${name}! Welcome to Stockroom.` }],
    }),
  );

  server.registerTool(
    "get_time",
    {
      description:
        "Get the current date and time, optionally in an IANA timezone such as Asia/Karachi.",
      inputSchema: z.object({
        timezone: z
          .string()
          .optional()
          .describe("IANA timezone, for example Asia/Karachi. Defaults to UTC."),
      }),
    },
    async ({ timezone }) => {
      try {
        const tz = timezone ?? "UTC";
        const time = new Intl.DateTimeFormat("en-GB", {
          dateStyle: "full",
          timeStyle: "long",
          timeZone: tz,
        }).format(new Date());
        return { content: [{ type: "text", text: `${time} (${tz})` }] };
      } catch {
        return {
          isError: true,
          content: [{ type: "text", text: `Unknown timezone: ${timezone}` }],
        };
      }
    },
  );

  return server;
}

// Handler ek baar banta hai, lekin har request pe createServer chalata hai.
const handler = createMcpHandler(createServer);

export default {
  fetch(request, env, ctx) {
    return handler(request, env, ctx);
  },
} satisfies ExportedHandler;