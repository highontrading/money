# Money Theory: standing preferences

Hinglish money-explainer channel (Instagram Reels, YouTube long-form and Shorts). The studio and its workflow are in `studio/README.md`; long-form plans are in `studio/plans/`.

- Narration: ElevenLabs, always the latest full-quality model for every format (Reels, Shorts, long-form). `studio/tools/tts_elevenlabs.py` picks it automatically from the API (eleven_v4 as of Nov 2026); the same goes for any other AI model the pipeline uses. Voice `LHJy3mhZWsvhUjy0zUM1` (Amrut Deshmukh – Booklet Guy, Hindi). Voice text in Devanagari; on-screen captions in Roman Hinglish.
- The script is approved before any voice credits are spent, except for the daily automated Reel (`studio/plans/daily-auto.md`), whose scripts and publishing the owner has pre-approved. The plan is ElevenLabs Starter (40k chars/month), so check the balance before a full read.
- No episode numbering anywhere (header, covers, file names). Name outputs by topic.
- Reels/Shorts: every video under 3 minutes, 9:16, in the "Collage" style (paper-collage documentary look made with the owner's Vibe Explainer engine: cut-out photos, torn paper, giant numbers behind the subject, stamps, newspapers, camera whips): see `studio/plans/collage-style.md`. The engine's files must never be committed to this public repo. When the engine isn't available, use the "Flow" style (`studio/plans/flow-style.md`, `studio/src/flow/`). Older looks, only for re-editing older videos: "Desk" (`studio/src/desk/`) and the first paper collage (`studio/src/components/`).
- Posting: `studio/tools/post_meta.py` publishes to Instagram @moneytheory.co and the Money Theory Facebook Page together (Meta System User token saved as a network secret on the "money" cloud environment, never in code). A daily scheduled task runs `studio/plans/daily-auto.md`.
- Use real, openly licensed photos and stock footage (Pexels, Pixabay, Wikimedia Commons, Internet Archive); no AI-generated imagery. Credit CC-BY/CC-BY-SA sources in the first comment.
- YouTube long-form: 16:9, roughly 5–12 minutes, same design system via `studio/src/longform/` (see `studio/plans/youtube-longform.md`).
- Instagram/Facebook captions: short, English, 5 hashtags, no footer; photo credits go in the first comment.
