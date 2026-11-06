# Section artwork: how it was made

All artwork on datatug.ai is **painted illustration in the datatug.io brand style**.
One style on purpose (founder, 2026-10-02: "we go with painted for now. It would be
easier to support and maintain consistent"). The files are in `public/img/` as AVIF
and WebP at 800, 1280 and 1920 px wide; `src/styles/art.css` maps them to sections.

## Provenance and licensing

Every painting in `public/img/` except `p-tug-coast` is an **AI-generated original**:

| | |
| - | - |
| tool | the Codex CLI's built-in image tool (`image_gen`), `codex-cli 0.156.0` |
| model | `gpt-5.5` |
| date | 2026-10-02 (the redesign session; the files were committed that day) |
| input | the text prompts below, **plus one reference image**: the project's own illustration `apps/io/public/tugboat-coast.png`, attached so the new pictures follow its style and the tug's design |
| output | styled after the project's own illustration; no third-party artwork, photograph, logo, text or real person was supplied or asked for |

The six Perimeter and three-problems card paintings (`p-pillar-*`, `p-scenario-login`, `p-problem-*`, 2026-11-06) were made with a different tool, the Antigravity CLI's Gemini `image-generator` subagent, with the same style references; their record is in "Perimeter and three-problems illustrations" below.

The `p-hero-data-dawn` and `p-hero-data-night` siblings were generated separately on
2026-10-20 with OpenAI `image_gen`, referencing the original hero painting and
iterating toward a container ship marked `DATA` with server-container cargo. The exact
model is not exposed. Their source PNGs were
`/Users/alex/.codex/generated_images/01a15a0f-6f99-7e73-b98d-8efa7dd6552d/exec-2b47e1e6-30e9-43a3-b4b1-249d85ef062f.png`
and
`/Users/alex/.codex/generated_images/01a15a0f-6f99-7e73-b98d-8efa7dd6552d/exec-06043e8a-5325-473b-a9f6-fd96f00a61e9.png`;
the optimized AVIF/WebP files are committed in `public/img/`.

The approved panoramic hero `p-hero-data-panorama` was generated on 2026-10-20 from
`/Users/alex/.codex/generated_images/01a15a0f-6f99-7e73-b98d-8efa7dd6552d/exec-a0b32a73-0152-4ff1-b6ad-267a64894df0.png`
(2098 × 749). The image keeps the vessels on the right and open sky on the left; the
container ship is marked `DATA`, carries server containers with visible rack sides, and
is depicted as unmanned. Its AVIF and WebP delivery sizes are generated with
`scripts/make-images.mjs` and committed in `public/img/`.

`p-perimeter-hero` (the poster of the Perimeter vision film, which since 2026-11-06 sits
under the `/perimeter/` page's customer-login scenario; it was the page's hero until the
short film took that place the same day) is **not generated here** either: it is a still
of the project's own film *DataTug Perimeter — just enough access*
(`PERIMETER_FILM` in `packages/site-kit/src/films.ts`), the frame at 2:08 of the 2160p
render `~/Movies/DataTug/datatug-perimeter-vision-en-2026-11-04b-2160p.mp4`, taken with
`ffmpeg -ss 128 -frames:v 1` and resized by `make-images.mjs` (only the 1920 WebP is
committed: it is the poster of the scenario section's film thumb, which plays the film). The film's
own provenance is in `datatug/backstage` `marketing/video-series/`. A painted Perimeter
hero was attempted the same day but the Codex image tool was out of quota; the frame is
the founder-accepted alternative ("Maybe from video a new one").

`p-perimeter-short-poster-1280` and `p-perimeter-short-poster-ru-1280` (the `/perimeter/`
hero's poster: the Perimeter short film, the Russian cut on `/ru/`, founder 2026-11-06) are
**not generated here**: they are byte-for-byte copies of datatug.app's
`apps/app/public/static/illustrations/perimeter-short-poster-1280.webp` and
`perimeter-short-poster-ru-1280.webp` (`PERIMETER_SHORT_POSTER_FILE` /
`PERIMETER_SHORT_POSTER_FILE_RU` in `packages/site-kit/src/films.ts`), each the hook frame
of that film's cut; the films' provenance is in `datatug/backstage` `marketing/video-series/`.

`p-tug-coast` is **not generated here**: it is the existing datatug.io painting
(`apps/io/public/tugboat-coast.png`) resized by `make-images.mjs`; its provenance is
whatever the datatug.io repository records for that file.

What this does and does not settle: the prompts and the reference are the reproducible
record of how each image was made. The output was generated under the terms of the
service that produced it, and AI-generated images may not attract copyright protection
in every jurisdiction, so the pictures are published with the site on the project's
behalf but are not a claim that anyone holds exclusive rights in them. Before the
pictures are redistributed outside this repository (a stock library, a partner's
brand pack), a maintainer should confirm the generating service's current terms.
Do not add an image whose source or tool is not recorded in this file.

How the images are described to assistive technology (the alt policy) is in the
README, "Images".

## Style guide (keep every future image inside this)

- **Reference:** `apps/io/public/tugboat-coast.png`, the datatug.io hero painting. Always
  attach it as the style reference; never describe the style from memory alone.
- **Palette:** saturated royal and cobalt blue (the brand blue `#0865e9` family), sky
  blue and teal, crisp white; **one** warm accent per picture (orange, coral or amber:
  a couple of containers, the tug's funnel and flag, a lamp). Light scenes sit on white
  paper; night scenes on deep navy `#071230` to `#0a1a3a` (they must dissolve into the
  page's navy `#041238`).
- **Brushwork:** loose painterly gouache and watercolour, visible strokes, white paper
  showing through, crisp white foam on the waves. Never photographic, never 3D, never
  flat vector.
- **Lighting:** bright clear morning for light scenes; blue hour with warm window and
  lamp light for night scenes. One light source that explains the warm accent.
- **Recurring elements:** the **tug** (blue hull, white wheelhouse, red funnel detail,
  small red flag) is in every picture and is always the small, capable one; the
  **container ship** it tows (the big data it moves); the **lighthouse** on a far
  headland; painted **waves** with white crests; stacked **containers** as "data". In
  "meaning" pictures, fine luminous blue lines join particular containers into a sparse
  graph.
- **Composition:** the subject sits in the right 40 percent; the left and top are clean
  negative space for the headline; edges fade to the background colour so the picture
  can dissolve into the page. No text, numbers, logos, UI or markings on hulls and
  containers, except the explicitly approved `DATA` ship name on `p-hero-data-dawn`,
  `p-hero-data-night`, `p-hero-data-panorama` and `p-pillar-mask`.

## How to generate

Tool: the Codex CLI's built-in image tool (`image_gen`), `codex-cli 0.156.0`, model
`gpt-5.5`, with the reference painting attached. One image per run:

```sh
cp apps/io/public/tugboat-coast.png /tmp/art/ref-tug.png
cd /tmp/art
codex exec --skip-git-repo-check -s workspace-write -m gpt-5.5 -C "$PWD" -i ref-tug.png -- \
  "Use your image generation tool (image_gen) to create exactly ONE image, then save it as <name>.png in the current working directory (copy the generated file from wherever the tool wrote it, e.g. ~/.codex/generated_images). Do not create any other files and do not edit the image. Image prompt: <prompt>" </dev/null
```

Notes from doing it: `codex exec` waits on standard input, so close it (`</dev/null`);
the CLI's default model was refused for ChatGPT-account sign-in, hence `-m gpt-5.5`.
Nothing runs locally: generation happens in the cloud.

Then optimise for delivery and commit the outputs (the PNG sources are large and are
not checked in; these prompts are the reproducible source):

```sh
node apps/ai/scripts/make-images.mjs /tmp/art            # every PNG except ref-*
node apps/ai/scripts/make-images.mjs /tmp/art p-storm    # or just one
```

## Prompts in use (verbatim)

`p-tug-coast` is not generated: it is the existing datatug.io painting
(`apps/io/public/tugboat-coast.png`), run through `make-images.mjs` unchanged. It is the
closing section's picture (`--art-close`).

### `p-hero-dawn`

Used for: Hero, light theme (`--art-hero`); also the social cards (`scripts/make-og.mjs`).

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference (loose painterly gouache and watercolour, crisp white foam, saturated royal and cobalt blues, white paper showing through, the same blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original illustration in exactly that style, wide 16:9, about 1920x1080. Scene: early morning; the same small sturdy tugboat, in the lower right, tows on a taut line an enormous container ship that looms behind it on the right, stacked with painted containers in cobalt, sky blue, white, teal and a few warm orange and coral ones; soft mist, a far lighthouse on a headland at the far right edge, gentle waves with white crests along the bottom. Composition: all vessels sit in the RIGHT 40 percent; the LEFT 60 percent and the top are clean white paper and very pale blue sky wash, almost pure white, as negative space for a headline; the bottom edge fades to white. A faint warm peach dawn glow low on the horizon behind the ship. No text, lettering, numbers, logos, UI, borders or watermarks; containers and hulls have no markings.

### `p-hero-data-dawn`

Used for: Hero, light theme (`--art-hero`). This is a separately generated iteration of
the dawn composition above. The brief retained the original painted DataTug style and
composition while naming the container ship `DATA` and making its cargo read as server
containers. Source: the generated PNG recorded in Provenance and licensing above; model
metadata was not available. The visible `DATA` lettering is intentional and approved.

### `p-hero-night`

Used for: Hero, dark theme; backdrop of "Investigate, don't just generate SQL"; the DataTug tile in "How the pieces fit" (`--art-night`).

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference for the tugboat design and brushwork (painterly gouache and watercolour, the same blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original illustration in that painterly style but at blue hour, wide 16:9, about 1920x1080. Scene: just before dawn; the small tugboat in the lower right, wheelhouse windows glowing warm amber, a searchlight beam ahead, tows on a taut line an enormous container ship looming behind it on the right, stacked with containers in deep cobalt, teal and a few warm orange ones, small navigation lights; calm dark sea with painted reflections; a distant lighthouse beam at the far right. Composition: vessels in the RIGHT 40 percent; the LEFT 60 percent and the top are deep navy night sky and water (#0a1a3a to #071230) with soft painted texture as negative space for a headline; the bottom and left edges fade to solid deep navy #071230. A thin band of electric blue and faint peach first light on the horizon behind the ship. No text, lettering, numbers, logos, UI, borders or watermarks; containers and hulls have no markings.

### `p-hero-data-night`

Used for: Hero, dark theme (`--art-hero`). Generated separately on 2026-10-20
using the original night hero as a reference, with the same `DATA` ship and
server-container cargo as `p-hero-data-dawn`. Source: the generated PNG recorded in
Provenance and licensing above; model metadata was not available. The visible `DATA`
lettering is intentional and approved.

### `p-hero-data-panorama`

Used for: Hero in both light and dark themes (`--art-hero`). The approved 2098 × 749
source is recorded in Provenance and licensing above. It retains the DataTug vessels
and painterly style, places the unmanned `DATA` data-centre container ship and its
server-rack sides on the right, and leaves the left side open for the headline. The
visible `DATA` lettering is intentional and approved.

### `p-harbour-graph`

Used for: "Give AI meaning, not just schema" (`--art-harbour`).

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference for brushwork (painterly gouache and watercolour). Create a NEW original illustration in that painterly style, landscape 3:2, about 1536x1024, night palette. Scene: a container harbour seen from high above at blue hour: painted rows of containers in cobalt, teal and a few orange ones, two cranes, a quay, and the small blue-hulled tugboat with white wheelhouse moored at the quay. Fine luminous lines in electric blue, cyan and white connect particular containers and the tug like glowing routes, meeting at small bright nodes, forming a sparse elegant graph; two nodes glow warm amber. Composition: detail in the RIGHT 60 percent; the LEFT 40 percent falls away to deep navy water (#071230) as negative space; edges fade to solid deep navy. No text, lettering, numbers, logos, UI cards, borders or watermarks; containers have no markings.

### `p-storm`

Used for: "Pressure reveals truth. Keep it." (`--art-storm`).

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference for the tugboat design and brushwork (painterly gouache and watercolour, the same blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original illustration in that painterly style, wide 16:9, about 1920x1080, night storm palette. Scene: heavy weather at night; the small tugboat climbs a steep dark wave with white painted spray, wheelhouse windows glowing amber, a strong warm amber searchlight cone cutting through rain toward the left; far away the dim lights of a large ship. Composition: tug in the RIGHT third; the LEFT two thirds are dark storm sky and deep navy sea (#06102a) with loose brush texture as negative space for text; edges fade to solid deep navy. Palette: deep navy, cobalt, white foam, one strong amber-orange light. No text, lettering, numbers, logos, UI, borders or watermarks.

### `p-cargo`

Used for: "Some knowledge is data" (`--art-cargo`).

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference (loose painterly gouache and watercolour, saturated royal and cobalt blues, white paper showing through). Create a NEW original illustration in exactly that style, landscape 3:2, about 1536x1024. Scene: a tidy stack of shipping containers on a quay in bright morning light, three-quarter view: containers in cobalt, sky blue, white and teal with exactly two in warm orange and coral; a few fine luminous royal-blue lines connect corners of particular containers like taut mooring lines, ending in small round nodes; the small blue-hulled tugboat with white wheelhouse waits on the water in the lower right; gentle waves. Composition: subject on the RIGHT half; the LEFT half and top are clean white paper with a faint pale-blue wash as negative space; the bottom edge fades to white. No text, lettering, numbers, logos, UI, borders or watermarks; containers have no markings.

## Spot illustrations (verbatim)

Small paintings beside section headings and card titles (`src/components/SectionArt.astro`): isolated
subjects on white paper with soft brushed edges, each one meaning something for its
section. They are real `<img>` elements, lazy loaded, 800 and 1280 px wide (33 to 52 kB
and 69 to 106 kB as AVIF). `p-signals` is the night-palette backdrop of its navy section.
In the light theme the paper is multiplied away; in the dark theme they are shown as
small paintings on paper.

### `p-logbook`

Used for: "It learns while you work" (the log and the chart being annotated: knowledge written down as you go).

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference (loose painterly gouache and watercolour, visible brush strokes, crisp white foam, saturated royal and cobalt blues, white paper showing through, the same small blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original spot illustration in exactly that style, landscape 3:2, about 1536x1024. Scene: on the chart table inside the tug's wheelhouse, an open ship's logbook and a nautical chart being annotated: a hand-drawn route with small marks along it, a brass divider and a pencil lying on the chart, a small warm lamp glowing coral-orange at the edge; through the window behind, a glimpse of blue sea. The pages show only abstract painted lines and ticks, never writing. Composition: one isolated subject in the middle with generous clean white paper around it; all four edges dissolve into white paper with soft, loose painted edges (a vignette of brush strokes, no hard frame). Palette: royal and cobalt blue, sky blue, teal, white, with one small warm orange or coral accent. No text, lettering, numbers, logos, UI, borders or watermarks; nothing has readable markings.

### `p-locks`

Used for: "Knowledge should not reset at every stage of development" (a staircase of locks: one stage hands the vessel to the next without starting over).

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference (loose painterly gouache and watercolour, visible brush strokes, crisp white foam, saturated royal and cobalt blues, white paper showing through, the same small blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original spot illustration in exactly that style, landscape 3:2, about 1536x1024. Scene: a canal with a staircase of three lock chambers seen from slightly above, water stepping down from one chamber to the next; the small tugboat sits in the middle chamber, waiting as the water level changes; open lock gates ahead, calm blue water, a little lock-keeper's hut with a coral-orange roof on the quay. Composition: one isolated subject in the middle with generous clean white paper around it; all four edges dissolve into white paper with soft, loose painted edges (a vignette of brush strokes, no hard frame). Palette: royal and cobalt blue, sky blue, teal, white, with one small warm orange or coral accent. No text, lettering, numbers, logos, UI, borders or watermarks; nothing has readable markings.

### `p-pilot`

Used for: "Control comes first" (the harbour pilot, channel buoys and a mooring line: guided, bounded, tied off).

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference (loose painterly gouache and watercolour, visible brush strokes, crisp white foam, saturated royal and cobalt blues, white paper showing through, the same small blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original spot illustration in exactly that style, landscape 3:2, about 1536x1024. Scene: a harbour entrance in calm water; the small tugboat, acting as the harbour pilot, leads a much larger ship slowly between two breakwaters marked by a red channel buoy and a green channel buoy; a thick mooring rope coiled neatly round a bollard on the quay in the foreground; a harbour signal mast with one coral-orange signal light. Composition: one isolated subject in the middle with generous clean white paper around it; all four edges dissolve into white paper with soft, loose painted edges (a vignette of brush strokes, no hard frame). Palette: royal and cobalt blue, sky blue, teal, white, with one small warm orange or coral accent. No text, lettering, numbers, logos, UI, borders or watermarks; nothing has readable markings.

### `p-fleet`

Used for: "How the pieces fit" (five different boats travelling as one crew: the six projects).

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference (loose painterly gouache and watercolour, visible brush strokes, crisp white foam, saturated royal and cobalt blues, white paper showing through, the same small blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original spot illustration in exactly that style, landscape 3:2, about 1536x1024. Scene: a small fleet of five different working boats sailing together in loose formation on blue waves, seen from slightly above: the tugboat in front, then a pilot launch, a small survey boat, a barge carrying a few containers, and a lighthouse tender; each a different shape and size, all in the same blue and white livery, one with a coral-orange cabin roof; they clearly travel as one crew. Composition: one isolated subject in the middle with generous clean white paper around it; all four edges dissolve into white paper with soft, loose painted edges (a vignette of brush strokes, no hard frame). Palette: royal and cobalt blue, sky blue, teal, white, with one small warm orange or coral accent. No text, lettering, numbers, logos, UI, borders or watermarks; nothing has readable markings.

### `p-signals`

Used for: "One intelligence, many interfaces" (the tug, a lighthouse and another boat exchanging signals: one conversation across places).

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference for the tugboat design and brushwork (painterly gouache and watercolour, the same blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original illustration in that painterly style at blue hour, wide 16:9, about 1920x1080. Scene: the small tugboat on calm dark water in the lower right, a string of bright signal flags running up its mast, its wheelhouse windows glowing warm amber, exchanging light signals with a lighthouse on a headland at the far right and with a second small boat further off: three thin beams of light in electric blue and cyan link the tug, the lighthouse and the second boat like a conversation. Composition: all subjects in the RIGHT 45 percent; the LEFT 55 percent and the top are deep navy night sky and water (#0a1a3a to #071230) with soft painted texture as negative space; all edges fade to solid deep navy #071230. Palette: deep navy, cobalt, electric blue, cyan, white, small warm amber lights. No text, lettering, numbers, logos, UI, borders or watermarks; the flags are plain coloured shapes with no symbols.

### `p-way-agent`

Used for: the `/skills/` hero, beside its copy (since 2026-11-06, design review: the hero's right half was empty), and "Three ways to use DataTug with AI", card 1 "Inside your own agent" (the tug lent to another crew: tied alongside a larger survey vessel by a boarding plank). Generated 2026-10-02 with the same tool and settings as above; a first render was too crisp and photographic, so the prompt below adds the looser-brushwork sentence and is the one in use.

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference (loose painterly gouache and watercolour, visible brush strokes, crisp white foam, saturated royal and cobalt blues, white paper showing through, the same small blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original spot illustration in exactly that style, landscape 3:2, about 1536x1024. Scene: the small blue-hulled tugboat lies alongside a larger, sleek white survey vessel in calm water, the two tied together by a short mooring rope and a boarding plank, as if the tug has been called aboard to lend its tow hook and winch to the other crew; the tug's red funnel and flag in front, a coral-orange lifebuoy on the survey vessel. Composition: one isolated subject in the middle with generous clean white paper around it; all four edges dissolve into white paper with soft, loose painted edges (a vignette of brush strokes, no hard frame). Palette: royal and cobalt blue, sky blue, teal, white, with one small warm orange or coral accent. No text, lettering, numbers, logos, UI, borders or watermarks; nothing has readable markings. Make the brushwork loose and visibly gouache and watercolour, with clearly visible brush strokes, soft simplified shapes and bold painted edges that fade into the paper like a vignette of strokes, in the same loose manner as the attached illustration; avoid crisp photographic detail.

### `p-way-chat`

Used for: card 2 "DataTug AI chat" (a call from the tug up through a speaking trumpet, answered from the lighthouse by a swinging lantern: one conversation, two places). Generated 2026-10-02, first render kept.

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference (loose painterly gouache and watercolour, visible brush strokes, crisp white foam, saturated royal and cobalt blues, white paper showing through, the same small blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original spot illustration in exactly that style, landscape 3:2, about 1536x1024. Scene: a small headland quay in calm water; the small blue-hulled tugboat moored at the foot of a little lighthouse; a sailor on the tug's deck calls up through a brass speaking trumpet and, in the lighthouse gallery window, a keeper leans out and answers with a swinging coral-orange lantern; two quiet curved lines of light and spray suggest the exchange going both ways. Composition: one isolated subject in the middle with generous clean white paper around it; all four edges dissolve into white paper with soft, loose painted edges (a vignette of brush strokes, no hard frame). Palette: royal and cobalt blue, sky blue, teal, white, with one small warm orange or coral accent. No text, lettering, numbers, logos, UI, borders or watermarks; nothing has readable markings.

### `p-way-build`

Used for: card 3 "An assistant where you build" (a chart table with a route being plotted and a small tug on it: help while you lay out a query). Generated 2026-10-02, first render kept.

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference (loose painterly gouache and watercolour, visible brush strokes, crisp white foam, saturated royal and cobalt blues, white paper showing through, the same small blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original spot illustration in exactly that style, landscape 3:2, about 1536x1024. Scene: a navigator's chart table seen from a slight angle: an unrolled sea chart with a plotted route drawn in royal blue ink linking three small anchor marks, brass dividers and a pencil resting on it, a small lamp casting a warm coral-orange glow, and a tiny model of the blue-hulled tugboat with white wheelhouse sitting on the route as if being moved along it; no readable chart labels. Composition: one isolated subject in the middle with generous clean white paper around it; all four edges dissolve into white paper with soft, loose painted edges (a vignette of brush strokes, no hard frame). Palette: royal and cobalt blue, sky blue, teal, white, with one small warm orange or coral accent. No text, lettering, numbers, logos, UI, borders or watermarks; nothing has readable markings.

## Perimeter and three-problems illustrations (verbatim)

Card paintings for the `/perimeter/` page and the home page's three problems (`src/components/CardArt.astro`), added 2026-11-06 (founder: "all new pages [need] some illustrations"). Unlike the spot illustrations these carry alt text from the dictionaries (`artAlt`), see the README, "Images". 800 and 1280 px only: the sources are 1264 px wide (1376 for the scenario).

| | |
| - | - |
| tool | Antigravity CLI `agy` 1.5.2, headless (`agy -p ... --mode accept-edits --sandbox --print-timeout 600s`), default model; its `image-generator` subagent (Gemini image generation) reached through `invoke_subagent` |
| date | 2026-11-06 |
| input | each prompt below, plus the reference images named with it: `ref-tug.png` = `apps/io/public/tugboat-coast.png`; `ref-hero-data.png` = the `p-hero-data-panorama` source PNG recorded above; `ref-p-pilot.png` and `ref-p-locks.png` = `public/img/p-pilot-1280.webp` and `p-locks-1280.webp` converted to PNG |
| selection | two candidates per image; the one listed was chosen for style match, legibility at about 400 px and no stray text |
| sources | `/private/tmp/claude-501/-Users-alex-projects/758b5e8b-4cf5-432b-bda6-b4827cd41e65/scratchpad/picks/ai/<name>.png` (session scratch, not kept; the prompts are the reproducible source) |

The instruction given to `agy` around each prompt: "Use the image-generator subagent (via invoke_subagent) to create exactly ONE image from the image prompt below. Give it these reference images in the current folder as the style references: <refs>. Save the generated image as <name>.png in the current folder. Create no other files, do not edit the image, do not modify the reference images. Image prompt: <prompt>"

### `p-pillar-control`

Used for: `/perimeter/` pillar 1 "Control access", and the home page's first problem card "Uncontrolled access" (one channel open for the tug, the others buoyed off). Chosen candidate: `p-pillar-control-b`. References: ref-tug.png, ref-p-pilot.png, ref-p-locks.png.

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference (loose painterly gouache and watercolour, visible brush strokes, crisp white foam, saturated royal and cobalt blues, white paper showing through, the same small blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original spot illustration in exactly that style, landscape 3:2, about 1536x1024. Scene: a stone harbour breakwater seen from slightly above, with three narrow channels through it; only the middle channel has an open lock gate, and the small tugboat is passing through it into the calm inner harbour; the two other channels are closed off by a line of round white and blue buoys strung on a rope across each entrance, and two other small boats wait outside them; a single coral-orange signal lamp on the open gate's pier. Composition: one isolated subject in the middle with generous clean white paper around it; all four edges dissolve into white paper with soft, loose painted edges (a vignette of brush strokes, no hard frame). Palette: royal and cobalt blue, sky blue, teal, white, with one small warm orange or coral accent. No text, lettering, numbers, logos, padlocks, icons, UI, borders or watermarks; nothing has readable markings. Make the brushwork loose and visibly gouache and watercolour, with clearly visible brush strokes, soft simplified shapes and bold painted edges that fade into the paper like a vignette of strokes; avoid crisp photographic detail.

### `p-pillar-mask`

Used for: `/perimeter/` pillar 2 "Mask sensitive fields" (the DATA ship passes the gate with some containers under tarpaulins). The visible `DATA` ship name is the approved one of the hero series. Chosen candidate: `p-pillar-mask-a`. References: ref-tug.png, ref-hero-data.png, ref-p-pilot.png.

> The attached images are the existing DataTug brand illustrations: use them as the STYLE reference (loose painterly gouache and watercolour, visible brush strokes, crisp white foam, saturated royal and cobalt blues, white paper showing through, the same small blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag, and the same large unmanned container ship marked DATA on its hull). Create a NEW original spot illustration in exactly that style, landscape 3:2, about 1536x1024. Scene: the large unmanned DATA container ship slides slowly through an open harbour gate between two stone piers, the small tugboat ahead of it on a taut towline; on the ship's deck many containers are visible in cobalt, teal and white, but several of them are completely covered by fitted sky-blue canvas tarpaulins, roped down at the corners, so what they hold cannot be seen; one coral-orange container is the warm accent. Composition: one isolated subject in the middle with generous clean white paper around it; all four edges dissolve into white paper with soft, loose painted edges (a vignette of brush strokes, no hard frame). Palette: royal and cobalt blue, sky blue, teal, white, with one small warm orange or coral accent. The only lettering allowed is the ship's name DATA on its hull; no other text, numbers, logos, padlocks, icons, UI, borders or watermarks; containers have no markings. Make the brushwork loose and visibly gouache and watercolour, with clearly visible brush strokes, soft simplified shapes and bold painted edges that fade into the paper like a vignette of strokes; avoid crisp photographic detail.

### `p-pillar-approve`

Used for: `/perimeter/` pillar 3 "Approve changes" (one green light; the tug proceeds past the line). Chosen candidate: `p-pillar-approve-a`. References: ref-tug.png, ref-p-pilot.png, ref-p-locks.png.

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference (loose painterly gouache and watercolour, visible brush strokes, crisp white foam, saturated royal and cobalt blues, white paper showing through, the same small blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original spot illustration in exactly that style, landscape 3:2, about 1536x1024. Scene: a harbour-master's signal tower at the end of a stone quay: a slim white tower with a lantern gallery at the top showing one single bright green signal light; on the water in front of it, the small tugboat waits exactly at a line of small white buoys strung across the channel, a first small bow wave showing it is about to proceed past the line into open water; a warm coral-orange glow in one tower window is the warm accent. Composition: one isolated subject in the middle with generous clean white paper around it; all four edges dissolve into white paper with soft, loose painted edges (a vignette of brush strokes, no hard frame). Palette: royal and cobalt blue, sky blue, teal, white, the one green signal light, with one small warm orange or coral accent. No text, lettering, numbers, logos, padlocks, icons, UI, borders or watermarks; nothing has readable markings; no people in close-up. Make the brushwork loose and visibly gouache and watercolour, with clearly visible brush strokes, soft simplified shapes and bold painted edges that fade into the paper like a vignette of strokes; avoid crisp photographic detail.

### `p-scenario-login`

Used for: `/perimeter/` scenario "A customer cannot log in", beside its heading (night palette; 1376 × 768). Its brushwork is smoother than the gouache spots; both candidates were. Chosen candidate: `p-scenario-login-a`. References: ref-tug.png, ref-p-pilot.png, ref-p-locks.png.

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference for the tugboat design and brushwork (painterly gouache and watercolour, the same blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original illustration in that painterly style at night, wide 16:9, about 1920x1080. Scene: a calm night at a small wooden pier; the small tugboat lies quietly alongside, its wheelhouse windows glowing softly; on the pier stands a small harbour office hut with a single lit window glowing warm amber, through which only a desk lamp and the shape of a desk can be seen (a support desk, no person visible); an open logbook rests on the tug's rail under a small deck lamp, its pages painted as abstract lines; calm dark water with long painted reflections of the window light; a distant lighthouse beam far off at the right. Mood: calm, patient, an investigation in progress. Composition: the pier, hut and tug sit in the centre and right; the left and top are deep navy night sky and water (#0a1a3a to #071230) with soft painted texture; all edges fade to solid deep navy #071230. Palette: deep navy, cobalt, electric blue, white, with the warm amber window and lamp light as the one warm accent. No text, lettering, numbers, logos, padlocks, icons, UI, borders or watermarks; nothing has readable markings; no faces.

### `p-problem-meaning`

Used for: the home page's second problem card "No understanding" (a navigator reading a chart whose islands are joined by threads). The existing `p-harbour-graph` and `p-cargo` were considered and not reused: they are composed with empty negative space on the left for a headline, which reads as a mostly empty picture at card size. Chosen candidate: `p-problem-meaning-a`. References: ref-tug.png, ref-p-pilot.png, ref-p-locks.png.

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference (loose painterly gouache and watercolour, visible brush strokes, crisp white foam, saturated royal and cobalt blues, white paper showing through, the same small blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original spot illustration in exactly that style, landscape 3:2, about 1536x1024. Scene: inside the tug's wheelhouse, a navigator seen from behind and to the side (no face visible) leans over a chart table and studies a large sea chart on which small painted islands are joined to one another by fine luminous royal-blue threads ending in small round nodes, forming a sparse graph; brass dividers rest on the chart; a small warm coral-orange lamp glows at the table's edge; through the window behind, a glimpse of blue sea. Composition: one isolated subject in the middle with generous clean white paper around it; all four edges dissolve into white paper with soft, loose painted edges (a vignette of brush strokes, no hard frame). Palette: royal and cobalt blue, sky blue, teal, white, with one small warm orange or coral accent. No text, lettering, numbers, logos, icons, UI, borders or watermarks; the chart has no readable labels. Make the brushwork loose and visibly gouache and watercolour, with clearly visible brush strokes, soft simplified shapes and bold painted edges that fade into the paper like a vignette of strokes; avoid crisp photographic detail.

### `p-problem-investigate`

Used for: the home page's third problem card "Lost investigations" (the tug's searchlight picks out one stack among many at dusk). `p-storm` was not reused for the same reason as above, and it means incident pressure, not a search. Chosen candidate: `p-problem-investigate-a`. References: ref-tug.png, ref-p-pilot.png, ref-p-locks.png.

> The attached image is the existing DataTug brand illustration: use it as the STYLE reference (loose painterly gouache and watercolour, visible brush strokes, crisp white foam, saturated royal and cobalt blues, white paper showing through, the same small blue-hulled tugboat with white wheelhouse, red funnel detail and small red flag). Create a NEW original spot illustration in exactly that style, landscape 3:2, about 1536x1024. Scene: at dusk, the small tugboat moves slowly along a quay lined with many stacked shipping containers in cobalt, teal and white; its searchlight throws a warm amber cone across the stacks and picks out one single container among the many; a deepening blue evening sky with the first stars, gentle dark-blue water with painted reflections of the beam. Composition: one isolated subject in the middle with generous clean white paper around it; all four edges dissolve into white paper with soft, loose painted edges (a vignette of brush strokes, no hard frame). Palette: royal and cobalt blue, dusk blue, teal, white, with the amber searchlight as the one warm accent. No text, lettering, numbers, logos, icons, UI, borders or watermarks; containers have no markings. Make the brushwork loose and visibly gouache and watercolour, with clearly visible brush strokes, soft simplified shapes and bold painted edges that fade into the paper like a vignette of strokes; avoid crisp photographic detail.

## Not used: photoreal alternative

A photoreal pair was generated for the hero while the art direction was being chosen
(same tool and model, no reference image). The founder chose painted, so these are
**not on the site**, and the rendered files and the design prototypes that used them
were removed from the repository (they are in the history: commit `1b0b039`). The other
four prompts were written but never rendered. The prompts are kept here so the decision
can be revisited without starting over.

### `hero-dawn` (rendered once, then removed)

> Use case: landing page hero backdrop for a data product called DataTug. Wide cinematic landscape photograph, 16:9, about 1920x1080, crop-safe at 3:2. Scene: a small, sturdy harbour tugboat guiding an enormous container ship through soft dawn mist toward harbour. Both vessels sit in the RIGHT third of the frame, the tug clearly in front and much smaller, leaving a fine luminous wake; the container ship looms behind it, stacked with containers in muted teal, navy and a few warm amber and coral ones. Calm glassy sea. Composition: the LEFT two thirds are generous, very light, uncluttered negative space - pale luminous sky and mist in white, ice blue and faint aqua, fading almost to pure white at the far left, top left and along the bottom edge, for headline text. A thin warm amber and coral dawn glow sits low on the horizon behind the ship. Palette: pale ice blue, luminous teal, soft cyan, deep navy hulls, small warm amber highlights. Premium editorial maritime photography, natural atmospheric light, realistic water, steel and mist textures, quiet optimism. No text, lettering, numbers, logos, UI, charts, borders or watermarks; containers and hulls have no readable markings.

### `hero-bluehour` (rendered once, then removed)

> Use case: dark-theme landing page hero backdrop for a data product called DataTug. Wide cinematic landscape photograph, 16:9, about 1920x1080, crop-safe at 3:2. Scene: blue hour just before dawn; a small, sturdy harbour tugboat with warm amber deck lights and a bright searchlight guides an enormous container ship through thin mist toward harbour. Both vessels sit in the RIGHT third of the frame, the tug clearly in front and much smaller, its wake glowing faint teal; the container ship looms behind it, stacked with containers in dark teal, navy and a few amber and coral ones, a few small navigation lights. Calm dark glassy sea with soft reflections. Composition: the LEFT two thirds are generous, uncluttered, very dark deep-navy negative space (#071a2b) - dark sky and water fading to near-black navy at the far left, top left and along the bottom edge, for headline text. A thin band of teal, cyan and faint amber first light sits low on the horizon behind the ship. Palette: deep navy, luminous teal, cyan, electric blue, small warm amber and coral lights. Premium cinematic maritime photography, realistic water, steel and mist, quiet and powerful. No text, lettering, numbers, logos, UI, charts, borders or watermarks; containers and hulls have no readable markings.

### `harbour-graph` (never rendered)

> Use case: website section background for 'give AI meaning, not just schema'. Wide landscape photograph, 3:2, about 1536x1024. Scene: a large container terminal seen from high above at blue hour, almost top-down with slight perspective: neat rows and blocks of shipping containers, a few gantry cranes, quay edge and dark water. Fine luminous teal, cyan and electric-blue light lines run between specific containers and blocks like glowing routes, meeting at small bright nodes, physically integrated as light trails on the ground and thin beams, forming a sparse, elegant knowledge graph across the yard; two or three nodes glow warm amber. Composition: detail and glow concentrated in the RIGHT 60 percent; the LEFT 40 percent falls away to dark deep-navy water and shadow (#071a2b) as clean negative space for webpage copy. Palette: deep navy, slate blue container tops, teal and cyan light, tiny amber accents. Premium cinematic aerial photography, crisp, restrained glow, realistic materials. No text, lettering, numbers, logos, UI cards, borders or watermarks; containers have no readable markings.

### `cargo-lines` (never rendered)

> Use case: website section image for 'some knowledge is data' (reference data, snapshots, mappings kept as versioned files). Landscape photograph, 3:2, about 1536x1024. Scene: a calm, orderly stack of shipping containers on a quay in soft early-morning light, seen at a three-quarter angle from slightly below; containers in pale ice blue, white, muted teal and deep navy with exactly two in warm amber and coral. A few fine luminous cyan-teal lines connect corners of particular containers to one another like taut mooring lines of light, ending in small glowing points, subtle and physically believable. Composition: stack on the RIGHT half; the LEFT half is bright, very pale ice-blue and white misty sky as clean negative space; keep the bottom edge light. Premium editorial industrial photography, soft diffuse daylight, crisp edges, gentle shadows, realistic painted corrugated steel. No text, lettering, numbers, logos, UI, borders or watermarks; containers have no readable markings.

### `storm-watch` (never rendered)

> Use case: website section background for incident response ('pressure reveals truth; keep what you learn'). Wide cinematic landscape photograph, 16:9, about 1920x1080. Scene: night, heavy weather; a small harbour tugboat pushes through steep dark swell and rain, its bright warm amber searchlight cutting a clear cone through the spray and lighting a patch of water ahead; faint teal instrument glow in the wheelhouse windows; in the far distance the dim lights of a large ship. Composition: the tug sits in the RIGHT third; the LEFT two thirds are dark storm sky and deep-navy sea (#06121f) with only soft texture, as negative space for webpage copy. Palette: near-black navy, steel blue, one strong warm amber-coral light, small teal glints. Premium cinematic maritime photography, dramatic but controlled, realistic water, rain and spray. No text, lettering, numbers, logos, UI, borders or watermarks.

### `first-light` (never rendered)

> Use case: closing call-to-action background for a data product website. Wide cinematic landscape photograph, 21:9 feel, about 1920x1080 crop-safe to a wide short band. Scene: open calm sea at the first light of dawn seen from just above the water; a single long, fine tugboat wake draws a luminous teal-cyan line from the lower left toward a bright point on the horizon at the right; a thin glowing band of amber and coral dawn on the horizon under a deep navy sky that brightens to electric blue and teal near the horizon; a tiny silhouette of a tug far away on the right at the end of the wake; a few faint harbour lights. Composition: upper left and centre left are smooth deep-navy sky (#071a2b) as negative space for a headline; horizon in the lower third. Palette: deep navy, teal, cyan, electric blue, thin amber-coral horizon. Premium cinematic photography, serene, expansive, realistic water. No text, lettering, numbers, logos, UI, borders or watermarks.
