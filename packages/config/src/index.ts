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

export type ProjectType = "application" | "library" | "design-system";

export interface SourcebookLLMConfig {
  /**
   * Should a `llms.txt` file be generated?
   *
   * @summary
   * If true, a `llms.txt` file will be generated in the output path. `llms.txt` are an index of your docs, linking the Markdown of each page
   *
   * @defaultValue false
   */
  llms?: boolean;

  /**
   * Should a `llms-full.txt` file be generated?
   *
   * @summary
   * If true, a `llms-full.txt` file will be generated in the output path. `llms-full.txt` is a full index of your docs, linking the Markdown of each page and all the other files in your project.
   *
   * @defaultValue false
   */
  llmsFull?: boolean;

  /**
   * Should markdown files be generated for each page?
   *
   * @summary
   * If true, a markdown file will be generated for each page in the output path.
   *
   * @defaultValue false
   */
  md?: boolean;
}

export interface SourcebookDocsConfig {
  /**
   * The output path for the generated files.
   *
   * @defaultValue "docs"
   */
  outputPath?: string;

  /**
   * Extra instructions for this documentation target.
   * Generated Markdown must still include the fields in {@link documentationMarkdownInstructions}.
   */
  instructions?: string;
}

export type SourcebookApplicationVariant =
  "web" | "mobile" | "desktop" | "cli" | "service";

export interface SourcebookBaseApplicationDocsConfig extends SourcebookDocsConfig {
  /**
   * The type of project, which is always "application" for this configuration.
   */
  type: "application";

  /**
   * The variant of the application, such as "web", "mobile", "desktop", "cli", "service", etc.
   *
   * @remarks
   * This field helps to categorize the application based on its deployment target or environment. While {@link SourcebookApplicationVariant | a hardcoded list of application variants} exists, custom variants can also be specified as needed.
   */
  variant?: SourcebookApplicationVariant | string;
}

export interface SourcebookSingleApplicationDocsConfig extends SourcebookBaseApplicationDocsConfig {
  /**
   * The type of project, which is always "application" for this configuration.
   */
  type: "application";

  /**
   * A path (or paths) to the source files or directories.
   */
  src?: string | string[];
}

export interface SourcebookMultiApplicationDocsConfig extends SourcebookBaseApplicationDocsConfig {
  /**
   * The type of project, which is always "application" for this configuration.
   */
  type: "application";

  /**
   * A path (or paths) to the backend source files or directories.
   */
  backend?: string | string[];

  /**
   * A path (or paths) to the frontend source files or directories.
   */
  frontend?: string | string[];
}

export type SourcebookApplicationDocsConfig =
  SourcebookSingleApplicationDocsConfig | SourcebookMultiApplicationDocsConfig;

export interface SourcebookLibraryDocsConfig extends SourcebookDocsConfig {
  /**
   * The type of project, which is always "library" for this configuration.
   */
  type: "library";

  /**
   * A path (or paths) to the package files or directories.
   */
  packages?: string | string[];
}

export interface SourcebookDesignSystemDocsConfig extends SourcebookDocsConfig {
  /**
   * The type of project, which is always "design-system" for this configuration.
   */
  type: "design-system";

  /**
   * A path (or paths) to the design token files or directories.
   */
  tokens?: string | string[];

  /**
   * A path (or paths) to the font files or directories.
   */
  fonts?: string | string[];

  /**
   * A path (or paths) to the icon files or directories.
   */
  icons?: string | string[];

  /**
   * A path (or paths) to the illustration files or directories.
   */
  illustrations?: string | string[];

  /**
   * A path (or paths) to the component files or directories.
   */
  components?: string | string[];

  /**
   * A path (or paths) to the block files or directories.
   */
  blocks?: string | string[];

  /**
   * A path (or paths) to the layout files or directories.
   */
  layouts?: string | string[];

  /**
   * A path (or paths) to design guideline files or directories, such as
   * principles, usage rules, content style, and do and don't references.
   */
  guidelines?: string | string[];
}

export interface SourcebookBlogConfig {
  /**
   * A path (or paths) to the blog article files or directories.
   */
  articles?: string | string[];

  /**
   * Whether to generate hero images for the blog articles.
   */
  generateHeroImages?: boolean;

  /**
   * Extra instructions for blog articles.
   * Generated articles must still include the blog fields in {@link documentationMarkdownInstructions}.
   */
  instructions?: string;
}

/**
 * Configuration loaded from sourcebook config files by the Sourcebook skill.
 */
export interface SourcebookConfig {
  /**
   * Whether to use local output paths for the generated files.
   *
   * @summary
   * Local output paths mean that the generated files will be placed in the `outputPath` directories relative to their parent projects.
   */
  useLocalOutput?: boolean;

  /**
   * The display name for the project.
   */
  displayName?: string;

  /**
   * The homepage URL for the project.
   */
  homepage?: string;

  /**
   * The description for the project.
   */
  description?: string;

  /**
   * Configuration for the documentation of the project.
   */
  docs?:
    | SourcebookApplicationDocsConfig
    | SourcebookLibraryDocsConfig
    | SourcebookDesignSystemDocsConfig
    | (
        | SourcebookApplicationDocsConfig
        | SourcebookLibraryDocsConfig
        | SourcebookDesignSystemDocsConfig
      )[];

  /**
   * Configuration for the blog section of the project.
   */
  blog?: SourcebookBlogConfig;

  /**
   * Whether to write Cursor rules for where generated documentation goes.
   *
   * @summary
   * If true, documentation skills write `.cursor/rules/docs-location.mdc` from the configured project types (application variant, library, design system, or a mix).
   *
   * @defaultValue false
   */
  cursorRules?: boolean;

  /**
   * Extra instructions for documentation and blog generation.
   * Generated Markdown must still include the fields in {@link documentationMarkdownInstructions}.
   */
  instructions?: string;
}

export {
  documentationDocumentTypes,
  documentationMarkdownInstructions,
  documentationPageKinds,
  documentationPageOptionalFields,
  documentationPageRequirements,
  guidePerspectives,
  isDocumentationPageKind
} from "./markdown";
export type {
  DocumentationDocumentType,
  DocumentationPageKind,
  GuidePerspective,
  MarkdownRequirement
} from "./markdown";

/**
 * Defines the Sourcebook configuration.
 *
 * Markdown written for the configuration must include the page fields described by {@link documentationMarkdownInstructions}.
 * `instructions` adds project-specific guidance and does not replace those fields.
 *
 * @param config - The Sourcebook configuration object or an array of configuration objects.
 * @returns The same Sourcebook configuration object or array of configuration objects that was passed in.
 */
export function defineConfig(
  config: SourcebookConfig | SourcebookConfig[]
): SourcebookConfig | SourcebookConfig[] {
  return config;
}
