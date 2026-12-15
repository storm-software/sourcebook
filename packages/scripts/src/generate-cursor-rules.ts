/* -------------------------------------------------------------------

                   🗲 Storm Software - Sourcebook

 This code was released as part of the Sourcebook project. Sourcebook
 is maintained by Storm Software under the Apache-2.0 license, and is
 free for commercial and private use. For more information, please visit
 our licensing page at https://stormsoftware.com/licenses/projects/sourcebook.

 Website:                  https://stormsoftware.com
 Repository:               https://github.com/storm-software/sourcebook
 Documentation:            https://docs.stormsoftware.com/projects/sourcebook
 Contact:                  https://stormsoftware.com/contact

 SPDX-License-Identifier:  Apache-2.0

 ------------------------------------------------------------------- */


import type {
  SourcebookApplicationDocsConfig,
  SourcebookConfig,
  SourcebookDesignSystemDocsConfig,
  SourcebookLibraryDocsConfig
} from "@sourcebook/config";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { readCursorRuleEntries } from "./load-config.js";

export const cursorRulesPath = ".cursor/rules/docs-location.mdc";

type DocsEntry =
  | SourcebookApplicationDocsConfig
  | SourcebookLibraryDocsConfig
  | SourcebookDesignSystemDocsConfig;

interface RuleTarget {
  label: string;
  outputPath: string;
  useLocalOutput: boolean;
  sources: string[];
  tree: string[];
  notes: string[];
  sample: string;
}

const applicationShapes = {
  cli: {
    label: "CLI",
    tree: ["<command>.md", "guides/<flow>.md"],
    sample: "<command>.md",
    notes: [
      "Write one reference page per command or command group.",
      "Put the synopsis, arguments, options, and one runnable example in a bash fence. Use `<placeholder>` for required values and `[optional]` for optional ones.",
      "Set `documentType` to `reference` on command pages.",
      "Use `.md` unless a page needs a live block."
    ]
  },
  web: {
    label: "web application",
    tree: ["getting-started.md", "<route-or-flow>.md", "guides/<flow>.md"],
    sample: "getting-started.md",
    notes: ["Organize pages by route. Name the URL path for each entry point."]
  },
  mobile: {
    label: "mobile application",
    tree: ["getting-started.md", "<screen-or-flow>.md", "guides/<flow>.md"],
    sample: "getting-started.md",
    notes: ["Organize pages by screen and the navigation between them."]
  },
  desktop: {
    label: "desktop application",
    tree: ["getting-started.md", "<window-or-flow>.md", "guides/<flow>.md"],
    sample: "getting-started.md",
    notes: ["Organize pages by window, menu, and installer."]
  },
  service: {
    label: "service",
    tree: ["getting-started.md", "<endpoint-or-job>.md", "guides/<flow>.md"],
    sample: "getting-started.md",
    notes: [
      "Write for operators and integrators. Give each endpoint group, topic, or job its own page."
    ]
  }
} as const;

const designSystemTree = [
  "components/<slug>.mdx",
  "components/covers/<slug>-cover.svg",
  "blocks/<slug>.mdx",
  "layouts/<slug>.mdx",
  "tokens/",
  "fonts/",
  "icons/",
  "illustrations/",
  "guidelines/<slug>.mdx",
  "guides/<flow>.md"
];

function listedPath(value: unknown, field: string) {
  if (typeof value === "string") return [`\`${field}\`: \`${value}\``];
  if (Array.isArray(value) && value.every(item => typeof item === "string")) {
    return [`\`${field}\`: ${value.map(item => `\`${item}\``).join(", ")}`];
  }
  return [];
}

function applicationTarget(
  doc: SourcebookApplicationDocsConfig,
  useLocalOutput: boolean
): RuleTarget {
  const known = doc.variant
    ? applicationShapes[doc.variant as keyof typeof applicationShapes]
    : undefined;
  const shape = known ?? {
    label: doc.variant ? `${doc.variant} application` : "application",
    tree: ["getting-started.md", "<feature>.md", "guides/<flow>.md"],
    sample: "getting-started.md",
    notes: [
      doc.variant
        ? `This application is a \`${doc.variant}\`. Treat that as its delivery target, using the closest of web, mobile, desktop, cli, or service.`
        : "Infer the closest of web, mobile, desktop, cli, or service from the source, and follow that shape."
    ]
  };
  const notes: string[] = [...shape.notes];
  if ("backend" in doc && doc.backend && "frontend" in doc && doc.frontend) {
    notes.push(
      "Document the frontend and the backend in this same tree. Do not create a second output directory for the backend."
    );
  }

  return {
    label: shape.label,
    outputPath: doc.outputPath ?? "docs",
    useLocalOutput,
    sources: [
      ...listedPath("src" in doc ? doc.src : undefined, "src"),
      ...listedPath("backend" in doc ? doc.backend : undefined, "backend"),
      ...listedPath("frontend" in doc ? doc.frontend : undefined, "frontend")
    ],
    tree: [...shape.tree],
    notes,
    sample: shape.sample
  };
}

