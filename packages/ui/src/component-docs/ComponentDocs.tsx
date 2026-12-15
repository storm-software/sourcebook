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
import { CodeBlock, Pre } from "../components/code-block";
import { HeadingText } from "../components/heading-text";
import type { PackageCommandCodeBlockProps } from "../components/package-command-code-block";
import { PackageCommandCodeBlock } from "../components/package-command-code-block";
import type { StoryProps } from "../components/story";
import { Story } from "../components/story";
import type { TableOfContentsItem } from "../components/table-of-contents";
import type { TypeNode } from "../components/type-table";
import { TypeTable } from "../components/type-table";

/**
 * A Story plus the usage snippet under it.
 *
 * ponytail: cyclone-ui's Story on main shows this snippet in a Show code
 * panel, but that build is not in the registry. `code` is rendered here
 * until `Story` accepts it; then pass `code` through and delete this block.
 */
export type ComponentDocsExample<TProps extends object> = StoryProps<TProps> & {
  /** Usage source shown under the preview. */
  code?: string;
};

export interface ComponentDocsAnatomy {
  /** Anatomy vector from sourcebook-anatomy, or another drawing of the parts. */
  vector: ReactNode;
  /** How the parts fit together. Leave it out when the vector's labels are enough. */
  text?: ReactNode;
}

export interface ComponentDocsProps<TProps extends object> {
  /** Public name of the component. */
  name: string;
  /** One or two sentences under the name. */
  summary?: ReactNode;
  /** What it does, and when to choose it. */
  features: readonly ReactNode[];
  /**
   * How to install the component, shown with `PackageCommandCodeBlock`.
   * Leave it out when the component is not installed as a package.
   */
  install?: PackageCommandCodeBlockProps;
  /** The live component and its usage source. */
  display: ComponentDocsExample<TProps>;
  /**
   * A longer description of when and how to use it.
   * Leave this out when it only repeats `features` and `display`.
   */
  description?: ReactNode;
  /** The anatomy vector. Leave it out when there is no drawing. */
  anatomy?: ComponentDocsAnatomy;
  /** One Story per state. Leave it out when the component has no distinct states. */
  states?: readonly ComponentDocsExample<TProps>[];
  /** Props, their types, and their descriptions. */
  usage: Record<string, TypeNode>;
  /** Further rules for using the component well. */
  guidelines?: ReactNode;
  /**
   * Interaction that is not a visual state, such as a parent checkbox
   * or an action that runs as soon as the control changes.
   */
  behavior?: ReactNode;
  /** Measurements, color roles, and tokens. */
  specs?: ReactNode;
  /** How it sits at different widths. */
  layout?: ReactNode;
  /** Keyboard, labels, and target size. */
  accessibility?: ReactNode;
  /** When to choose a related component instead. */
  related?: ReactNode;
  /** Design files, packages, and other implementations. */
  resources?: ReactNode;
}

