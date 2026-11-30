# Money Theory "Desk" style (v2)

The house style for Reels and Shorts from December 2026 on. It replaces the beige paper-collage look (v1, `src/components/`) for new videos. Components live in `src/desk/kit.tsx`; a silent sample is the `desk-style-test` composition.

## What the reference does (frame-by-frame breakdown)

Reference: "Amazon has 1 million robots" Reel (earnedits.com), 720×1280, 16 fps, 46.9 s, plus a still from a second one (Warren Buffett on a tablet). All 751 frames were extracted and read in contact sheets every 0.25 s.

- **One set per sentence.** 12 spoken sentences give about 12 sets. A hard cut or a 2–3 frame whip comes every 2–5 s, and nothing holds longer than about 5 s.
- **Top-down desk sets.** Most shots are photographed flat-lays seen from straight above: graph-paper mat, wooden desk, blue felt, green cutting mat. Real props lie half out of frame at the edges (map, cash, receipts, pencil, wrench, magnifier, game controller, a flip phone, a newspaper). The light comes from the top-left with a soft shadow, and there's a vignette and film grain.
- **The message lives on an object.** Text sits on something in the set: a white card, a newspaper headline ("DAILY NEWS 160K"), a phone screen, an ID form, a green tape label, a tablet. The camera pushes in slowly.
- **Real people as cut-outs.** A real photo of the person, cut out, with an oversized head (bobblehead), dropped onto a set or a tablet screen. They can hold a card or sign.
- **Real stock footage.** Actual warehouse clips, full-bleed, with big type over them.
- **Heavy 3D type.** Ultra-bold geometric sans, all caps, with a solid extrusion and a soft cast shadow. Words pop in one at a time with a small overshoot, in time with the voice. Key numbers are huge in red ("200K", "22X", "160K"). White and grey carry the rest, and yellow and green are occasional accents. Some words type in letter by letter.
- **Red marker.** A hand-drawn red loop or underline around the one word that matters.
- **Clean infographic sets.** When there's a system to explain, the set is a light grey studio with simple shapes: a green "AI" node, orbit rings, pink dots, a count-up number.
- **Caption pill.** Small auto-captions of 2–4 words in sentence case, white text on a translucent grey rounded box, below centre. They're separate from the big type.
- **Voice.** Calm, confident narrator at about 141 words a minute, with short declarative sentences and one number per sentence. It ends on a question ("At what point does a company stop being a business…?") and then a call to action.
- **Motion.** Low frame rate (16 fps), quick snappy pops, light camera drift, no smooth corporate easing.

## Our version

Same grammar, Indian money context, Hinglish voice.

| | Rule |
|---|---|
| Canvas | 1080×1920, 30 fps, motion stepped at 15 fps (`stepped()`). |
| Sets | Top-down desk surfaces: `grid` (graph mat), `wood`, `felt` (blue), `mat` (green cutting mat), `studio` (light grey for infographics), `dark` (black for the closing question). New set every sentence; never hold more than about 5 s. |
| Props | Real photographed Indian objects at the frame edges: ₹ notes and coins, a passbook, a cheque, a UPI QR stand, a calculator, a chai glass, a pink business paper, a gold coin, a phone. Soft top-left shadow (`Prop`). |
| Message carrier | Put the line on an object: a tablet (`Tablet`), a white card, a newspaper headline, a phone screen, a bank statement, a price tag. |
| People | Public figures from licensed photos (Wikimedia Commons, press-kit photos where allowed), cut out, with the head enlarged about 1.5×. Never fake quotes on them. |
| Footage | Real stock clips and photos in colour with a light grade (`Footage`: contrast 1.08, saturation 1.08, sepia 0.06). The v1 B&W halftone is not used. |
| Big type | Montserrat 900, caps, solid extrusion and cast shadow (`Type3D`). Red = the key number or warning, white = statement, yellow = highlight, green = good/positive. Word-by-word pop on voice cues; letter typing (`Typed`) for cards and screens. |
| Marker | Red hand-drawn loop or underline on one word per beat (`Loop`). |
| Captions | Pill below centre (y ≈ 1360, inside the Instagram safe area): 2–4 Roman-Hinglish words, sentence case, Archivo 700, white on 82% grey (`CaptionPill`). |
| Finish | Vignette and animated grain on every frame (`Lens`). Whip transition between sets (`Whip`). |
| Script | 12–18 short sentences, one idea and one number each. Hook in the first line, a "but the real story…" turn in the middle, an ending question, then "Paisa samjho. Yeh hai Money Theory." Under 60–90 s. |
| Voice | ElevenLabs, always the newest full-quality model (`tools/tts_elevenlabs.py` picks it automatically), voice `LHJy3mhZWsvhUjy0zUM1`, Devanagari text. |
| Sound | Soft whoosh on every cut, pop on each 3D word, typewriter ticks on typed text, marker squeak on loops, a light percussive bed ducked under the voice. |
| No AI-generated imagery | Photos and footage are real and licensed. Graphics are drawn in code. |

## Stock sources (open licences)

- **Pexels** (photos and videos, free licence): the best source for top-down desk flat-lays and B-roll. Needs an API key (`api.pexels.com`, raw key in the `Authorization` header).
- **Pixabay** (photos and videos, free licence): needs an API key (query parameter).
- **Wikimedia Commons**: people, buildings, Indian objects; keep attribution in `public/img/credits.json` and the first comment.
- **Internet Archive / Prelinger**: public-domain archival film.
- **Unsplash**: photos; the API needs an access key.

Credit every CC-BY/CC-BY-SA item in the first comment. Pexels and Pixabay need no credit, but name them anyway.

## Building a video

1. Script (approved unless the owner waives it), with one set planned per sentence: surface, props, carrier, big type, marker word.
2. Fetch and clear assets: stock clips go in `public/video/`, photos in `public/img/`, cut-outs as PNG in `public/img/cut/`.
3. Voice with `tools/tts_elevenlabs.py` (latest model), then `tools/build_timeline.py` and `tools/synth_audio.py`.
4. Scenes in `src/episodes/<name>.tsx` using `src/desk/kit.tsx`. Cue every pop to `word(line, needle)`.
5. `tools/review.py` contact sheets, fix, then `tools/finish.sh`.
