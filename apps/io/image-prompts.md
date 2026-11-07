# Painted illustrations for datatug.io: prompts and method

Every painted piece on the home page was generated on 2026-10-02 and is recorded here so it can be regenerated or
extended in the same hand. No file named `image-prompts.md` existed for `apps/ai`
on `origin/datatug-ai-site` at the time, so there was no wording to align with;
if one is added there, keep the style paragraph below in step with it.

## Style guide

Loose gouache and watercolour brushwork with visible dry-brush strokes, on bright
white paper. Cobalt and navy blues carry everything, white foam and paper do the
highlights, and vermilion red appears only as a small accent (a funnel, a flag,
one container, a buoy). Brass and a pale chart yellow are allowed for instruments.
No outlines, no text, no logos, no frames. Subjects are isolated on pure white with
edges that dissolve into the paper, so they sit on the page without a box. The
reference for all of it is `public/tugboat-coast.png`, which is passed to every run.

datatug.io uses the paint small: a waterline with a tug towing the product window,
a vignette, a spot icon. The large
tug-towing-a-ship scene is the datatug.ai hero and is not repeated here.

## Tool, model and command

OpenAI Codex CLI, model `gpt-5.5`, built-in `image_gen` tool. One image per run,
stdin closed, the style reference attached with `-i`:

```sh
codex exec --skip-git-repo-check -s workspace-write -m gpt-5.5 -C <empty output dir> \
  -i apps/io/public/tugboat-coast.png -- \
  "Use your image generation tool (image_gen) to create exactly ONE image, then save it as <name>.png in the current directory. Use the attached image only as the style reference. Do not create any other files. Image prompt: <prompt>" < /dev/null
```

Each prompt below was used once, first attempt kept. No local model was run.

## From output to page

The generated PNGs are stored as quality-95 WebP in `art/illustrations/`.
`node apps/io/scripts/optimise-illustrations.mjs` trims the paper margin, pushes
near-white to pure white, fits each piece into the box the page reserves and writes
AVIF plus WebP at 1x and 2x into `public/illustrations/`. On the page the paper is
removed with `mix-blend-mode: multiply`; the tug is cut out to real alpha because
it sits on painted water.

