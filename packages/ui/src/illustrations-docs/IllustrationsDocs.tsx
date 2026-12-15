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

import { styled, Theme, View } from "@tamagui/core";
import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { BodyText } from "../components/body-text";
import { CodeBlock, Pre } from "../components/code-block";
import { HeadingText } from "../components/heading-text";
import type { IllustrationComponent } from "../components/illustrations";
import * as illustrationsModule from "../components/illustrations";
import {
  BreakersIllustration,
  FittedIllustration,
  KeypadIllustration,
  RiffleIllustration,
  TerrainIllustration
} from "../components/illustrations";
import { InlineCodeText } from "../components/inline-code-text";
import type { PackageCommandCodeBlockProps } from "../components/package-command-code-block";
import { PackageCommandCodeBlock } from "../components/package-command-code-block";
import { SearchInput } from "../components/search-input";
import type { TableOfContentsItem } from "../components/table-of-contents";
import type { TypeNode } from "../components/type-table";
import { TypeTable } from "../components/type-table";
import { filterIconNames } from "../icons-docs";

/** Every illustration in the package, keyed by component name. */
export const allIllustrations: Readonly<Record<string, IllustrationComponent>> =
  Object.fromEntries(
    Object.entries(illustrationsModule).filter(
      ([name, value]) =>
        name.endsWith("Illustration") &&
        typeof value === "function" &&
        "definition" in value
    )
  ) as Record<string, IllustrationComponent>;

export interface IllustrationsDocsProps {
  /**
   * Page title.
   *
   * @defaultValue "Illustrations"
   */
  name?: string;
  /** One or two sentences under the title. */
  summary?: ReactNode;
  /**
   * The illustrations shown in the gallery, keyed by component name.
   *
   * @defaultValue every illustration in the package
   */
  illustrations?: Readonly<Record<string, IllustrationComponent>>;
  /**
   * How to install the illustrations.
   *
   * @defaultValue `cyclone-ui add illustrations`
   */
  install?: PackageCommandCodeBlockProps;
  /** Sample illustrations. Defaults to a row of three. */
  display?: ReactNode;
  /** What the illustrations look like and when to use them. */
  description?: ReactNode;
  /** Usage source, shown above the props. */
  usage?: string;
  /** Labels, motion, and color. */
  accessibility?: ReactNode;
}

const SECTIONS = [
  ["installation", "Installation"],
  ["display", "Display"],
  ["description", "Description"],
  ["themes", "Themes"],
  ["usage", "Usage"],
  ["gallery", "Gallery"],
  ["accessibility", "Accessibility"]
] as const;

type SectionId = (typeof SECTIONS)[number][0];

const DEFAULT_INSTALL: PackageCommandCodeBlockProps = {
  command: "nlx",
  args: ["@cyclone-ui/cli", "add", "illustrations"]
};

const DEFAULT_USAGE = `import { Theme } from "@tamagui/core";
import { BreakersIllustration, TerrainIllustration } from "@/components/illustrations";

export function Example() {
  return (
    <>
      {/* Fills its container's width and answers the pointer */}
      <TerrainIllustration intensity={0.5} />

      {/* The highlight is the theme's primary, so a sub-theme recolors it */}
      <Theme name="danger">
        <BreakersIllustration label="Something went wrong" />
      </Theme>

      {/* The rest pose, still */}
      <TerrainIllustration animated={false} />
    </>
  );
}`;

const PROPS: Record<string, TypeNode> = {
  intensity: {
    type: "number",
    description:
      "How strongly the illustration answers the pointer, from 0 to 1, mapped onto the illustration's own range.",
    default: "0.5"
  },
  animated: {
    type: "boolean",
    description: "Answer the pointer and move. false draws the rest pose.",
    default: "true"
  },
  play: {
    type: "boolean",
    description:
      "Walk the illustration's tour with an unseen pointer until a real one arrives.",
    default: "false"
  },
  label: {
    type: "string",
    description:
      "The accessible label. Defaults to a sentence describing the drawing."
  },
  onRead: {
    type: "(text: string) => void",
    description: 'Hears the read-out: what is under the pointer, or "rest".'
  },
  strokeWidth: {
    type: "number",
    description:
      "The stroke width in pixels. Strokes do not scale with the drawing.",
    default: "0.9"
  },
  palette: {
    type: 'Partial<Record<"plate" | "hi" | "edge" | "mid" | "lo", string>>',
    description:
      "Overrides palette colors with a theme token or a CSS color. Set plate to the surface the illustration sits on."
  }
};

/**
 * Side table of contents for {@link IllustrationsDocs}.
 * Heading ids are the section ids (`#gallery`).
 *
 * ponytail: ids are not prefixed. Prefix them if two illustration pages share a page.
 */
