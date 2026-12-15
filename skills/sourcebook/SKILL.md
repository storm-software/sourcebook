---
name: sourcebook
description: Runs a workspace documentation pass by following the sourcebook-tsdoc, sourcebook-schema, sourcebook-docs, sourcebook-guide, sourcebook-readme, and sourcebook-editor skills one at a time, and sourcebook-anatomy when the workspace config is or contains a design system. Use when a schedule or the user asks to document a repository that has never been through Sourcebook, or to update component pages and their catalog, Markdown docs, guides, API definition descriptions (OpenAPI, AsyncAPI, GraphQL, MCP tools), and READMEs after code changes. Not for a single README, one guide, one spec, a blog post, an ADR, or a review of one page.
argument-hint: "[first|update] [baseline git ref]"
license: Apache-2.0
metadata:
  author: storm-software
  version: "1.0.0"
---

# Sourcebook

Run one documentation pass over the workspace. Do the work by reading each skill below and following that skill, in order, one at a time. Finish the current skill and note what it wrote before starting the next. Follow the loaded skill when it is already available; otherwise read the sibling file.

These files must sit next to this skill: `../sourcebook-tsdoc/SKILL.md`, `../sourcebook-schema/SKILL.md`, `../sourcebook-docs/SKILL.md`, `../sourcebook-guide/SKILL.md`, `../sourcebook-readme/SKILL.md`, `../sourcebook-editor/SKILL.md`. When the list in section 3 includes `sourcebook-anatomy`, `../sourcebook-anatomy/SKILL.md` must sit next to them too. If one is missing, stop and name it.

This skill does not run `sourcebook-blog` or `sourcebook-adr`.

Write documentation only. TSDoc comment changes in maintained TypeScript source count as documentation; preserve executable code. Storybook files (`*.stories.*`) are source: read them, do not edit them. Leave runtime implementation, generated specs, and tool-owned sections unchanged.

## 1. Classify the run

A scheduled run cannot stop to ask. Decide the mode before editing. An argument of `first` or `update`, or a baseline git ref, wins over the file.

| Mode | When |
| --- | --- |
| **First run** | The repository has not been through this skill: the caller says so, or neither a baseline ref nor `.sourcebook-version` exists. Also use a first run when the caller says update but supplies no ref and the file is missing. Survey the whole workspace. |
| **Update run** | The skill has run before. The caller gives a baseline git ref, or `.sourcebook-version` exists. Limit the pass to code that changed since that baseline. |

`.sourcebook-version` at the workspace root is one line: the commit sha the last finished pass used as its baseline. Keep it committable and out of gitignore; the next run reads it. One sha covers the workspace. Split it per project only when a monorepo pass keeps editing unrelated packages.

If the recorded sha is not in this clone, say so and do a first run.

## 2. Build the work list

On an update run, diff that baseline to the working tree, including staged, unstaged, and untracked files. Keep source, tests, and project manifests. Ignore documentation output, `README.md`, `guide/` and `guides/` files, OpenAPI, Swagger, and AsyncAPI files, lockfiles, `.sourcebook-version`, and dependency or build directories (`node_modules`, `dist`, `build`, `out`, `coverage`, `vendor`, `.git`).

If that code diff is empty, write the current `HEAD` sha into `.sourcebook-version` when it differs, report that there is nothing to document, and stop.

On a first run, the work list is the workspace. `sourcebook-docs` reads `sourcebook.config.*` with `node`. If the reader fails, record the error, skip that skill, and continue with the others.

Carry the mode, baseline, and code-change list into every skill. On a conflict about one of its files, that skill's rules win.

## 3. Run the skills

Run `node <path-to-this-skill>/../sourcebook-docs/scripts/generate-cursor-rules.mjs <workspace-root>` before the list. It writes `.cursor/rules/docs-location.mdc` when `cursorRules` is true, and writes nothing when the flag is off or the workspace has no sourcebook config. If it fails, record the error and continue, and do not write `.sourcebook-version`.

Run `node <path-to-this-skill>/../sourcebook-docs/scripts/read-config.mjs <workspace-root> docs` and parse its JSON stdout. The workspace is or contains a design system when any documentation object has `type: "design-system"`: the workspace config, one entry when the config is an array, or an object in `docs`. If the reader fails, record the error and continue.

