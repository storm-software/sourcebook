# Design system documentation

Use for `type: "design-system"`.

Inspect every configured category: `tokens`, `fonts`, `icons`, `illustrations`, `components`, `blocks`, `layouts`, and `guidelines`. Each value may be one workspace-relative path or an array. Follow exports, metadata, examples, and relevant token or theme files to learn what consumers can actually use. Ground names, variants, states, and design rules in those sources; do not infer appearance or behavior from filenames.

Organize pages so readers can find an asset, decide when to use it, and apply it correctly. Start with a short overview and navigation to the available categories. Use a catalog for discovery and a dedicated page for an item or pattern when its usage needs more detail. Distinguish standalone components, composed blocks, and page layouts, and link between them rather than repeating shared guidance.

For each documented item, include what the source supports:

- **Identity and purpose:** Public name, what it is for, and when to choose it. Note supported alternatives when the distinction helps readers decide.
- **How to use it:** A working example using the public API or asset path, required inputs, and meaningful variants. Show the rendered result when practical.
- **Behavior and constraints:** Relevant states, responsive behavior, accessibility requirements, and rules such as spacing or color roles. Explain only behavior confirmed by source or examples.
- **Source and relationships:** Link to the owning file or export, related tokens, and any composed pieces. Mark gaps in source evidence instead of presenting guesses as rules.

When tokens or themes exist, document their semantic roles and how consumers apply them. Show useful mappings such as text color, surface color, spacing, and typography, with examples across themes or modes where supported. Prefer token names in usage guidance so it stays useful when values change.

Tailor the detail to each category:

## Tokens

Read every configured `tokens` path, whether it points to a file, directory, or one of several token sources. Trace imports, aliases, theme overrides, generated outputs, and consumer examples to identify the authoritative names and values. Distinguish primitive scales from semantic tokens and explain how consumers select the appropriate token. Document only categories present in the source; do not assume a standard scale or invent a value between defined steps.

Provide a navigable token catalog with the public name, resolved value and unit where available, intended role, theme or mode, and a visual sample when it helps readers compare tokens. Explain references or aliases rather than listing the same value as unrelated definitions. Link each group to its source and show a short example using the token through the supported API, such as a CSS variable, theme key, or component prop.

Possible token sections include:

- **Colors:** List each available palette and its ordered shade or color scale with swatches, names, and source values. Separate raw colors from semantic roles such as text, surface, border, accent, and status. Show how semantic colors resolve across light, dark, or other supported themes, including interaction states when defined.
- **Spacing:** List the named spacing scale with actual distances and units, using comparable visual samples. Explain supported uses such as padding, gaps, and margins, and distinguish spacing tokens from layout-specific measurements when the source does.
- **Sizes and dimensions:** List size scales for controls, icons, containers, widths, heights, or breakpoints where defined. State each token's unit and intended use, and distinguish fixed dimensions from responsive constraints.
- **Typography:** List font families, sizes, line heights, letter spacing, and weights when tokenized. Show which text roles or components use them and link to font documentation rather than duplicating font asset details.
- **Shape and effects:** Cover radius, border width, opacity, elevation, shadows, and other effect scales when present. Show representative samples and note any semantic mappings or theme changes.
- **Motion:** List duration, easing, and animation tokens when present, with units and usage constraints supported by the source.

If tokens are generated from another source, identify the source of truth and distinguish it from the consumed output. Keep catalogs complete for each documented scale, but omit unsupported sections and avoid claiming accessibility properties such as contrast compliance without evidence.

## Fonts

List families, available weights and styles, font files, and intended roles. Show a representative character sample and a few sizes using the actual font when rendering is available. Explain how typography tokens or text components select fonts; include character coverage only when verified by font metadata or a rendered sample.

