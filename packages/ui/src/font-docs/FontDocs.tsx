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

import type { FontTokens } from "@tamagui/core";
import { Text, View } from "@tamagui/core";
import type { ReactNode } from "react";
import { BodyText } from "../components/body-text";
import { CodeBlock, Pre } from "../components/code-block";
import type { FontPreviewProps } from "../components/font-preview";
import { FontPreview } from "../components/font-preview";
import { HeadingText } from "../components/heading-text";
import { Link } from "../components/link";
import type { PackageCommandCodeBlockProps } from "../components/package-command-code-block";
import { PackageCommandCodeBlock } from "../components/package-command-code-block";
import type { TableOfContentsItem } from "../components/table-of-contents";

/** A vertical metric, such as cap height `710` or descender `-150`. */
export interface FontDocsMetric {
  /** Such as `Cap height`, `X-height`, `Baseline`, or `Descender`. */
  label: string;
  /** The font's value for that metric. */
  value: string;
}

/**
 * One figure in the description, such as a weight count, a glyph count,
 * a stylistic-set count, or how many languages a script covers.
 */
export interface FontDocsStat {
  /** The figure, such as `9`, `652`, or a sample glyph `A`. */
  value: string;
  /** What the figure is, such as `Weights` or `Latin languages`. */
  label: string;
}

/** Another cut of the same family, such as Sans, Serif, or Mono. */
export interface FontDocsFamily {
  name: string;
  /** Font the name is set in. Defaults to the page font. */
  fontFamily?: FontTokens;
  summary?: ReactNode;
  href?: string;
}

export interface FontDocsProps {
  /** Public name. Set large, in the font. */
  name: string;
  /** What it is for, how it feels, and anything notable. */
  summary?: ReactNode;
  /**
   * The font specimens are set in: a font in the Tamagui config.
   *
   * @defaultValue "body"
   */
  fontFamily?: FontTokens;
  /** A picture of the font in use, shown in its own section under the summary. */
  cover?: ReactNode;
  /** Cap height, x-height, baseline, descender, and any other vertical metrics. */
  metrics?: readonly FontDocsMetric[];
  /** Counts and samples shown above the description. */
  stats?: readonly FontDocsStat[];
  /** A longer description. Leave it out when `summary` already says it. */
  description?: ReactNode;
  /**
   * The character-set sample, set in the font.
   * Leave it out for the default Latin letters, digits, and punctuation.
   * Pass an empty string to leave the section out.
   */
  characters?: string;
  /** One glyph per cell. Leave it out when the character set is enough. */
  glyphs?: readonly string[];
  /** Other cuts of the family. */
  families?: readonly FontDocsFamily[];
  /**
   * Options for the specimen. Each weight and style is a row of the custom
   * text, at a size chosen from the presets or the slider.
   */
  preview?: Partial<FontPreviewProps>;
  /** How to install the font. */
  install?: PackageCommandCodeBlockProps;
  /** Usage source, shown under Installation. */
  usage?: string;
}

const DEFAULT_CHARACTERS =
  "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz 0123456789 .!@#$%^&*()";

const SECTIONS = [
  ["cover", "Cover image"],
  ["description", "Description"],
  ["families", "Families"],
  ["characters", "Character set"],
  ["glyphs", "Glyphs"],
  ["preview", "Preview"],
  ["installation", "Installation"],
  ["usage", "Usage"]
] as const;

type SectionId = (typeof SECTIONS)[number][0];

function filled(value: ReactNode | undefined): boolean {
  if (value == null || typeof value === "boolean") return false;
  if (typeof value === "string") return value.trim() !== "";

  return true;
}

function sourceText(code: string | undefined): string | undefined {
  return code && code.trim() !== "" ? code : undefined;
}

function hasInstall(
  install: PackageCommandCodeBlockProps | undefined
): boolean {
  if (!install) return false;

  return (
    filled(install.packageName) ||
    filled(install.command) ||
    (install.args?.length ?? 0) > 0
  );
}

function characterSample(characters: string | undefined): string {
  return characters ?? DEFAULT_CHARACTERS;
}

function visibleMetrics(
  metrics: readonly FontDocsMetric[] | undefined
): FontDocsMetric[] {
  return (metrics ?? []).filter(metric => metric.value.trim() !== "");
}

function visibleStats(
  stats: readonly FontDocsStat[] | undefined
): FontDocsStat[] {
  return (stats ?? []).filter(
    stat => stat.value.trim() !== "" || stat.label.trim() !== ""
  );
}

function visibleFamilies(
  families: readonly FontDocsFamily[] | undefined
): FontDocsFamily[] {
  return (families ?? []).filter(family => family.name.trim() !== "");
}

function visibleGlyphs(glyphs: readonly string[] | undefined): string[] {
  return (glyphs ?? []).filter(glyph => glyph.trim() !== "");
}

