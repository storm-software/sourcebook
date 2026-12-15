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
import { Bell, Heart } from "../components/icons";
import { filterIconNames, IconsDocs, iconsDocsToc } from "./IconsDocs";

describe("filterIconNames", () => {
  const names = ["ArrowDown", "ArrowUp", "Bell", "BellOff"];

  it("returns every name for an empty query", () => {
    expect(filterIconNames(names, "  ")).toEqual(names);
  });

  it("ignores case, spaces, and dashes", () => {
    expect(filterIconNames(names, "arrow-down")).toEqual(["ArrowDown"]);
    expect(filterIconNames(names, "BELL")).toEqual(["Bell", "BellOff"]);
    expect(filterIconNames(names, "bell off")).toEqual(["BellOff"]);
    expect(filterIconNames(names, "zzz")).toEqual([]);
  });
});

describe("IconsDocs", () => {
  it("renders every section and one tile per icon", () => {
    const html = renderToStaticMarkup(
      <TamaguiProvider config={config} defaultTheme="light">
        <IconsDocs icons={{ Bell, Heart }} summary="Line icons." />
      </TamaguiProvider>
    );

    for (const item of iconsDocsToc()) {
      expect(html).toContain(`id="${item.url.slice(1)}"`);
    }
    expect(html).toContain("Line icons.");
    expect(html).toContain("@cyclone-ui/cli add icons");
    expect(html).toContain('aria-label="Copy Bell"');
    expect(html).toContain('aria-label="Copy Heart"');
    expect(html).toContain("2 icons. Press an icon to copy its name.");
    expect(html).not.toContain("Show all");
  });

  it("shows the first 100 icons until Show all is pressed", () => {
    const icons = Object.fromEntries(
      Array.from({ length: 101 }, (_, i) => [`Icon${i}`, Bell])
    );
    const html = renderToStaticMarkup(
      <TamaguiProvider config={config} defaultTheme="light">
        <IconsDocs icons={icons} />
      </TamaguiProvider>
    );

    expect(html).toContain('aria-label="Copy Icon99"');
    expect(html).not.toContain('aria-label="Copy Icon100"');
    expect(html).toContain("Show all 101 icons");
  });
});
