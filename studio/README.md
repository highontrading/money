# Money Theory studio

> **New work uses style v2 ("Desk Files"): see [STYLE_V2.md](STYLE_V2.md).** The sections below describe the v1 paper-collage pipeline, which v2 builds on.

Code-built explainer Reels (1080×1920, 30 fps). The look is a Vox-style paper collage: off-white desk paper, torn and cut cards with real drop shadows, halftone B&W photos, yellow highlighter, red marker, rubber stamps, tape. Paper moves "on twos" (12 fps steps) with a slight per-frame wobble, so it reads as hand-animated, not AI-smooth.

## Pipeline for one episode

```
script/ep01-gmp.json         narration lines: Roman Hinglish caption (*keywords* get highlighted) + Devanagari TTS text, grouped by scene
tools/tts_chatterbox.py      voice: Chatterbox Multilingual (Hindi), cloned from a Kokoro hm_omega reference;
                             every take is transcribed back with Whisper and re-rolled if it drifts from the script
tools/build_timeline.py      trims + speeds takes ×1.08, lays them out, aligns caption words to pauses
                             -> public/audio/narration.wav + src/data/timeline.json
tools/synth_audio.py         original score that follows the scene structure + paper foley (no licensing)
tools/fetch_commons.py       real photos/textures from Wikimedia Commons, attribution kept in public/img/credits.json
tools/process_images.py      halftone B&W photo treatment, paper textures, grain, stamp ink mask
src/scenes/*.tsx             one component per scene; cues are tied to narration words, e.g. word('L17', 'jodo')
```

Commands (TTS runs in a Python venv with chatterbox-tts, kokoro-onnx, faster-whisper):

```
python tools/tts_chatterbox.py script/ep01-gmp.json build/vo
python tools/build_timeline.py script/ep01-gmp.json build/vo public src/data/timeline.json
python tools/synth_audio.py src/data/timeline.json public/audio
python tools/process_images.py
npx remotion studio src/Root.tsx                     # live preview
npx remotion render src/Root.tsx ep01-gmp out/ep01-gmp.mp4 --crf=18
npx remotion still src/Root.tsx ep01-cover out/ep01-cover.png
node tools/stills.mjs out/stills <frame> <frame> ... # quick layout review
```

## Topic reels (ElevenLabs narration)

Twenty-four more reels use the same design system, each with its own script, timeline, audio and scene folder. They have no episode numbers.

| Reel | Script | Scenes |
|---|---|---|
| Gold on Dhanteras: where ₹18,360 goes in a day | `script/gold-dhanteras.json` | `src/reels/gold-dhanteras/` |
| Credit card minimum due: ₹3,244 interest | `script/credit-card-minimum-due.json` | `src/reels/credit-card-minimum-due/` |
| Endowment policy: 1.5x money, 3.7% IRR | `script/policy-irr.json` | `src/reels/policy-irr/` |
| Regular vs direct plan: 1% = ₹31 lakh | `script/direct-vs-regular.json` | `src/reels/direct-vs-regular/` |
| -50% then +50% = ₹75: average vs CAGR | `script/average-vs-cagr.json` | `src/reels/average-vs-cagr/` |
| Home loan: ₹50 lakh becomes ₹1.04 crore | `script/home-loan-emi.json` | `src/reels/home-loan-emi/` |
| Flat vs reducing rate: 10% flat ≈ 17.9% | `script/flat-vs-reducing.json` | `src/reels/flat-vs-reducing/` |
| Health insurance room-rent cap | `script/room-rent-cap.json` | `src/reels/room-rent-cap/` |
| DICGC deposit insurance: ₹5 lakh per bank | `script/deposit-insurance.json` | `src/reels/deposit-insurance/` |
| SIP step-up: ₹1 crore vs ₹2 crore | `script/sip-step-up.json` | `src/reels/sip-step-up/` |
| PF withdrawal on job switch | `script/pf-withdrawal.json` | `src/reels/pf-withdrawal/` |
| Closing a credit card and your score | `script/card-close-score.json` | `src/reels/card-close-score/` |
| LTCG harvesting: ₹15,625 a year | `script/ltcg-harvesting.json` | `src/reels/ltcg-harvesting/` |
| New vs old tax regime (80C) | `script/tax-regime-80c.json` | `src/reels/tax-regime-80c/` |
| ₹1 crore retirement and inflation | `script/retirement-1-crore.json` | `src/reels/retirement-1-crore/` |
| CTC ₹12 lakh, haath mein ₹79,000? | `script/ctc-in-hand.json` | `src/reels/ctc-in-hand/` |
| 'Like karo, ₹150 kamao': task scam | `script/task-scam.json` | `src/reels/task-scam/` |
| F&O: 10 mein se 9 traders ghaate mein | `script/fno-losses.json` | `src/reels/fno-losses/` |
| Ticket ₹280, popcorn ₹400: kyun? | `script/popcorn-price.json` | `src/reels/popcorn-price/` |
| UPI free hai. Toh apps kamaate kaise? | `script/upi-free.json` | `src/reels/upi-free/` |
| Sarkar note chhaap ke sabko amir kyun nahi karti? | `script/money-printing.json` | `src/reels/money-printing/` |
| ₹999 kyun, ₹1,000 kyun nahi? | `script/price-999.json` | `src/reels/price-999/` |
| 1991: India ne apna sona girvi kyun rakha? | `script/gold-1991.json` | `src/reels/gold-1991/` |
| 1992: ek kaagaz se hazaaron crore ka scam | `script/harshad-1992.json` | `src/reels/harshad-1992/` |

