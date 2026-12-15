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

// No "use client": React Server Components cannot read keys of an object exported from a client module.
import { ColorScales, ColorTokenList } from "./colors-docs";
import { ComponentCatalog } from "./component-docs";
import { AsyncAPIDocs } from "./components/asyncapi-docs";
import {
  DesignGuideline,
  DesignGuidelineAvoid,
  DesignGuidelinePrefer
} from "./components/design-guideline";
import { FontPreview } from "./components/font-preview";
import { GraphQLDocs } from "./components/graphql-docs";
import { ModelContextProtocolDocs } from "./components/model-context-protocol-docs";
import { OpenAPIDocs } from "./components/openapi-docs";
import { PackageCommandCodeBlock } from "./components/package-command-code-block";
import { Story } from "./components/story";
import { TypeTable } from "./components/type-table";
import { defaultComponents } from "./DocsBody";
import {
  FontCharacters,
  FontFamilies,
  FontGlyphs,
  FontHero,
  FontStats
} from "./font-docs";
import { IconGallery, IconShowcase, IconVariants } from "./icons-docs";
import {
  IllustrationGallery,
  IllustrationShowcase,
  IllustrationThemes
} from "./illustrations-docs";

/**
 * Components for an MDX page, such as `mdx-components.tsx` in a Fumadocs app.
 * Element overrides from {@link defaultComponents}, plus the docs section
 * components, so a page can use `<TypeTable />` or `<ColorScales />` without
 * importing it.
 */
export const mdxComponents = {
  ...defaultComponents,
  AsyncAPIDocs,
  ColorScales,
  ColorTokenList,
  ComponentCatalog,
  DesignGuideline,
  DesignGuidelineAvoid,
  DesignGuidelinePrefer,
  FontCharacters,
  FontFamilies,
  FontGlyphs,
  FontHero,
  FontPreview,
  FontStats,
  GraphQLDocs,
  IconGallery,
  IconShowcase,
  IconVariants,
  IllustrationGallery,
  IllustrationShowcase,
  IllustrationThemes,
  ModelContextProtocolDocs,
  OpenAPIDocs,
  PackageCommandCodeBlock,
  Story,
  TypeTable
};
