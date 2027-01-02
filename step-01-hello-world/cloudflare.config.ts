import { defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		// Each step deploys as its own Worker, so earlier steps stay live.
		name: "learn-mcp-step-01",
		// Fixes which version of the Workers runtime we get. This is the newest date our installed tools support.
		compatibilityDate: "2026-12-31",
		entrypoint,
		observability: { enabled: true, logs: { enabled: true } },
	},
});
