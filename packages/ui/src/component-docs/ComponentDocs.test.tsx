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
import type { ComponentDocsProps } from "./ComponentDocs";
import {
  ComponentDocs,
  ComponentDocsOutline,
  ComponentDocsToc
} from "./ComponentDocs";

function Swatch({ label = "On" }: { label?: string }) {
  return <span>{label}</span>;
}

const base: ComponentDocsProps<{ label?: string }> = {
  name: "Checkbox",
  summary: "Select one or more items, or turn an item on or off.",
  features: ["Select one or more options from a list.", "   "],
  display: {
    component: Swatch,
    code: `<Swatch label="On" />`
  },
  usage: {
    label: {
      type: "string",
      description: "The visible label."
    }
  }
};

describe("ComponentDocsOutline", () => {
  it("keeps features, display, and usage, and drops empty sections", () => {
    expect(ComponentDocsOutline(base).map(section => section.id)).toEqual([
      "features",
      "display",
      "usage"
    ]);
    expect(ComponentDocsToc(base).map(item => item.url)).toEqual([
      "#features",
      "#display",
      "#usage"
    ]);
  });

  it("adds a section only when it has something of its own to say", () => {
    expect(
      ComponentDocsOutline({
        ...base,
        description: "A parent checkbox selects every child at once.",
        anatomy: {
          vector: <svg role="img" />,
          text: "Container and icon."
        },
        install: { packageName: "@cyclone-ui/checkbox" },
        states: [
          { title: "Disabled", component: Swatch, fixed: { label: "Off" } }
        ],
        guidelines: "Keep the label short enough to scan.",
        behavior: "Checking the parent checks every child.",
        specs: "The touch target is 48px.",
        layout: "Group related boxes in a side sheet on a wide screen.",
        accessibility: "The label is the accessible name.",
        related: "Use a radio button to pick one option.",
        resources: "Design kit."
      }).map(section => section.id)
    ).toEqual([
      "features",
      "installation",
      "display",
      "description",
      "anatomy",
      "states",
      "usage",
      "guidelines",
      "behavior",
      "specs",
      "layout",
      "accessibility",
      "related",
      "resources"
    ]);
  });
});

describe("ComponentDocs", () => {
  it("renders the name, the live example, its source, and the prop table", () => {
    const html = renderToStaticMarkup(
      <TamaguiProvider config={config} defaultTheme="light">
        <ComponentDocs
          {...base}
          install={{ packageName: "@cyclone-ui/checkbox" }}
        />
      </TamaguiProvider>
    );

    expect(html).toContain("Checkbox");
    expect(html).toContain("Select one or more options from a list.");
    expect(html).toContain("On");
    expect(html).toContain("Swatch");
    expect(html).toContain("label?");
    expect(html).toContain('id="features"');
    expect(html).toContain('id="installation"');
    expect(html).toContain("pnpm add @cyclone-ui/checkbox");
    expect(html).toContain('id="display"');
    expect(html).toContain('id="usage"');
    expect(html).not.toContain('id="description"');
    expect(html).not.toContain('id="anatomy"');
    expect(html).not.toContain('id="states"');
    expect(html).not.toContain('id="guidelines"');
  });
});
