# Blog Cover Images — Guide

Last updated: 2026-10-08

Every published post has a cover image. Until now only 6 of the prompts that
produced them were written down, so each new cover was re-invented from scratch
and the look drifted. This file records a prompt for all 38 published posts,
reverse-engineered from the images actually on disk, so covers stay consistent.

---

## Tool

**Gemini** is the current generator. Paste a prompt, download, convert to WebP.

Bing Image Creator (bing.com/images/create, DALL-E 3, free) was the original
tool and still works if Gemini refuses a prompt. Covers 1-6 below were made
with it, which is why they read slightly flatter than the later ones.

---

## File spec

Added 2026-12-08, because the prompts below describe the picture and never once
said what file to hand over, and that gap caused a real round trip.

| | |
|---|---|
| Format | WebP |
| Aspect | 16:9 |
| Size | 1672x941 is what Gemini returns and what most covers on disk are. Anything 16:9 and at least 1344 wide is fine. |
| Path | `public/images/<post-slug>-cover.webp` |
| Name | Exactly the slug in the post's frontmatter `coverImage` field, nothing else |

If the generator only gives PNG or JPG, hand that over instead and it gets
converted here with sharp, which is already in node_modules. Do not spend time
converting by hand.

**The crop band matters more than the size.** Covers render at roughly 2.6:1 on
the post page, so only the middle 68 percent of the height survives and the top
and bottom 16 percent are thrown away. Every prompt below has to say to keep the
subject inside the middle band, and every cover has to be checked against that
band before shipping rather than after.

---

## Two house styles, and when to use each

Updated 2026-10-27. Until now every cover used the same dark neon abstract, and
after fifty posts the index had started to look like one image repeated. The
illustration style below was introduced to fix that.

### Style A: flat editorial illustration (preferred for new posts)

