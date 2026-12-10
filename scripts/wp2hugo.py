#!/usr/bin/env python3
"""Convert WordPress REST API export (JSON) into a Hugo site with page bundles."""
import glob, html, json, os, re, sys, hashlib, subprocess
from urllib.parse import unquote, urlparse
from concurrent.futures import ThreadPoolExecutor
import yaml
from bs4 import BeautifulSoup
from markdownify import MarkdownConverter

EXPORT, SITE = sys.argv[1], sys.argv[2]
HOST = "blog.tegalsec.org"
CONTENT = os.path.join(SITE, "content")


def load(t):
    return [x for f in sorted(glob.glob(f"{EXPORT}/{t}_*.json")) for x in json.load(open(f))]


posts, pages = load("posts"), load("pages")
cats = {c["id"]: c for c in load("categories")}
tags = {t["id"]: t for t in load("tags")}
media = {m["id"]: m for m in load("media")}
authors_raw = json.load(open(f"{EXPORT}/authors.json"))
authors = {int(k): v for k, v in authors_raw.items()}  # id -> [slug, name]

IMG_EXT = (".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".bmp")
downloads = {}  # (bundle_dir, filename) -> [candidate urls]


def safe_name(url):
    p = urlparse(url)
    base = unquote(os.path.basename(p.path)) or "image"
    base = re.sub(r"[^A-Za-z0-9._-]", "-", base)
    root, ext = os.path.splitext(base)
    if ext.lower() not in IMG_EXT:
        ext = ext if ext else ".jpg"
    h = hashlib.md5(url.encode()).hexdigest()[:6] if p.netloc != HOST else ""
    return f"{root[:80]}{('-' + h) if h else ''}{ext}"


def original_of(url):
    """WordPress resized url -> original upload url."""
    return re.sub(r"-\d+x\d+(\.[A-Za-z]+)$", r"\1", url.split("?")[0])


def queue_image(bundle, url):
    url = html.unescape(url.strip())
    if url.startswith("//"):
        url = "https:" + url
    if not url.startswith("http"):
        return None
    url = url.split("?_=")[0]
    if re.match(r"https?://(www\.)?tegalsec\.org/wp-content/", url):
        url = re.sub(r"https?://(www\.)?tegalsec\.org/", f"https://{HOST}/", url)
    name = safe_name(original_of(url) if HOST in url else url)
    cands = [original_of(url), url] if HOST in url else [url]
    downloads.setdefault((bundle, name), [])
    for c in cands:
        if c not in downloads[(bundle, name)]:
            downloads[(bundle, name)].append(c)
    return name


def local_link(href):
    p = urlparse(href)
    if p.netloc in (HOST, "www." + HOST) and "/wp-content/" not in p.path:
        return (p.path or "/") + (("#" + p.fragment) if p.fragment else "")
    return href


class Conv(MarkdownConverter):
    def escape(self, text, parent_tags):
        text = super().escape(text, parent_tags)
        if "_noformat" in parent_tags or "code" in parent_tags or "pre" in parent_tags:
            return text
        return text.replace("<", "&lt;").replace(">", "&gt;")

    def convert_pre(self, el, text, **kw):
        code = el.get_text()
        lang = el.get("data-code-block-lang") or ""
        if not lang:
            for c in (el.get("class") or []) + [x for ch in el.find_all("code") for x in (ch.get("class") or [])]:
                m = re.match(r"(?:language|lang)-(\w+)", c)
                if m:
                    lang = m.group(1)
        fence = "```"
        while fence in code:
            fence += "`"
        return f"\n\n{fence}{lang}\n{code.strip(chr(10))}\n{fence}\n\n"


def to_markdown(raw_html, bundle):
    soup = BeautifulSoup(raw_html, "html.parser")
    for s in soup.find_all(["script", "style", "noscript"]):
        s.decompose()
    # <br> inside <pre> -> newline
    for pre in soup.find_all("pre"):
        for br in pre.find_all("br"):
            br.replace_with("\n")
    # images
    for img in soup.find_all("img"):
        src = img.get("data-src") or img.get("src") or ""
        srcset = img.get("srcset") or ""
        if HOST in src or not srcset:
            pass
        name = queue_image(bundle, src) if src else None
        for a in ("srcset", "sizes", "data-src", "data-srcset", "loading", "decoding", "class", "style", "width", "height"):
            img.attrs.pop(a, None)
        if name:
            img["src"] = name
        else:
            img.decompose()
    # links
    for a in soup.find_all("a", href=True):
        href = a["href"]
        if any(href.lower().split("?")[0].endswith(e) for e in IMG_EXT) and ("/wp-content/uploads/" in href or "bp.blogspot.com" in href or "googleusercontent" in href):
            n = queue_image(bundle, href)
            if n:
                a["href"] = n
                continue
        if re.search(r"tegalsec\.org/wp-content/uploads/", href):
            n = queue_image(bundle, href)
            if n:
                a["href"] = n
                continue
        a["href"] = local_link(href)
    for el in soup.find_all(["video", "audio", "source"], src=True):
        if "tegalsec.org/wp-content/" in el["src"]:
            n = queue_image(bundle, el["src"])
            if n:
                el["src"] = n
    # keep embeds as raw html
    raws = {}
    for i, el in enumerate(soup.find_all(["iframe", "video", "audio"])):
        key = f"RAWHTMLBLOCK{i}X"
        el.attrs.pop("style", None)
        raws[key] = str(el)
        el.replace_with(soup.new_string(key))
    md = Conv(heading_style="ATX", bullets="-", strip=["span", "font"], escape_underscores=False, escape_misc=False).convert_soup(soup)
    for k, v in raws.items():
        md = md.replace(k, f"\n\n{v}\n\n")
    md = re.sub(r"(?m)^#{1,6}[ \t]*$", "", md)
    md = re.sub(r"\n{3,}", "\n\n", md).strip() + "\n"
    return md


def plain(s):
    t = BeautifulSoup(s or "", "html.parser").get_text(" ")
    t = re.sub(r"\s+", " ", html.unescape(t)).strip()
    t = re.sub(r"\s*\[(?:&hellip;|…|\.\.\.)\]\s*$", "…", t)
    return t[:300]


def write(path, fm, body):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write("---\n" + yaml.safe_dump(fm, allow_unicode=True, sort_keys=False, width=1000) + "---\n\n" + body)


def ascii_slug(slug):
    s = unquote(slug)
    a = re.sub(r"[^a-z0-9-]", "", s.lower()).strip("-")
    return re.sub(r"-{2,}", "-", a) or "post"


used_cats, used_tags = set(), set()
for p in posts:
    slug = unquote(p["slug"])
    folder = ascii_slug(p["slug"])
    bundle = os.path.join(CONTENT, "posts", folder)
    a = authors.get(p["author"]) or ["dalpan", "Danang Avan M"]
    fm = {
        "title": html.unescape(p["title"]["rendered"]),
        "date": p["date"] + "+07:00",
        "lastmod": p["modified"] + "+07:00",
        "url": f"/{slug}/",
        "author": html.unescape(a[1]),
        "categories": [html.unescape(cats[c]["name"]) for c in p["categories"] if c in cats],
        "tags": [html.unescape(tags[t]["name"]) for t in p["tags"] if t in tags],
        "description": plain(p["excerpt"]["rendered"]),
        "wp_id": p["id"],
    }
    if folder != slug:
        fm["aliases"] = [f"/{folder}/"]
    used_cats.update(p["categories"]); used_tags.update(p["tags"])
    if p.get("sticky"):
        fm["weight"] = 1
    fid = p.get("featured_media")
    if fid and fid in media:
        n = queue_image(bundle, media[fid]["source_url"])
        if n:
            fm["cover"] = {"image": n, "alt": fm["title"], "relative": True}
    body = to_markdown(p["content"]["rendered"], bundle)
    write(os.path.join(bundle, "index.md"), fm, body)

# pages worth keeping (skip plugin-generated document library pages)
for p in pages:
    if p["slug"] in ("document-search", "doc"):
        continue
    content = p["content"]["rendered"]
    if len(BeautifulSoup(content, "html.parser").get_text().strip()) < 30:
        continue
    bundle = os.path.join(CONTENT, p["slug"])
    write(os.path.join(bundle, "index.md"), {
        "title": html.unescape(p["title"]["rendered"]),
        "date": p["date"] + "+07:00",
        "url": f"/{p['slug']}/",
        "ShowReadingTime": False, "ShowBreadCrumbs": False, "ShowPostNavLinks": False,
    }, to_markdown(content, bundle))

# taxonomy term pages: keep the old WordPress slugs reachable
term_map = {}
for kind, src, used in (("categories", cats, used_cats), ("tags", tags, used_tags)):
    wpbase = "category" if kind == "categories" else "tag"
    for tid in used:
        t = src[tid]
        name = html.unescape(t["name"])
        term_map.setdefault(kind, []).append({"name": name, "wp_slug": t["slug"], "description": plain(t.get("description"))})
json.dump(term_map, open(os.path.join(EXPORT, "terms.json"), "w"), ensure_ascii=False, indent=1)

# ---- download images ----
def fetch(item):
    (bundle, name), urls = item
    dest = os.path.join(bundle, name)
    if os.path.exists(dest) and os.path.getsize(dest) > 0:
        return True, dest, urls[0]
    os.makedirs(bundle, exist_ok=True)
    for u in urls:
        r = subprocess.run(["curl", "-sfL", "-m", "60", "--retry", "2", "-o", dest, u])
        if r.returncode == 0 and os.path.getsize(dest) > 0:
            return True, dest, u
    if os.path.exists(dest):
        os.remove(dest)
    return False, dest, urls


with ThreadPoolExecutor(16) as ex:
    res = list(ex.map(fetch, downloads.items()))
failed = [(d, u) for ok, d, u in res if not ok]
print(f"posts={len(posts)} images={len(res)} failed={len(failed)}")
json.dump(failed, open(os.path.join(EXPORT, "failed_images.json"), "w"), indent=1)

# images that could not be downloaded: point back to their original URL
for d, urls in failed:
    md = os.path.join(os.path.dirname(d), "index.md")
    name = os.path.basename(d)
    t = open(md).read()
    t = re.sub(r'(\]\(|src=")' + re.escape(name) + r'(?=[)" ])', lambda m: m.group(1) + urls[-1], t)
    t = re.sub(r'(image: )' + re.escape(name) + r'$', lambda m: m.group(1) + urls[-1], t, flags=re.M)
    open(md, "w").write(t)