export function illustrationsDocsToc(): TableOfContentsItem[] {
  return SECTIONS.map(([id, title]) => ({ title, url: `#${id}`, depth: 2 }));
}

function Prose({ children }: { children: ReactNode }): ReactNode {
  return typeof children === "string" ? (
    <BodyText>{children}</BodyText>
  ) : (
    children
  );
}

function Code({ children }: { children: string }) {
  return (
    <CodeBlock>
      <Pre>
        <code className="language-tsx">{children}</code>
      </Pre>
    </CodeBlock>
  );
}

function Bullets({ items }: { items: readonly ReactNode[] }) {
  return (
    <View
      render="ul"
      flexDirection="column"
      gap="md"
      margin={0}
      padding={0}
      style={{ listStyleType: "none" }}>
      {items.map((item, index) => (
        // Points have no id.
        <View key={index} render="li" flexDirection="row" gap="md">
          <BodyText color="subtle">•</BodyText>
          <BodyText flexShrink={1}>{item}</BodyText>
        </View>
      ))}
    </View>
  );
}

const Card = styled(View, {
  name: "IllustrationsDocsCard",
  flexDirection: "column",
  gap: "md",
  padding: "lg",
  borderWidth: 1,
  borderColor: "hairline",
  borderRadius: "lg",
  backgroundColor: "canvas"
});

export interface IllustrationShowcaseProps {
  /** Illustrations to show. Defaults to a row of three. */
  children?: ReactNode;
}

/** A bordered panel of sample illustrations, wrapped. */
export function IllustrationShowcase({ children }: IllustrationShowcaseProps) {
  return (
    <View
      flexDirection="row"
      flexWrap="wrap"
      gap="xl"
      width="100%"
      padding="xl"
      borderWidth={1}
      borderColor="hairline"
      borderRadius="lg"
      backgroundColor="canvas">
      {children ?? (
        <>
          <View flexBasis={200} flexGrow={1}>
            <TerrainIllustration />
          </View>
          <View flexBasis={200} flexGrow={1}>
            <RiffleIllustration />
          </View>
          <View flexBasis={200} flexGrow={1}>
            <KeypadIllustration />
          </View>
        </>
      )}
    </View>
  );
}

function DefaultDescription({ count }: { count: number }) {
  return (
    <View flexDirection="column" gap="lg">
      <BodyText>
        {`${count} isometric line illustrations that answer the pointer, built on the Hairline engine and painted with theme tokens. Each one is a small physical scene, a field of pillars, a gear train, a deck of cards, that moves on a spring as the pointer crosses it and settles back to a rest pose.`}
      </BodyText>
      <Bullets
        items={[
          "Use one per view, for an empty state, an error page, a success page, or a section hero. Several moving scenes compete for attention.",
          <>
            Keep <InlineCodeText>intensity</InlineCodeText> near the default.
            Turn it down where the illustration sits beside text the reader is
            working through.
          </>,
          <>
            Set <InlineCodeText>palette.plate</InlineCodeText> to the surface
            behind the illustration, so its solids match the background.
          </>
        ]}
      />
    </View>
  );
}

function ThemedCard({
  theme,
  caption,
  children
}: {
  theme?: string;
  caption: string;
  children: ReactNode;
}) {
  const card = (
    <Card flexBasis={220} flexGrow={1}>
      {children}
      <BodyText size="sm" color="subtle">
        {caption}
      </BodyText>
    </Card>
  );

  return theme ? <Theme name={theme as never}>{card}</Theme> : card;
}

/**
 * The highlight is the theme's `primary`: the default theme, an error state in
 * `danger`, and a success state in `success`.
 */
export function IllustrationThemes() {
  return (
    <View flexDirection="row" flexWrap="wrap" gap="xl" width="100%">
      <ThemedCard caption="The default theme. The highlight is primary.">
        <TerrainIllustration />
      </ThemedCard>
      <ThemedCard
        theme="danger"
        caption="An error state, in the danger theme: one breaker tripped.">
        <BreakersIllustration />
      </ThemedCard>
      <ThemedCard
        theme="success"
        caption="A success state, in the success theme: the last piece dropped in.">
        <FittedIllustration />
      </ThemedCard>
    </View>
  );
}

export interface IllustrationSetProps {
  /**
   * Illustrations keyed by component name.
   *
   * @defaultValue every illustration in the package
   */
  illustrations?: Readonly<Record<string, IllustrationComponent>>;
}