Characters doing something that carries the article's meaning. Light background,
muted palette, clean linework, generous negative space.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, side view, generous negative space,
no text, no letters, no words, no numbers, no logos, no watermarks
```

Then describe a scene where **the composition is the argument**. The agents post
works because the steps to the raised platform stop short: four helpers you can
reach, two you cannot, and stairs that do not connect. Nobody has to read a
number to understand it.

Rules that differ from Style B: **light backgrounds are fine here**, and so are
human faces. The two rules in the old guide saying otherwise applied to the neon
style and were written before this one existed.

### Style B: dark neon abstract (legacy, still valid)

The original look, kept for technical and data-heavy posts where there is no
scene to draw.

## House style

Every prompt below is built on the same base. Keep it intact when writing new
ones — it is the reason the blog index looks like one publication rather than
thirty-three unrelated stock images.

```
Cinematic 16:9 blog cover, near-black background, deep navy and black,
cyan and violet neon accents, glowing translucent glass panels,
thin wireframe polygon network, floating light particles, volumetric haze,
soft rim lighting, high contrast, photoreal 3D render, no text, no letters,
no words, no logos, no watermarks
```

Three compositions cover almost every post. Pick by what the post is:

| Mode | Use for | Looks like |
|---|---|---|
| **Desk scene** | Reviews, tutorials about one tool | Dark desk at night, laptop, floating holographic UI panels, city bokeh through a window |
| **Abstract** | Guides, pricing, concept posts | Glowing glass planes or cards suspended in dark haze, wireframe connections, no physical objects |
| **Isometric** | Systems, agents, workflows, listicles | Dark isometric grid of connected platforms, circuit traces, glowing nodes |

### Rules

1. **Always end the prompt with "no text, no letters, no words."** Image models
   render fake UI text as gibberish. The Gemini cover on `chatgpt-vs-google-gemini`
   is the cautionary example — it shows visible garbled strings like
   "Integratis all tasks" and should be regenerated.
2. **No real logos.** Suggest a brand with colour, not its mark. Purple-green for
   ChatGPT, orange-clay for Claude, blue-to-magenta gradient for Gemini.
3. **No faces.** Robots and hands are fine, human faces are not.
4. **Never light-background.** One cover broke this and it stands out badly in
   the index.
5. Green and gold accents are allowed for money topics. Everything else stays
   cyan/violet.

---

## Technical spec

- **Aspect ratio:** 16:9
- **Dimensions:** 1376x768 minimum, 1672x941 preferred
- **Format:** WebP
- **Target file size:** under 120 KB. The site norm is 38-112 KB.
  Anything over 200 KB is a mobile page-experience problem and gets re-encoded.
- **Naming:** `<post-slug>-cover.webp` for anything new. Older files use
  shortened names, listed per post below.
- **Optimizer:** `node scripts/optimize-images.mjs` converts and compresses.

---

## Prompts by post

### Reviews

**Cursor AI Review 2026** — `cursor-ai-review-2026-cover.webp`
```
Cinematic 16:9 blog cover, dark home office at night, open laptop on a wooden
desk showing a code editor with cyan and violet syntax highlighting, glowing
wireframe polygon network floating above the screen, three translucent
holographic terminal panels hovering in the air, mechanical keyboard with
purple backlight, black coffee mug with steam, city lights bokeh through a
window, volumetric haze, photoreal, no text, no letters, no logos
```

**ChatGPT Plus Review** — `chatgpt-plus-cover.webp`
```
Cinematic 16:9 blog cover, dark premium product shot, glowing abstract knot
emblem on a black glass surface, purple and green light reflection, luxury
minimalist aesthetic, volumetric haze, dramatic rim lighting, no text,
no letters, no logos
```

**Claude AI Review** — `claude-ai-review-cover.webp`
```
Cinematic 16:9 blog cover, warm clay-orange glowing orb suspended in a
near-black space, thin wireframe polygon network radiating outward, soft
violet counter-light, floating light particles, volumetric haze, photoreal
3D render, no text, no letters, no logos
```

**ElevenLabs Review 2026** — `elevenlabs-review-2026-cover.webp`
```
Cinematic 16:9 blog cover, glowing cyan audio waveform ribbon flowing through
a dark studio space, translucent glass panels showing abstract equaliser bars,
studio microphone silhouette in soft focus, violet rim light, volumetric haze,
photoreal 3D render, no text, no letters, no logos
```

**Grammarly Review 2026** — `grammarly-review-cover.webp`
```
Cinematic 16:9 blog cover, dark desk scene, glowing document panel floating
above a laptop with cyan correction marks and underlines rendered as abstract
glowing strokes rather than readable words, green accent light, violet
ambience, volumetric haze, photoreal, no text, no letters, no logos
```

**Notion AI Review 2026** — `notion-ai-review-2026-cover.webp`
```
Cinematic 16:9 blog cover, dark workspace, stacked translucent glass cards
arranged like a database board floating in space, cyan and violet edge glow,
thin wireframe connections between cards, floating particles, volumetric haze,
photoreal 3D render, no text, no letters, no logos
```

**Perplexity AI Review** — `perplexity-ai-review-cover.webp`
```
Cinematic 16:9 blog cover, glowing search beam cutting through a dark space,
translucent glass result cards fanning outward with citation nodes connected
by thin cyan wireframes, teal and violet accents, volumetric haze, photoreal
3D render, no text, no letters, no logos
```

---

### Guides

**What Happened to These AI Tools** — `what-happened-to-ai-tools-cover.webp`
```
Cinematic 16:9 blog cover, near-black background, deep navy and black,
a grid of translucent glass server or tool tiles floating in dark space,
most of them glowing steadily with cyan edge light, three of them dark
and fractured with their light extinguished and thin cracks running
through the glass, two more mid-transition glowing violet as if being
relabelled, faint wireframe lines connecting the living tiles and broken
threads hanging from the dead ones, volumetric haze, soft rim lighting,
high contrast, photoreal 3D render, no text, no letters, no words,
no numbers, no logos, no watermarks
```


**Are AI Detectors Accurate in 2026** — `are-ai-detectors-accurate-cover.webp`
```
Cinematic 16:9 blog cover, near-black background, deep navy and black,
a dense grid of small translucent glass document cards floating in dark
space, almost all of them lit with soft neutral cyan edge light while
three scattered cards glow hot red and violet as if wrongly singled out,
thin wireframe polygon lines radiating from the red cards, faint drifting
light particles, volumetric haze, soft rim lighting, high contrast,
photoreal 3D render, no text, no letters, no words, no numbers,
no logos, no watermarks
```


**AI Coding Agent Pricing 2026** — `ai-coding-agent-pricing-2026-cover.webp`
> Six vessels at different fill levels encode "nobody sells the same unit" without text.
> Supplied at 150 KB, optimiser took it to 60 KB at q78.
```
Cinematic 16:9 blog cover, near-black background, deep navy and black,
six translucent glass measuring vessels of clearly different shapes and
sizes standing in a row on a dark reflective surface, each filled to a
different level with glowing liquid light, cyan in some and violet in
others, thin wireframe polygon grid on the surface beneath them,
floating light particles, volumetric haze, soft rim lighting, high
contrast, photoreal 3D render, no text, no letters, no words, no numbers,
no logos, no watermarks
```

### Comparisons

**Cursor Alternatives 2026** — `cursor-alternatives-2026-cover.webp`
> Three lit panels and two dark ones encode "some of these are gone" without text.
```
Cinematic 16:9 blog cover, near-black background, deep navy and black,
five translucent glass code-editor panels arranged in a loose arc floating
in dark space, three of them lit with cyan and violet neon edge glow and
two of them dark and unlit with only faint grey rim light, thin wireframe
polygon network connecting the lit panels while the dark ones sit
disconnected, floating light particles, volumetric haze, soft rim lighting,
high contrast, photoreal 3D render, no text, no letters, no words,
no logos, no watermarks
```

**Cursor vs GitHub Copilot** — `cursor-vs-github-copilot-cover.webp`
```
Cinematic 16:9 blog cover, split composition on a near-black background, two
glowing translucent code-editor panels facing each other, the left one violet
toned and the right one cyan toned, thin wireframe polygon bridge arcing
between them, floating light particles, volumetric haze, versus tension,
photoreal 3D render, no text, no letters, no logos
```

**ChatGPT vs Google Gemini** — `chatgpt-vs-google-gemini-cover.webp`
> Post retitled 2026-08-13 to "Same Price Ladder, Different Gates". Filename kept.
> Still needs regeneration, re-checked 2026-08-13. The current file is
> light-background, shows garbled UI text, and does not match the house style.
> File size is fine at 35 KB, so this is an image-content problem and
> re-encoding will not help.
```
Cinematic 16:9 blog cover, split composition on a near-black background, two
glowing orbs facing each other, the left one purple-green and the right one
blue-to-magenta gradient, thin wireframe polygon network arcing between them,
floating particles, volumetric haze, photoreal 3D render, no text, no letters,
no logos
```

**Claude vs ChatGPT** — `claude-vs-chatgpt-cover.webp`
```
Cinematic 16:9 blog cover, split composition, warm clay-orange glow on the
left and purple-green glow on the right, two translucent glass panels angled
toward each other on a near-black background, wireframe polygon network
between them, volumetric haze, photoreal 3D render, no text, no letters,
no logos
```

**GPT-5.6 vs Claude 5** — `gpt5-vs-claude4-cover.webp`
> Slug and filename kept from the post's original "GPT-5 vs Claude 4" title.
> The cover is model-agnostic, so it survives the retitle unchanged.
```
Cinematic 16:9 blog cover, two glowing neural core structures suspended in
dark space, one cyan and one warm orange, energy arcs connecting them, thin
wireframe polygons, floating particles, volumetric haze, dramatic rim
lighting, photoreal 3D render, no text, no letters, no logos
```

**Midjourney vs Stable Diffusion** — `midjourney-vs-stable-diffusion-cover.webp`
```
Cinematic 16:9 blog cover, split composition on a near-black background, on
the left a single polished glowing violet picture frame floating alone and
pristine, on the right a loose cluster of translucent cyan wireframe frames at
different angles suggesting many open models, one of the cyan frames wrapped
in a faint glowing legal seal ring, thin polygon network linking the cluster,
floating light particles, volumetric haze, photoreal 3D render, no text,
no letters, no logos
```

**Midjourney vs DALL-E 3** — `midjourney-dalle-cover.webp`
```
Cinematic 16:9 blog cover, split composition, two glowing art canvases side by
side on a near-black background, the left violet toned and the right blue
toned, abstract generated imagery on each surface, versus battle aesthetic,
dramatic lighting, volumetric haze, no text, no letters, no logos
```

---

### Guides

**AI Agents for Freelancers** — `ai-agents-for-freelancers-cover.webp`
```
Cinematic 16:9 blog cover, near-black background, deep navy and black,
two groups of translucent glass agent cores floating at different heights
on an invisible shelf, four cores on the left sitting low and glowing an
even cyan with small steady orbit rings around each, two cores on the
right raised much higher and glowing violet with larger heavier rings and
a visible gap of empty dark space between the two groups, a faint
wireframe price rail running beneath both groups that steps up sharply
where the gap is, floating light particles, volumetric haze, soft rim
lighting, high contrast, photoreal 3D render, no text, no letters, no
words, no numbers, no logos, no watermarks
```
Abstract mode. Four low cyan cores, a visible gap, two high violet ones.
The step in the rail is the article: everything useful sits at one price,
then the business tier jumps. Counted the groups before writing it.

**How to Check Whether an AI Tool Is Dead** — `is-this-ai-tool-dead-cover.webp`
```
Cinematic 16:9 blog cover, near-black background, deep navy and black,
a single translucent glass diagnostic panel floating in dark space with
three signal lanes running through it, the first lane carrying a steady
cyan pulse that passes straight through, the second lane blocked by a
translucent violet barrier that deflects the pulse sideways without
extinguishing it, the third lane ending in a dark severed connector with
the pulse dying out and thin smoke rising, faint wireframe probe lines
fanning out from the left edge toward all three lanes, floating light
particles, volumetric haze, soft rim lighting, high contrast, photoreal
3D render, no text, no letters, no words, no numbers, no logos, no
watermarks
```
Abstract mode. Three lanes, three outcomes: passes through, blocked but
alive, actually dead. That is the article. Counted the groups before
writing the prompt this time.

**79 AI Models Were Retired in 2026** — `ai-model-retirements-2026-cover.webp`
REPLACEMENT NEEDED, 23 December 2026. The post was rewritten and the old
art is now wrong: it showed exactly nine extinguished cores, and the
headline figure is 79. A reader who counts finds nine. Regenerate before
or soon after this version ships.
```
Cinematic 16:9 blog cover, near-black background, deep navy and black,
a dense field of dozens of small translucent glass model cores receding
into dark haze, most of them already dark and burnt out, scattered
irregularly rather than in a neat row so they cannot be counted, a few
still glowing faint violet in the mid distance, one core in the centre
foreground glowing bright cyan and apparently whole but with a second
ghosted duplicate core overlapping it slightly offset, as though it has
been quietly swapped for something else, thin wireframe connection lines
running into the core and continuing out the far side unbroken, floating
light particles, volumetric haze, soft rim lighting, high contrast,
shallow depth of field, photoreal 3D render, no text, no letters, no
words, no numbers, no logos, no watermarks
```
Abstract mode. The centre core carries the whole argument: the connection
survives, the model underneath has been substituted. Scattered rather
than rowed, deliberately, so nobody can count them and catch a wrong
number a second time. Check the crop band: the overlapping centre core
must sit inside the middle 68% of height, since that is all that survives
at the 2.6:1 render.

**Twelve AI Tools Say Free** — `what-free-means-ai-tools-cover.webp`
```
Cinematic 16:9 blog cover, near-black background, deep navy and black,
five identical translucent glass credit tokens arranged in a row floating
in dark space, the leftmost five glowing steadily with cyan light and
circling renewal arrows orbiting them, the next two dimming to half
brightness with their arrows broken and falling away as particles, the
final three dark and hollow with no light inside them at all, a faint
wireframe timeline running beneath the row from bright to extinguished,
floating light particles, volumetric haze, soft rim lighting, high
contrast, photoreal 3D render, no text, no letters, no words, no numbers,
no logos, no watermarks
```
Abstract mode. The row reads left to right as the article does: renews,
then runs out once, then was never there. Added "no numbers" to the
negative prompt because a row of tokens invites the model to label them.

**Mozilla Solo Closes on 30 November** — `mozilla-solo-shutting-down-cover.webp`
```
Cinematic 16:9 blog cover, near-black background, deep navy and black,
a single large translucent glass webpage panel floating in dark space,
its layout blocks and wireframe structure dissolving into a stream of
glowing cyan particles that flow downward into a sealed glass container
below it, but three empty picture frames within the panel stay behind as
hollow violet outlines with nothing inside them, their contents already
gone, thin broken wireframe threads hanging from the empty frames toward
the container and not reaching it, faint countdown rings of light around
the dissolving panel, floating light particles, volumetric haze, soft rim
lighting, high contrast, photoreal 3D render, no text, no letters, no
words, no logos, no watermarks
```
Abstract mode. The hollow frames that never reach the container are the
article: the export happens, the images are not in it. Watch rule 1 harder
than usual here, because a webpage panel invites the model to draw fake
interface text.

**What AI Pricing Did in 2026** — `ai-pricing-changes-2026-cover.webp`
```
Cinematic 16:9 blog cover, a receding row of glowing translucent glass planes
angled through dark blue haze, the nearest plane bright cyan and the furthest
ones fading to violet, thin wireframe threads connecting them, floating
particles, deep navy volumetric fog, photoreal 3D render, no text, no letters,
no logos
```

**Best AI Tools Under $20/Month** — `best-ai-tools-under-20-dollars-2026-cover.webp`
```
Cinematic 16:9 blog cover, cluster of glowing translucent glass cards
scattered in dark space, each card carrying an abstract app glyph, dense cyan
wireframe polygon network linking them, faint currency symbols embedded in the
dark background, violet and teal accents, volumetric haze, photoreal 3D
render, no text, no letters, no logos
```

**Perplexity SEO Checker** — `perplexity-seo-checker-cover.webp`
```
Cinematic 16:9 blog cover, glowing magnifying lens over a dark network of
connected content nodes, one node lit bright cyan while the rest stay dim,
thin wireframe links radiating outward, violet ambience, volumetric haze,
photoreal 3D render, no text, no letters, no logos
```

---

**Grammarly Costs 2.5x More If You Pay Monthly** — `annual-vs-monthly-ai-pricing-cover.webp`
Style A. The argument is scale: the tag the buyer inspects is small, the tag
tied behind it is two and a half times bigger, and only the viewer can see both.
```
Flat editorial vector illustration, 16:9, muted warm cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, side view, generous negative space,
a person leaning in close to examine a small rectangular price tag hanging
on a string from a shop rail, holding it between finger and thumb,
directly behind that small tag hangs a second blank rectangular tag on the
same string roughly two and a half times larger, tilted slightly away and
drawn in a deeper shade so it reads as hidden from the person but plainly
visible to the viewer, a row of further blank tags receding along the rail
in diminishing sizes, simple props only,
no text, no letters, no words, no numbers, no logos, no watermarks
```

---

**I Checked 250 Income Claims in 15 Make Money With AI Articles** — `income-claims-audit-cover.webp`
Style A. The argument is support: one sign is planted in the ground, the rest
float with nothing holding them up. A sourced figure rests on something, an
unsourced one hangs in the air, and no number has to appear to say it.
```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, side view, generous negative space,
a person on the left in side view leaning in with one hand raised to steady
a line of small blank placards that recede to the right in diminishing sizes,
each placard sitting on top of a single thin vertical stem, the nearest stem
driven firmly into the ground with a small visible footing of packed soil at
its base, every other stem stopping short and floating a clear hand's width
above the ground, each with a small soft shadow beneath it that makes the gap
obvious, all placards completely blank,
no text, no letters, no words, no numbers, no logos, no watermarks
```

---

**I Read the Privacy Policy of 19 AI Tools** — `ai-training-privacy-cover.webp`
Style A. The argument is the enclosure: two people doing identical work, and
only one of them is protected. The papers lifting off the unprotected desk are
the training data. Nothing marks which desk is the paid one, because the point
is that the work is the same either way.
First cover drawn with the central-68-percent rule in mind, and the first where
nothing that carries the argument is lost to the crop.
```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, side view, generous negative space,
two desks side by side in the centre of the frame, each with a person seated
at it working on a document, seen from the side, the left desk standing in the
open with nothing above or around it and a thin stream of small paper sheets
lifting off that desk and drifting up and away to the right, the right desk
sitting inside a simple glass box, clean-edged and slightly tinted teal, with
the sheets on that desk staying put, the two people drawn the same size doing
the same work, keeping the desks, the people and the drifting sheets within the
middle band of the frame with clear empty space above and below,
no text, no letters, no words, no numbers, no logos, no watermarks
```

### Tools

**Free AI Music Generators in 2026** — `best-free-ai-music-generators-cover.webp`
```
Cinematic 16:9 blog cover, near-black background, deep navy and black,
a row of translucent glass audio waveform panels floating in dark space,
the waveforms inside them glowing bright cyan and violet and clearly
alive, but each panel sealed behind a faint glass barrier with a thin
locked outline so the sound reads as trapped rather than free, one panel
at the end cracked open and dark, floating light particles, volumetric
haze, soft rim lighting, high contrast, photoreal 3D render, no text,
no letters, no words, no numbers, no logos, no watermarks
```


**Best AI for Small Business** — `best-ai-for-small-business-cover.webp`
```
Cinematic 16:9 blog cover, near-black background, deep navy and black,
a stack of translucent glass subscription cards floating in dark space
arranged like a rising column, each card glowing a slightly stronger
cyan than the one below it so the stack reads as accumulating cost,
the topmost card glowing hot violet, thin wireframe lines connecting
them vertically, small drifting light particles, volumetric haze,
soft rim lighting, high contrast, photoreal 3D render, no text,
no letters, no words, no numbers, no logos, no watermarks
```


**Free AI Presentation Makers in 2026** — `best-free-ai-presentation-makers-cover.webp`
```
Cinematic 16:9 blog cover, near-black background, deep navy and black,
a fanned stack of translucent glass presentation slides floating in dark
space at a slight angle, the front two slides glowing with cyan and
violet neon edge light while the ones behind fade to unlit grey, thin
wireframe polygon lines connecting only the lit slides, small glowing
particles drifting like spent credits, volumetric haze, soft rim
lighting, high contrast, photoreal 3D render, no text, no letters,
no words, no numbers, no logos, no watermarks
```

**Free AI Video Generators in 2026** — `best-free-ai-video-generators-cover.webp`
```
Cinematic 16:9 blog cover, near-black background, deep navy and black,
a horizontal row of nine translucent glass video frames floating in dark
space like a filmstrip, seven of them dark and unlit with only faint grey
rim light, two of them glowing with cyan and violet neon edge light,
thin wireframe polygon connections between the two lit frames while the
dark ones sit disconnected, floating light particles, volumetric haze,
soft rim lighting, high contrast, photoreal 3D render, no text,
no letters, no words, no numbers, no logos, no watermarks
```

**AI Tools for Client and Pitch Decks in 2026** — `ai-tools-for-client-and-pitch-decks-cover.webp`
```
Cinematic 16:9 blog cover, near-black background, deep navy and black, a
single translucent glass presentation slide floating centrally in dark
space and glowing cyan, clearly polished and finished, with three
smaller glass panels beside it representing branding, export and
sharing, each one dimmed and sealed behind a thin violet locked outline,
faint wireframe lines running between them, floating light particles,
volumetric haze, soft rim lighting, high contrast, photoreal 3D render,
no text, no letters, no words, no numbers, no logos, no watermarks
```
Delivered 2026-09-14 at 1672x941 and 130 KB, the largest cover on the site
and the only one over the 120 KB ceiling. The optimiser took it to 1600x900
and 52 KB at q78, a 60 percent reduction. Render matched the prompt closely:
the finished slide reads cyan and lit, the branding, export and sharing
panels each carry a violet padlock, and there is no text anywhere in frame.


**Best ElevenLabs Alternatives** — `best-elevenlabs-alternatives-cover.webp`
```
Cinematic 16:9 blog cover, dark space filled with floating translucent glass
panels showing glowing cyan audio waveform ribbons, two panels in the middle
dimmed and cracked with their glow extinguished while the rest pulse bright,
thin violet wireframe network linking the living panels and broken threads
hanging from the dead ones, volumetric haze, photoreal 3D render, no text,
no letters, no logos
```

**10 Best Free AI Tools** — `best-free-ai-tools-cover.webp`
```
Dark futuristic flat lay, multiple glowing app icons arranged in a grid on a
dark surface, purple and cyan ambient light, technology aesthetic,
volumetric haze, 16:9 blog cover, no text, no letters, no logos
```

**7 AI Tools That Replace Expensive Software** — `ai-tools-replace-software-cover.webp`
```
Cinematic 16:9 blog cover, glowing translucent app tiles replacing a row of
dimmed grey legacy software boxes on a dark surface, cyan light spilling from
the new tiles, violet ambience, wireframe connections, volumetric haze,
photoreal 3D render, no text, no letters, no logos
```

**Best AI Tools for Freelancers** — `best-ai-tools-for-freelancers-cover.webp`
```
Cinematic 16:9 blog cover, dark desk at night seen from above, laptop,
notebook and phone, glowing holographic panels floating above showing abstract
invoices and project boards, cyan and violet accents, city bokeh, volumetric
haze, photoreal, no text, no letters, no logos
```

**Best AI Tools for Productivity 2026** — `ai-tools-productivity-cover.webp`
```
Cinematic 16:9 blog cover, dark isometric workspace, glowing translucent task
boards and calendar planes connected by cyan circuit traces, violet nodes at
each junction, floating particles, volumetric haze, photoreal 3D render,
no text, no letters, no logos
```

**Best AI Tools for Social Media** — `ai-tools-social-media-cover.webp`
```
Cinematic 16:9 blog cover, dark space filled with floating translucent
vertical video frames and glowing engagement rings, cyan and magenta accents,
thin wireframe network linking the frames, volumetric haze, photoreal 3D
render, no text, no letters, no logos
```

**Best AI Tools for Students** — `best-ai-tools-for-students-cover.webp`
```
Cinematic 16:9 blog cover, dark study desk at night, open laptop and stacked
books, glowing holographic study panels and abstract note cards floating
above, cyan and violet light, warm desk lamp glow, volumetric haze, photoreal,
no text, no letters, no logos
```

**Best Free AI Image Generators** — `best-free-ai-image-generators-cover.webp`
```
Cinematic 16:9 blog cover, grid of glowing translucent art canvases suspended
in dark space, each showing abstract generated colour fields, violet and cyan
edge light, thin wireframe connections, volumetric haze, photoreal 3D render,
no text, no letters, no logos
```

**Top AI Coding Assistants for Beginners** — `ai-coding-assistants-cover.webp`
```
Cinematic 16:9 blog cover, dark isometric scene, several glowing code panels
arranged as a learning path ascending from left to right, cyan syntax glow
rendered as abstract strokes, violet circuit traces connecting the steps,
floating particles, volumetric haze, photoreal 3D render, no text, no letters,
no logos
```

---

### Tutorials

**What Is ChatGPT? Beginner's Guide** — `chatgpt-guide-cover.webp`
```
Cinematic dark tech illustration, glowing chat interface floating in dark
space, soft purple and blue light rays, neural network nodes in background,
dramatic lighting, 16:9 blog cover, no text, no letters, no logos
```

**Write a Blog Post 10x Faster with AI** — `write-faster-cover.webp`
```
Dark atmospheric scene, glowing laptop screen with an AI writing interface,
light trails suggesting speed, deep blue and purple tones, dramatic shadows,
16:9 blog cover, no text, no letters, no logos
```

**How to Make Money with AI Tools** — `make-money-cover.webp`
```
Dark cinematic scene, glowing digital coins and an upward graph on a dark
background, green and gold light accents, wealth and technology theme,
volumetric haze, 16:9 blog cover, no text, no letters, no logos
```

**How to Build a Blog with AI** — `build-blog-with-ai-cover.webp`
```
Cinematic 16:9 blog cover, glowing translucent page layouts assembling
themselves in dark space, wireframe scaffolding around a half-built site
structure, cyan and violet accents, floating particles, volumetric haze,
photoreal 3D render, no text, no letters, no logos
```

**How to Use AI for YouTube Automation** — `how-to-use-ai-for-youtube-automation-cover.webp`
```
Cinematic 16:9 blog cover, dark isometric production pipeline, glowing
translucent stages for script, voice, video and upload connected by cyan
circuit traces, floating video frames and waveform ribbons, violet nodes,
volumetric haze, photoreal 3D render, no text, no letters, no logos
```

**How to Use ChatGPT for Freelancing** — `how-to-use-chatgpt-for-freelancing-cover.webp`
```
Cinematic 16:9 blog cover, dark desk at night, laptop showing a glowing
proposal panel, floating holographic job cards and a rising earnings curve
above it, cyan and violet light with soft gold accents, volumetric haze,
photoreal, no text, no letters, no logos
```

**How to Use ChatGPT to Make Money Online** — `how-to-use-chatgpt-to-make-money-cover.webp`
```
Cinematic 16:9 blog cover, glowing chat orb in dark space feeding light into a
rising stack of digital coins, thin wireframe network around them, green and
gold accents against cyan and violet ambience, volumetric haze, photoreal 3D
render, no text, no letters, no logos
```

**How to Use Claude AI for Coding** — `claude-ai-coding-cover.webp`
```
Cinematic 16:9 blog cover, dark desk scene, laptop showing a code editor with
abstract glowing syntax strokes, warm clay-orange assistant orb hovering
beside the screen, cyan wireframe network across the code, violet ambience,
volumetric haze, photoreal, no text, no letters, no logos
```

**How to Use Midjourney for Beginners** — `midjourney-beginners-cover.webp`
```
Cinematic 16:9 blog cover, glowing art canvas materialising out of dark haze,
particles resolving into an abstract painted image, violet and cyan light,
wireframe grid beneath the canvas, volumetric fog, photoreal 3D render,
no text, no letters, no logos
```

---

### News

**The Rise of AI Agents** — `rise-of-ai-agents-cover.webp`
```
Cinematic 16:9 blog cover, dark isometric technology grid, several humanoid
robots working at glowing translucent workstations connected by cyan and
violet circuit traces, a glowing brain core at the centre, floating data
panels, dense particle field, volumetric haze, photoreal 3D render, no text,
no letters, no logos
```

**Is AI Replacing Freelancers?** — `is-ai-replacing-freelancers-cover.webp`
```
Cinematic 16:9 blog cover, dark split scene, a human silhouette at a desk on
one side and a glowing robotic arm at an identical desk on the other, cyan and
violet rim light, wireframe network between them, volumetric haze, photoreal,
no faces, no text, no letters, no logos
```

**I Compared 12 AI Pricing Pages to Their August Versions** — `pricing-page-audit-cover.webp`
Style A, fifth in the illustration run. The argument is that most of the shelf
did not move and two items did. A row of identical price tags hanging level,
with two of them visibly swapped for different ones, and the old tags lying
discarded below. The level row is the eight unchanged tools and has to read as
the dominant shape, because the finding is the stability, not the change.
Keep the swapped tags and the discarded ones inside the central 68 percent of
the height, since the top and bottom 16 percent are cropped away.
```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, side view, generous negative space,
a long horizontal rail across the centre of the frame with eight simple price
tags hanging from it at an even height in charcoal, two of the tags replaced
by larger amber tags hanging noticeably lower and slightly askew, two small
discarded charcoal tags lying on the ground directly beneath them, the rail
and all tags held within the middle band of the image, nothing important near
the top or bottom edge, no text, no numbers, no letters, no logos, no faces
```

**I Checked Which Models 9 Cheap AI Plans Actually Run** - `cheap-ai-plan-model-limits-cover.webp`
Style A, sixth in the illustration run. The argument is that you buy a plan and
something you expected is simply not in it. Three plan cards side by side, each
holding a stack of small model chips, and the cheapest card has visible empty
slots where chips should sit. The empty slots carry the argument, so they are
the amber element and everything else stays charcoal. Keep the cards and the
gaps inside the central 68 percent of the height, since the top and bottom 16
percent are cropped away on the post page.
```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, front view, generous negative space,
three tall rounded cards standing side by side across the centre of the frame,
each card holding a vertical stack of five small rounded chips, the two cards
on the right filled with solid charcoal chips, the leftmost and shortest card
missing two of its chips so only empty amber outlined slots remain in those
positions, the empty outlined slots clearly the focal point, all three cards
held within the middle band of the image, nothing important near the top or
bottom edge, no text, no numbers, no letters, no logos, no faces
```

---

## How to add a cover to a post

**1. Generate** — paste the prompt into Gemini, download the result.

**2. Convert and compress** — save into `public/images/` as
`<post-slug>-cover.webp`, then run `node scripts/optimize-images.mjs`.
Check the result is under 120 KB.

**3. Reference it in frontmatter:**

```yaml
---
title: "Your Post Title"
date: "2026-07-31"
coverImage: "/images/your-slug-cover.webp"
---
```

**4. Record the prompt in this file** under the right category. Drafts carry a
`coverImagePrompt` field while unpublished; that field is stripped at publish
time, so this file is the only permanent home for the prompt. Skipping this
step is what caused the gap being repaired here.

---

## Known issues

| Cover | Problem | Action |
|---|---|---|
| `chatgpt-vs-google-gemini-cover.webp` | Light background, visible garbled UI text, off-theme. Still outstanding as of 2026-08-13, checked again when the post was rewritten. File size is fine at 35 KB; the problem is the image content, so it needs regenerating through Gemini rather than re-encoding. | Regenerate with the prompt above |
| `income-claims-audit-cover.webp` | Not a defect in the file. Covers render at 780x300 and 360x140, both about 2.6:1, so a 1672x941 cover is scaled to width and the top and bottom 16 percent are cropped away. The soil mound at the base of the planted sign falls outside that band and is not visible on the post page. The argument still reads, because the planted stem runs past the bottom edge while the floating stems visibly stop in mid-air. | None for this cover. For future Style A covers, keep the detail that carries the argument inside the central 68 percent of the height. |
| `rise-of-ai-agents-cover.webp` | RESOLVED 2026-08-04. Was 204 KB; the optimiser fix brought it to 117 KB, under the 120 KB ceiling. No cover on the site now exceeds 120 KB. | None |

---

**I Checked What 8 AI Vendors Say Their Context Window Is** - `ai-context-window-claims-2026-cover.webp`
Style A, seventh in the illustration run. The argument is that one vendor gives
three different answers to the same question, so the composition is one object
measured three ways with three different results. A single document shape at the
top, and below it three measuring bars that all start at the same left edge and
stop at visibly different points. The three different endpoints carry the
argument, so they are the amber element and everything else stays charcoal.
Keep the document and all three bars inside the central 68 percent of the
height, since the top and bottom 16 percent are cropped away on the post page.
```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, front view, generous negative space,
one wide rounded rectangle representing a document centred in the upper middle
of the frame, below it three long horizontal measuring bars stacked with even
spacing, every bar beginning at the same left edge directly under the left edge
of the document, the three bars ending at three clearly different points so one
is long, one is medium and one is short, each bar ending in a small amber
vertical cap and the three mismatched caps clearly the focal point, the bars and
the document held within the middle band of the image, nothing important near
the top or bottom edge, no text, no numbers, no letters, no logos, no faces
```

---

**GitHub Copilot's Pricing Page Lists 37 Models on Every Plan** - `ai-pricing-page-vs-docs-audit-cover.webp`
Style A, eighth in the illustration run. The argument is that two pages from the
same company describe the same list and disagree, so the composition is two
documents side by side holding the same rows with different marks against them.
The left document has a tick beside every row. The right document has the same
rows, but several carry a cross instead. The crosses carry the argument, so they
are the amber element and everything else stays charcoal. Keep both documents
inside the central 68 percent of the height, since the top and bottom 16 percent
are cropped away on the post page.
```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, front view, generous negative space,
two tall rounded document outlines standing side by side across the centre of
the frame with a clear gap between them, each document holding the same vertical
list of six short horizontal charcoal rows, every row in the left document
followed by a small charcoal tick, the right document identical except that
three of its six rows are followed by a bold amber cross instead of a tick, the
three amber crosses clearly the focal point, both documents held within the
middle band of the image, nothing important near the top or bottom edge, no
text, no numbers, no letters, no logos, no faces
```

### Guides (added November 2026)

**Your AI Bill Is Going Up** — `ai-api-price-increases-december-2026-cover.webp`

Style A. The post's most original finding is that Anthropic cut the price per
token and changed the tokenizer so the same text produces about 30 percent more
tokens, which means a published cut became a real increase. So the composition
is one document measured twice. Two identical stacks of pages stand side by
side, the same height as each other, and beside each stands a measuring column.
The left column is divided into a few wide bands, the right into many narrow
ones. Nothing has grown except the count. The narrow bands are the amber
element because they are the argument. Keep both stacks inside the central 68
percent of the height, since the top and bottom 16 percent are cropped away on
the post page.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, front view, generous negative space,
two identical stacks of flat rectangular pages standing side by side across the
centre of the frame with a clear gap between them, both stacks exactly the same
height and width, a tall narrow vertical measuring column standing immediately
beside each stack and matching its height, the left measuring column divided
into four wide charcoal bands, the right measuring column divided into twelve
narrow amber bands, the many narrow amber bands clearly the focal point, both
stacks and both columns held within the middle band of the image, nothing
important near the top or bottom edge, no text, no numbers, no letters,
no logos, no faces
```

