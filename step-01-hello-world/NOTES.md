# Step 01 notes: Hello World

Live server: https://learn-mcp-step-01.rathorerath69.workers.dev/mcp
Route: Semester edition   
Hours: in class 0hrs · at home 3hrs · total 3hrs

## What I built and how to run it

A small remote MCP server on Cloudflare Workers with two tools: `greet` (a greeting for a name) and `get_time` (the time now in a timezone, UTC if none is given). It has no sign-in yet, and it holds no private data.

Run these inside `step-01-hello-world/`:

- `npm install`: install the packages (once)
- `npm run dev`: run the server on this computer; its address is the one shown in the terminal, plus `/mcp`
- `npm run typecheck`: check the TypeScript
- `npm test`: send 20 `greet` calls at the same time and check that each gets its own answer
- `npm run deploy`: put the server on Cloudflare

Tested in the MCP Inspector, Claude (`claude.png`) and ChatGPT (`chatgpt.png`).

## My decisions

<write here> i choose to keep the name same for cloudfare because it shows my email so it would be reliable

## Practice

Practice:

## Reflection

- What I learned: how and why server handle many request at a time, I learn about client, host, server, tool calling. how agents claude and chatgpt use mcp to get response.  
- What was hard, and how I got past it: hard part was understanding, about client, host, server, tool calling. how agents claude and chatgpt use mcp to get response.   
- What I will learn next on my own: i want to learn more about client, host, server, tool calling. how agents claude and chatgpt use mcp to get response.  
