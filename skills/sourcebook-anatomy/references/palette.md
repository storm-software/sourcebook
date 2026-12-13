# Palette and camera

Paste this style into the anatomy SVG. The tokens and fallbacks are the Cyclone UI illustration palette: plate `canvas`, highlight `primary`, silhouette `subtle` / `neutral10`, mid stroke `neutral7` / `hairline`, dim stroke `hairline` / `neutral12`. An inlined SVG follows the page theme. An `<img>` cannot see the app theme; it follows `prefers-color-scheme`.

```css
svg[data-anatomy] {
  --il-sw: 0.9;
  --il-plate: var(--illustration-plate, var(--canvas, oklch(0.937 0 0)));
  --il-hi: var(--illustration-hi, var(--primary, oklch(0.2273 0.0038 286.09)));
  --il-edge: var(--illustration-edge, var(--subtle, oklch(0.6729 0.0031 264.54)));
  --il-mid: var(--illustration-mid, var(--neutral7, oklch(0.7575 0.0014 286.37)));
  --il-lo: var(--illustration-lo, var(--hairline, oklch(0.8579 0.0014 286.37)));
  background: var(--il-plate);
}
@media (prefers-color-scheme: dark) {
  svg[data-anatomy] {
    --il-plate: var(--illustration-plate, var(--canvas, oklch(0.1971 0.006 285.84)));
    --il-hi: var(--illustration-hi, var(--primary, oklch(1 0 0)));
    --il-edge: var(--illustration-edge, var(--neutral10, oklch(0.4533 0.005 271.3)));
    --il-mid: var(--illustration-mid, var(--hairline, oklch(0.3956 0.0067 286.09)));
    --il-lo: var(--illustration-lo, var(--neutral12, oklch(0.3022 0.0091 276.83)));
  }
}
:where(.t_light, [data-theme="light"]) svg[data-anatomy] {
  --il-plate: var(--illustration-plate, var(--canvas, oklch(0.937 0 0)));
  --il-hi: var(--illustration-hi, var(--primary, oklch(0.2273 0.0038 286.09)));
  --il-edge: var(--illustration-edge, var(--subtle, oklch(0.6729 0.0031 264.54)));
  --il-mid: var(--illustration-mid, var(--neutral7, oklch(0.7575 0.0014 286.37)));
  --il-lo: var(--illustration-lo, var(--hairline, oklch(0.8579 0.0014 286.37)));
}
:where(.t_dark, [data-theme="dark"]) svg[data-anatomy] {
  --il-plate: var(--illustration-plate, var(--canvas, oklch(0.1971 0.006 285.84)));
  --il-hi: var(--illustration-hi, var(--primary, oklch(1 0 0)));
  --il-edge: var(--illustration-edge, var(--neutral10, oklch(0.4533 0.005 271.3)));
  --il-mid: var(--illustration-mid, var(--hairline, oklch(0.3956 0.0067 286.09)));
  --il-lo: var(--illustration-lo, var(--neutral12, oklch(0.3022 0.0091 276.83)));
}
svg[data-anatomy] :where(path, polygon, polyline, line, circle, ellipse) {
  fill: var(--il-plate);
  stroke: var(--il-mid);
  stroke-width: var(--il-sw);
  vector-effect: non-scaling-stroke;
  stroke-linejoin: round;
  stroke-linecap: round;
}
svg[data-anatomy] :where(.sil) { stroke: var(--il-edge); }
svg[data-anatomy] :where(.lo) { stroke: var(--il-lo); }
svg[data-anatomy] :where(.nf) { fill: none; }
svg[data-anatomy] :where(.callout, .callout path, .callout line, .callout polyline) {
  fill: none;
  stroke: var(--il-hi);
}
svg[data-anatomy] :where(.callout circle) { fill: var(--il-hi); stroke: none; }
svg[data-anatomy] :where(.callout text) {
  fill: var(--il-hi);
  stroke: none;
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-size: 12px;
  font-weight: 500;
}
```

`sil` is the silhouette, `lo` is the crease, and an unmarked stroke is the mid stroke. Callouts use `hi` only. Do not set a color, a stroke width, a gradient, or a filter on an element.

## Camera

World axes: x and y on the ground, z up. Screen y points down.

```
c = s = √2 / 2
k = 0.5
zf = √(1 - k²)
X = c * x - s * y
Y = s * x + c * y
sx = ox + S * X
sy = oy + S * (Y * k - z * zf)
```

`S` fits the object. `ox` and `oy` park it in the middle of the viewBox. A rounded plate is two rings, one at its base and one at its top. The silhouette is the hull of both rings after projection. The crease is the top ring, inset, open along the near edge.
