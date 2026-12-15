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
import { ComponentCatalog } from "./ComponentCatalog";

function render(node: React.ReactNode): string {
  return renderToStaticMarkup(
    <TamaguiProvider config={config} defaultTheme="light">
      {node}
    </TamaguiProvider>
  );
}

describe("ComponentCatalog", () => {
  it("renders one linked card per component with its cover", () => {
    const html = render(
      <ComponentCatalog
        components={[
          {
            name: "Button",
            href: "/docs/components/button",
            summary: "Start an action.",
            cover: "/covers/button.svg"
          },
          {
            name: "Checkbox",
            href: "/docs/components/checkbox",
            cover: { src: "/covers/checkbox.svg" },
            coverAlt: "A checked box"
          },
          { name: "Tooltip", href: "/docs/components/tooltip" }
        ]}
      />
    );

    expect(html).toContain('href="/docs/components/button"');
    expect(html).toContain('href="/docs/components/checkbox"');
    expect(html).toContain('href="/docs/components/tooltip"');
    expect(html).toContain('src="/covers/button.svg"');
    expect(html).toContain('src="/covers/checkbox.svg"');
    expect(html).toContain('alt="A checked box"');
    expect(html).toContain("Start an action.");
    expect(html.match(/<img/g)).toHaveLength(2);
  });

  it("renders nothing without components", () => {
    expect(render(<ComponentCatalog components={[]} />)).not.toContain("<a");
  });
});