const SECTIONS = [
  ["features", "Features"],
  ["installation", "Installation"],
  ["display", "Display"],
  ["description", "Description"],
  ["anatomy", "Anatomy"],
  ["states", "States"],
  ["usage", "Usage"],
  ["guidelines", "Guidelines"],
  ["behavior", "Behavior"],
  ["specs", "Specs"],
  ["layout", "Layout"],
  ["accessibility", "Accessibility"],
  ["related", "Related"],
  ["resources", "Resources"]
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

function visibleFeatures(features: readonly ReactNode[]): ReactNode[] {
  return features.filter(filled);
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

function shown<TProps extends object>(
  id: SectionId,
  props: ComponentDocsProps<TProps>
): boolean {
  switch (id) {
    case "features":
      return visibleFeatures(props.features).length > 0;
    case "installation":
      return hasInstall(props.install);
    case "display":
      return true;
    case "description":
      return filled(props.description);
    case "anatomy":
      return filled(props.anatomy?.vector);
    case "states":
      return (props.states?.length ?? 0) > 0;
    case "usage":
      return Object.keys(props.usage).length > 0;
    case "guidelines":
      return filled(props.guidelines);
    case "behavior":
      return filled(props.behavior);
    case "specs":
      return filled(props.specs);
    case "layout":
      return filled(props.layout);
    case "accessibility":
      return filled(props.accessibility);
    case "related":
      return filled(props.related);
    case "resources":
      return filled(props.resources);
  }
}

/** The sections that will render, in page order. */
export function ComponentDocsOutline<TProps extends object>(
  props: ComponentDocsProps<TProps>
): readonly { id: SectionId; title: string }[] {
  return SECTIONS.filter(([id]) => shown(id, props)).map(([id, title]) => ({
    id,
    title
  }));
}

/**
 * Side table of contents for {@link ComponentDocs}.
 * Heading ids are the section ids (`#usage`).
 *
 * ponytail: ids are not prefixed. Prefix them if two catalogs share a page.
 */
export function ComponentDocsToc<TProps extends object>(
  props: ComponentDocsProps<TProps>
): TableOfContentsItem[] {
  return ComponentDocsOutline(props).map(section => ({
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

function Example<TProps extends object>({
  code,
  ...story
}: ComponentDocsExample<TProps>) {
  const source = sourceText(code);

  return (
    <View flexDirection="column" gap="xl" width="100%">
      <Story {...story} />
      {source ? (
        <CodeBlock>
          <Pre>
            <code className="language-tsx">{source}</code>
          </Pre>
        </CodeBlock>
      ) : null}
    </View>
  );
}

function sectionBody<TProps extends object>(
  id: SectionId,
  props: ComponentDocsProps<TProps>
): ReactNode {
  switch (id) {
    case "features":
      return (
        <View
          render="ul"
          flexDirection="column"
          gap="md"
          margin={0}
          padding={0}
          style={{ listStyleType: "none" }}>
          {visibleFeatures(props.features).map((feature, index) => (
            <View
              // Points have no id.
              key={index}
              render="li"
              flexDirection="row"
              gap="md">
              <BodyText color="subtle">•</BodyText>
              <BodyText flexShrink={1}>{feature}</BodyText>
            </View>
          ))}
        </View>
      );
    case "installation":
      return props.install ? (
        <PackageCommandCodeBlock {...props.install} />
      ) : null;
    case "display":
      return <Example {...props.display} />;
    case "description":
      return <Prose>{props.description}</Prose>;
    case "anatomy":
      return (
        <View flexDirection="column" gap="2xl" width="100%">
          {props.anatomy?.vector}
          <Prose>{props.anatomy?.text}</Prose>
        </View>
      );
    case "states":
      return (
        <View flexDirection="column" gap="4xl" width="100%">
          {props.states?.map((state, index) => (
            // States have no id beyond their title, which may repeat.
            <Example key={`${state.title ?? "state"}-${index}`} {...state} />
          ))}
        </View>
      );
    case "usage":
      return <TypeTable id="usage-props" type={props.usage} />;
    case "guidelines":
      return <Prose>{props.guidelines}</Prose>;
    case "behavior":
      return <Prose>{props.behavior}</Prose>;
    case "specs":
      return <Prose>{props.specs}</Prose>;
    case "layout":
      return <Prose>{props.layout}</Prose>;
    case "accessibility":
      return <Prose>{props.accessibility}</Prose>;
    case "related":
      return <Prose>{props.related}</Prose>;
    case "resources":
      return <Prose>{props.resources}</Prose>;
  }
}

/**
 * One component's page in a design-system catalog: features, how to install
 * it, a live Story,
 * anatomy, states, a prop table, and any further guidance that applies.
 * A section is left out when its content is empty.
 * In MDX, write each section's heading and prose in Markdown, and use
 * {@link Story}, a fenced code block, {@link PackageCommandCodeBlock}, and
 * {@link TypeTable} for the sections that need them.
 */
export function ComponentDocs<TProps extends object>(
  props: ComponentDocsProps<TProps>
) {
  return (
    <View flexDirection="column" gap="4xl" width="100%" minWidth={0}>
      <View flexDirection="column" gap="lg">
        <HeadingText render="h1" level="title">
          {props.name}
        </HeadingText>
        <Prose>{props.summary}</Prose>
      </View>
      {ComponentDocsOutline(props).map(section => (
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
