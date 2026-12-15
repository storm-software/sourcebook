---
name: sourcebook-docs
description: Use when generating or updating Markdown documentation for an application, library, or design system from a workspace's sourcebook.config file.
license: Apache-2.0
metadata:
  author: storm-software
  version: "1.0.0"
---

# Sourcebook Documentation

Document the projects described by the target workspace's `sourcebook.config.*`.

1. Identify the workspace root from the request or current workspace. Run `node <path-to-this-skill>/scripts/read-config.mjs <workspace-root> docs` and parse its JSON stdout. The reader loads the config with c12, validates documentation values, supplies defaults, and omits unrelated options. Stop and report an error if it fails. If any returned config object has `cursorRules: true`, run `node <path-to-this-skill>/scripts/generate-cursor-rules.mjs <workspace-root>` before writing pages. It writes `.cursor/rules/docs-location.mdc` from the configured project types and prints JSON (`written` lists the files). Follow that rule for output paths. Stop and report the error if the command fails.
2. Process each root config object when `config` is an array, then process every object in its `docs` option. Select **only** the reference matching the documentation object's `type`: [application](references/application.md), [library](references/library.md), or [design-system](references/design-system.md). Read its associated path fields, inspect those locations, and follow that type's guidance. If a path field is absent, inspect the workspace to locate the relevant project material; do not invent a source path.
3. Use root values for each documented project: `displayName`, `homepage`, and `description` provide project context. Apply the root `instructions` to all of its documentation, then apply each documentation object's `instructions` to that object. Ground claims in inspected files and preserve existing user content when updating documents.
4. Write Markdown (`.md`), or MDX (`.mdx`) when a page uses a [docs section component](#mdx-pages), under each documentation object's `outputPath` (default `docs`). With the root object's `useLocalOutput: true` (default), place documentation under each identified project's own directory; with `false`, place it under the workspace root. Resolve project directories from the repository's structure and manifests. Check final paths remain within the workspace, avoid collisions across config entries, and report the files written.
5. Use only the scoped JSON returned by the reader. Do not read or apply `blog` configuration; `sourcebook-blog` owns it.

The config selects projects and guidance, not an exact document list. Choose useful Markdown pages based on the inspected project and the user's request. Install this skill with its `scripts/` and `references/` directories. The scripts bundle `c12` and need no package install.

## Diagrams

When a visual would help the intended reader understand a relationship, flow,
state change, or comparison, use the [diagram guide](references/diagrams.md).
It covers choosing a diagram, making it clear and visually consistent, placing
it in Markdown, and checking the rendered result. Ground every diagram in the
same inspected sources as the surrounding text; a visual must not imply an
unverified contract or behavior.

## Documentation Instructions

Write documentation for anything that is currently missing it, but, unless explicitely told, when updating existing documentation, I should ensure we fall into one of the following scenarios:

1. The existing documentation is now out-of-date due to a specific code change I can identify
2. The existing documentation is no longer needed because of a specific code change I can identify

## Writing Style

We should write in a non-strict [ASD-STE100 Simplified Technical English, Issue 9 (15 January 2025)](references/asd-ste100.md) style - Karpathy suggests "80% of the way to ASD-STE100" for readability. That is the default here: short sentences, consistent terms, and direct verbs. It is a style choice, not a measured conformity score.

The writing reference links the official standard, maps specific rules, gives examples, and includes the tweet's attached image. It also records a dictionary error in that image. Strict drafts require the official rules and dictionary; this package does not certify compliance. The full standard is not redistributed.

## Structure of the Documentation

When writing documentation, it is important to know the audience you are writing for and what kind of document you are writing. We try to follow the framework listed below, but there are always some exceptions since the documentation is always changing. This framework is valuable to keep in mind, but we also follow the principle that if a PR is better than the existing content on the site, we'll merge it in and follow up to make it better later if it doesn't perfectly match the standards.

### Types of Documents

We are generally following the [Diataxis](https://diataxis.fr) model where documents are divided into tutorials, concept guides, recipes and reference.

- Tutorial - Focused on explaining a concept through step by step instructions.
- Concept guide - Explains why something works the way it does or how to think about something.
- Recipe - Focused directions to accomplish a specific task. Describes how to do something.
- Reference - Lists what you can do with the tool (i.e. API docs).

### Audiences

We also have different audiences in mind when writing docs:

👶 New user starting from scratch

- They know their frameworks of choice
- They have probably heard of a library/application similar to the one being documented but don't really know what it is
- They're smart and eager to learn

👶 New user migrating an existing repo

- They know their frameworks of choice
- They know details important to understanding the current library/application
- They're smart and eager to learn

👦 Intermediate User

- They have a good understanding of the library/application being documented and its ecosystem.
- They are comfortable with the library/application and can troubleshoot common issues independently.

👨‍🦳 Advanced User

- They know everything about the library/application being documented except the specific piece of knowledge that is being taught by this document.

### Outline

- Getting Started - These documents assume a new user and are generally concept guides with a lot of links to other parts of the site. There are some elements of recipes mixed in, but those should be kept to a minimum.
- Tutorials - These are tutorials written for a new user. After completing one of these tutorials, the user should have enough knowledge to be an intermediate user.
- Core Features - These are primarily recipes with a little concept mixed in. These documents should be short and provide the basic information that people will want 80% of the time and link to anything more complex. A new user should be able to click through these documents and skim them to get a good understanding of what the current library/application being documented does without getting overwhelmed with details.
- Concepts - These are concept guides written for a new user. Any recipe content should be split into a recipe document and linked.
- More Concepts (or other categories under Concepts) - These are concept guides written for an intermediate user.
- Recipes - These are recipes written for an advanced user.
- The Current Library/Application with Your Favorite Tech - These are tutorials written for an intermediate user.
- Benchmarks - Reference documents linking to external resources.
- Reference - Reference documents.

## Page fields

`@sourcebook/core` compiles each Markdown page. Write YAML front matter at the top of every generated page. These fields are required:

- `title`: the page title.
- `description`: one or two sentences.
- `documentType`: the Diataxis kind. Use `getting-started`, `tutorial`, `concept`, `recipe`, or `reference`. Map a Getting Started overview to `getting-started`, a concept guide to `concept`, a core-feature page to `recipe`, and benchmarks to `reference`.

`tags` is optional. Use a YAML list or a comma-separated string, and only tags the page has earned. Do not invent tags.

The compiler can derive a missing `title` from the first level-1 heading and a missing `description` from the first paragraph. `documentType` has no fallback. Write all three explicitly so a generated page does not depend on that fallback.

```markdown
---
title: Run the service locally
description: Install dependencies, start the service, and confirm it responds.
documentType: getting-started
tags: [setup]
---
```

## Markdown the compiler understands

The compiler uses remark and rehype. Write GitHub Flavored Markdown, including tables, task lists, strikethrough, footnotes, and GitHub alerts (`> [!NOTE]`). `:::note` blocks closed by `:::` become admonitions; a bracketed title such as `:::tip[Fast path]` sets the label. End a heading with `[#custom-id]` to choose its id. End a heading with `[!toc]` to keep it out of the table of contents, or `[toc]` to include it and omit it from the body. Level-1 headings are the page title and stay out of the table of contents unless marked `[toc]`.

## MDX pages

Use MDX only where a page needs a live or data-driven block, such as a design-system item page or an [API reference page](#api-reference-pages). Write every other page as Markdown. MDX pages follow the [Fumadocs](https://www.fumadocs.dev/docs/markdown) model:

- **Front matter is the header.** The docs page renders `title` and `description` above the body. Do not repeat them as a `# Heading` or a first paragraph.
- **Markdown owns the outline.** Write each section as a `##` heading, so the table of contents, heading ids, and search index come from the source. The section components render no headings of their own.
- **Prose stays Markdown.** Write descriptions, guidelines, lists, and callouts as Markdown. Use a component only for a block Markdown cannot express: a live example, a swatch grid, a font specimen, a prop table, or an install command.
- **Code is a fenced block.** Put usage source in a ` ```tsx ` fence under the example, not in a component prop.
- **Leave out empty sections.** Write a heading only when the source gives it content. Do not write a heading with a placeholder under it.

`@sourcebook/ui` exports `mdxComponents`: the element overrides plus every section component. When the docs app registers it (for example `getMDXComponents()` in a Fumadocs `mdx-components.tsx` returns `{ ...mdxComponents, ...components }`), use the components without imports. Otherwise import the ones a page uses from `@sourcebook/ui`. Always import the documented item itself, such as the component passed to `<Story component={Button} />`.

Write valid MDX: use `{/* comments */}` instead of HTML comments, escape a literal `{` or `<` in prose, and pass arrays and objects as expressions (`tokens={[{ name: "color.ink", value: "#111" }]}`). Copy names and values from the inspected source; do not round, rename, or invent them.

These components need an app that renders MDX, such as Fumadocs. `DocsBody` renders the HTML that `@sourcebook/core` compiles, which keeps a component's children but drops its props.

The section components and the section order for each kind of design-system page are listed in the [design-system reference](references/design-system.md#mdx-section-components).

## API reference pages

When a documented project has an OpenAPI, AsyncAPI, GraphQL, or Model Context Protocol (MCP) definition, write one `.mdx` reference page per definition at `<outputPath>/api/<slug>.mdx`. The slug is the API name in kebab case. Set `documentType: reference`. The component renders the definition's own descriptions, so `sourcebook-schema` owns that prose; do not repeat it on the page.

| Definition | Component | Data |
| --- | --- | --- |
| OpenAPI 3.x | `<OpenAPIDocs document={spec} />` | The parsed spec. Only internal `$ref`s are followed. |
| AsyncAPI 3.x | `<AsyncAPIDocs document={spec} />` | The parsed document. |
| GraphQL | `<GraphQLDocs introspection={schema} endpoint="…" />` | The `data` of an introspection query, from an introspection JSON the workspace already commits or generates. `endpoint` only when the source names one. |
| MCP | `<ModelContextProtocolDocs document={{ serverInfo, url, instructions, auth, tools }} />` | `tools` is the `tools/list` result. `url` is the server's Streamable HTTP endpoint. |

- **Import the definition.** Import the file so the page follows the source: `import spec from "../../openapi.json"`. A YAML file needs a YAML loader in the docs app. Do not write a JSON copy of a definition.
- **The header comes from front matter.** Pass `hideInfo` so the component does not repeat the title and description. The component renders a heading and anchor for each operation, channel, field, or tool. It is the only content on the page that writes its own headings.
- **Turn off the playground by default.** The "Try it" button sends real requests from the reader's browser. Pass `playground={false}` unless the README or docs name the server as a public sandbox.
- **Write prose only for what the definition does not say**, such as how to get credentials, under a `##` heading above the component.
- **Use Markdown when the component cannot read the definition.** This applies to Swagger 2.0, AsyncAPI 2.x, a GraphQL schema with no introspection JSON, an MCP server with no HTTP endpoint, and an MCP server that builds its schemas in code (such as Zod) with no `tools/list` snapshot. Follow the type reference's API section and report why.

```mdx
---
title: Orders API
description: Create, list, and cancel orders over HTTP.
documentType: reference
---

import spec from "../../openapi.json";

## Authentication

Create a key on the **Settings → API keys** page.

<OpenAPIDocs document={spec} hideInfo playground={false} />
```
