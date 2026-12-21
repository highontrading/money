"""Narration via ElevenLabs (voice from ELEVENLABS_VOICE_ID), one take per line.

Uses the with-timestamps endpoint so captions can be aligned to real speech, and
passes the neighbouring lines as previous_text/next_text so the delivery flows
like one continuous read.

usage: tts_elevenlabs.py script.json out_dir [--only L01,L02]
writes out_dir/<id>.mp3 and out_dir/<id>.align.json
"""
import base64, json, os, sys, time, urllib.request

VOICE = os.environ.get("ELEVENLABS_VOICE_ID", "LHJy3mhZWsvhUjy0zUM1")
# The key may be a network secret the session proxy adds to api.elevenlabs.io requests;
# then any placeholder works here and the proxy replaces it.
KEY = os.environ.get("ELEVENLABS_API_KEY") or "set-by-proxy"


def latest_model(fallback="eleven_v4"):
    """The newest full-quality ElevenLabs TTS model that speaks Hindi.

    Channel rule: always narrate with the latest model. Speed/chat variants
    (turbo, flash, conversational) and speech-to-speech models are skipped.
    """
    import re
    try:
        req = urllib.request.Request("https://api.elevenlabs.io/v1/models", headers={"xi-api-key": KEY})
        best = None
        for m in json.load(urllib.request.urlopen(req, timeout=30)):
            mid = m["model_id"]
            if not m.get("can_do_text_to_speech") or re.search(r"turbo|flash|conversational|sts|english", mid):
                continue
            if not any(l.get("language_id") == "hi" for l in m.get("languages", [])):
                continue
            v = re.search(r"v(\d+)(?:_(\d+))?", mid)
            key = (int(v.group(1)), int(v.group(2) or 0)) if v else (0, 0)
            if best is None or key > best[0]:
                best = (key, mid)
        return best[1] if best else fallback
    except Exception as e:  # offline or API change: keep the last known latest
        print("model lookup failed:", e, file=sys.stderr)
        return fallback


MODEL = os.environ.get("ELEVENLABS_MODEL") or latest_model()
SETTINGS = {"stability": 0.45, "similarity_boost": 0.8, "style": 0.25, "use_speaker_boost": True, "speed": 1.06}
# Long-form reads slower and steadier than Reels: ELEVENLABS_STABILITY / ELEVENLABS_SPEED override the defaults.
for key in ("stability", "speed"):
    if os.environ.get("ELEVENLABS_" + key.upper()):
        SETTINGS[key] = float(os.environ["ELEVENLABS_" + key.upper()])
# eleven_v3 only takes stability 0.0 / 0.5 / 1.0 and does not do request stitching (previous/next text).
V3 = MODEL.startswith("eleven_v3")
if V3:
    SETTINGS = {"stability": min((0.0, 0.5, 1.0), key=lambda s: abs(s - SETTINGS["stability"]))}


def synth(text, prev, nxt):
    body = {"text": text, "model_id": MODEL, "voice_settings": SETTINGS}
    if prev and not V3: body["previous_text"] = prev
    if nxt and not V3: body["next_text"] = nxt
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128",
        data=json.dumps(body).encode(),
        headers={"xi-api-key": KEY, "Content-Type": "application/json"})
    for i in range(5):
        try:
            return json.load(urllib.request.urlopen(req, timeout=180))
        except urllib.error.HTTPError as e:
            msg = e.read()[:300]
            if e.code in (429, 500, 502, 503):
                time.sleep(4 + i * 6); continue
            raise RuntimeError(f"{e.code} {msg}")
    raise RuntimeError("elevenlabs: retries exhausted")


def main():
    script = json.load(open(sys.argv[1])); out = sys.argv[2]
    only = set(sys.argv[sys.argv.index("--only") + 1].split(",")) if "--only" in sys.argv else None
    os.makedirs(out, exist_ok=True)
    lines = script["lines"]
    print("model", MODEL, flush=True)
    for i, ln in enumerate(lines):
        if only and ln["id"] not in only: continue
        mp3 = os.path.join(out, ln["id"] + ".mp3")
        if os.path.exists(mp3) and not only: continue
        prev = lines[i - 1]["tts"] if i > 0 else None
        nxt = lines[i + 1]["tts"] if i + 1 < len(lines) else None
        d = synth(ln["tts"], prev, nxt)
        open(mp3, "wb").write(base64.b64decode(d["audio_base64"]))
        json.dump(d.get("normalized_alignment") or d["alignment"], open(os.path.join(out, ln["id"] + ".align.json"), "w"), ensure_ascii=False)
        print(ln["id"], f'{d["alignment"]["character_end_times_seconds"][-1]:.1f}s', flush=True)


if __name__ == "__main__":
    main()
