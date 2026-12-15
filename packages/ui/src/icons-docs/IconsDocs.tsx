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

import { styled, View } from "@tamagui/core";
import type { ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { BodyText } from "../components/body-text";
import { Button } from "../components/button";
import { CodeBlock, Pre } from "../components/code-block";
import { writeClipboard } from "../components/copy-button/clipboard";
import { HeadingText } from "../components/heading-text";
import type { IconComponent, IconVariant } from "../components/icons";
import {
  allIcons,
  Bell,
  Cog,
  ConfirmCircle,
  Heart,
  ICON_VARIANTS,
  Loading,
  Moon,
  Star,
  Sunny
} from "../components/icons";
import { InlineCodeText } from "../components/inline-code-text";
import type { PackageCommandCodeBlockProps } from "../components/package-command-code-block";
import { PackageCommandCodeBlock } from "../components/package-command-code-block";
import { SearchInput } from "../components/search-input";
import type { TableOfContentsItem } from "../components/table-of-contents";
import type { TypeNode } from "../components/type-table";
import { TypeTable } from "../components/type-table";

export interface IconsDocsProps {
  /**
   * Page title.
   *
   * @defaultValue "Icons"
   */
  name?: string;
  /** One or two sentences under the title. */
  summary?: ReactNode;
  /**
   * The icons shown in the gallery, keyed by component name.
   *
   * @defaultValue every icon in the package
   */
  icons?: Readonly<Record<string, IconComponent>>;
  /**
   * How to install the icons.
   *
   * @defaultValue `cyclone-ui add icons`
   */
  install?: PackageCommandCodeBlockProps;
  /** Sample icons. Defaults to a row of variants and colors. */
  display?: ReactNode;
  /** What the icons look like and when to use them. */
  description?: ReactNode;
  /** Usage source, shown above the props. */
  usage?: string;
  /** Labels, motion, and direction. */
  accessibility?: ReactNode;
}

const SECTIONS = [
  ["installation", "Installation"],
  ["display", "Display"],
  ["description", "Description"],
  ["variants", "Variants"],
  ["usage", "Usage"],
  ["gallery", "Gallery"],
  ["accessibility", "Accessibility"]
] as const;

type SectionId = (typeof SECTIONS)[number][0];

const DEFAULT_INSTALL: PackageCommandCodeBlockProps = {
  command: "nlx",
  args: ["@cyclone-ui/cli", "add", "icons"]
};

const DEFAULT_USAGE = `import { Bell, ConfirmCircle, Search } from "@/components/icons";

export function Example() {
  return (
    <>
      {/* 24px by default; set a color, since icons do not inherit text color */}
      <Search color="ink" />

      {/* Size and color accept tokens, pixels, or CSS colors */}
      <ConfirmCircle size="xl" color="data-green-emphasis" variant="filled" />

      {/* Loops keep moving after the icon is drawn */}
      <Bell size={32} color="primary" variant="loop" aria-label="New notifications" />

      {/* Render the final frame without the drawing animation */}
      <Search color="subtle" animated={false} aria-hidden />
    </>
  );
}`;

const VARIANT_NOTES: Record<IconVariant, string> = {
  regular: "1.5px strokes. The default, for body text and dense UI.",
  bold: "2px strokes. For small sizes and busy backgrounds.",
  loop: "Keeps animating after it is drawn. For ongoing status.",
  filled: "Solid shapes. For selected and active states.",
  "filled-loop": "Solid and animating. For an active, ongoing state."
};

const PROPS: Record<string, TypeNode> = {
  size: {
    type: "number | SizeTokens | FontSizeTokens",
    description:
      "Width and height. A number is pixels; a string is a size token, or a font size token to match text.",
    default: "24"
  },
  color: {
    type: "ColorTokens | string",
    description: "A theme color, such as ink or primary, or any CSS color.",
    default: '"#000"'
  },
  variant: {
    type: '"regular" | "bold" | "loop" | "filled" | "filled-loop"',
    description:
      "The style. When an icon lacks it, the closest one it has is used: same fill first, then same looping.",
    default: '"regular"'
  },
  animated: {
    type: "boolean",
    description:
      "Draw the icon in when it mounts or its variant changes. Reduced motion always shows the final frame.",
    default: "true"
  },
  mirrored: {
    type: "boolean",
    description: "Flip horizontally, for right-to-left layouts.",
    default: "false"
  }
};

/**
 * Side table of contents for {@link IconsDocs}.
 * Heading ids are the section ids (`#gallery`).
 *
 * ponytail: ids are not prefixed. Prefix them if two icon pages share a page.
 */
export function iconsDocsToc(): TableOfContentsItem[] {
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

const Panel = styled(View, {
  name: "IconsDocsPanel",
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "center",
  gap: "3xl",
  width: "100%",
  padding: "3xl",
  borderWidth: 1,
  borderColor: "hairline",
  borderRadius: "lg"
});

export interface IconShowcaseProps {
  /** Icons to show. Defaults to a row of variants and colors. */
  children?: ReactNode;
}

/** A bordered panel of sample icons, centered and wrapped. */
export function IconShowcase({ children }: IconShowcaseProps) {
  return <Panel>{children ?? <DefaultSamples />}</Panel>;
}

function DefaultSamples() {
  return (
    <>
      <Bell size={40} color="ink" />
      <Heart size={40} color="data-red-emphasis" variant="filled" />
      <Cog size={40} color="primary" variant="loop" />
      <Star size={40} color="data-yellow-emphasis" variant="filled" />
      <ConfirmCircle size={40} color="data-green-emphasis" variant="bold" />
      <Sunny size={40} color="data-orange-emphasis" variant="filled-loop" />
      <Moon size={40} color="data-purple-emphasis" />
      <Loading size={40} color="data-blue-emphasis" />
    </>
  );
}

function DefaultDescription({ count }: { count: number }) {
  return (
    <View flexDirection="column" gap="lg">
      <BodyText>
        {`${count} rounded line icons on a 24×24 grid, adapted from line-md. Each one draws itself in when it mounts or changes variant, so state changes read as motion rather than a swap. The set covers interface glyphs, arrows, devices, file types, and brand logos.`}
      </BodyText>
      <Bullets
        items={[
          <>
            Use <InlineCodeText>regular</InlineCodeText> beside text and in
            toolbars, and <InlineCodeText>bold</InlineCodeText> below 20px or on
            busy backgrounds.
          </>,
          <>
            Use <InlineCodeText>filled</InlineCodeText> for a selected or active
            state, such as a favorited star, next to its line counterpart.
          </>,
          <>
            Save <InlineCodeText>loop</InlineCodeText> variants for ongoing work
            such as loading or syncing. Motion draws the eye, so keep one per
            view.
          </>,
          "Pair an icon with a text label wherever space allows. Few icons are understood on their own."
        ]}
      />
    </View>
  );
}

export interface IconSetProps {
  /**
   * Icons keyed by component name.
   *
   * @defaultValue every icon in the package
   */
  icons?: Readonly<Record<string, IconComponent>>;
}

/** One card per variant: a sample, when to use it, and how many icons have it. */
export function IconVariants({ icons = allIcons }: IconSetProps) {
  const counts = useMemo(() => {
    const all = Object.values(icons);

    return Object.fromEntries(
      ICON_VARIANTS.map(variant => [
        variant,
        all.filter(icon => icon.variants?.includes(variant)).length
      ])
    ) as Record<IconVariant, number>;
  }, [icons]);

  return (
    <View flexDirection="row" flexWrap="wrap" gap="xl" width="100%">
      {ICON_VARIANTS.map(variant => (
        <View
          key={variant}
          flexBasis={160}
          flexGrow={1}
          gap="md"
          padding="xl"
          borderWidth={1}
          borderColor="hairline"
          borderRadius="lg">
          <Bell size={32} color="ink" variant={variant} />
          <BodyText fontFamily="code" fontWeight="medium" color="emphasis">
            {variant}
          </BodyText>
          <BodyText size="sm" color="subtle">
            {VARIANT_NOTES[variant]}
          </BodyText>
          <BodyText size="xs" color="subtle">
            {`${counts[variant]} icons`}
          </BodyText>
        </View>
      ))}
    </View>
  );
}

const Tile = styled(View, {
  name: "IconsDocsTile",
  render: "button",
  alignItems: "center",
  justifyContent: "center",
  gap: "md",
  width: 112,
  height: 96,
  padding: "md",
  borderWidth: 1,
  borderColor: "hairline",
  borderRadius: "md",
  backgroundColor: "transparent hover:surface-hovered",
  cursor: "pointer",
  outlineStyle: "none",
  boxShadow: "none focus-visible:ring-offset",
  transition: "200ms",
  scale: "1 press:0.96"
});

// Each tile runs its own drawing animation, so the full set is opt-in.
const GALLERY_LIMIT = 100;

const normalize = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Icon names that contain `query`, ignoring case, spaces, and dashes. */
export function filterIconNames(
  names: readonly string[],
  query: string
): string[] {
  const needle = normalize(query);

  return needle
    ? names.filter(name => normalize(name).includes(needle))
    : [...names];
}

/**
 * A searchable grid of icons. Pressing an icon copies its name.
 * The first 100 matches render until the reader asks for all of them.
 */
export function IconGallery({ icons = allIcons }: IconSetProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const names = useMemo(() => Object.keys(icons), [icons]);
  const matches = useMemo(() => filterIconNames(names, query), [names, query]);
  const visible = showAll ? matches : matches.slice(0, GALLERY_LIMIT);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = (name: string) => {
    writeClipboard(name).then(
      () => {
        clearTimeout(timer.current);
        setCopied(name);
        timer.current = setTimeout(() => setCopied(null), 1500);
      },
      () => undefined
    );
  };

  return (
    <View flexDirection="column" gap="xl" width="100%">
      <SearchInput
        value={query}
        onChange={(event: CustomEvent<string>) => setQuery(event.detail)}>
        <SearchInput.TextBox
          aria-label="Search icons"
          placeholder={`Search ${names.length} icons...`}
        />
      </SearchInput>
      <BodyText size="sm" color="subtle" aria-live="polite">
        {query.trim()
          ? `${matches.length} of ${names.length} icons. Press an icon to copy its name.`
          : `${names.length} icons. Press an icon to copy its name.`}
      </BodyText>
      {matches.length > 0 ? (
        <View flexDirection="row" flexWrap="wrap" gap="md" width="100%">
          {visible.map(name => {
            const Icon = icons[name]!;

            return (
              <Tile
                key={name}
                {...({ type: "button" } as object)}
                aria-label={`Copy ${name}`}
                onPress={() => copy(name)}>
                <Icon size={24} color="ink" aria-hidden />
                <BodyText
                  size="xxs"
                  fontFamily="code"
                  color={copied === name ? "emphasis" : "subtle"}
                  numberOfLines={1}
                  maxWidth="100%">
                  {copied === name ? "Copied" : name}
                </BodyText>
              </Tile>
            );
          })}
        </View>
      ) : (
        <BodyText color="subtle">{`No icons match “${query.trim()}”.`}</BodyText>
      )}
      {visible.length < matches.length ? (
        <Button alignSelf="center" onPress={() => setShowAll(true)}>
          <Button.Text>{`Show all ${matches.length} icons`}</Button.Text>
        </Button>
      ) : null}
    </View>
  );
}

const DEFAULT_ACCESSIBILITY = (
  <Bullets
    items={[
      <>
        An icon beside a text label is decorative: pass{" "}
        <InlineCodeText>aria-hidden</InlineCodeText> so it is not read twice.
      </>,
      <>
        An icon-only button needs an <InlineCodeText>aria-label</InlineCodeText>{" "}
        on the button that says what it does, such as “Close”, not what it
        shows.
      </>,
      <>
        When the user prefers reduced motion, icons show their final frame and
        loops hold still. Pass{" "}
        <InlineCodeText>animated={"{false}"}</InlineCodeText> where motion would
        distract, such as in long lists.
      </>,
      <>
        Pass <InlineCodeText>mirrored</InlineCodeText> to flip arrows and other
        directional icons in right-to-left layouts.
      </>
    ]}
  />
);

function sectionBody(
  id: SectionId,
  props: IconsDocsProps,
  icons: Readonly<Record<string, IconComponent>>
): ReactNode {
  switch (id) {
    case "installation":
      return (
        <PackageCommandCodeBlock {...(props.install ?? DEFAULT_INSTALL)} />
      );
    case "display":
      return props.display ?? <IconShowcase />;
    case "description":
      return props.description != null ? (
        <Prose>{props.description}</Prose>
      ) : (
        <DefaultDescription count={Object.keys(icons).length} />
      );
    case "variants":
      return <IconVariants icons={icons} />;
    case "usage":
      return (
        <View flexDirection="column" gap="xl" width="100%">
          <Code>{props.usage ?? DEFAULT_USAGE}</Code>
          <TypeTable id="usage-props" type={PROPS} />
        </View>
      );
    case "gallery":
      return <IconGallery icons={icons} />;
    case "accessibility":
      return props.accessibility != null ? (
        <Prose>{props.accessibility}</Prose>
      ) : (
        DEFAULT_ACCESSIBILITY
      );
  }
}

/**
 * An icon set's page: how to install it, sample icons, when to use each
 * variant, usage and props, and a searchable gallery of every icon.
 * Every section has a default for this package's icons; pass a prop to
 * replace one.
 */
export function IconsDocs(props: IconsDocsProps) {
  const icons = props.icons ?? allIcons;

  return (
    <View flexDirection="column" gap="4xl" width="100%" minWidth={0}>
      <View flexDirection="column" gap="lg">
        <HeadingText render="h1" level="title">
          {props.name ?? "Icons"}
        </HeadingText>
        {props.summary != null ? <Prose>{props.summary}</Prose> : null}
      </View>
      {SECTIONS.map(([id, title]) => (
        <View key={id} flexDirection="column" gap="xl" width="100%">
          <HeadingText render="h2" level="lg" id={id}>
            {title}
          </HeadingText>
          {sectionBody(id, props, icons)}
        </View>
      ))}
    </View>
  );
}