```
python tools/tts_elevenlabs.py script/<id>.json build/<id>/vo [L05 ...]   # ElevenLabs takes + character timestamps (needs ELEVENLABS_API_KEY)
TEMPO=1.06 python tools/build_timeline.py script/<id>.json build/<id>/vo public src/data/<id>.json <id>
python tools/synth_audio.py src/data/<id>.json public/audio/<id> music
node tools/stills.mjs src/reels/<id>/entry.tsx <id> out/stills <frame> ...
sh tools/render_queue.sh                                                  # renders ids appended to build/queue.txt, one at a time (STOP ends it)
sh tools/render_reel.sh <id>                                              # final/<id>.mp4 (~4.5 Mbps, -14 LUFS) + final/<id>-cover.jpg
```

The voice is the Hindi narrator "Amrut Deshmukh". **Use the `eleven_v4` model for all narration** (the default in `tts_elevenlabs.py`; the first ten reels were made with `eleven_multilingual_v2`). Captions are timed from ElevenLabs' character alignment: each caption phrase (split at punctuation) is matched to the same phrase of the Devanagari text, so keep the punctuation of `cap` and `tts` in step. Re-take a line by passing its id to `tts_elevenlabs.py`; the other takes are kept. Each script's `moods` map sets the music intensity per scene, and `data_note` records the assumptions behind the numbers.

## Style v2 pipeline

v2 reels set `style: 'v2'` in their `index.tsx` and render through `src/v2/ReelV2.tsx` (hard cuts, push-in camera per beat, caption box, grade, steady music bed). Scenes are built from `src/v2/layers.tsx`.

```
python tools/desk_textures.py                     # portrait wood desk plates -> public/img/proc/desk_*.jpg
python tools/stock.py search openverse "query"    # also: commons, commons-video, archive
python tools/stock.py fetch <reel> <key> openverse <id>   # -> public/stock/<reel>/, credits in public/stock/credits.json
python tools/cutout.py in.jpg out.png --crop      # background removal for cut-outs
sh tools/prep_video.sh in.webm out.mp4            # stock clip -> H.264 with fast seeking
python tools/stock_manifest.py                    # lets scenes prefer a clip when it exists (clipOr)
TEMPO=1.08 SCENE_GAP=0.28 python tools/build_timeline.py script/<id>.json build/<id>/vo public src/data/<id>.json <id>
```

## Layout rules

- Instagram covers the top ~220 px, bottom ~380 px and the right rail; visuals live in y 400–1240, captions at y ~1270.
- One idea per beat; every number on screen is said in the voice-over.
- Palette: paper `#ECE6DA`, ink `#141414`, yellow `#F5C518` (highlight / key numbers), red `#D2341F` (crossing out, warnings only).
- Type: Anton (headlines), Archivo 800 (captions), IBM Plex Mono (labels), Caveat (handwritten notes), Special Elite (typed documents).