Copy this list and complete it in order. Omit `sourcebook-anatomy` unless that read found a design system.

- [ ] sourcebook-tsdoc
- [ ] sourcebook-schema
- [ ] sourcebook-anatomy
- [ ] sourcebook-docs
- [ ] sourcebook-guide
- [ ] sourcebook-readme
- [ ] sourcebook-editor
- [ ] `.sourcebook-version`

### sourcebook-tsdoc

Read `../sourcebook-tsdoc/SKILL.md` and follow it. Run this before Markdown generation so those steps can use accurate source comments. On a first run, review maintained TypeScript across all workspace packages; on an update run, review affected declarations and comments made stale by the code-change list. Edit comments only. A workspace without maintained TypeScript is a finished skip.

### sourcebook-schema

Read `../sourcebook-schema/SKILL.md` and follow it. Run this before `sourcebook-docs`, whose API reference pages render these descriptions.

- **First run:** every maintained OpenAPI, AsyncAPI, GraphQL, and MCP tool definition in the workspace.
- **Update run:** definitions whose operations, channels, resolvers, or tool handlers the code diff touches. If none, skip this skill.

No definition is a finished step. Continue. Do not create a definition.

### sourcebook-anatomy

Read `../sourcebook-anatomy/SKILL.md` and follow it once per component, sequentially. Pass the component file or directory; do not ask which component. Run this before `sourcebook-docs`, whose component pages include the vector.

- **First run:** every component in each design-system entry. Use its `components` paths when set; otherwise the component sources that entry's pages will document.
- **Update run:** components the code-change list touches. If none, skip this skill.

No component is a finished step. Continue.

### sourcebook-docs

Read `../sourcebook-docs/SKILL.md` and follow it.

- **First run:** create every page the surveyed code still lacks. Change an existing page when that code shows it is wrong or obsolete.
- **Update run:** add, change, or remove a page only when a listed code change makes it missing, wrong, or obsolete. Leave accurate pages alone. A changed Storybook file (`*.stories.*`) counts: update the scenarios on that component's page.

### sourcebook-guide

Read `../sourcebook-guide/SKILL.md` and follow it once per flow, sequentially. It does not load on its own; read it anyway.

A guide walks through one flow. Skip a flow that only repeats a README usage example.

The request for each flow already includes the details below, and it is the confirmation to create or replace that file. Do not ask the user.

| Detail | Value |
| --- | --- |
| Functionality | The flow, and where it starts and ends. |
| Perspective | `hands-on` when a user or integrator performs it. `under-the-hood` when only a contributor reads the code. |
| Audience | End user or integrator for hands-on. New contributor for under-the-hood. |
| Output | `<docs>/guides/<flow>.md`. Use the docs `outputPath` when the reader returned it (default `docs`). With `useLocalOutput: true` (the default), place it under the project directory; otherwise under the workspace root. The `guides` directory makes the compiler treat the file as a guide. |

- **First run:** one guide for the primary flow of each documented project. Add an under-the-hood guide only when that project's main value is code a contributor extends. Skip a project with no such flow.
- **Update run:** add a guide for a new primary flow. Update a guide when a listed code change makes its steps wrong. Delete a guide when its flow is gone, and say so.

### sourcebook-readme

Read `../sourcebook-readme/SKILL.md` and follow it.

- **First run:** pass **all** projects.
- **Update run:** only projects whose install, usage, scripts, or user-facing capabilities the code diff changes. If none, skip this skill.

### sourcebook-editor

Read `../sourcebook-editor/SKILL.md` and follow it on the files this pass changed. The requested outcome is to improve those documents and apply the edits. Leave pages this pass did not touch and Storybook files.

## 4. Record the run and report

Write the current `HEAD` sha into `.sourcebook-version` only when the pass finished. A missing API definition or a project with no guide still counts as finished. A missing sibling skill, a failed docs reader, or an unidentified workspace does not: leave any existing file unchanged so the next run repeats this mode. Skip this write when step 2 already refreshed the file and stopped. If `HEAD` is unavailable after a finished pass, write `none` and say the next run will be a first run.

Report the mode, the baseline, each skill you ran or skipped and why, the files written or updated, and anything you could not verify. Commit or push only when the caller already asked, and include `.sourcebook-version` in that commit.
