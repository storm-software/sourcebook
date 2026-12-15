# OpenAPI and Swagger fields

Match `{id}`, `:id`, and framework path syntax to the spec template. Document an operation only when that method and path match code or a doc.

On a `$ref`, OpenAPI 3.0 and Swagger 2.0 ignore sibling fields: describe the target. OpenAPI 3.1 and later allow `summary` and `description` beside `$ref`, and those override the target for that use. Use a sibling only when this use differs from the shared component.

Set fields only when that spec version defines them:

| Location | You may set | Only on |
| --- | --- | --- |
| `info` | `description` | `summary` on OpenAPI 3.1+ |
| root `tags` | `description` | `summary`, `parent`, and `kind` on OpenAPI 3.2+ |
| path item, operation, callback, webhook | `summary`, `description`, `tags`, `externalDocs` | path-item prose and callbacks on OpenAPI 3+; webhooks on 3.1+. Swagger 2 operations still have `summary`, `description`, `tags`, and `externalDocs` |
| parameter, header, request body, response, link, example, server, server variable, security scheme | `description` (example objects also have `summary`) | — |
| schema | `title`, `description` | — |

Set `externalDocs.url` only when that URL is already in the workspace. Set `info` contact, license, and terms of service only when the workspace states them. Replace a placeholder `info.title` or schema `title` only when the workspace has the real name.

Tags name a resource or module the code already uses. Reuse tag strings already in the spec. Add a root `tags` entry, with a description, for a tag you add that has none. Do not add a tag per operation, rename a tag, or remove one. Set `parent` and `kind` only when the workspace already groups tags that way.

Put examples only in the example field the file already uses (`example` or `examples`).

Set `deprecated: true` on an operation, parameter, header, or schema only with the evidence that [the skill](../SKILL.md) requires.

`operationId` is part of the contract. Do not add or change it.

`OpenAPIDocs` reads OpenAPI 3.x only. A Swagger 2.0 spec still gets its prose, but `sourcebook-docs` documents it in Markdown.
