---
name: sourcebook-schema
description: Use when adding or updating the summaries, descriptions, tags, and other documentation fields of existing API definitions from what the workspace implements. Covers OpenAPI and Swagger specifications, AsyncAPI documents, GraphQL schemas (SDL or code-first), and Model Context Protocol (MCP) tool definitions. Use when the user asks to document an API spec, fill in operation or channel descriptions, describe GraphQL types and fields, or improve MCP tool and argument descriptions. Not for changing paths, channels, types, tool names, schemas, or security, or for generating a new definition.
argument-hint: "[definition file or directory]"
license: Apache-2.0
metadata:
  author: storm-software
  version: "1.1.0"
---

# Sourcebook API definitions

Fill in the documentation fields of API definitions that are already in the workspace. The wording comes from the implementation and the docs that describe it. This skill owns that prose. `sourcebook-docs` renders these fields on API reference pages with `OpenAPIDocs`, `AsyncAPIDocs`, `GraphQLDocs`, and `ModelContextProtocolDocs` from `@sourcebook/ui`, which show descriptions as Markdown. Use `sourcebook-readme` for a README. Do not require `sourcebook.config.*`.

1. **Choose the definitions.** If the user names a file or directory, use only those. Otherwise find every maintained definition in the workspace with the table below. Skip `node_modules`, `dist`, `build`, `out`, `coverage`, `vendor`, `.git`, and other dependency or build output. Follow `$ref` targets and imported schema files inside the workspace and document those files too. Do not edit a remote ref. If none exist, say so and stop. Do not create a definition.

   | Format | How to find it | Fields |
   | --- | --- | --- |
   | OpenAPI or Swagger | A YAML or JSON document whose root has `openapi` (3.x) or `swagger` (`2.0`), including files named `openapi` or `swagger`. | [openapi.md](references/openapi.md) |
   | AsyncAPI | A YAML or JSON document whose root has `asyncapi` (2.x or 3.x). | [asyncapi.md](references/asyncapi.md) |
   | GraphQL | Schema SDL in `*.graphql`, `*.graphqls`, or `*.gql` files or in `gql`/`graphql` template literals, and code-first schemas (`GraphQLObjectType`, Pothos, Nexus, TypeGraphQL, NestJS, Strawberry, Graphene). Skip client operation documents (`query`, `mutation`, `fragment`). | [graphql.md](references/graphql.md) |
   | MCP tools | Code that registers server tools: `registerTool` or `tool` on an `McpServer`, a `tools/list` request handler, `@mcp.tool` in FastMCP, or a committed `tools/list` snapshot. Client configs such as `.mcp.json` are not tool definitions. | [mcp.md](references/mcp.md) |

   Read only the references for the formats you found.

2. **Skip generated copies.** Do not hand-edit a definition under a generated path, one whose header says it is generated or not to be edited, or one a script emits. Put the prose in the source the generator reads: the hand-written spec, or the annotation, decorator, resolver option, or schema `description` that the tool copies. If you cannot find that source, report the generated file and leave it.

3. **Ground each definition in its own project.** Read the definition before editing. Prefer the package that contains it, then libraries that package imports, then docs that name that API: handlers, resolvers, consumers and producers, comments, request and response types, validators, tests, fixtures, READMEs, and ADRs. Document an item only when code or a doc implements it. If nothing in the workspace corresponds to the definition, stop and say so. Do not borrow another service's behavior, and do not turn an unmodified sample (such as Swagger Petstore or a starter schema in a different product) into this API.

4. **Edit documentation fields in place.** Change a field only when it is missing, a placeholder, or contradicted by the code. Placeholders include empty text, TODO, TBD, FIXME, lorem ipsum, and a description that only repeats the name. Keep accurate text, including its vocabulary. Preserve format, comments, key and declaration order, `$ref`s, and extensions. Do not re-serialize or reformat the file. Do not change the format version.

   Write a summary or title as one plain-text line in the file's existing voice. Write a description in CommonMark, only for what the name, summary, and schema do not already say: side effects, idempotency, units, limits, auth the definition already requires, and errors it already lists. Keep it caller-facing. Name internal symbols only when the definition is marked internal. Use short sentences and the same term the code and the definition already use for each concept.

   Examples come only from a fixture, test, or doc. Do not invent payloads. Mark an item deprecated only when the code or an existing doc does, and do not clear a deprecation without the same kind of evidence.

5. **Leave the contract alone.** Do not add, remove, or rename what callers depend on: paths, channels, operations, messages, types, fields, arguments, tools, parameters, schemas, status codes, required flags, defaults, security, and server URLs. If the code disagrees with the definition, correct the prose of fields that already exist and list the contract gap in the report. Do not "fix" it inside the definition.

6. **Report** each definition you changed and each generated file you left. For each change, say whether the field was added or corrected, and name the file that supports the wording. List items you skipped because nothing in the workspace explains them, plus any contract gap you did not edit.

When a YAML and a JSON document describe the same API, update the one the project authors by hand (the one a script reads, or the one with comments). Leave the generated twin. If both are hand-written, update the one the user named. If they named neither, update both only where each has its own prose, and say that they can drift.
