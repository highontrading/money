# Money Theory: standing preferences

Hinglish money-explainer channel (Instagram Reels, YouTube long-form and Shorts). The studio and its workflow are in `studio/README.md`; long-form plans are in `studio/plans/`.

- Narration: ElevenLabs, always the latest full-quality model for every format (Reels, Shorts, long-form). `studio/tools/tts_elevenlabs.py` picks it automatically from the API (eleven_v4 as of Nov 2026); the same goes for any other AI model the pipeline uses. Voice `LHJy3mhZWsvhUjy0zUM1` (Amrut Deshmukh – Booklet Guy, Hindi). Voice text in Devanagari; on-screen captions in Roman Hinglish.
- The script is approved before any voice credits are spent. The plan is ElevenLabs Starter (40k chars/month), so check the balance before a full read.
- No episode numbering anywhere (header, covers, file names). Name outputs by topic.
- Reels/Shorts: every video under 3 minutes, 9:16, in the "Desk" style (top-down photographed desk sets, real props, colour photos and stock footage, 3D word-pop type, caption pill): see `studio/plans/desk-style.md` and `studio/src/desk/kit.tsx`. The old paper-collage look (`studio/src/components/`) is only for re-editing older videos.
- Use real, openly licensed photos and stock footage (Pexels, Pixabay, Wikimedia Commons, Internet Archive); no AI-generated imagery. Credit CC-BY/CC-BY-SA sources in the first comment.
- YouTube long-form: 16:9, roughly 5–12 minutes, same design system via `studio/src/longform/` (see `studio/plans/youtube-longform.md`).
- Instagram captions: short, English, no footer; photo credits go in the first comment.