**The Free Tier Does Not Tell You Which Model You Get** — `which-model-free-tier-gives-you-cover.webp`

Style A. The finding is that Google's free plan card and its paid plan card
name the same model, the free one in a line at the bottom of the card and the
paid one as its first selling point. So the composition is three plan cards in
a row where one shape appears twice: at the foot of the first card and at the
head of the second. Everything else on the cards is neutral charcoal, and only
the repeated shape is amber, so the eye finds the duplicate before it finds
anything else. Three cards rather than two, because the repetition is a pattern
across the ladder rather than a single slip. Keep the cards inside the central
68 percent of the height, since the top and bottom 16 percent are cropped away
on the post page.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, front view, generous negative space,
three tall rounded rectangular cards standing side by side across the centre of
the frame with clear even gaps between them, each card holding a short vertical
list of four plain horizontal charcoal bars near its top and one small rounded
badge shape alone at its foot, the badge at the foot of the left card and the
topmost bar of the middle card both drawn as the same distinctive rounded
hexagon filled solid amber, every other bar and badge left as plain charcoal
outlines, the two amber hexagons clearly the focal point and visibly identical
to each other, all three cards held within the middle band of the image,
nothing important near the top or bottom edge, no text, no numbers, no letters,
no logos, no faces
```

**Six of Seven Ranking Articles Name a Dead Model** — `ai-model-articles-stale-audit-cover.webp`

Style A. The post counts seven articles and finds that six recommend a model
that has been superseded while one is current, so the composition is seven
arrows where six point backwards and one points forwards. The ratio is the
argument and it reads before any caption does. Only the single forward arrow
is amber; the six are plain charcoal outlines, which also makes the stale
majority feel inert rather than villainous, matching a post that blames the
refresh cycle rather than the writers. Keep the row inside the central 68
percent of the height, since the top and bottom 16 percent are cropped away on
the post page.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, side view, generous negative space,
seven large identical arrow shapes arranged in one evenly spaced horizontal row
across the centre of the frame, all seven sitting on the same invisible
baseline at the same size, the six arrows on the left drawn as plain charcoal
outlines pointing left, the single arrow on the right filled solid amber and
pointing right, the lone amber right-pointing arrow clearly the focal point
against the six charcoal left-pointing ones, the whole row held within the
middle band of the image, nothing important near the top or bottom edge,
no text, no numbers, no letters, no logos, no faces
```

