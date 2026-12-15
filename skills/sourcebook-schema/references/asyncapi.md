# AsyncAPI fields

Ground each channel and operation in the code that publishes or consumes it: producers, consumers, handlers, broker topic or queue names, and message types. Match the channel `address` (3.x) or channel key (2.x) to the topic, queue, or path in the code, including parameter syntax such as `{userId}`.

An AsyncAPI Reference Object ignores sibling fields: describe the target, not the `$ref`.

## AsyncAPI 3.x

| Location | You may set |
| --- | --- |
| `info` | `description`, and `contact`, `license`, and `termsOfService` only when the workspace states them |
| `info.tags`, operation, channel, message, and server `tags` | `description` of a tag. Follow the tag rules below |
| server | `title`, `summary`, `description` |
| server variable | `description` |
| channel | `title`, `summary`, `description` |
| channel parameter | `description` |
| operation | `title`, `summary`, `description` |
| message | `title`, `summary`, `description` |
| message example | `name`, `summary` |
| correlation ID | `description` |
| schema | `title`, `description` |
| security scheme | `description` |
| any object with `externalDocs` | `externalDocs.description`, and `externalDocs.url` only when that URL is in the workspace |

Write an operation `summary` from the application's point of view: `action: send` means the application publishes, and `receive` means it consumes. Say what triggers a send and what a receiver must do with the message, when the code shows it.

## AsyncAPI 2.x

| Location | You may set |
| --- | --- |
| `info` | `description`, and contact, license, and terms of service as above |
| server, server variable | `description` |
| channel item | `description` |
| channel parameter | `description` |
| `publish` and `subscribe` operations | `summary`, `description` |
| message | `title`, `summary`, `description` |
| schema | `title`, `description` |
| tag | `description` |

In 2.x, `publish` means other applications send to this channel and this application receives. `subscribe` means this application sends. Check the code before you describe the direction.

## Tags and contract

Tags name a domain or module the code already uses. Reuse tag strings already in the document. Do not add a tag per operation, rename one, or remove one.

Do not change `address`, `action`, `channel`, `messages`, `payload`, `headers`, `contentType`, `bindings`, server `host`, `protocol`, and `pathname`, `security`, `operationId`, or a message `name`. `name` is machine-facing. Use `title` for the readable name.

Add a message example only in `examples`, from a fixture, test, or doc.

`AsyncAPIDocs` reads AsyncAPI 3.x only. A 2.x document still gets its prose, but `sourcebook-docs` documents it in Markdown.