At minimum, each font page has a summary of its intended use, feel, and notable traits; a character-set sample; and sample text at several sizes, in each weight, and in each style (such as italic). Write the page as MDX with the [font sections](#font-page).

### Font Cover Image

Include a representative image of the font in use, showing its overall appearance and style. This helps readers quickly grasp the visual characteristics of the font. Use an image from the font's source, package, or design files; do not generate or describe one that does not exist. Write alt text that names the font and what the image shows. Leave the section out when there is no image.

## Icons and illustrations

Provide a gallery with visible previews, public names, and links to source assets. Explain supported sizes, variants, color behavior, and intended use where available. For icons, cover accessible names versus decorative use and any sizing or stroke rules. For illustrations, note aspect ratio, cropping, and background constraints when the assets or guidance establish them.

## Components

Describe purpose, anatomy, public props or inputs, variants, and interaction states. Show realistic examples, including disabled, loading, error, or focus states when supported. Record keyboard and screen-reader behavior from the implementation or tests, and link to the tokens that control its appearance.

Write one [component page](#component-page) per component the package exports, at `<outputPath>/components/<slug>.mdx` (`/blocks` or `/layouts` for those categories). The slug is the component name in kebab case: `DatePicker` becomes `date-picker`. When the page exists, update it in place and change only what the source changed or what is missing. When a component is gone, delete its page and say so. Skip internal helpers and server-only components (`<Story>` is a client component), and report which ones you skipped and why.

Before writing, read the component source, its props type, its sub-components, its exports, its tests, its README, its existing docs, and its Storybook files. Base every statement on these files.

### Scenarios from Storybook files

When a component has a Storybook file (`*.stories.{js,jsx,ts,tsx}`), extract its scenarios and show them with `<Story>` from `@sourcebook/ui` on the component page. Read the Storybook files; do not edit them. They belong to the user's Storybook. Without a Storybook file, write the scenarios from the component source and its tests.

A Storybook file is in Component Story Format (CSF). Its default export, the meta, describes the component. Each named export is one story: a scenario with its own args. Skip the exports that the meta's `excludeStories` lists or that `includeStories` leaves out, and the stories tagged `!autodocs`. Map them as follows:

| Storybook (CSF) | `<Story>` prop or page section |
| --- | --- |
| `meta.component` | `component`. Import the component from its public package name or the docs app's alias, not from the Storybook file. |
| `meta.args` | `args`, the initial props of every variant. |
| Each story export | One `variants` entry: `{ name, description?, args? }`. `name` is the story's `name`, or the export name split into words (`WithIcon` becomes "With Icon"). `description` is `parameters.docs.description.story`. `args` are the story's own args. |
| A story whose args set a state prop, such as `disabled`, `loading`, `invalid`, or `readOnly` | A `###` heading under **States** with its own `<Story>`, and that prop in `fixed`, instead of a variant. |
| `meta.argTypes` and a story's `argTypes` | `controls`. A `text`, `number` or `range`, or `boolean` control maps to the same type. A `select`, `radio`, or `inline-radio` control with `options` maps to `{ type: "select", options }`. `name` becomes `label` and `description` becomes `description`. Set `control: false` or `table.disable` to `false`. Leave out other controls, such as `object`, `color`, `date`, and `file`. |
| `render: args => …` | `render`, when the function uses only its args. Use it for compound components. A story with its own `render` gets its own `<Story>`. |
| `parameters.docs.description.component`, or the TSDoc on the meta or the component | The summary and **Description**. |
| `parameters.docs.source.code` | The ` ```tsx ` fence under the `<Story>`. Without it, write the JSX that the story's args render. |
| `play` | **Behavior**: the interaction it performs and what it asserts, in steps. |

Do not carry over what `<Story>` cannot run: `decorators`, `loaders`, `beforeEach`, the `context` argument of `render`, hooks from `@storybook/*` such as `useArgs`, and spy or action args such as `fn()` and `action()`. Leave those args out. When a story depends on one of these to render, show its source in a ` ```tsx ` fence without a `<Story>`, and report it. Keep the args as the Storybook file writes them; copy values, do not rename or invent them.

One `<Story>` with variants shows the meta and its stories together; the variant select appears with two or more variants. A `<Story>` renders its preview in a box, so for a component that fills the viewport (`parameters.layout: "fullscreen"`), show the fence only and say so.

```mdx
import { Button } from "@acme/ui";

## Display

<Story
  component={Button}
  args={{ children: "Save changes" }}
  controls={{ variant: { type: "select", options: ["solid", "outline", "ghost"] } }}
  variants={[
    { name: "Primary" },
    { name: "Outline", args: { variant: "outline" } },
    { name: "With Icon", description: "Lead with an icon when the label is short.", args: { icon: "plus" } }
  ]}
/>
```

### Guidance from TSDoc

Read the TSDoc on the component and on the Storybook meta. Use the [`@sourcebook/tsdoc`](../../sourcebook-tsdoc/references/comment-contract.md) tags as page content:

| Tag | Section |
| --- | --- |
| Summary (text before the first tag) | The front matter `description` (the first paragraph, one or two sentences on what the component is for and when to choose it) and the opening text. |
| `@anatomy` | **Anatomy**: a Markdown list of the parts in render order, with the public name of each part (`Callout.Header`, a slot, or a prop that renders a part) and what it does. When the `sourcebook-anatomy` vector exists, it names the same parts. |
| `@usage` | **Guidelines**: when to use it and when not to, with content, keyboard, and screen-reader rules that the source or tests confirm. |
| `@example` | A ` ```tsx ` fence under **Display** or **States**. Import from the package's public name (from its `package.json`), not a relative path. |
| `@remarks` | **Description**. |
| `@note`, `@info`, `@tip`, `@important`, `@warning`, `@caution`, `@danger` | An admonition (`:::warning`) in the section it concerns. |
| `@credit`, `@acknowledgements` | **Resources**. Keep names, links, and license context as written. |

Do not add these tags to the source as part of a docs pass. Use `sourcebook-tsdoc` to improve the comments.

When the design system has components, also write a [components catalog page](#components-catalog-page) that links to every component page.

### Component Cover Image

Generate one cover image for each component in the catalog. A cover is a simple, flat drawing of the component in its default state, so a reader can recognize it before reading its name.

- Write it as an SVG file named `<component-slug>-cover.svg` in a `covers/` directory next to the catalog page. Use a `0 0 320 200` viewBox (16:10), and draw the component centered with generous empty space around it.
- Draw only what the component's source, Story, or anatomy shows: its real parts, shape, and default variant. Do not add parts, labels, or states the component does not have. Use placeholder bars instead of readable text.
- Take colors from the design system's tokens, such as the surface, primary, and border roles, so the covers match each other and the system. Use the same background color, stroke width, and corner radii on every cover.
- If an image generation tool is available and the user asks for a richer style, you can use it instead, with the same content rules. Keep one style across the whole catalog.
- Regenerate a cover only when the component's appearance changes.

## Blocks and layouts

Explain the composition, required content, and where the pattern fits. Show how it adapts to different content lengths and viewport sizes when supported. Link to constituent components and document only block- or layout-specific variants and states; keep shared component details on their own pages.

Prefer concise examples that a reader can copy. Keep galleries and examples aligned with the current public API, and omit sections that have no supporting source rather than filling a template with speculation.

## Guidelines

Guidelines are the rules that apply across the system: principles, color usage, typography, spacing and layout, iconography, motion, content style, and accessibility. They tell a reader how to combine the assets, not what one asset is. Keep a rule for one component on that component's page, under **Guidelines**, and link to it.

Write one [guidelines page](#guidelines-page) per topic at `<outputPath>/guidelines/<slug>.mdx`. The slug is the topic in kebab case, such as `color-usage` or `content-style`. Write a topic only when the repository states rules for it.

Find the rules in this order, and stop at the first source that states them:

1. The configured `guidelines` paths, when set: written principles, usage rules, content or voice guides, and do and don't references.
2. Guideline docs the repository already has: a design-system README, `CONTRIBUTING.md`, Storybook docs pages (`*.mdx` next to the stories), and ADRs about design decisions.
3. Rules the code enforces: semantic token names and their roles (a `danger` color for destructive actions only), lint and style rules (stylelint, `eslint-plugin-jsx-a11y`), component props that restrict a choice, and tests that assert accessibility or layout behavior.
4. The `@usage` and `@remarks` TSDoc of the components and tokens a rule covers.

Write each rule as one short, direct sentence, then the reason when the source gives it. Name tokens and components by their public names so the rule stays true when a value changes. Do not invent a rule, turn a single example into a rule, or state a contrast or compliance claim that the source does not prove.

Show a rule as a prefer and avoid pair only when the repository supplies both sides: a rendered example with the real components, or an image from the repository. Without a pair, write the rule as Markdown.

## MDX section components

Write color, font, icon, illustration, component, components catalog, and guidelines pages as `.mdx`, following the [MDX page rules](../SKILL.md#mdx-pages). Each page below lists its sections in order. A section is a `##` heading with Markdown under it, plus the named component where one is listed. Leave out a section when the source has nothing for it, except where marked required. The components come from `@sourcebook/ui`, and none of them renders a heading.

### Component page

For each component. Open with one or two sentences of summary under the front matter. Fill **Display** and **States** from the [Storybook scenarios](#scenarios-from-storybook-files) when the component has them.

| Section | Content |
| --- | --- |
| Features | Markdown list: what it does and when to choose it. Required. |
| Installation | `<PackageCommandCodeBlock packageName="…" />`, or `command` and `args` for a CLI such as `nlx @cyclone-ui/cli add button`. |
| Display | `<Story component={Button} />`, with `variants` from the Storybook stories, and a ` ```tsx ` fence with its usage source. Required. |
| Description | Longer prose on when and how to use it. Leave out when it repeats Features. |
| Anatomy | The vector from `sourcebook-anatomy`, then prose only if its labels are not enough. |
| States | A `###` heading per state, each with `<Story component={…} fixed={{ disabled: true }} />` and its fence. |
| Usage | `<TypeTable type={{ prop: { type, description, default, required } }} />` from the public props. Required. |
| Guidelines | Markdown, plus a [`<DesignGuideline>` pair](#guidelines-page) for each rule the source shows both ways. |
| Behavior, Specs, Layout, Accessibility, Related, Resources | Markdown. Behavior is interaction that is not a visual state. Specs are measurements and tokens. |

````mdx
---
title: Checkbox
description: Select one or more items, or turn an item on or off.
documentType: reference
---

import { Checkbox } from "@/components/checkbox";

## Features

- Select one or more options from a list.

## Display

<Story component={Checkbox} args={{ label: "Email me" }} />

```tsx
<Checkbox label="Email me" />
```

## Usage

<TypeTable type={{ label: { type: "string", description: "The visible label." } }} />
````

### Components catalog page

The list of every component, as a grid of cards. Each card shows the component's [cover image](#component-cover-image), name, and a one-sentence summary, and links to the component's page. Open with a summary of the component set.

| Section | Content |
| --- | --- |
| One section per group, such as Actions, Inputs, Navigation, Feedback | `<ComponentCatalog components={[{ name, href, summary?, cover?, coverAlt? }]} />`, in alphabetical order. Use the groups the source defines; without groups, write one `## Components` section. Required. |

Set `href` to the component page's URL. Import each cover (`import buttonCover from "./covers/button-cover.svg"`) and pass it as `cover`, or pass the cover's public URL as a string. Leave `coverAlt` out: the name already labels the card.

```mdx
---
title: Components
description: Every component in the design system.
documentType: reference
---

import buttonCover from "./covers/button-cover.svg";
import checkboxCover from "./covers/checkbox-cover.svg";

## Actions

<ComponentCatalog
  components={[
    { name: "Button", href: "/docs/components/button", summary: "Start an action.", cover: buttonCover }
  ]}
/>

## Inputs

<ComponentCatalog
  components={[
    { name: "Checkbox", href: "/docs/components/checkbox", summary: "Select one or more items.", cover: checkboxCover }
  ]}
/>
```

### Colors page

Open with a summary of how the palette is organized.

| Section | Content |
| --- | --- |
| Scales | `<ColorScales scales={[{ name, description?, tokens: [{ name, value, label?, description? }] }]} />`. One entry per primitive color, shades from lightest to darkest. |
| One section per semantic role, such as Backgrounds, Text, Borders, Status | Prose on when to use the group, `<ColorTokenList tokens={[{ name, value, alias?, description? }]} />`, then do and avoid guidance in Markdown. Set `alias` to the primitive a token points to. |

Add a section per theme or mode only when the source defines different values for it, with the resolved values for that theme.

### Font page

Open with `<FontHero name="Inter" fontFamily="body" metrics={[{ label: "Cap height", value: "710" }]} />` and the summary in Markdown. `fontFamily` is the font's key in the Tamagui config; pass the same one to every font component on the page.

| Section | Content |
| --- | --- |
| Cover image | A Markdown image, `![Inter set in a product dashboard](./inter-cover.png)`. See [Font Cover Image](#font-cover-image). |
| Description | `<FontStats stats={[{ value: "9", label: "Weights" }]} />` for counts from font metadata, then prose. |
| Families | `<FontFamilies families={[{ name, fontFamily?, summary?, href? }]} />` for other cuts of the family. |
| Character set | `<FontCharacters />`. Pass `characters` only for a non-Latin or reduced set confirmed by the font. Required. |
| Glyphs | `<FontGlyphs glyphs={["&", "ß", "→"]} />` for notable glyphs confirmed by the font. |
| Preview | `<FontPreview fontFamily="body" />`. It shows each weight and style at a size the reader picks, which covers sizes, weights, and styles. Pass `styles` or `sizes` only to narrow them. Required. |
| Installation | `<PackageCommandCodeBlock packageName="…" />`. |
| Usage | A ` ```tsx ` fence showing how to apply the font through its token or text component. |

### Icons page

Open with a summary of the set.

| Section | Content |
| --- | --- |
| Installation | `<PackageCommandCodeBlock … />`. |
| Display | `<IconShowcase />`, or `<IconShowcase>` with a few chosen icons as children. |
| Description | Prose and a Markdown list: style, grid, coverage, and when to use each variant. |
| Variants | `<IconVariants />`. |
| Usage | A ` ```tsx ` fence, then `<TypeTable type={{ … }} />` from the icon component's props. |
| Gallery | `<IconGallery />`. Required. Pass `icons` only when the page covers a subset. |
| Accessibility | Markdown: decorative versus labeled icons, reduced motion, and mirroring. |

### Illustrations page

Open with a summary of the set.

| Section | Content |
| --- | --- |
| Installation | `<PackageCommandCodeBlock … />`. |
| Display | `<IllustrationShowcase />`, or `<IllustrationShowcase>` with a few chosen illustrations as children. |
| Description | Prose and a Markdown list: style, motion, and when to use an illustration, such as empty, error, or success states. |
| Themes | `<IllustrationThemes />`, showing how a sub-theme recolors the highlight. |
| Usage | A ` ```tsx ` fence, then `<TypeTable type={{ … }} />` from the illustration component's props. |
| Gallery | `<IllustrationGallery />`. Required. Pass `illustrations` only when the page covers a subset. |
| Accessibility | Markdown: labels in context, reduced motion, and pairing with a heading rather than carrying meaning alone. |

### Guidelines page

For each [guidelines](#guidelines) topic. Open with one or two sentences on what the topic covers and why it matters.

| Section | Content |
| --- | --- |
| One section per rule or group of rules | Markdown: the rule and its reason. Then, when the source shows both sides, a `<DesignGuideline>` with one `<DesignGuidelinePrefer>` and one `<DesignGuidelineAvoid>`. Required. |
| Related | Markdown links to the component, token, and font pages the rules use. |

`<DesignGuideline>` lays out the pair side by side. Its optional `title` repeats the rule in short form; leave it out when the `##` heading already says it. Each example takes a `description` (why it is right or wrong) and either rendered children, built from the real components, or `src` and `alt` for an image from the repository. `label` replaces the default "Prefer" or "Avoid" text. Use the flat names `DesignGuidelinePrefer` and `DesignGuidelineAvoid`: `DesignGuideline.Prefer` is undefined in a React Server Component.

```mdx
---
title: Actions
description: Choose and place buttons so the main action on a view is clear.
documentType: concept
---

import { Button } from "@acme/ui";

Each view leads the reader to one main action.

## Use one primary action per view

Two primary buttons compete for attention. Show other actions with the `outline` variant.

<DesignGuideline>
  <DesignGuidelinePrefer description="One primary button. Secondary actions use the outline variant.">
    <Button>Save</Button>
    <Button variant="outline">Cancel</Button>
  </DesignGuidelinePrefer>
  <DesignGuidelineAvoid description="Two primary buttons side by side.">
    <Button>Save</Button>
    <Button>Cancel</Button>
  </DesignGuidelineAvoid>
</DesignGuideline>
```
