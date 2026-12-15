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
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { FontDocsProps } from "./FontDocs";
import { FontDocs, fontDocsOutline, fontDocsToc } from "./FontDocs";

const base: FontDocsProps = {
  name: "Geist",
  summary: "A typeface for developers and designers."
};

describe("fontDocsOutline", () => {
  it("keeps the character set and the preview, and drops empty sections", () => {
    expect(fontDocsOutline(base).map(section => section.id)).toEqual([
      "characters",
      "preview"
    ]);
    expect(fontDocsToc(base).map(item => item.url)).toEqual([
      "#characters",
      "#preview"
    ]);
  });

  it("adds a section only when it has something of its own to say", () => {
    expect(
      fontDocsOutline({
        ...base,
        cover: <img alt="Geist in use" src="/geist.png" />,
        description: "It started as a monospace face.",
        stats: [{ value: "9", label: "Weights" }],
        families: [{ name: "Geist Mono" }],
        glyphs: ["A", " "],
        install: { packageName: "geist" },
        usage: `import { GeistSans } from "geist/font/sans";`
      }).map(section => section.id)
    ).toEqual([
      "cover",
      "description",
      "families",
      "characters",
      "glyphs",
      "preview",
      "installation",
      "usage"
    ]);
  });

  it("leaves the character set out when the sample is empty", () => {
    expect(
      fontDocsOutline({ ...base, characters: "  " }).map(section => section.id)
    ).toEqual(["preview"]);
  });
});

describe("FontDocs", () => {
  it("renders the name in a heading, the metrics, the character set, and a preview", () => {
    const html = renderToStaticMarkup(
      <TamaguiProvider config={config} defaultTheme="light">
        <FontDocs
          {...base}
          metrics={[
            { label: "Cap height", value: "710" },
            { label: "Descender", value: "-150" }
          ]}
          stats={[{ value: "9", label: "Weights" }]}
          cover={<img alt="Geist in use" src="/geist.png" />}
          families={[{ name: "Geist Mono", href: "/font/mono" }]}
          glyphs={["Æ"]}
          install={{ packageName: "geist" }}
          usage={`import { GeistSans } from "geist/font/sans";`}
        />
      </TamaguiProvider>
    );

    expect(html).toContain("<h1");
    expect(html).toContain("Geist");
    expect(html).toContain("A typeface for developers and designers.");
    expect(html).toContain("Cap height");
    expect(html).toContain("710");
    expect(html).toContain("-150");
    expect(html).toContain("Geist in use");
    expect(html).toContain("Aa Bb Cc");
    expect(html).toContain("Weights");
    expect(html).toContain("Geist Mono");
    expect(html).toContain("/font/mono");
    expect(html).toContain("Æ");
    expect(html).toContain("Type here to preview text");
    expect(html).toContain("pnpm add geist");
    expect(html).toContain("GeistSans");
    expect(html).toContain('id="cover"');
    expect(html).toContain('id="description"');
    expect(html).toContain('id="characters"');
    expect(html).toContain('id="preview"');
    expect(html).toContain('id="installation"');
    expect(html).toContain('id="usage"');
  });
});
