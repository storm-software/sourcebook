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
import { CogIllustration, FlagIllustration } from "../components/illustrations";
import {
  allIllustrations,
  IllustrationsDocs,
  illustrationsDocsToc
} from "./IllustrationsDocs";

describe("allIllustrations", () => {
  it("collects only illustration components", () => {
    expect(allIllustrations.CogIllustration).toBe(CogIllustration);
    expect(allIllustrations).not.toHaveProperty("createIllustration");
    expect(Object.keys(allIllustrations).length).toBeGreaterThan(30);
  });
});

describe("IllustrationsDocs", () => {
  it("renders every section and one card per illustration", () => {
    const html = renderToStaticMarkup(
      <TamaguiProvider config={config} defaultTheme="light">
        <IllustrationsDocs
          illustrations={{ CogIllustration, FlagIllustration }}
          summary="Line illustrations."
        />
      </TamaguiProvider>
    );

    for (const item of illustrationsDocsToc()) {
      expect(html).toContain(`id="${item.url.slice(1)}"`);
    }
    expect(html).toContain("Line illustrations.");
    expect(html).toContain("@cyclone-ui/cli add illustrations");
    expect(html).toContain("CogIllustration");
    expect(html).toContain("FlagIllustration");
    expect(html).toContain("2 illustrations.");
  });
});
