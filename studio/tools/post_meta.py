"""Publish a finished Reel to Instagram (@moneytheory.co) and the Money Theory Facebook Page.

The access token never appears here: a Meta System User token is saved as a network
secret on the cloud environment, and the session's proxy adds it to requests for
graph.facebook.com. The Page token is fetched from it at run time, kept in memory only,
and never printed or written to disk.

How each platform gets the video:
- Facebook: uploaded straight to the Page with /{page}/videos. Meta has shown Page videos
  as Reels since 2025.
- Instagram: Instagram's own upload host fails on any video that needs more than about
  30 seconds of processing, so the video is handed over by URL. It is committed to
  studio/media/, pushed, given to Instagram as a raw.githubusercontent.com link pinned to
  that commit, and removed again in a follow-up commit once Instagram has fetched it.
  The repository is public, so the link works without a token.

usage:
  post_meta.py check
  post_meta.py post VIDEO --caption FILE [--comment FILE] [--cover-ms 1500]
                          [--only instagram|facebook] [--video-url URL] [--publish]

Without --publish, `post` is a dry run: Facebook gets an unpublished upload that is deleted
again, and Instagram processes the container but nothing is published. With --publish it
goes live and records the result in studio/posted/<video>.json (commit it), so a video is never
posted twice to the same platform.
"""
import json, os, shutil, subprocess, sys, time, urllib.error, urllib.parse, urllib.request, uuid

API = "v21.0"
GRAPH = f"https://graph.facebook.com/{API}"
TARGET = os.environ.get("IG_USERNAME", "moneytheory.co")  # never post to any other account
PAGE_NAME = os.environ.get("FB_PAGE_NAME", "Money Theory")
REPO = "highontrading/money"
HERE = os.path.dirname(os.path.abspath(__file__))
STUDIO = os.path.normpath(os.path.join(HERE, ".."))
CONF = os.path.join(STUDIO, "config", "instagram.json")
POSTED = os.path.join(STUDIO, "posted")  # tracked in git, so later sessions see what went out
MEDIA = os.path.join(STUDIO, "media")


def call(method, url, params=None, data=None, headers=None, timeout=120, soft=False):
    if params:
        url += ("&" if "?" in url else "?") + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, data=data, method=method, headers=headers or {})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")[:600]
        if soft:
            return None
        raise SystemExit(f"{method} {url.split('?')[0]} -> HTTP {e.code}: {body}")


def form(fields, file_field=None, path=None):
    """multipart/form-data body (fields are strings; optional one file)."""
    b = uuid.uuid4().hex
    out = []
    for k, v in fields.items():
        out.append(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode())
    if file_field:
        name = os.path.basename(path)
        out.append(f'--{b}\r\nContent-Disposition: form-data; name="{file_field}"; filename="{name}"\r\nContent-Type: video/mp4\r\n\r\n'.encode())
        out.append(open(path, "rb").read())
        out.append(b"\r\n")
    out.append(f"--{b}--\r\n".encode())
    return b"".join(out), {"Content-Type": f"multipart/form-data; boundary={b}"}


def account():
    """Config {ig_user_id, username, page_id, page}; refuses anything but TARGET."""
    if os.path.exists(CONF):
        c = json.load(open(CONF))
        if c.get("username") != TARGET:
            raise SystemExit(f"config is for @{c.get('username')}, not @{TARGET}: refusing")
        return c
    pages = call("GET", f"{GRAPH}/me/accounts", {"fields": "name,instagram_business_account{id,username}"})
    page = next((p for p in pages.get("data", []) if (p.get("instagram_business_account") or {}).get("username") == TARGET), None)
    if not page:
        raise SystemExit(f"@{TARGET} is not reachable with the saved token: refusing")
    ig = page["instagram_business_account"]
    c = {"api": "facebook", "ig_user_id": ig["id"], "username": ig["username"], "page_id": page["id"], "page": page.get("name", "")}
    os.makedirs(os.path.dirname(CONF), exist_ok=True)
    json.dump(c, open(CONF, "w"), indent=1)
    return c


def page_token(c):
    p = call("GET", f"{GRAPH}/{c['page_id']}", {"fields": "name,access_token,instagram_business_account{username}"})
    if p.get("name") != PAGE_NAME or (p.get("instagram_business_account") or {}).get("username") != TARGET:
        raise SystemExit(f"Page {c['page_id']} is {p.get('name')!r}, not {PAGE_NAME!r} linked to @{TARGET}: refusing")
    return p["access_token"]


def record(key, platform, info):
    os.makedirs(POSTED, exist_ok=True)
    path = os.path.join(POSTED, key + ".json")
    d = json.load(open(path)) if os.path.exists(path) else {}
    d[platform] = info
    json.dump(d, open(path, "w"), indent=1)


def already(key, platform):
    path = os.path.join(POSTED, key + ".json")
    return os.path.exists(path) and platform in json.load(open(path))


def git(*args):
    r = subprocess.run(["git", *args], cwd=STUDIO, capture_output=True, text=True)
    if r.returncode:
        raise SystemExit(f"git {' '.join(args)} failed: {r.stderr.strip()[:400]}")
    return r.stdout.strip()


