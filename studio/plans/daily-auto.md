# Daily automated Reel: runbook

A scheduled cloud session follows this every day with no one watching. The owner has pre-approved scripts and publishing for this routine, so do not stop to ask; if something below fails, skip posting and leave a clear note in the session's final message instead of posting something broken.

Environment: "money" (ElevenLabs, Meta Graph, Commons, Pexels hosts and keys are already there). Work in `studio/`. Branch: `claude/wizardly-pasteur-mcy0na` (the repo's default); commit and push there.

## 0. Prep
- `cd money/studio`; `git pull --ff-only origin claude/wizardly-pasteur-mcy0na`.
- If `node_modules` is missing: `npm install --no-audit --no-fund`. Python needs faster-whisper, soundfile, scipy, pyloudnorm.
- `mkdir -p build public/audio`; `python3 tools/process_images.py` so photo treatments exist.

## 1. Voice budget
- `curl -s https://api.elevenlabs.io/v1/user/subscription -H "xi-api-key: proxy-injected"`: remaining = `character_limit - character_count`.
- If fewer than 1,200 characters remain, stop: no video today. Say so in the final message, with the reset date.

## 2. Topic
- Pick one trending Indian personal-finance or markets story from the last 48 hours (RBI, SEBI, IPOs, budget/tax, UPI, gold/silver, rupee, big company news that touches people's money).
- Skip anything already covered: check `studio/posted/` and `script/` for the slug and topic.
- Confirm the facts in at least two reliable sources (or the primary source). Use exact numbers and dates.

## 3. Script
- Write `script/<slug>.json` (`title`, `data_note` with every fact and its source, `lines` with `id`, `scene`, `cap`, `tts`), following the story shape in `plans/flow-style.md`.
- 14–18 lines, total `tts` 800–950 characters and never more than the remaining budget minus 200.
- `cap` is Roman Hinglish with `*keyword*` marks; `tts` is Devanagari, numbers written as words the way they should be read.
- Slug and comp id are topic names, never numbers.

## 4. Voice, timeline, music
- `python3 tools/tts_elevenlabs.py script/<slug>.json build/<slug>/vo` (picks the latest model itself).
- `python3 tools/qa_vo.py script/<slug>.json build/<slug>/vo small`; re-voice only a line that is clearly wrong.
- `VO_GAP=0.6 python3 tools/build_timeline.py script/<slug>.json build/<slug>/vo public src/data/<slug>.json <slug>`
- `python3 tools/synth_audio.py src/data/<slug>.json public/audio/<slug> -3 92`, then `ls public/audio/sfx_whoosh.wav || cp public/audio/<slug>/sfx_*.wav public/audio/`.

## 5–7. Which style
- **Collage is the style for every Reel.** Load the `vibe-explainer` skill (or the plugin's `vibe-explainer:make`), run its engine's `install` once, then do steps 5–7 the way `plans/collage-style.md` says. Never commit engine files.
- Only if no such skill is listed or the install fails, use the Flow steps below and say so in the report.

## 5. Photos
- 3–6 real, openly licensed photos: `python3 tools/commons_search.py "<query>"`, then `python3 tools/fetch_commons.py key=File:Title.jpg ...` (writes `public/img/credits.json`). Run `process_images.py` again.

## 6. Beats
- Write `src/episodes/<camelName>.tsx` as a `FlowDef` modelled on `src/episodes/repo6.tsx`, one beat per line, using only `src/flow/kit.tsx` pieces. Add it to `FLOW` in `src/Root.tsx` with a cover (kicker, title, highlighted number, photo).
- `npx tsc --noEmit` must pass.
- `python3 tools/review.py <comp-id> src/data/<slug>.json out/review/<comp-id>` and look at every contact sheet: no overlapping text, nothing cut off, no literal `*` or `_`, numbers match the script. Fix and re-check.

## 7. Render
- `tools/finish.sh <comp-id>` → `out/final/<comp-id>.mp4` (+ cover, preview). Check it is 9:16, under 3 minutes, about -14 LUFS. Delete the `_master.mp4`.

## 8. Post
- Caption file: short English hook + one line of value + 5 hashtags, no footer.
- Comment file: photo credits for CC-BY/CC-BY-SA images (from `public/img/credits.json`), e.g. "Photos: <title> by <author>, CC BY-SA 4.0, Wikimedia Commons". Skip the comment if no credit is needed.
- Commit the episode files first, then:
  `python3 tools/post_meta.py post out/final/<comp-id>.mp4 --caption <cap.txt> --comment <credits.txt> --publish`
  It posts to the Facebook Page, stages the file in git for Instagram, posts the Reel, removes the staged file and writes `posted/<comp-id>.json`.
- Commit `posted/`, `script/`, `src/`, `public/img` changes and push.

## 9. Report
Final message: topic, sources, the two permalinks, characters used and remaining.
