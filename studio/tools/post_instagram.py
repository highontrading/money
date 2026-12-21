"""Publish a finished Reel to Instagram through the Meta Graph API.

The access token never appears here: it is saved as a network secret on the cloud
environment, and the session's proxy adds it to requests for the Graph host and
rupload.facebook.com. This script only sends the requests.

Two kinds of token work:
- "Instagram API with Instagram login" (graph.instagram.com): simplest, no Facebook Page.
- "Instagram API with Facebook login" (graph.facebook.com): via the Page linked to the account.
`check` finds out which one is saved and remembers it in studio/config/instagram.json.

usage:
  post_instagram.py check                         # who am I, which Instagram account
  post_instagram.py post VIDEO --caption FILE [--comment FILE] [--cover-ms 1500] [--publish]

Without --publish, `post` stops after the upload is processed (a dry run that proves the
token, account and video all work). With --publish it goes live and writes the result to
studio/out/posted/<video>.json, so a video is never posted twice.
"""
import json, os, sys, time, urllib.error, urllib.parse, urllib.request

API = "v21.0"
TARGET = os.environ.get("IG_USERNAME", "moneytheory.co")  # never post to any other account
HOSTS = {"instagram": f"https://graph.instagram.com/{API}", "facebook": f"https://graph.facebook.com/{API}"}
GRAPH = HOSTS["instagram"]
HERE = os.path.dirname(os.path.abspath(__file__))
CONF = os.path.join(HERE, "..", "config", "instagram.json")
POSTED = os.path.join(HERE, "..", "out", "posted")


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


def account():
    """(ig_user_id, username); sets GRAPH to the host the saved token belongs to."""
    global GRAPH
    if os.path.exists(CONF):
        c = json.load(open(CONF))
        if c.get("username") != TARGET:
            raise SystemExit(f"config is for @{c.get('username')}, not @{TARGET}: refusing")
        GRAPH = HOSTS[c.get("api", "instagram")]
        return c["ig_user_id"], c.get("username", "")
    # Instagram-login token: the user is the Instagram account itself.
    me = call("GET", f"{HOSTS['instagram']}/me", {"fields": "user_id,username"}, soft=True)
    if me and me.get("user_id"):
        if me.get("username") != TARGET:
            raise SystemExit(f"token belongs to @{me.get('username')}, not @{TARGET}: refusing")
        conf = {"api": "instagram", "ig_user_id": me["user_id"], "username": me.get("username", "")}
    else:
        pages = call("GET", f"{HOSTS['facebook']}/me/accounts", {"fields": "name,instagram_business_account{id,username}"})
        page = next((p for p in pages.get("data", []) if (p.get("instagram_business_account") or {}).get("username") == TARGET), None)
        if not page:
            raise SystemExit(f"@{TARGET} is not reachable with the saved token: refusing")
        ig = page["instagram_business_account"]
        conf = {"api": "facebook", "ig_user_id": ig["id"], "username": ig["username"], "page_id": page["id"], "page": page.get("name", "")}
    os.makedirs(os.path.dirname(CONF), exist_ok=True)
    json.dump(conf, open(CONF, "w"), indent=1)
    GRAPH = HOSTS[conf["api"]]
    return conf["ig_user_id"], conf["username"]


def post(video, caption, comment=None, cover_ms=1500, publish=False):
    key = os.path.splitext(os.path.basename(video))[0]
    done = os.path.join(POSTED, key + ".json")
    if os.path.exists(done):
        raise SystemExit(f"already posted: {json.load(open(done)).get('permalink')}")
    ig, user = account()
    size = os.path.getsize(video)
    print(f"account @{user} ({ig}); video {size / 1e6:.1f} MB")
    c = call("POST", f"{GRAPH}/{ig}/media", {"media_type": "REELS", "upload_type": "resumable", "caption": caption, "share_to_feed": "true", "thumb_offset": str(cover_ms)})
    cid, uri = c["id"], c.get("uri") or f"https://rupload.facebook.com/ig-api-upload/{API}/{c['id']}"
    print("container", cid)
    with open(video, "rb") as f:
        up = call("POST", uri, data=f.read(), headers={"offset": "0", "file_size": str(size), "Content-Type": "application/octet-stream"}, timeout=600)
    print("upload", up)
    for _ in range(60):
        st = call("GET", f"{GRAPH}/{cid}", {"fields": "status_code,status"})
        print("status", st.get("status_code"))
        if st.get("status_code") == "FINISHED":
            break
        if st.get("status_code") in ("ERROR", "EXPIRED"):
            raise SystemExit(f"processing failed: {st}")
        time.sleep(10)
    else:
        raise SystemExit("processing timed out")
    if not publish:
        print("dry run: processed fine, not published")
        return
    m = call("POST", f"{GRAPH}/{ig}/media_publish", {"creation_id": cid})
    mid = m["id"]
    info = call("GET", f"{GRAPH}/{mid}", {"fields": "permalink,timestamp"})
    if comment:
        call("POST", f"{GRAPH}/{mid}/comments", {"message": comment})
    os.makedirs(POSTED, exist_ok=True)
    json.dump({"media_id": mid, **info, "video": video}, open(done, "w"), indent=1)
    print("published", info.get("permalink"))


def main(a):
    if not a or a[0] not in ("check", "post"):
        raise SystemExit(__doc__)
    if a[0] == "check":
        ig, user = account()
        print(json.dumps({"api": GRAPH, "instagram": {"id": ig, "username": user}}))
        return
    video = a[1]
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    caption = open(opt("--caption")).read().strip()
    comment = open(opt("--comment")).read().strip() if opt("--comment") else None
    post(video, caption, comment, int(opt("--cover-ms", 1500)), "--publish" in a)


if __name__ == "__main__":
    main(sys.argv[1:])