A dark theme would need every piece cut out to alpha (the script's `cut` option)
and probably a second, lower-key waterline and horizon; multiply does not work on
dark backgrounds.

## Prompts (verbatim)

Three more pieces (buoy, containers, horizon wash) were generated for the IO-B and
IO-C directions that were not chosen; their prompts and files are in commit 13514b0.

### tug.png

Used for: hero: the tug towing the product window (cut out to alpha).

```text
A small harbour tugboat. Paint it in exactly the style of the attached reference image: loose gouache and watercolour brushwork with visible dry-brush strokes, cobalt and navy blues, white foam, tiny vermilion-red accents, bright white paper, no outlines, no text, no logo, no border, no frame. Strict side view: the bow points to the LEFT and the tug is steaming to the left with a white bow wave. Cobalt and navy hull with black tyre fenders, white wheelhouse, a small vermilion-red funnel and a tiny red flag, a towing winch and bitt on the low aft deck at the right end. Only a short patch of painted blue water with white foam directly under the hull. The subject is isolated and centred on a pure white (#FFFFFF) background with generous white margins on all sides; the water patch dissolves into the white with soft dry-brush edges. No horizon, no sky colour, no land, no other boats. Landscape 3:2.
```

### lighthouse.png

Used for: hero: far end of the waterline.

```text
A tiny white lighthouse with a navy lantern room and a small white keeper's cottage beside it, standing on a small grassy rock outcrop with a little white surf at its base. Paint it in exactly the style of the attached reference image: loose gouache and watercolour brushwork with visible dry-brush strokes, cobalt and navy blues, white foam, tiny vermilion-red accents, bright white paper, no outlines, no text, no logo, no border, no frame. The subject is isolated and centred on a pure white (#FFFFFF) background with generous white margins on all sides; the rock and surf dissolve into the white with soft dry-brush edges. No horizon, no sky colour, no clouds, no boats. Square 1:1.
```

### waterline.png

Used for: hero divider (lower 44% of the image is used).

```text
A wide strip of open sea seen side-on, for use as a slim page divider. Paint it in exactly the style of the attached reference image: loose gouache and watercolour brushwork with visible dry-brush strokes, cobalt and navy blues, white foam, tiny vermilion-red accents, bright white paper, no outlines, no text, no logo, no border, no frame. The top 55 percent of the image is pure white (#FFFFFF) and completely empty. The lower 45 percent is rolling cobalt and navy waves with white foam crests running from the left edge to the right edge without a gap; the upper edge of the water is an irregular line of wave crests and light spray that dissolves softly into the white. The waves are evenly distributed and similar in size across the whole width so the strip can be cropped anywhere. No boats, no land, no rocks, no sky colour, no clouds, no horizon haze. Landscape, as wide as possible.
```

### icons.png

Used for: capability row (sliced 3x2 into icon-connect, -explore, -query, -analyse, -ai-chat, -share).

```text
A sheet of exactly six small spot illustrations arranged in a strict grid of 3 columns by 2 rows. Each illustration is centred in its own cell, all six are a similar visual size, with wide pure white (#FFFFFF) margins between them; none touch or overlap and nothing crosses a cell boundary. Paint it in exactly the style of the attached reference image: loose gouache and watercolour brushwork with visible dry-brush strokes, cobalt and navy blues, white foam, tiny vermilion-red accents, bright white paper, no outlines, no text, no logo, no border, no frame. Top row, left to right: (1) two stacked shipping containers, cobalt blue and vermilion, on a small piece of quay with a mooring bollard; (2) a brass spyglass lying across a partly unrolled nautical chart; (3) a string of four maritime signal flags on a short curved rope. Bottom row, left to right: (4) a brass sextant; (5) a small white lighthouse with a soft pale-yellow beam sweeping to the right; (6) a corked glass bottle with a rolled paper message inside, floating on a small blue wave. Pure white background, no numbers, no labels, no captions, no grid lines. Landscape 3:2.
```

### logbook.png

Used for: Incidentius section.

```text
An open ship's logbook lying on a dark wooden chart table, with handwritten-looking but illegible ink lines on its pages and a pencil resting in the gutter, and a small brass storm lantern standing beside it with a warm pale-yellow glow. Paint it in exactly the style of the attached reference image: loose gouache and watercolour brushwork with visible dry-brush strokes, cobalt and navy blues, white foam, tiny vermilion-red accents, bright white paper, no outlines, no text, no logo, no border, no frame. The logbook cover and ribbon bookmark are navy with one small vermilion-red accent. The subject is isolated and centred on a pure white (#FFFFFF) background with generous white margins on all sides; the table surface is only a small patch under the book that dissolves into the white with soft dry-brush edges. No readable words, no letters, no numbers. Landscape 3:2.
```

## Hero harbour: large-screen versions (2026-11-07)

`platform-harbor-2560.webp` and `platform-harbor-3840.webp` are not new paintings. They are a 4× AI upscale of
`platform-harbor-1672.webp` (no larger original exists), made locally with Upscayl 2.15.0's bundled Real-ESRGAN CLI and its
`high-fidelity-4x` model (it kept the brushwork closest to the source; `digital-art-4x` flattened it), then resized and encoded
with `cwebp -q 78 -m 6`:

    upscayl-bin -i platform-harbor-1672.png -o up4x.png -m <Upscayl.app>/Contents/Resources/models -n high-fidelity-4x -s 4 -f png
    cwebp -q 78 -m 6 -resize 2560 1440 up4x.png -o platform-harbor-2560.webp
    cwebp -q 78 -m 6 -resize 3840 2161 up4x.png -o platform-harbor-3840.webp

If the painting is ever regenerated at 4K, replace all four sizes from that render instead.
