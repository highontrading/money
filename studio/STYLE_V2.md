# Money Theory style v2: "Desk Files"

This replaces the all-paper collage look of the first 24 reels for new work. In v2 we keep the paper-and-marker touches, but each beat now sits in a real, photographed world (a desk, a real place, real footage) instead of on flat illustrated paper. The reference was a 47-second English explainer reel (and a still from the same series). We take its structure and pacing, not its assets.

## What the reference does (measured)

| | Reference | Our v1 reels |
|---|---|---|
| Length | 47 s | 75 to 127 s |
| Script | 111 words, 2.4 words/s | about 2.2 words/s |
| Beats | 12 hard cuts, a new visual every 3 to 6 s | 5 to 9 scenes with paper wipes |
| Background | photographed top-down desk "flat lays" (grid cutting mat, walnut, blue felt, green mat) with real props | one cream paper texture |
| Hero element | one object per beat carries the message: an index card, a newspaper, a dossier sheet, a phone, a tablet | several paper cards per beat |
| Type | heavy, extruded black or red display type with long soft shadows, popping in word by word; one red number per beat | flat Anton on cards |
| Real footage | one full-bleed stock clip (a warehouse) with a huge red number over it | none |
| Camera | each beat opens with a fast push-in (about +15% zoom per second, up to 12 degrees of turn), then holds or drifts | slow 3.5% push per scene |
| Captions | small white bold text on a dark translucent box, 2 to 4 words, at about 65% of frame height | large torn-paper strip |
| Sound | music and effects only 7 to 8 dB under the voice and never silent; -14 LUFS | music ducked far down between lines |
| Look | desaturated photos, grain, vignette, slight flicker; only red, yellow and green are saturated | warm paper, yellow and red |

## Format

- 1080 x 1920, 30 fps, -14 LUFS, delivered at about 4.5 Mbps (as now).
- **45 to 65 seconds.** 110 to 150 words of narration. Hook in the first 2 seconds with the single most surprising number.
- 10 to 14 beats, one idea and at most one big number per beat, 3 to 6 seconds each.
- Ending: a question for the viewer, then the "send this to" line and the Money Theory sign-off (shortened to about 3 seconds).

## Layers (back to front)

1. **World:** a photographed desk flat lay, a full-bleed stock video, or a concept board (see templates).
2. **Hero object:** one real or photo-real object that carries the message (index card, newspaper, passbook, receipt, phone, tablet, TV, file folder). It always has a contact shadow on the desk.
3. **Cut-outs:** background-removed stock photos (objects, generic people, buildings) placed on or beside the hero object.
4. **Display type:** the big words and the number, extruded with a soft long shadow.
5. **Marker layer:** red hand-drawn circles, underlines and arrows (kept from v1).
6. **Captions**, then grain, vignette and flicker over everything.

## Scene templates

Each reel mixes these. Rough share of beats in brackets.

1. **Desk shot** (40%). A flat-lay photo fills the frame. The hero object sits in the centre third. Type sits on or just above the object. The camera pushes in on the cut, then drifts.
2. **Reality break** (15 to 20%, at least one per reel). A full-bleed stock video of the real thing (a station, a mandi, a stadium, a mint, a jewellery shop) darkened by about 25%, with one huge number or 2 to 3 words over it. Use it on the "and yet" or twist beat.
3. **Screen in hand** (15%). A phone, tablet or old TV lying on the desk plays stock footage or shows a generic app screen, chat or news ticker. This is how we show apps, news and video without full-bleed.
4. **Document** (10%). A newspaper front page (generic masthead), a dossier or "case file" sheet, a bank passbook or a receipt, with a red marker circle on the key line.
5. **Concept board** (10%). For mechanisms that need a diagram, use a clean white or light-grey board, or a saturated "blue sky and green grass" board for playful cut-outs, with simple shapes in our three accent colours.
6. **Drama board** (at most one per reel). A deep red or near-black backdrop with a single cut-out, for the villain or twist line.

## Placing stock media

- **Full-bleed video** only in the Reality break. Never letterboxed, never a small floating rectangle. Crop to 9:16 on the subject; slow it to 80 to 90% speed if it is busy.
- **Video inside a device** (phone, tablet, TV) for anything that is "on a screen" in real life. The device is a photo or cut-out lying on the desk at a slight angle; the clip is mapped into its screen.
- **Photos as cut-outs**, background removed, 40 to 70% of frame width, centred or on a third line, with a soft drop and contact shadow. Use them for subjects (a train, a sack of onions, a gold bar, a cricket bat).
- **Photos as prints** (torn or with a white border, taped to the desk) for archival or historical images, as in v1.
- **Never** stretch, mirror text, or show an AI-generated image. Never put a stock clip behind text without darkening or a scrim.
- Keep the big type in the band from about 22% to 60% of frame height and the captions at about 62 to 70%. Keep the bottom 20% and the right edge free for Instagram's interface.