**Google Has Five Image Models and They Are All Called Nano Banana** — `ai-image-model-names-2026-cover.webp`

Style A. The post's finding is that five different models share one name while
the names give no clue to the ordering, so the composition is five identical
label tags hanging in a row, indistinguishable from each other except that one
carries a small amber mark. Identical is the whole point: if the shapes varied,
the picture would be arguing that you can tell them apart, which is the
opposite of the article. The single amber mark stands for the one model Google
actually recommends, findable only because it is marked, not because it looks
different. No fruit, since a banana would read as a joke about Google rather
than a point about naming. Keep the row inside the central 68 percent of the
height, since the top and bottom 16 percent are cropped away on the post page.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, front view, generous negative space,
five identical rounded rectangular label tags hanging in one evenly spaced
horizontal row across the centre of the frame, each tag the same size and shape
as the others with a small hole at its top and a short straight hanging line
above it, all five drawn as plain charcoal outlines and completely identical to
each other, a single small solid amber dot centred on the second tag from the
right and on no other tag, the lone amber dot the only point of difference and
the clear focal point, all five tags held within the middle band of the image,
nothing important near the top or bottom edge, no text, no numbers, no letters,
no logos, no faces, no fruit
```

**Does OpenAI Train on Your API Data? The Answer Changed Last Week.** — `openai-api-training-carveout-cover.webp`

Style A. The post's finding is that OpenAI publishes two versions of the same
promise, one whole and one with a piece removed, so the composition is two
identical sheets side by side where the only difference is that a wedge has
been cut out of the second one. Identical matters: if the two sheets looked
different, the picture would be saying these are two different documents, when
the whole point is that they answer the same question for the same company. The
amber wedge is the carve-out, and it is amber rather than charcoal because the
missing piece is the subject of the article, not an absence to be overlooked.
No padlocks, no shields and no eyes, since this is not a story about security
or surveillance, it is a story about two sentences that do not match. Keep the
pair inside the central 68 percent of the height, since the top and bottom 16
percent are cropped away on the post page.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, front view, generous negative space,
two identical upright rectangular sheets of paper side by side in the centre
of the frame, evenly spaced with a clear gap between them, both sheets the same
size and proportion and both drawn as plain charcoal outlines with three short
charcoal horizontal lines inside standing for text, the left sheet complete and
unbroken, the right sheet identical except that a single solid amber wedge
shape has been cut out of its right edge with the removed wedge sitting just
outside the sheet in the negative space beside it, the lone amber wedge the
clear focal point and the only colour in the frame, both sheets held within the
middle band of the image, nothing important near the top or bottom edge,
no text, no numbers, no letters, no logos, no faces, no padlocks, no shields,
no eyes
```

