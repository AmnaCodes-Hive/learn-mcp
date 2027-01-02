import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

// The "factory": it builds a brand new MCP server for every request,
// so one person's request can never leak into another person's.
function createServer(): McpServer {
	const server = new McpServer({ name: "learn-mcp-step-01", version: "1.0.0" });

	server.registerTool(
		"greet",
		{
			title: "Greet someone",
			// The model reads this description to decide when to use the tool.
			description: "Return a friendly greeting for one person. Use it when the user asks to greet or say hello to someone by name.",
			inputSchema: z.object({
				name: z.string().trim().min(1).max(100).describe("The person's name, for example Ayesha"),
			}),
			outputSchema: z.object({ greeting: z.string() }),
			annotations: { readOnlyHint: true, openWorldHint: false },
		},
		async ({ name }) => {
			const greeting = `Hello, ${name}! Welcome to Stockroom.`;
			return {
				content: [{ type: "text", text: greeting }],
				structuredContent: { greeting },
			};
		},
	);

	server.registerTool(
		"get_time",
		{
			title: "Get the current time",
			description: "Return the current date and time in one timezone. Use it when the user asks what time or date it is now, in a place or in general.",
			inputSchema: z.object({
				timezone: z
					.string()
					.trim()
					.min(1)
					.max(64)
					.optional()
					.describe("IANA timezone name, for example Asia/Karachi. Uses UTC if left out."),
			}),
			outputSchema: z.object({ timezone: z.string(), time: z.string() }),
			annotations: { readOnlyHint: true, openWorldHint: false },
		},
		async ({ timezone = "UTC" }) => {
			try {
				const time = new Intl.DateTimeFormat("en-GB", {
					dateStyle: "full",
					timeStyle: "long",
					timeZone: timezone,
				}).format(new Date());
				return {
					content: [{ type: "text", text: `The time in ${timezone} is ${time}.` }],
					structuredContent: { timezone, time },
				};
			} catch (error) {
				// Intl throws a RangeError for a timezone it doesn't know. Anything else is a real bug.
				if (!(error instanceof RangeError)) throw error;
				// Say how to fix it, so the model can correct itself and try again.
				return {
					isError: true,
					content: [
						{
							type: "text",
							text: `"${timezone}" is not a timezone I know. Use an IANA name such as Asia/Karachi or Europe/London, or leave it out for UTC.`,
						},
					],
				};
			}
		},
	);

	return server;
}

// Created once, when the Worker starts. It holds no request data.
// It answers at /mcp by default.
const handler = createMcpHandler(createServer);

export default {
	fetch(request, env, ctx) {
		return handler(request, env, ctx);
	},
} satisfies ExportedHandler;
