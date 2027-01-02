import { exports } from "cloudflare:workers";
import { expect, it } from "vitest";

// Sends one real MCP request to our Worker, as Claude or ChatGPT would.
async function callGreet(id: number, name: string): Promise<string> {
	const response = await exports.default.fetch("http://localhost/mcp", {
		method: "POST",
		headers: {
			// Browsers and AI apps send this by themselves; in a test we add it, or the server refuses the request.
			host: "localhost",
			"content-type": "application/json",
			accept: "application/json, text/event-stream",
		},
		body: JSON.stringify({
			jsonrpc: "2.0",
			id,
			method: "tools/call",
			params: { name: "greet", arguments: { name } },
		}),
	});
	expect(response.status).toBe(200);
	return response.text();
}

it("gives each of 20 people at the same time their own greeting", async () => {
	const names = Array.from({ length: 20 }, (_, i) => `Person-${i + 1}-end`);

	// Promise.all starts all 20 requests together, without waiting between them.
	const answers = await Promise.all(names.map((name, i) => callGreet(i + 1, name)));

	answers.forEach((answer, i) => {
		expect(answer).toContain(`Hello, ${names[i]}!`);
		// And nobody else's name is in this answer.
		for (const other of names.filter((name) => name !== names[i])) {
			expect(answer).not.toContain(other);
		}
	});
});
