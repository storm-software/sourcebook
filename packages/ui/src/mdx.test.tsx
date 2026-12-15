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

import { config } from "@cyclone-ui/tokens/tamagui";
import { TamaguiProvider } from "@tamagui/core";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { exampleDocument as asyncAPIExample } from "./components/asyncapi-docs/example";
import { exampleIntrospection } from "./components/graphql-docs/example";
import { Bell } from "./components/icons";
import { exampleDocument as mcpExample } from "./components/model-context-protocol-docs/example";
import { exampleDocument as openAPIExample } from "./components/openapi-docs/example";
import { mdxComponents } from "./mdx";

const {
  AsyncAPIDocs,
  ColorScales,
  ColorTokenList,
  DesignGuideline,
  DesignGuidelineAvoid,
  DesignGuidelinePrefer,
  FontCharacters,
  FontGlyphs,
  FontHero,
  FontStats,
  GraphQLDocs,
  IconVariants,
  ModelContextProtocolDocs,
  OpenAPIDocs
} = mdxComponents;

function render(children: ReactNode): string {
  return renderToStaticMarkup(
    <TamaguiProvider config={config} defaultTheme="light">
      {children}
    </TamaguiProvider>
  );
}

const red = { name: "color.red.5", value: "#e5484d" };

describe("mdxComponents", () => {
  it("renders section content without headings, so Markdown owns the outline", () => {
    const html = render(
      <>
        <ColorScales scales={[{ name: "Red", tokens: [red] }]} />
        <ColorTokenList
          tokens={[
            { name: "color.ink", value: "#111", alias: "color.neutral.10" }
          ]}
        />
        <FontHero
          name="Inter"
          metrics={[{ label: "Cap height", value: "710" }]}
        />
        <FontStats stats={[{ value: "9", label: "Weights" }]} />
        <FontCharacters characters="Aa Bb" />
        <FontGlyphs glyphs={["&"]} />
        <IconVariants icons={{ Bell }} />
      </>
    );

    expect(html).not.toMatch(/<h[1-6]/);
    for (const text of [
      "Red",
      "color.ink",
      "→ color.neutral.10",
      "Inter",
      "Cap height",
      "Weights",
      "Aa Bb",
      "&amp;",
      "regular"
    ]) {
      expect(html).toContain(text);
    }
  });

  it("renders nothing for empty data, and an h1 only when asked", () => {
    expect(
      render(
        <>
          <ColorScales scales={[{ name: "Red", tokens: [] }]} />
          <ColorTokenList tokens={[]} />
          <FontStats stats={[]} />
          <FontGlyphs glyphs={[" "]} />
          <FontCharacters characters="" />
        </>
      )
    ).toBe(render(null));
    expect(render(<FontHero name="Inter" render="h1" />)).toMatch(/<h1/);
  });

  it("renders design guidelines and API references", () => {
    const html = render(
      <>
        <DesignGuideline title="Use one primary action">
          <DesignGuidelinePrefer description="One primary button per view." />
          <DesignGuidelineAvoid description="Two primary buttons side by side." />
        </DesignGuideline>
        <OpenAPIDocs document={openAPIExample} playground={false} />
        <AsyncAPIDocs document={asyncAPIExample} playground={false} />
        <GraphQLDocs introspection={exampleIntrospection} playground={false} />
        <ModelContextProtocolDocs document={mcpExample} />
      </>
    );

    for (const text of [
      "Use one primary action",
      "Prefer",
      "One primary button per view.",
      "Avoid",
      openAPIExample.info.title,
      asyncAPIExample.info.title,
      mcpExample.serverInfo.name
    ]) {
      expect(html).toContain(text);
    }
  });
});