function GalleryItem({
  name,
  Illustration
}: {
  name: string;
  Illustration: IllustrationComponent;
}) {
  const [read, setRead] = useState("");

  return (
    <Card width={240}>
      <Illustration onRead={setRead} />
      <View flexDirection="row" justifyContent="space-between" gap="md">
        <BodyText size="xs" fontFamily="code" color="emphasis">
          {name}
        </BodyText>
        <BodyText
          size="xs"
          fontFamily="code"
          color="subtle"
          numberOfLines={1}
          flexShrink={1}
          aria-live="polite">
          {read}
        </BodyText>
      </View>
      <BodyText size="xs" color="subtle">
        {Illustration.definition.means}
      </BodyText>
    </Card>
  );
}

/** A searchable grid of illustrations, each with its name and what it shows. */
export function IllustrationGallery({
  illustrations = allIllustrations
}: IllustrationSetProps) {
  const [query, setQuery] = useState("");
  const names = useMemo(() => Object.keys(illustrations), [illustrations]);
  const matches = useMemo(
    () => filterIconNames(names, query),
    [names, query]
  );

  return (
    <View flexDirection="column" gap="xl" width="100%">
      <SearchInput
        value={query}
        onChange={(event: CustomEvent<string>) => setQuery(event.detail)}>
        <SearchInput.TextBox
          aria-label="Search illustrations"
          placeholder={`Search ${names.length} illustrations...`}
        />
      </SearchInput>
      <BodyText size="sm" color="subtle" aria-live="polite">
        {query.trim()
          ? `${matches.length} of ${names.length} illustrations.`
          : `${names.length} illustrations. Move the pointer over one to see it answer.`}
      </BodyText>
      {matches.length > 0 ? (
        <View flexDirection="row" flexWrap="wrap" gap="xl" width="100%">
          {matches.map(name => (
            <GalleryItem
              key={name}
              name={name}
              Illustration={illustrations[name]!}
            />
          ))}
        </View>
      ) : (
        <BodyText color="subtle">{`No illustrations match “${query.trim()}”.`}</BodyText>
      )}
    </View>
  );
}

const DEFAULT_ACCESSIBILITY = (
  <Bullets
    items={[
      <>
        Each illustration is labelled with a sentence describing the drawing.
        Pass <InlineCodeText>label</InlineCodeText> to say what it means in
        context, such as “Page not found”.
      </>,
      <>
        When the user prefers reduced motion, illustrations hold their rest
        pose. Pass <InlineCodeText>animated={"{false}"}</InlineCodeText> where
        motion would distract.
      </>,
      "Do not carry meaning in the illustration alone. Pair an error or success illustration with a heading that says what happened."
    ]}
  />
);

function sectionBody(
  id: SectionId,
  props: IllustrationsDocsProps,
  illustrations: Readonly<Record<string, IllustrationComponent>>
): ReactNode {
  switch (id) {
    case "installation":
      return (
        <PackageCommandCodeBlock {...(props.install ?? DEFAULT_INSTALL)} />
      );
    case "display":
      return props.display ?? <IllustrationShowcase />;
    case "description":
      return props.description != null ? (
        <Prose>{props.description}</Prose>
      ) : (
        <DefaultDescription count={Object.keys(illustrations).length} />
      );
    case "themes":
      return <IllustrationThemes />;
    case "usage":
      return (
        <View flexDirection="column" gap="xl" width="100%">
          <Code>{props.usage ?? DEFAULT_USAGE}</Code>
          <TypeTable id="usage-props" type={PROPS} />
        </View>
      );
    case "gallery":
      return <IllustrationGallery illustrations={illustrations} />;
    case "accessibility":
      return props.accessibility != null ? (
        <Prose>{props.accessibility}</Prose>
      ) : (
        DEFAULT_ACCESSIBILITY
      );
  }
}

/**
 * An illustration set's page: how to install it, sample illustrations, how
 * themes color them, usage and props, and a searchable gallery.
 * Every section has a default for this package's illustrations; pass a prop
 * to replace one.
 */
export function IllustrationsDocs(props: IllustrationsDocsProps) {
  const illustrations = props.illustrations ?? allIllustrations;

  return (
    <View flexDirection="column" gap="4xl" width="100%" minWidth={0}>
      <View flexDirection="column" gap="lg">
        <HeadingText render="h1" level="title">
          {props.name ?? "Illustrations"}
        </HeadingText>
        {props.summary != null ? <Prose>{props.summary}</Prose> : null}
      </View>
      {SECTIONS.map(([id, title]) => (
        <View key={id} flexDirection="column" gap="xl" width="100%">
          <HeadingText render="h2" level="lg" id={id}>
            {title}
          </HeadingText>
          {sectionBody(id, props, illustrations)}
        </View>
      ))}
    </View>
  );
}
