# MCP tool fields

A model reads a tool's `description` and argument descriptions to decide when to call it and with what. Ground each one in the tool's handler and tests.

## Where the fields live

| Source | Tool description | Argument descriptions |
| --- | --- | --- |
| TypeScript SDK `server.registerTool(name, config, handler)` | `title` and `description` in `config` | `.describe("…")` on each Zod field in `inputSchema` and `outputSchema` |
| TypeScript SDK `server.tool(name, description?, schema?, annotations?, handler)` | the `description` argument | `.describe("…")` on each Zod field |
| A `tools/list` request handler or a static tool list | `title` and `description` on each tool object | `description` in the JSON Schema of `inputSchema` and `outputSchema` |
| Python FastMCP `@mcp.tool` | `description=` in the decorator, or the function docstring | `Annotated[T, Field(description="…")]`, or the docstring argument section when the project already uses one |
| A committed `tools/list` snapshot | Edit the source it was captured from, and report the snapshot when it is stale | Same |

Prompts and resources take `title` and `description` the same way. Document them when the server defines them.

## What to write

- **`description`:** what the tool does, when to choose it over a similar tool on the same server, what it returns, and its side effects, limits, and errors as the handler shows them. Use plain sentences. Do not tell the model to always or never call a tool, and do not add instructions unrelated to the tool.
- **`title`:** a short readable name, when the tool has none. Do not change `name`.
- **Argument descriptions:** what the value means, its format or unit, and how it changes the result, when the schema does not already say it.
- **Output schema descriptions:** what each field of `structuredContent` holds.

## Annotations

Add an annotation hint only when the handler confirms it, and do not change one without the same evidence:

| Hint | Set when |
| --- | --- |
| `readOnlyHint: true` | The handler does not change state. |
| `destructiveHint: false` | The handler changes state but only adds to it. This hint only matters when `readOnlyHint` is false. |
| `idempotentHint: true` | Calling it again with the same arguments has no further effect. |
| `openWorldHint: false` | The handler touches only a closed set of data, such as a local store, and no external service. |

`annotations.title` follows the `title` rules.

## Contract

Do not change a tool `name`, argument names, types, enums, defaults, required flags, the output schema shape, or the handler.

`ModelContextProtocolDocs` reads the `tools/list` result and the server's Streamable HTTP URL. `sourcebook-docs` uses a snapshot or plain JSON Schemas from the workspace.