def push():
    for wait in (0, 2, 4, 8, 16):
        time.sleep(wait)
        if subprocess.run(["git", "push", "-u", "origin", "HEAD"], cwd=STUDIO, capture_output=True).returncode == 0:
            return
    raise SystemExit("git push failed")


def stage(video, key):
    """Commit the video, push, return a public raw URL pinned to that commit."""
    os.makedirs(MEDIA, exist_ok=True)
    rel = f"media/{key}.mp4"
    shutil.copyfile(video, os.path.join(STUDIO, rel))
    git("add", rel)
    git("commit", "-q", "-m", f"Stage {key} for Instagram (removed again after posting)")
    sha = git("rev-parse", "HEAD")
    push()
    return f"https://raw.githubusercontent.com/{REPO}/{sha}/studio/{rel}", rel


def unstage(rel):
    git("rm", "-q", rel)
    git("commit", "-q", "-m", f"Remove staged {os.path.basename(rel)}")
    push()


def facebook(c, video, key, caption, comment, publish):
    if publish and already(key, "facebook"):
        print("facebook: already posted, skipping")
        return
    pt = page_token(c)
    body, hdr = form({"access_token": pt, "description": caption, "published": "true" if publish else "false"}, "source", video)
    v = call("POST", f"{GRAPH}/{c['page_id']}/videos", data=body, headers=hdr, timeout=900)
    vid = v["id"]
    print("facebook: uploaded video", vid)
    for _ in range(60):
        st = call("GET", f"{GRAPH}/{vid}", {"fields": "status", "access_token": pt}).get("status", {})
        if st.get("video_status") == "ready":
            break
        if st.get("video_status") == "error":
            raise SystemExit(f"facebook: processing failed: {st}")
        time.sleep(10)
    if not publish:
        call("DELETE", f"{GRAPH}/{vid}", {"access_token": pt})
        print("facebook: dry run ok (processed, unpublished copy deleted)")
        return
    if comment:
        call("POST", f"{GRAPH}/{vid}/comments", {"message": comment, "access_token": pt})
    info = call("GET", f"{GRAPH}/{vid}", {"fields": "permalink_url,created_time", "access_token": pt})
    url = "https://www.facebook.com" + info.get("permalink_url", "") if info.get("permalink_url", "").startswith("/") else info.get("permalink_url")
    record(key, "facebook", {"video_id": vid, "permalink": url, "timestamp": info.get("created_time")})
    print("facebook: published", url)


def instagram(c, video, key, caption, comment, cover_ms, publish, video_url=None):
    if publish and already(key, "instagram"):
        print("instagram: already posted, skipping")
        return
    ig = c["ig_user_id"]
    rel = None
    if not video_url:
        video_url, rel = stage(video, key)
    print("instagram: source", video_url)
    try:
        cid = call("POST", f"{GRAPH}/{ig}/media", {"media_type": "REELS", "video_url": video_url, "caption": caption, "share_to_feed": "true", "thumb_offset": str(cover_ms)})["id"]
        print("instagram: container", cid)
        for _ in range(90):
            st = call("GET", f"{GRAPH}/{cid}", {"fields": "status_code,status"})
            if st.get("status_code") == "FINISHED":
                break
            if st.get("status_code") in ("ERROR", "EXPIRED"):
                raise SystemExit(f"instagram: processing failed: {st}")
            time.sleep(10)
        else:
            raise SystemExit("instagram: processing timed out")
    finally:
        if rel:
            unstage(rel)
    if not publish:
        print("instagram: dry run ok (processed, not published)")
        return
    mid = call("POST", f"{GRAPH}/{ig}/media_publish", {"creation_id": cid})["id"]
    info = call("GET", f"{GRAPH}/{mid}", {"fields": "permalink,timestamp"})
    if comment:
        call("POST", f"{GRAPH}/{mid}/comments", {"message": comment})
    record(key, "instagram", {"media_id": mid, **info})
    print("instagram: published", info.get("permalink"))


def main(a):
    if not a or a[0] not in ("check", "post"):
        raise SystemExit(__doc__)
    c = account()
    if a[0] == "check":
        page_token(c)  # proves the Page is reachable; the token itself is discarded
        print(json.dumps({"instagram": {"id": c["ig_user_id"], "username": c["username"]}, "facebook_page": {"id": c["page_id"], "name": c.get("page")}}))
        return
    video = a[1]
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    caption = open(opt("--caption")).read().strip()
    comment = open(opt("--comment")).read().strip() if opt("--comment") else None
    key = os.path.splitext(os.path.basename(video))[0]
    only, publish = opt("--only"), "--publish" in a
    print(f"posting {key} as @{c['username']} / {c.get('page')} ({'LIVE' if publish else 'dry run'})")
    if only in (None, "facebook"):
        facebook(c, video, key, caption, comment, publish)
    if only in (None, "instagram"):
        instagram(c, video, key, caption, comment, int(opt("--cover-ms", 1500)), publish, opt("--video-url"))


if __name__ == "__main__":
    main(sys.argv[1:])