## Typography

- **Display:** a heavy extruded sans (Anton or a heavier grotesk), black with a 2 to 4 px darker extrude and a long soft shadow. Words pop in on their spoken word (scale 115% to 100% in about 5 frames) with a pop sound.
- **Numbers:** red (#E0201E) with a dark extrude. This is the only red text on screen.
- **Highlight words:** yellow (#F7C600). **Positive** stickers ("TODAY", "SAHI", "FREE"): green (#3BD13B) badge with a dashed white inner border.
- **Hand notes:** Caveat, kept from v1, in black or red, for asides.
- **Captions:** Archivo 700, about 40 px, white on a rounded box of 70% black, 2 to 4 words at a time, timed from the ElevenLabs alignment (the current pipeline already does this; only the look changes).

## Camera, cuts and grade

- **Hard cuts** between beats. Drop the torn-paper wipe. Use a "zoom through" (push into the hero object until it fills the frame, cut to the next beat) at most twice per reel.
- **On every cut:** a 0.4 to 0.6 s push-in from about 115% scale to 100% with 3 to 10 degrees of rotation settling to 0, ease-out. Then drift 1 to 2% per second.
- **Motion is smooth** (no 12 fps stepping) for the camera and footage. Type pops and marker strokes may still step on twos for the hand-made feel.
- **Grade:** desaturate photos and footage by about 30%, lift contrast, add a vignette, add grain at about 15% plus a light 1 to 2% brightness flicker. Accent colours are added after the grade so they stay saturated.

## Sound

- **Voice:** ElevenLabs, always the newest text-to-speech model that supports Hindi. Check `GET /v1/models` at the start of each batch (today that is `eleven_v4`; `eleven_v4_turbo` is only its faster variant) and set it in `tools/tts_elevenlabs.py`. Speech-to-text, when needed, uses the newest Scribe model (today `scribe_v2`).
- **Music:** a continuous bed 7 to 9 dB under the voice. Do not duck it to silence between lines. Build to a riser before the twist and drop out for one beat on the final question.
- **Effects** on every pop, cut and marker stroke (pop, whoosh, paper slide, stamp, cash register for money beats).
- Mix to -14 LUFS (as now).

## Sourcing and licensing

Everything on screen is a real photo, real footage or code-drawn graphics. No AI-generated images or video.

| Source | What | Notes |
|---|---|---|
| Pexels, Pixabay | stock video and photos, the main source | free licence, no credit required (we credit anyway); needs free API keys |
| Openverse (`api.openverse.org`) | CC-licensed photos across Flickr, Wikimedia and others | works now without a key; filter to CC0, PDM, CC BY, CC BY-SA |
| Wikimedia Commons | photos, some video (WebM), Indian landmarks and institutions | works now; rate-limited, fetch slowly |
| Internet Archive (Prelinger and public-domain collections) | archival film for history beats | works now |
| NASA image and video library | space and earth footage | works now, public domain |

Rules: no NC (non-commercial) or ND (no-derivatives) licences; no watermarks; no logos or brand marks of companies we discuss; real public figures only in licensed photos, never as caricatures; generic people for everyday scenes. Record every file in `public/img/credits.json` (and a matching `credits` list for video) and put the credit line in the Instagram caption.

## What stays from v1

The Hinglish script style (paradox hook, one mechanism, source in the caption), the ElevenLabs alignment-based caption timing, red marker circles, rubber stamps used sparingly, the share line and the Money Theory sign-off, -14 LUFS delivery and the review-every-line process.

## Pipeline changes to build

1. `tools/stock.py`: search Pexels, Pixabay and Openverse, download into `public/stock/<reel>/`, record licence and author.
2. Background removal for cut-outs (`rembg` with a local model), output as transparent PNG.
3. Remotion components: `DeskShot`, `RealityBreak` (`OffthreadVideo` with grade and scrim), `DeviceScreen` (video mapped into a phone, tablet or TV), `Document`, `ExtrudedText`, `CaptionBox`, `CutCamera` (push-in on cut), and a `Grade` overlay.
4. A small library of desk flat lays (4 to 6 surfaces) and hero objects photographed or sourced once and reused, so every reel looks like the same desk.
5. Sound: a bigger effects set and music beds that sit at the new level.
6. Before the first full batch: one 10-second test beat of each template, reviewed as stills and as video.
