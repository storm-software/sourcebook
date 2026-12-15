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
import type { ColorsDocsProps } from "./ColorsDocs";
import { ColorsDocs, colorsDocsOutline, colorsDocsToc } from "./ColorsDocs";

const props: ColorsDocsProps = {
  summary:
    "Use semantic tokens in components; reach for scales only to define them.",
  scales: [
    {
      name: "Red",
      description: "Errors and destructive actions.",
      tokens: [
        { name: "color.red.1", value: "#e2819a" },
        { name: "color.red.2", value: "#dd6c89" }
      ]
    },
    {
      name: "Blue",
      tokens: [
        { name: "color.blue.1", value: "#abcaff" },
        { name: "color.blue.2", value: "#8cb6ff" }
      ]
    },
    { name: "Empty", tokens: [] }
  ],
  sections: [
    {
      title: "Text & Icons",
      description: "Foreground colors for copy and icons.",
      tokens: [
        {
          name: "color.ink",
          value: "#555659",
          alias: "color.neutral.10",
          description: "Default text and icon color."
        }
      ],
      guidance: "Do not set body copy in emphasis."
    },
    { title: "Unused", tokens: [] }
  ]
};

describe("colorsDocsOutline", () => {
  it("lists the scales, then one section per semantic group with tokens", () => {
    expect(colorsDocsOutline(props)).toEqual([
      { id: "scales", title: "Scales" },
      { id: "text-icons", title: "Text & Icons" }
    ]);
    expect(colorsDocsToc({ sections: props.sections }).map(i => i.url)).toEqual(
      ["#text-icons"]
    );
  });
});

describe("ColorsDocs", () => {
  it("renders a scale grid with shared step headers and the semantic sections", () => {
    const html = renderToStaticMarkup(
      <TamaguiProvider config={config} defaultTheme="light">
        <ColorsDocs {...props} />
      </TamaguiProvider>
    );

    expect(html).toContain('id="scales"');
    expect(html).toContain("Errors and destructive actions.");
    expect(html).toContain("color.red.1, #e2819a");
    expect(html).toContain("color.blue.2, #8cb6ff");
    expect(html).not.toContain("Empty");
    expect(html).toContain('id="text-icons"');
    expect(html).toContain("color.ink, #555659");
    expect(html).toContain("→ color.neutral.10");
    expect(html).toContain("Default text and icon color.");
    expect(html).toContain("Do not set body copy in emphasis.");
    expect(html).not.toContain("Unused");
  });
});
