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

"use client";

import { View } from "@tamagui/core";
import type { ReactNode } from "react";
import { BodyText } from "../components/body-text";
import { HeadingText } from "../components/heading-text";

export interface ComponentCatalogItem {
  /** Public name of the component. */
  name: string;
  /** URL of the component's page. */
  href: string;
  /** One sentence on what it is for. */
  summary?: ReactNode;
  /**
   * The cover image: a URL, or a static image import (`{ src }`).
   * Leave it out to show an empty panel.
   */
  cover?: string | { src: string };
  /**
   * Alt text for the cover.
   *
   * @defaultValue "" (the card's name already labels the link)
   */
  coverAlt?: string;
}

export interface ComponentCatalogProps {
  /** The components, in display order. */
  components: readonly ComponentCatalogItem[];
}

function CatalogCard({
  name,
  href,
  summary,
  cover,
  coverAlt = ""
}: ComponentCatalogItem) {
  const src = typeof cover === "string" ? cover : cover?.src;

  return (
    <View
      render={<a href={href} />}
      flexDirection="column"
      minWidth={0}
      overflow="hidden"
      borderWidth={1}
      borderColor="hairline hover:primary-hovered"
      borderRadius="lg"
      backgroundColor="canvas"
      boxShadow="none focus-visible:ring-offset"
      outlineStyle="focus-visible:none"
      cursor="pointer"
      style={{ textDecoration: "none" }}>
      <View
        width="100%"
        aspectRatio={16 / 10}
        backgroundColor="floating"
        borderBottomWidth={1}
        borderColor="hairline">
        {src ? (
          <View
            render={<img src={src} alt={coverAlt} loading="lazy" />}
            width="100%"
            height="100%"
            style={{ objectFit: "cover" }}
          />
        ) : null}
      </View>
      <View flexDirection="column" gap="xs" padding="lg">
        <HeadingText render="h3" level="md">
          {name}
        </HeadingText>
        {summary != null && summary !== "" ? (
          <BodyText size="sm" color="subtle">
            {summary}
          </BodyText>
        ) : null}
      </View>
    </View>
  );
}

/**
 * A grid of cards, one per component, each with a cover image, its name, and
 * a summary. A card links to the component's page.
 * For groups, write a `##` heading per group and one catalog under each.
 */
export function ComponentCatalog({ components }: ComponentCatalogProps) {
  if (components.length === 0) return null;

  return (
    <View
      width="100%"
      style={{
        display: "grid",
        gap: 24,
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))"
      }}>
      {components.map(item => (
        <CatalogCard key={item.href} {...item} />
      ))}
    </View>
  );
}