function libraryTarget(
  doc: SourcebookLibraryDocsConfig,
  useLocalOutput: boolean
): RuleTarget {
  return {
    label: "library",
    outputPath: doc.outputPath ?? "docs",
    useLocalOutput,
    sources: listedPath(doc.packages, "packages"),
    tree: [
      "installation.md",
      "quick-start.md",
      "configuration.md",
      "api-reference.md",
      "troubleshooting.md",
      "guides/<flow>.md"
    ],
    notes: [
      "Add `troubleshooting.md` only when contributor troubleshooting does not fit the other pages.",
      useLocalOutput
        ? "When several packages are configured, write this tree in each package directory."
        : "When several packages are configured, put each package in its own subdirectory of this output path."
    ],
    sample: "installation.md"
  };
}

function designSystemTarget(
  doc: SourcebookDesignSystemDocsConfig,
  useLocalOutput: boolean
): RuleTarget {
  return {
    label: "design system",
    outputPath: doc.outputPath ?? "docs",
    useLocalOutput,
    sources: [
      ...listedPath(doc.tokens, "tokens"),
      ...listedPath(doc.fonts, "fonts"),
      ...listedPath(doc.icons, "icons"),
      ...listedPath(doc.illustrations, "illustrations"),
      ...listedPath(doc.components, "components"),
      ...listedPath(doc.blocks, "blocks"),
      ...listedPath(doc.layouts, "layouts"),
      ...listedPath(doc.guidelines, "guidelines")
    ],
    tree: designSystemTree,
    notes: [
      "Component, block, and layout slugs are the export name in kebab-case (`DatePicker` becomes `date-picker`).",
      "Guideline slugs are the topic in kebab-case, such as `color-usage` or `content-style`.",
      "Write component, block, layout, token, font, icon, illustration, and guideline pages as `.mdx`.",
      "Skip a category directory when the source has nothing for it."
    ],
    sample: "components/<slug>.mdx"
  };
}

function toTarget(doc: DocsEntry, useLocalOutput: boolean): RuleTarget {
  switch (doc.type) {
    case "application":
      return applicationTarget(doc, useLocalOutput);
    case "library":
      return libraryTarget(doc, useLocalOutput);
    case "design-system":
      return designSystemTarget(doc, useLocalOutput);
  }
}

function targetsFrom(entries: SourcebookConfig[]) {
  return entries.flatMap(entry => {
    if (!entry.docs) return [];
    const docs = Array.isArray(entry.docs) ? entry.docs : [entry.docs];

    return docs.map(doc => toTarget(doc, entry.useLocalOutput !== false));
  });
}

function articlePaths(entries: SourcebookConfig[]) {
  if (!entries.some(entry => entry.blog)) return undefined;
  return [
    ...new Set(
      entries.flatMap(entry => {
        const articles = entry.blog?.articles;
        if (!articles) return [];
        return Array.isArray(articles) ? articles : [articles];
      })
    )
  ];
}

function directoryTree(root: string, entries: readonly string[]) {
  const lines = entries.map((entry, index) => {
    const branch = index === entries.length - 1 ? "└──" : "├──";

    return `${branch} ${entry}`;
  });

  return ["```", `${root.replace(/\/$/, "")}/`, ...lines, "```"].join("\n");
}

function slug(label: string) {
  if (label === "CLI") return "cli";
  if (label === "design system") return "design-system";
  return label.toLowerCase().replaceAll(" ", "-");
}

function outputRoot(target: RuleTarget, sharedSlug: string | undefined) {
  const outputPath = target.outputPath.replace(/\/$/, "");

  return sharedSlug ? `${outputPath}/${sharedSlug}` : outputPath;
}

function placement(root: string, useLocalOutput: boolean) {
  if (useLocalOutput) {
    return `Write these pages in the project directory that contains the sources, under \`${root}/\`.`;
  }
  return `Write these pages under \`${root}/\` at the workspace root.`;
}

function shapeOf(labels: string[]) {
  if (labels.length === 0) return "workspace";
  if (labels.length === 1) return labels[0] ?? "workspace";
  return `${labels.slice(0, -1).join(", ")} and ${labels.at(-1)}`;
}

export function renderCursorRules(entries: SourcebookConfig[]) {
  const targets = targetsFrom(entries);
  const articles = articlePaths(entries);
  const labels = targets.map(target => target.label);
  const shape = targets.length ? shapeOf(labels) : "blog";
  const mdx = targets.some(target => target.label === "design system");
  const globs = mdx ? "**/*.{md,mdx}" : "**/*.md";
  const names = [
    ...new Set(entries.map(entry => entry.displayName).filter(Boolean))
  ];
  const named = names.length === 1 ? ` in ${names[0]}` : "";
  const description = JSON.stringify(
    `Where to place generated documentation for a ${shape} workspace`
  );

  if (!targets.length && articles === undefined) {
    return `---
description: "Where to place generated documentation"
globs: "**/*.md"
alwaysApply: false
---

# Documentation pages

\`cursorRules\` is enabled${named} and this workspace has no docs or blog targets. Do not invent a documentation tree.
`;
  }

  if (!targets.length && articles) {
    const paths = articles.length
      ? `Edit articles only in these paths:\n\n${articles
          .map(path => `- \`${path}\``)
          .join("\n")}\n\n`
      : "No article path is configured. Do not invent a blog directory. Edit only articles that already exist.\n\n";

    return `---