**Google's Terms Say Free AI Studio Is Both Paid and Unpaid.** — `ai-studio-paid-unpaid-cover.webp`

Style A. Last week's cover was two sheets because the contradiction was spread
across two documents. This week it has to be one sheet, because the whole point
is that a single document disagrees with itself, and reusing the pair would say
the wrong thing. So: one upright charcoal sheet, and the single amber path
leaving its lower edge immediately forks into two diverging paths that run to
opposite sides of the frame. One source, two answers, no way to tell from the
sheet which one you got. The fork is amber because the split is the subject.
Deliberately no padlock, no eye and no silhouette of a person, even though the
post talks about human reviewers, because a picture of surveillance would
promise a scarier article than the one I wrote. Keep the sheet and the full
span of the fork inside the central 68 percent of the height, since the top and
bottom 16 percent are cropped away on the post page.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, front view, generous negative space,
one single upright rectangular sheet of paper centred in the upper middle of
the frame, drawn as a plain charcoal outline with three short charcoal
horizontal lines inside standing for text, one thick solid amber line leaving
the bottom edge of the sheet and travelling downward a short distance before
splitting cleanly into exactly two thick amber lines of equal weight that
diverge symmetrically to the lower left and lower right and end in two small
solid amber circles of equal size, the single fork the clear focal point and
amber the only colour in the frame, the sheet and the whole fork held within
the middle band of the image, nothing important near the top or bottom edge,
no text, no numbers, no letters, no logos, no faces, no padlocks, no shields,
no eyes, no arrows, no question marks
```

**I Checked the Prices in My Own Oldest Posts.** — `my-own-price-claims-audit-cover.webp`

Style A. The finding is that a large advertised figure sits in front of a
smaller true one, so the picture is two price tags of very different sizes,
overlapping, with the big amber one partly covering the small charcoal one. The
size difference has to be obvious at thumbnail scale, because that difference
is the entire argument. Amber goes on the large tag rather than the small one
on purpose: the misleading number is the subject here, not the correct one.
No magnifying glass, no tick marks and no crossed-out shapes, since this is not
a story about catching someone out, it is a story about which number your eye
lands on first. Keep both tags inside the central 68 percent of the height,
since the top and bottom 16 percent are cropped away on the post page, and
check the crop before shipping rather than after.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, front view, generous negative space,
two classic price tag shapes in the centre of the frame, each a rectangle with
one pointed triangular end and a small round hole near the point, the larger
tag filled solid amber and positioned in front, the smaller tag drawn as a
plain charcoal outline and sitting behind it so that the large amber tag
overlaps and partly conceals the smaller one, the smaller tag roughly one third
the size of the larger, both tags upright at the same slight angle, the size
contrast between them the clear focal point, both tags held within the middle
band of the image, nothing important near the top or bottom edge,
no text, no numbers, no letters, no logos, no faces, no currency symbols,
no magnifying glass, no tick marks, no crosses
```

