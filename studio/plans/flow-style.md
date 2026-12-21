# Flow style (v3): the house style for Reels and Shorts

Smooth, "ASMR" explainers: one continuous world that glides, irises and inks from idea to idea, with type that lands on the word the voice says. Inspired by three references (stacked-panel news explainers, a white-grid 3D product edit, a Hormozi-style breakdown) but with our own palette and pieces. Code: `src/flow/kit.tsx`, `src/flow/FlowEpisode.tsx`, `src/flow/cover.tsx`. Worked example: `src/episodes/repo6.tsx` with `script/repo-6.json`.

## Story shape (60–90 s, 14–18 lines, ~800–950 voice characters)

1. **Hook** (L01, 0–3 s): the number or the surprise, on a night stage. The visual lands before the word.
2. **Context** (2–3 lines): what happened, when, who. Dates and figures on screen.
3. **Mechanism** (3–4 lines): why it happened. One metaphor object per idea (panels, chart, orbit, floating photo).
4. **Twist** (1–2 lines): the thing most people miss.
5. **What it means for you** (3–4 lines): a rupee example with real arithmetic (EMI, SIP, FD, price), shown with `Num`/`Tile`.
6. **Payoff + CTA** (2 lines): one-line takeaway, then "follow @moneytheory.co" style sign-off.

Every claim is sourced (at least two outlets, or the primary source) and written into the script's `data_note`.

## Look

- Palette `FL`: paper `#EEEBE4` / night `#131417` stages, saffron `#F2B705` (key number, bar highlight), coral `#E8503F` (bad news), mint `#2BB38A` (good news), ink `#151515`.
- Type: Montserrat 900 for numbers and headlines, Instrument Serif Italic for the one soft word, Archivo for labels.
- Photos: real, openly licensed (Commons, Pexels, Pixabay), shown as B&W floating cut-outs (`Float`). No AI imagery.
- Alternate paper and night stages so each beat change reads.

## Motion

- One beat per narration line. Entry per beat: `iris`, `ink`, `glide`, `rise`, `zoom`, `fade` or `cut`. The outgoing beat leaves in the matching direction (18-frame overlap), with a soft whoosh.
- Vary transitions: never the same one three times in a row. Use `ink` or `iris` for section changes (context → mechanism → you), `glide`/`rise` inside a section.
- `Say` markup: `_serif word_`, `*saffron bar*`, `!coral!`, `+mint+` (markers can span words). Keep 1–2 marks per line.
- `Num` counts with ticks, `Tile` pops with a click, `Chart` draws, `Panels` stack, `NoteRain` for money moments. Nothing snaps; everything eases (`smooth`).

## Caption and post

- On-screen text is Roman Hinglish; the voice is Devanagari (ElevenLabs, latest model, voice `LHJy3mhZWsvhUjy0zUM1`).
- Instagram/Facebook caption: short, English, 5 hashtags, no footer. Photo credits for CC-BY/CC-BY-SA files go in the first comment.