description: ${description}
globs: "**/*.md"
alwaysApply: false
---

# Documentation pages

Generated from \`sourcebook.config\` for a blog workspace${named}. Re-run the Sourcebook cursor-rules script after that config changes.

${paths}Do not move articles into a docs output directory. Article front matter needs \`title\`, \`description\`, and \`summary\`.
`;
  }

  const seen = new Map<string, number>();
  const sections = targets.map(target => {
    const shared =
      !target.useLocalOutput &&
      targets.filter(
        item => !item.useLocalOutput && item.outputPath === target.outputPath
      ).length > 1;
    const count = (seen.get(target.label) ?? 0) + 1;
    seen.set(target.label, count);
    const sameLabel = labels.filter(label => label === target.label).length;
    const sharedSlug = shared
      ? `${slug(target.label)}${sameLabel > 1 ? `-${count}` : ""}`
      : undefined;
    const root = outputRoot(target, sharedSlug);
    const title = target.label.replace(/^./, char => char.toUpperCase());
    const sources = target.sources.length
      ? target.sources.map(source => `- ${source}`).join("\n")
      : "- No source path is configured. Find the project in the workspace, then use the output directory below.";

    return {
      root,
      body: [
        `## ${sameLabel > 1 ? `${title} (\`${root}\`)` : title}`,
        "",
        "Sources:",
        "",
        sources,
        "",
        placement(root, target.useLocalOutput),
        "",
        directoryTree(root, target.tree),
        "",
        ...target.notes.map(note => `- ${note}`)
      ].join("\n")
    };
  });

  const forbid = [
    "Put a documentation page at the workspace root.",
    "Put a page outside the output directories above."
  ];
  if (targets.length > 1) {
    forbid.push("Move a page from one section into another section's tree.");
  }
  if (
    labels.includes("CLI") &&
    labels.includes("design system")
  ) {
    forbid.push(
      "Put a design-system page under a command path, or a command page under `components/`."
    );
  }

  const blog = articles
    ? [
        "## Blog",
        "",
        articles.length
          ? "Edit articles only in these paths:"
          : "No article path is configured. Do not invent a blog directory. Edit only articles that already exist.",
        "",
        ...articles.map(path => `- \`${path}\``),
        "",
        "Do not move articles into a docs output directory. Article front matter needs `title`, `description`, and `summary`."
      ].join("\n")
    : "";

  const good = sections.map((section, index) => {
    const target = targets[index];
    const prefix = target?.useLocalOutput ? "<project>/" : "";

    return `${prefix}${section.root}/${target?.sample}`;
  });

  return `---
description: ${description}
globs: "${globs}"
alwaysApply: false
---

# Documentation pages

Generated from \`sourcebook.config\` for a ${shape} workspace${named}. Re-run the Sourcebook cursor-rules script after that config changes.

Write documentation only in the directories below. Use kebab-case file names.

Docs pages start with YAML front matter: \`title\`, \`description\`, and \`documentType\` (\`getting-started\`, \`tutorial\`, \`concept\`, \`recipe\`, or \`reference\`). Set all three. Add \`tags\` only when the page has earned them.

Guides go in \`guides/<flow>.md\` under the same output directory. Their front matter also includes \`audience\` and \`perspective\` (\`under-the-hood\` or \`hands-on\`). The \`guides\` directory makes the compiler treat the file as a guide.

Do not add YAML front matter to \`README.md\` or to architecture decision records.

${sections.map(section => section.body).join("\n\n")}
${blog ? `\n${blog}\n` : ""}
## Do not

${forbid.map(item => `- ${item}`).join("\n")}

## Examples

Bad:

\`\`\`
page.md
src/content/docs/page.mdx
\`\`\`

Good:

\`\`\`
${good.join("\n")}
\`\`\`
`;
}

export async function writeCursorRules(root = process.cwd()) {
  let workspace: string;
  let entries: SourcebookConfig[];
  try {
    ({ workspace, entries } = await readCursorRuleEntries(root));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.startsWith("No sourcebook.config file found")
    ) {
      return { written: [] as string[] };
    }
    throw error;
  }
  if (!entries.length) return { written: [] as string[] };

  const file = join(workspace, cursorRulesPath);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, renderCursorRules(entries));
  return { written: [cursorRulesPath] };
}

if (import.meta.main) {
  try {
    process.stdout.write(
      `${JSON.stringify(await writeCursorRules(process.argv[2]))}\n`
    );
  } catch (error) {
    process.stderr.write(
      `Sourcebook: ${error instanceof Error ? error.message : String(error)}\n`
    );
    process.exitCode = 1;
  }
}