---

### Guides (added December 2026)

**AI Productivity Tool Updates in 2026** - `ai-productivity-tool-updates-2026-cover.webp`
Style A, continuing the illustration run. The argument of the post is that four
claims were checked against vendor pages and only one survived, and the thing
that separated them was whether a date existed behind the claim. So the
composition is four identical page cards in a row where only one carries a date
tab, and that one is the only one filled in. The count is the argument: a reader
who looks at it should see three empty and one solid before reading a word.
Keep all four cards inside the central 68 percent of the height, because the top
and bottom 16 percent are cropped away on the post page, and check the crop
before shipping rather than after.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, front view, generous negative space,
four identical upright rectangular page cards arranged in a single evenly
spaced horizontal row across the centre of the frame, all four the same size
and sitting on the same baseline, the three cards on the left drawn as plain
charcoal outlines with empty interiors, the fourth card on the right filled
solid amber and carrying a small soft teal rectangular tab attached to its top
edge like a bookmark or index tab, the three outlined cards having no tab at
all, the contrast between the three empty untabbed cards and the single filled
tabbed card the clear focal point, all four cards held within the middle band
of the image, nothing important near the top or bottom edge,
no text, no numbers, no letters, no dates, no logos, no faces, no calendars,
no clocks, no tick marks, no crosses, no magnifying glass
```

**AI Meeting Note Taker Pricing in December 2026** - `ai-meeting-note-taker-pricing-2026-cover.webp`
Style A, same run. The argument here is not that three claims were wrong, which
is what the previous cover said. It is that three of the four pricing pages will
not tell you the price at all. So the composition has to show concealment rather
than emptiness: four hanging price tags, three of them turned away so you see
only the blank reverse, one facing you with its figure area filled solid. Do not
reuse the four-cards-in-a-row layout from the post above it, the two covers will
sit near each other in the Guides listing and they should not read as the same
image twice. Keep all four tags inside the central 68 percent of the height,
because the top and bottom 16 percent are cropped away on the post page, and
check the crop band before shipping rather than after.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, front view, generous negative space,
four swing price tags hanging in a single evenly spaced horizontal row across
the centre of the frame, each tag the classic rectangle with one angled corner
and a small round hole with a short charcoal string, all four hanging from the
same invisible line at the same height and the same size, the three tags on the
left turned away from the viewer showing only their plain blank reverse side
drawn as bare charcoal outlines with nothing on the face, one of those three
twisting slightly on its string so it reads as deliberately turned rather than
accidentally blank, the fourth tag on the right facing the viewer square on with
its central figure area filled solid amber and a soft teal band across its lower
edge, the contrast between the three blank reversed tags and the single frontal
filled tag the clear focal point, all four tags held within the middle band of
the image, nothing important near the top or bottom edge,
no text, no numbers, no letters, no currency symbols, no logos, no faces,
no price figures, no question marks, no padlocks, no magnifying glass
```

