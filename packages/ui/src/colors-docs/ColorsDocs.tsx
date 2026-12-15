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
import { ColorToken } from "../components/color-token";
import { HeadingText } from "../components/heading-text";
import type { TableOfContentsItem } from "../components/table-of-contents";

export interface ColorsDocsToken {
  /** Full token name, such as `color.red.5` or `color.ink`. Copied from the tooltip. */
  name: string;
  /** Short label. Defaults to the last segment of `name`, such as `5`. */
  label?: string;
  /** The resolved CSS color. */
  value: string;
  /** What the token is for. Shown in the tooltip, and beside semantic tokens. */
  description?: string;
  /** The primitive a semantic token points to, such as `color.neutral.10`. */
  alias?: string;
}

/** A primitive color and its ordered shades: one row of the scale grid. */
export interface ColorsDocsScale {
  /** Such as `Red` or `Neutral`. */
  name: string;
  /** When to reach for this color. */
  description?: ReactNode;
  /** Shades from lightest to darkest. Each one is a column. */
  tokens: readonly ColorsDocsToken[];
}

/** A group of semantic tokens that share a role, such as Backgrounds or Borders. */
export interface ColorsDocsSection {
  /** Heading id. Defaults to the title in kebab case. */
  id?: string;
  title: string;
  /** When and how to use the tokens in this group. */
  description?: ReactNode;
  tokens: readonly ColorsDocsToken[];
  /** Do and avoid examples, or other rules, shown under the tokens. */
  guidance?: ReactNode;
}

export interface ColorsDocsProps {
  /** Shown above the scales. */
  summary?: ReactNode;
  /** Primitive color scales, shown as a grid with one row per color. */
  scales?: readonly ColorsDocsScale[];
  /** Semantic tokens grouped by role, one section each. */
  sections?: readonly ColorsDocsSection[];
}

function filled(value: ReactNode | undefined): boolean {
  if (value == null || typeof value === "boolean") return false;
  if (typeof value === "string") return value.trim() !== "";

  return true;
}

function Prose({ children }: { children: ReactNode }): ReactNode {
  if (!filled(children)) return null;

  return typeof children === "string" || typeof children === "number" ? (
    <BodyText>{children}</BodyText>
  ) : (
    children
  );
}

function tokenLabel(token: ColorsDocsToken): string {
  return token.label ?? token.name.split(".").pop() ?? token.name;
}

