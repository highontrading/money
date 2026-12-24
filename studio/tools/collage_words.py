"""Hand a finished voice timeline to the Vibe Explainer collage engine.

The engine times every picture to `@word`. Our timeline already has exact word times in
Roman Hinglish, so this writes them straight to the project instead of transcribing again.

usage: collage_words.py src/data/<slug>.json public/audio/<slug>/narration.wav collage/<slug>
writes <project>/voice.wav (trimmed just after the last word) and <project>/words.json
"""
import json, os, subprocess, sys


def main(timeline, narration, project):
    d = json.load(open(timeline))
    fps = d["fps"]
    words = [{"w": w["text"], "s": round(w["start"] / fps, 3), "e": round(w["end"] / fps, 3)} for l in d["lines"] for w in l["words"]]
    dur = round(words[-1]["e"] + 0.75, 3)
    os.makedirs(project, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-t", str(dur), "-i", narration, os.path.join(project, "voice.wav")], check=True)
    with open(os.path.join(project, "words.json"), "w") as f:
        json.dump({"language": "hi", "duration": dur, "words": words}, f, ensure_ascii=False, indent=1)
    print(f"{len(words)} words, {dur}s -> {project}")


if __name__ == "__main__":
    if len(sys.argv) != 4:
        raise SystemExit(__doc__)
    main(*sys.argv[1:])