**Who Owns Your AI Productivity Tools** - `who-owns-your-ai-productivity-tools-cover.webp`
Style A, same run. Third cover in a row for this cluster, so the layout has to
break from both of the ones above it: not four cards in a row, and not four
hanging tags. The argument is that seven things that look independent turn out
to be one thing, so the composition is seven visibly different outlined objects
standing apart on a shared baseline, with a single continuous amber shadow
underneath joining all seven into one shape. The separateness is above the line
and the unity is below it, which is the whole post in one image. Make the seven
silhouettes genuinely different from each other or the point collapses into a
pattern. Keep everything inside the central 68 percent of the height, because
the top and bottom 16 percent are cropped away on the post page, and check the
crop band before shipping rather than after. The shadow sits low in the frame
and is the element most at risk of being cropped, so leave real clearance.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, front view, generous negative space,
seven small upright objects of clearly different silhouettes standing in a
single evenly spaced horizontal row on one shared invisible baseline, each
object drawn as a plain charcoal outline with an empty interior, the seven
shapes distinctly different from one another in outline so no two read as the
same object, small gaps of background visible between every pair of objects so
they clearly stand apart, directly beneath them one single continuous solid
amber shape running unbroken from below the leftmost object to below the
rightmost object like one merged shadow pooled under all seven, the amber shape
touching the base of every object so the seven separate outlines sit on one
shared solid form, a thin soft teal line running along the lower edge of the
amber shape, the contrast between seven separate outlines above and one
unbroken solid below the clear focal point, the whole arrangement held within
the middle band of the image with clear space beneath the amber shape,
no text, no numbers, no letters, no logos, no faces, no arrows, no connecting
lines between the objects, no chains, no corporate symbols, no org chart
```

**Amendment, 8 December 2026.** The first generation from the prompt above came
back structurally perfect and thematically wrong: seven different silhouettes on
one amber base, exactly as asked, but the silhouettes were a shopping bag, a
coffee cup, a gift box and a t-shirt. Retail vocabulary on a post about
software. My fault, not the generator's: the prompt says "seven small upright
objects of clearly different silhouettes" and "simple props only" and never says
what kind of objects. Naming the domain is the fix. Keep every structural
instruction from the prompt above and swap the object list for this one.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, front view, generous negative space,
seven small upright software and office objects in a single evenly spaced
horizontal row on one shared invisible baseline, each drawn as a plain charcoal
outline with an empty interior, the seven being a sheet of paper with one folded
corner, a sealed envelope, a grid of empty squares like a small spreadsheet, a
short stack of two books, a rounded rectangular browser window with a plain bar
across its top, an upright clipboard with an empty list area, and a simple wall
clock with a blank face, all seven clearly different from one another in
outline, small gaps of background visible between every pair so they clearly
stand apart, directly beneath them one single continuous solid amber shape
running unbroken from below the leftmost object to below the rightmost object
like one merged shadow pooled under all seven, the amber shape touching the base
of every object so the seven separate outlines sit on one shared solid form, a
thin soft teal line along the lower edge of the amber shape, the contrast
between seven separate outlines above and one unbroken solid below the clear
focal point, the whole arrangement held within the middle band of the image with
clear space beneath the amber shape,
no text, no numbers, no letters, no logos, no faces, no arrows, no connecting
lines between the objects, no chains, no org chart, no clock hands, no tick
marks, no shopping bags, no cups, no clothing, no gift boxes
```

---

**Four AI Support Agents, Four Definitions of the Thing You Pay For** - `ai-support-agent-pricing-per-resolution-2026-cover.webp`

Style A, same run. This is the third pricing post to sit in the Guides listing in
two weeks, so the layout has to avoid both of the earlier ones. It cannot be four
cards in a row, which is the productivity updates cover, and it cannot be four
hanging price tags, which is the meeting note taker pricing cover. Three
four-objects-in-a-row covers near each other would read as one image repeated.

The argument is not that one vendor is cheaper. It is that four vendors print
nearly the same number while selling four different quantities, because each
defines the billable unit differently. So the composition is four containers of
visibly different widths, each filled with amber to exactly the same height. The
fill line is the printed price, identical across all four. The amber volume is
what you actually get, and it is obviously unequal. A reader should see four
different amounts of amber under one shared level before reading a word.

Containers rather than cards or tags for a second reason: a container implies a
quantity you receive, which is the subject, where a card or a tag implies a
document or a label, which is not.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, front view, generous negative space,
four upright open-topped containers in a single evenly spaced horizontal row
across the centre of the frame, all four standing on one shared invisible
baseline and all four exactly the same height, but each a clearly different
width from the others so one is narrow, one medium, one wide and one very wide,
each container drawn as a plain charcoal outline with an open top and no lid,
every container filled from its base with solid amber up to exactly the same
level as the others so the four amber surfaces form one continuous horizontal
line straight across the whole row, the amber volumes therefore obviously
unequal because the containers differ in width, one thin soft teal horizontal
line extending across the full row at the shared amber fill level and continuing
a little way into the negative space at both ends, the contrast between the one
shared level and the four unequal amber volumes the clear focal point, all four
containers held within the middle band of the image, nothing important near the
top or bottom edge,
no text, no numbers, no letters, no measurement marks, no scale markings, no
tick marks, no logos, no faces, no price tags, no cards, no sheets of paper, no
coins, no currency symbols, no bottles, no cups, no lids, no liquid droplets, no
pouring, no arrows
```

---

## how-long-a-wrong-fact-lives-cover.webp

For: `/blog/how-long-a-wrong-fact-lives` (published 15 December 2026)
Save to: `public/images/how-long-a-wrong-fact-lives-cover.webp`

Style A, same run. Deliberately not a table, not cards, not tags and not
containers, because the last four Guides covers used those. This one is a single
long seam running across the frame.

The argument of the post is that one wrong sentence survived 28 edits to the
same file while everything around it was maintained. So the composition is a
long line of identical stitches, every one of them filled in, except one near
the start that was never filled and sits slightly out of line. The line carries
on past it to the right edge. Nobody has to read a date to see that the seam was
worked on repeatedly and that one stitch was missed every time.

An empty outline rather than a differently coloured mark, because the subject is
a sentence nobody read rather than a sentence someone got wrong.

The seam sits on the centre line, which keeps the detail that carries the
argument inside the central 68 percent of the height, per the cropping note in
Known issues.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, front view, generous negative space,
one long horizontal seam running the full width of the frame across the exact
vertical centre, drawn as a single thin soft teal guideline with many short
upright stitches crossing it at an even regular rhythm from the left edge to
the right edge, every stitch the same height and the same weight and filled
solid amber, except one stitch near the left end which is drawn as an empty
charcoal outline with no amber fill at all and sits slightly below the
guideline, out of alignment with every other stitch, the unfilled stitch small
and quiet rather than emphasised, no break or gap in the rhythm around it, the
amber stitches continuing evenly past it all the way to the right edge, the
contrast between one hollow misaligned stitch and a long unbroken run of filled
ones the clear focal point, nothing important near the top or bottom edge,
no text, no numbers, no letters, no dates, no calendars, no clocks, no
timeline arrows, no tick labels, no axis, no ruler markings, no measurement
marks, no tables, no cards, no grids, no logos, no faces, no cursors, no
magnifying glass, no needles, no thread spools, no tools
```

---

## midjourney-vs-stable-diffusion-cover.webp (Style A replacement)

For: `/blog/midjourney-vs-stable-diffusion` (refreshed 17 December 2026)
Save to: `public/images/midjourney-vs-stable-diffusion-cover.webp`

Replaces the Style B prompt listed earlier in this file. That one was built for
the old headline, "Midjourney vs Stable Diffusion Is the Wrong Question in
2026", and drew one polished frame against a cluster of wireframe ones. The post
is no longer about one tool against many. It is about having measured the wrong
thing.

The argument of the refreshed post is that the GitHub commit date was the wrong
signal for whether an open model project was alive. Four of five repositories
had taken no commit in four months, and two of those projects shipped new models
in that window. Weights do not ship to GitHub, they ship to Hugging Face, so a
quiet repo means the inference code is finished rather than the project.

So the composition is one building with two exits. A figure stands at the front
door with a clipboard, noting that it is shut, while the actual traffic leaves
by a loading bay at the other end of the same building, behind them. Nobody has
to read a date to see that the observer is watching the wrong door, and the
single unbroken roofline is doing the real work: it has to be obviously one
building, or the picture becomes two companies instead of one wrong measurement.

The observer is the author, not the reader. That is why the figure is calm and
diligent rather than foolish, and why the clipboard stays: the method was
careful and still wrong, which is the point of the post.