function shown(id: SectionId, props: FontDocsProps): boolean {
  switch (id) {
    case "cover":
      return filled(props.cover);
    case "description":
      return filled(props.description) || visibleStats(props.stats).length > 0;
    case "families":
      return visibleFamilies(props.families).length > 0;
    case "characters":
      return characterSample(props.characters).trim() !== "";
    case "glyphs":
      return visibleGlyphs(props.glyphs).length > 0;
    case "preview":
      return true;
    case "installation":
      return hasInstall(props.install);
    case "usage":
      return sourceText(props.usage) !== undefined;
  }
}

/** The sections that will render, in page order. */
export function fontDocsOutline(
  props: FontDocsProps
): readonly { id: SectionId; title: string }[] {
  return SECTIONS.filter(([id]) => shown(id, props)).map(([id, title]) => ({
    id,
    title
  }));
}

/**
 * Side table of contents for {@link FontDocs}.
 * Heading ids are the section ids (`#preview`).
 *
 * ponytail: ids are not prefixed. Prefix them if two font pages share a page.
 */
export function fontDocsToc(props: FontDocsProps): TableOfContentsItem[] {
  return fontDocsOutline(props).map(section => ({
    title: section.title,
    url: `#${section.id}`,
    depth: 2
  }));
}

function Prose({ children }: { children: ReactNode }): ReactNode {
  if (!filled(children)) return null;

  return typeof children === "string" || typeof children === "number" ? (
    <BodyText>{children}</BodyText>
  ) : (
    children
  );
}

function Specimen({
  fontFamily,
  children,
  size = "3xl",
  render
}: {
  fontFamily: FontTokens;
  children: ReactNode;
  size?: "xl" | "3xl" | "4xl" | "8xl max-sm:5xl";
  render?: "h1";
}) {
  return (
    <Text
      render={render}
      role={render === "h1" ? "heading" : undefined}
      fontFamily={fontFamily}
      fontSize={size}
      // Tamagui v3 reads a unitless `lineHeight` as a ratio.
      lineHeight={1.2}
      fontWeight="400"
      color="emphasis"
      wordWrap="break-word">
      {children}
    </Text>
  );
}
export interface FontHeroProps {
  /** Public name, set large in the font. */
  name: string;
  /**
   * The font the name and metrics are set in.
   *
   * @defaultValue "body"
   */
  fontFamily?: FontTokens;
  /** Cap height, x-height, baseline, descender, and other vertical metrics. */
  metrics?: readonly FontDocsMetric[];
  /**
   * Set to `h1` when the name is the page title.
   * Leave it out in MDX, where the front matter title is the page heading.
   */
  render?: "h1";
}

