---
name: sourcebook-anatomy
description: Draws a static component-anatomy SVG from a component's source. The component is an isometric hairline solid in the Cyclone UI illustration style, with outside callout labels, leader lines, and a dot on each part. Use when the user asks for a component anatomy diagram, an anatomy vector, an anatomy SVG, or a labeled illustration of a component's parts. Not for interactive Cyclone UI illustrations, a TSDoc `@anatomy` list, or Storybook stories.
argument-hint: "[component file or directory]"
license: Apache-2.0
metadata:
  author: storm-software
  version: "1.0.0"
---

# Sourcebook Anatomy

Draw one static SVG of one component. The object is an isometric hairline solid, the same look as a Cyclone UI illustration. The names sit outside it, each on a thin leader that ends in a dot on the part, as in the [Share Project Modal anatomy](https://dribbble.com/shots/20675907--Share-Project-Modal-Anatomy) shot.

Do not run the `cyclone-ui-illustration` skill and do not copy its engine. That skill builds a figure the pointer can touch, and it rejects text on the drawing. This skill borrows the look and adds the callout layer. Paste the palette and the camera from [palette.md](references/palette.md).

One component, one pose, one file. No animation.

## 1. Read the source

1. If the user names files or a directory, use only those. Otherwise stop and ask which component.
2. Read the component, its public subcomponents, and the props or slots that render a visible region. Read the `@anatomy` list in the component's TSDoc, or its Storybook meta's, when one is present. Base every part on these files.
3. A part is a region the source renders: a compound part (`Dialog.Header`), a slot, or a prop that paints something the reader can point at.
4. Skip hooks, context, class names, styles, and private helpers. Skip a string prop that only fills a part already labeled (`placeholder` on an input is not its own part).
5. When an `@anatomy` list exists, label those parts. When the list and the source disagree, follow the source and say what you dropped.

## 2. Place the callouts

Match the shot's furniture, and nothing else it does not have:

- The object sits in the middle. Labels sit in a left column and a right column, top to bottom in the order the parts appear on the object.
- A part takes the column nearer its dot. One label may sit above the object when the part is the top center, as that shot's "Title" does.
- The label is the public name in two or three words: `Dialog.Close` is "Close", `Dialog.Header` is "Header".
- The leader runs in the margin. One bend at most. It meets the label at mid-height and ends in a filled dot on the part. Leaders do not cross each other or another label.
- No numbers, arrows, dimension ticks, color chips, shadows, or a separate legend.

Stop at about twelve labels. Past that, keep the public regions and leave the rest unlabeled.

## 3. Draw the object

Draw a solid, not a picture of the rendered component.

- Project every corner with the camera in [palette.md](references/palette.md): azimuth 45°, elevation factor 0.5, the 2:1 view. Fit by changing the scale. Leave the angle alone.
- A solid is the hull of its top ring and its base ring. Stroke the silhouette and one crease inset on the top. Do not draw vertical corners. Round every corner. Round caps and joins.
- Paint back to front. Fill each solid with the plate so a far edge does not show through.
- Show a part as geometry that part would have. A header is a band. A field is an inset rounded slot. An avatar is a disc. A button is a small plate. A close control is a small disc on the header. No letters, digits, icons, or arrows on the object. The label outside is the name.
- The root silhouette uses `sil`. Creases use `lo`. Other marks use the default mid stroke. The callout layer is the only `hi`.

## 4. Write the file

Write `anatomy-<kebab-name>.svg` next to the component file. If that folder already stores images elsewhere, follow that convention instead.

The file is self-contained: the style block from [palette.md](references/palette.md), no script, no remote font. Set `role="img"`, a `<title>` with the component name, and a `<desc>` that lists the parts in order. Put `data-anatomy` on the root and `data-part` on each callout group, using the source identifier (`Dialog.Close`).

Give the labels room. A 760×520 viewBox with the object near the center leaves a column on each side. Keep every label and the whole object inside the viewBox.

## 5. Check

Open the SVG in a browser on a light plate and a dark plate. All of these must be true before you finish:

- With the labels covered, the object still reads as that component.
- Every label names a part the source renders, and that callout's dot sits on it.
- Labels do not collide. Leaders do not cross.
- Nothing on the object is a letter, a digit, an icon, or an arrow.
- In both themes the strokes stay visible and the callouts stay the single highlight.

Say which of these you could not check.

## What goes wrong

| If you catch yourself | Do this instead |
| --- | --- |
| tracing a screenshot, or skewing a flat mockup | project each corner; build the part as a solid |
| lettering the button, the title, or the field | leave the face blank; the outside label carries the name |
| coloring the leaders magenta, or any color of your own | use `hi` (`primary`) from the palette |
| adding a fill, gradient, shadow, or glow | the plate fill and the stroke classes are the whole paint |
| labeling `placeholder`, a class, or a hook | label a part the source renders |
| inventing a part the shot has and this component does not | the source is the list |
| running the illustration skill or editing its kernel | this file is a static SVG; change only that |

The solid construction and the palette follow [Cyclone UI illustrations](https://github.com/storm-software/cyclone-ui), which port [Hairline](https://github.com/lucasmarkes/hairline) by Lucas Marques (MIT). The callout arrangement follows Dmitry Sergushkin's Share Project Modal anatomy shot. Do not copy either picture.