Building, both doors and all figures sit on the centre line, which keeps
everything that carries the argument inside the central 68 percent of the
height, per the cropping note in Known issues.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, side view, generous negative space,
a single wide low building drawn in flat charcoal outline sitting across the
exact vertical centre of the frame, at the left end of the building one formal
front door with its shutter pulled fully down, drawn in flat soft teal, clearly
shut and undisturbed, a small calm figure in charcoal and amber standing
directly in front of that closed door facing it and holding a clipboard,
looking only at the door, at the right end of the same building a wide loading
bay with its shutter rolled all the way up and warm amber light spilling out of
the opening, three simple amber crates being carried out of the bay by two
small busy figures, the crates clearly in motion away from the building, the
clipboard figure's back turned to the loading bay and plainly unable to see it,
both doors belonging to one single building joined by one continuous unbroken
roofline so it reads as the same premises rather than two separate places, the
contrast between one person studying a shut door and a busy exit behind them
the clear focal point, the building and both doors and every figure held inside
the middle band of the frame, nothing important near the top or bottom edge,
no text, no letters, no words, no numbers, no dates, no calendars, no clocks,
no charts, no graphs, no timelines, no arrows of any kind, no signage, no
labels, no logos, no watermarks, no code, no terminals, no screens, no cats,
no octopus, no speech bubbles, no magnifying glass
```

---

## ai-model-licence-thresholds-2026-cover.webp

For: `/blog/ai-model-licence-thresholds-2026` (scheduled 21 December 2026)
Save to: `public/images/ai-model-licence-thresholds-2026-cover.webp`

Style A. The argument of the post is that seven licences publish a revenue
number, the numbers look like one ladder, and what happens when you cross each
line is seven unrelated things: a name badge, a fee, an email, a security
review, and two licences that simply end.

So the composition is a wall seen in cross section with five identical
doorways cut into it. Same width, same height, same spacing, perfectly
regular. That regularity is the table everyone publishes. Behind each doorway
is something different: open ground, a step down, a sheer drop, and one that
is bricked solid a few inches back. From the near side you cannot tell them
apart, which is the whole point.

Five rather than seven, because seven openings at 16:9 turns into a texture
and stops reading as individual choices.

No figures. An earlier draft of this brief had a person walking through one of
the doorways, which forces the viewer to pick that doorway as the subject and
turns the picture into a story about one outcome. The post is about not being
able to tell which outcome you are walking into.

The wall runs along the centre line and the differences behind the doorways
sit at the same height as the openings, which keeps everything that carries
the argument inside the central 68 percent of the height, per the cropping
note in Known issues.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, side view cross section, generous
negative space, one long horizontal wall drawn in flat soft teal running the
full width of the frame across the exact vertical centre, five identical
rectangular doorways cut through the wall at even regular spacing, every
doorway exactly the same width and the same height so the near face of the
wall looks completely uniform and orderly, behind each doorway a different
condition drawn in charcoal and amber, the first opening onto flat clear
open ground continuing to the right, the second onto a single shallow step
down, the third onto a sheer vertical drop falling away below the floor line,
the fourth onto flat ground again, the fifth bricked up solid with flat
charcoal blocks just a short distance behind the opening so it is only
visible by looking straight into it, the uniform near face of the wall and
the five completely different conditions behind it the clear focal point,
no people, no figures, no doors or gates in the openings, the wall and all
five openings and everything behind them held inside the middle band of the
frame, nothing important near the top or bottom edge,
no text, no letters, no words, no numbers, no digits, no currency symbols,
no price tags, no signage, no labels, no charts, no graphs, no arrows,
no ladders, no staircases, no logos, no watermarks, no scales of justice,
no gavels, no contracts, no paperwork, no padlocks, no keys
```

## ai-citation-link-rot-audit-cover.webp (Style A)

For "I Tested All 137 Sources This Site Cites. Nineteen Had Moved and Nothing Was Deleted."
Target: WebP, 1672x941, under 120 KB. Remember only the middle 68% of the height
survives the crop, so keep everything important away from the top and bottom edges.

```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, generous negative space, a single
old fashioned telephone switchboard patch panel seen straight on from the
front, two neat vertical columns of identical small round sockets drawn in
flat soft teal, one column on the left side of the frame and one column on
the right side, every socket exactly the same size so both columns look
completely uniform and orderly, curved patch cables drawn as smooth confident
charcoal lines connecting a socket on the left to a socket on the right,
most of the cables running straight across the frame horizontally to the
socket directly opposite them, a small number of the cables instead sweeping
in a long smooth curve to connect to a socket further up or further down the
right hand column, those few diverted cables drawn in warm amber so they
stand out clearly against the charcoal ones, every single cable fully intact
and plugged in at both ends with no cable broken, frayed, hanging loose or
unplugged anywhere in the frame, the contrast between the orderly uniform
sockets and the few amber cables that quietly cross to the wrong row the
clear focal point, no people, no figures, no hands, both socket columns and
all the cables held inside the middle band of the frame, nothing important
near the top or bottom edge,
no text, no letters, no words, no numbers, no digits, no currency symbols,
no labels, no signage, no charts, no graphs, no arrows, no arrowheads,
no logos, no watermarks, no screens, no monitors, no keyboards, no padlocks,
no keys, no chains, no broken or snapped cables
```

**OpenAI Is Switching Off Every Model On Its Speech Endpoint** - `openai-speech-api-shutdown-cover.webp`
New post, 28 December 2026. The post has two arguments and the cover takes
the second one, because it is the one nobody else is making: the text you
send in is not necessarily the text that comes back out. Flat editorial
mode, to sit with the recent productivity cluster rather than the older
3D renders.
```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, generous negative space, a long narrow
horizontal strip of paper tape running left to right across the middle of the
frame and passing through a plain simple rounded rectangular machine housing
drawn in flat soft teal sitting in the centre, the length of tape entering the
housing from the left marked with one even orderly row of identical small
charcoal dashes spaced at regular intervals like a line of neat punch marks,
the length of tape leaving the housing on the right carrying a row of dashes
that is visibly different, several dashes missing leaving gaps, a few extra
dashes squeezed in at uneven spacing, and three of the dashes on the right
hand length drawn in warm amber instead of charcoal so the differences read
immediately, both lengths of tape drawn at exactly the same width and running
in one continuous unbroken straight horizontal line so the tape clearly never
tears or stops, the quiet mismatch between the orderly left row and the
disordered right row the clear focal point, no people, no figures, no hands,
the entire tape and the housing held inside the middle band of the frame,
nothing important near the top or bottom edge,
no text, no letters, no words, no numbers, no digits, no currency symbols,
no labels, no signage, no charts, no graphs, no arrows, no arrowheads,
no logos, no watermarks, no screens, no monitors, no keyboards, no speakers,
no microphones, no sound wave symbols, no musical notes, no torn or cut tape
```
Abstract mode. The tape must never be broken: the endpoint keeps working,
which is the whole point, and a snapped tape would say the opposite. Check
the crop band before accepting it, since only the middle 68% of height
survives at the 2.6:1 render, and both dash rows have to be inside it or
the comparison is lost.

**Google's AI Prices Double on Friday. OpenAI's Fall 95%** - `ai-price-changes-january-2027-cover.webp`
New post, 29 December 2026. The post is one argument and the cover takes
it whole: two vendors swap places in three weeks. Two staircases built
from blocks, one climbing and one falling, crossing in the middle. Flat
editorial mode, matching the recent run. Countable on purpose, because
the number of steps carries no claim here and the shape does.
```
Flat editorial vector illustration, 16:9, muted warm grey or cream background,
charcoal linework with amber and soft teal accents, no gradients, clean
confident shapes, simple props only, generous negative space, two stepped
staircases drawn as rows of identical flat rectangular blocks seen straight
on from the side, the first staircase built from soft teal blocks climbing
steadily upward from the lower left of the frame to the upper right, the
second staircase built from warm amber blocks descending steadily downward
from the upper left of the frame to the lower right, the two staircases
overlapping and crossing each other near the centre of the frame where the
climbing teal steps and the falling amber steps briefly sit at the same
height, every block drawn at exactly the same size with a thin charcoal
outline so the two staircases are clearly made of the same unit and only
their direction differs, both staircases complete with no block missing,
broken, tilted or falling away, the crossing point where the two meet the
clear focal point, no people, no figures, no hands, both staircases held
inside the middle band of the frame with the highest and lowest blocks well
clear of the top and bottom edges,
no text, no letters, no words, no numbers, no digits, no currency symbols,
no percent signs, no labels, no signage, no charts, no graphs, no axes,
no gridlines, no arrows, no arrowheads, no logos, no watermarks, no screens,
no monitors, no coins, no banknotes, no scales, no balance beams
```
Abstract mode. Both staircases must be complete: nothing here is broken or
lost, the two prices simply trade places, and a missing block would say
something the post does not. Check the crop band before accepting it. Only
the middle 68% of height survives at the 2.6:1 render, so the top of the
teal climb and the bottom of the amber fall both have to sit inside it or
the crossing reads as two unrelated rows.