/** The font's name set large in the font, with its vertical metrics beside it. */
export function FontHero({
  name,
  fontFamily = "body",
  metrics,
  render
}: FontHeroProps) {
  const shownMetrics = visibleMetrics(metrics);

  return (
    <View
      flexDirection="row"
      gap="3xl"
      alignItems="flex-end"
      flexWrap="wrap"
      width="100%">
      <View flexGrow={1} flexShrink={1} minWidth={0}>
        <Specimen fontFamily={fontFamily} size="8xl max-sm:5xl" render={render}>
          {name}
        </Specimen>
      </View>
      {shownMetrics.length > 0 ? (
        <View gap="md" flexShrink={0}>
          {shownMetrics.map((metric, index) => (
            <View key={`${metric.label}-${index}`} alignItems="flex-end">
              {metric.label.trim() !== "" ? (
                <BodyText size="sm" color="subtle">
                  {metric.label}
                </BodyText>
              ) : null}
              <Specimen fontFamily={fontFamily} size="xl">
                {metric.value}
              </Specimen>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

export interface FontStatsProps {
  /** @defaultValue "body" */
  fontFamily?: FontTokens;
  /** Counts and samples, such as `9` weights or `652` glyphs. */
  stats: readonly FontDocsStat[];
}

/** Figures about the font, each value set in the font above its label. */
export function FontStats({ fontFamily = "body", stats }: FontStatsProps) {
  const shown = visibleStats(stats);
  if (shown.length === 0) return null;

  return (
    <View flexDirection="row" flexWrap="wrap" gap="3xl">
      {shown.map((stat, index) => (
        <View key={`${stat.label}-${index}`} minWidth={96} gap="xs">
          <Specimen fontFamily={fontFamily}>{stat.value}</Specimen>
          <BodyText size="sm" color="subtle">
            {stat.label}
          </BodyText>
        </View>
      ))}
    </View>
  );
}

export interface FontFamiliesProps {
  /**
   * The font a family's name is set in when the family has none of its own.
   *
   * @defaultValue "body"
   */
  fontFamily?: FontTokens;
  /** Other cuts of the family, such as Sans, Serif, or Mono. */
  families: readonly FontDocsFamily[];
}

/** One card per cut of the family, its name set in that cut. */
export function FontFamilies({
  fontFamily = "body",
  families
}: FontFamiliesProps) {
  const shown = visibleFamilies(families);
  if (shown.length === 0) return null;

  return (
    <View flexDirection="row" flexWrap="wrap" gap="xl" width="100%">
      {shown.map((family, index) => {
        const familyFont = family.fontFamily ?? fontFamily;

        return (
          <View
            key={`${family.name}-${index}`}
            flexGrow={1}
            flexBasis={200}
            minWidth={160}
            gap="md"
            padding="xl"
            borderWidth={1}
            borderColor="hairline">
            {family.href ? (
              <Link
                href={family.href}
                fontFamily={familyFont}
                fontSize="4xl"
                fontWeight="400"
                color="emphasis">
                {family.name}
              </Link>
            ) : (
              <Specimen fontFamily={familyFont} size="4xl">
                {family.name}
              </Specimen>
            )}
            <Prose>{family.summary}</Prose>
          </View>
        );
      })}
    </View>
  );
}

export interface FontCharactersProps {
  /** @defaultValue "body" */
  fontFamily?: FontTokens;
  /**
   * The characters to show.
   *
   * @defaultValue Latin letters, digits, and common punctuation
   */
  characters?: string;
}

/** A character-set sample, set large in the font. */
export function FontCharacters({
  fontFamily = "body",
  characters
}: FontCharactersProps) {
  const sample = characterSample(characters);
  if (sample.trim() === "") return null;

  return (
    <Specimen fontFamily={fontFamily} size="4xl">
      {sample}
    </Specimen>
  );
}

export interface FontGlyphsProps {
  /** @defaultValue "body" */
  fontFamily?: FontTokens;
  /** One glyph per cell. */
  glyphs: readonly string[];
}

/** A grid with one glyph per cell, set in the font. */
export function FontGlyphs({ fontFamily = "body", glyphs }: FontGlyphsProps) {
  const shown = visibleGlyphs(glyphs);
  if (shown.length === 0) return null;

  return (
    <View flexDirection="row" flexWrap="wrap" width="100%">
      {shown.map((glyph, index) => (
        <View
          key={`${glyph}-${index}`}
          minWidth={72}
          alignItems="center"
          justifyContent="center"
          padding="lg"
          borderWidth={1}
          borderColor="hairline">
          <Specimen fontFamily={fontFamily}>{glyph}</Specimen>
        </View>
      ))}
    </View>
  );
}

function sectionBody(id: SectionId, props: FontDocsProps): ReactNode {
  const fontFamily = props.fontFamily ?? "body";

  switch (id) {
    case "cover":
      return <View width="100%">{props.cover}</View>;
    case "description":
      return (
        <View flexDirection="column" gap="2xl" width="100%">
          <FontStats fontFamily={fontFamily} stats={props.stats ?? []} />
          <Prose>{props.description}</Prose>
        </View>
      );
    case "families":
      return (
        <FontFamilies fontFamily={fontFamily} families={props.families ?? []} />
      );
    case "characters":
      return (
        <FontCharacters fontFamily={fontFamily} characters={props.characters} />
      );
    case "glyphs":
      return <FontGlyphs fontFamily={fontFamily} glyphs={props.glyphs ?? []} />;
    case "preview": {
      const { fontFamily: previewFamily, ...previewProps } =
        props.preview ?? {};

      return (
        <FontPreview
          fontFamily={previewFamily ?? fontFamily}
          {...previewProps}
        />
      );
    }
    case "installation":
      return props.install ? (
        <PackageCommandCodeBlock {...props.install} />
      ) : null;
    case "usage": {
      const source = sourceText(props.usage);

      return source ? (
        <CodeBlock>
          <Pre>
            <code className="language-tsx">{source}</code>
          </Pre>
        </CodeBlock>
      ) : null;
    }
  }
}

/**
 * One font's page: the name set in the font, its metrics, a cover, the
 * character set, a glyph grid, and a {@link FontPreview} so a reader can
 * type their own text at any size. A section is left out when its content
 * is empty. In MDX, write each section's heading in Markdown and use the
 * section components instead: {@link FontHero}, {@link FontStats},
 * {@link FontFamilies}, {@link FontCharacters}, {@link FontGlyphs}, and
 * {@link FontPreview}.
 */
export function FontDocs(props: FontDocsProps) {
  return (
    <View flexDirection="column" gap="4xl" width="100%" minWidth={0}>
      <View flexDirection="column" gap="lg">
        <FontHero
          name={props.name}
          fontFamily={props.fontFamily}
          metrics={props.metrics}
          render="h1"
        />
        <Prose>{props.summary}</Prose>
      </View>
      {fontDocsOutline(props).map(section => (
        <View key={section.id} flexDirection="column" gap="xl" width="100%">
          <HeadingText render="h2" level="lg" id={section.id}>
            {section.title}
          </HeadingText>
          {sectionBody(section.id, props)}
        </View>
      ))}
    </View>
  );
}