function sectionId(section: ColorsDocsSection): string {
  return (
    section.id ??
    section.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

function visibleScales(props: ColorsDocsProps): ColorsDocsScale[] {
  return (props.scales ?? []).filter(scale => scale.tokens.length > 0);
}

function visibleSections(props: ColorsDocsProps): ColorsDocsSection[] {
  return (props.sections ?? []).filter(section => section.tokens.length > 0);
}

/** The sections that will render, in page order. */
export function colorsDocsOutline(
  props: ColorsDocsProps
): readonly { id: string; title: string }[] {
  return [
    ...(visibleScales(props).length > 0
      ? [{ id: "scales", title: "Scales" }]
      : []),
    ...visibleSections(props).map(section => ({
      id: sectionId(section),
      title: section.title
    }))
  ];
}

/**
 * Side table of contents for {@link ColorsDocs}.
 *
 * ponytail: ids are not prefixed. Prefix them if two color pages share a page.
 */
export function colorsDocsToc(props: ColorsDocsProps): TableOfContentsItem[] {
  return colorsDocsOutline(props).map(section => ({
    title: section.title,
    url: `#${section.id}`,
    depth: 2
  }));
}

const LABEL_BASIS = 160;
const SWATCHES_BASIS = 320;

function ScaleRow({
  label,
  children
}: {
  label: ReactNode;
  children: ReactNode;
}) {
  return (
    <View
      flexDirection="row"
      flexWrap="wrap"
      alignItems="center"
      gap="md"
      width="100%">
      <View flexBasis={LABEL_BASIS} flexGrow={0} flexShrink={0} gap="xs">
        {label}
      </View>
      <View
        flexDirection="row"
        flexBasis={SWATCHES_BASIS}
        flexGrow={1}
        minWidth={0}
        gap="sm">
        {children}
      </View>
    </View>
  );
}

export interface ColorScalesProps {
  /** Primitive colors, one row each. A color without tokens is left out. */
  scales: readonly ColorsDocsScale[];
}

/**
 * Primitive color scales as a grid: one row per color, one column per shade.
 * When every color has the same shade labels, they head the columns.
 * Renders no heading, so it can sit under any Markdown heading in MDX.
 */
export function ColorScales(props: ColorScalesProps) {
  const scales = props.scales.filter(scale => scale.tokens.length > 0);
  if (scales.length === 0) return null;

  const steps = scales[0]!.tokens.map(tokenLabel);
  const sharedSteps = scales.every(
    scale =>
      scale.tokens.length === steps.length &&
      scale.tokens.every((token, index) => tokenLabel(token) === steps[index])
  );

  return (
    <View flexDirection="column" gap="lg" width="100%">
      {sharedSteps ? (
        <ScaleRow label={null}>
          {steps.map(step => (
            <View key={step} flex={1} minWidth={0} alignItems="center">
              <BodyText size="xs" color="subtle" fontFamily="code">
                {step}
              </BodyText>
            </View>
          ))}
        </ScaleRow>
      ) : null}
      {scales.map(scale => (
        <ScaleRow
          key={scale.name}
          label={
            <>
              <BodyText fontWeight="medium" color="emphasis">
                {scale.name}
              </BodyText>
              {filled(scale.description) ? (
                <BodyText size="sm" color="subtle">
                  {scale.description}
                </BodyText>
              ) : null}
            </>
          }>
          {scale.tokens.map(token => (
            <View key={token.name} flex={1} minWidth={0}>
              <ColorToken
                name={token.name}
                value={token.value}
                description={token.description}
                width="100%"
                height="auto"
                aspectRatio={1}
                borderRadius="md"
              />
            </View>
          ))}
        </ScaleRow>
      ))}
    </View>
  );
}

export interface ColorTokenListProps {
  /** Semantic tokens that share a role, such as the backgrounds. */
  tokens: readonly ColorsDocsToken[];
}

/**
 * Semantic tokens with a swatch, the token name, the primitive it points to,
 * and what it is for. Renders no heading, so it can sit under any Markdown
 * heading in MDX.
 */
export function ColorTokenList({ tokens }: ColorTokenListProps) {
  if (tokens.length === 0) return null;

  return (
    <View flexDirection="row" flexWrap="wrap" gap="2xl" width="100%">
      {tokens.map(token => (
        <View
          key={token.name}
          flexDirection="row"
          flexBasis={SWATCHES_BASIS}
          flexGrow={1}
          minWidth={0}
          gap="lg"
          alignItems="flex-start">
          <ColorToken
            name={token.name}
            value={token.value}
            description={token.description}
            flexShrink={0}
          />
          <View flexShrink={1} minWidth={0} gap="xs">
            <BodyText fontFamily="code" fontWeight="medium" color="emphasis">
              {token.name}
            </BodyText>
            {token.alias ? (
              <BodyText size="xs" fontFamily="code" color="subtle">
                {`→ ${token.alias}`}
              </BodyText>
            ) : null}
            {token.description ? (
              <BodyText size="sm" color="subtle">
                {token.description}
              </BodyText>
            ) : null}
          </View>
        </View>
      ))}
    </View>
  );
}

/**
 * A design system's colors: the primitive scales as a grid with one row per
 * color and one column per shade, then a section per semantic role that says
 * when and how to use each token. Every swatch is a {@link ColorToken}, so
 * hovering shows its name and pressing copies its value.
 */
export function ColorsDocs(props: ColorsDocsProps) {
  const scales = visibleScales(props);

  return (
    <View flexDirection="column" gap="4xl" width="100%" minWidth={0}>
      <Prose>{props.summary}</Prose>
      {scales.length > 0 ? (
        <View flexDirection="column" gap="xl" width="100%">
          <HeadingText render="h2" level="lg" id="scales">
            Scales
          </HeadingText>
          <ColorScales scales={scales} />
        </View>
      ) : null}
      {visibleSections(props).map(section => (
        <View
          key={sectionId(section)}
          flexDirection="column"
          gap="xl"
          width="100%">
          <HeadingText render="h2" level="lg" id={sectionId(section)}>
            {section.title}
          </HeadingText>
          <Prose>{section.description}</Prose>
          <ColorTokenList tokens={section.tokens} />
          <Prose>{section.guidance}</Prose>
        </View>
      ))}
    </View>
  );
}
