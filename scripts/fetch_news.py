#!/usr/bin/env python3
"""Fetch public news for the dashboard and tag it.

Runs in GitHub Actions before each deploy (on push and twice a day).
Reads config/feeds.json and config/taxonomy.json, queries Google News RSS
(public, no key), tags each item by theme, company and geography, merges
with the previous news.json and writes news.json.

Standard library only. If every query fails, the previous news.json is kept.
"""
import json
import os
import re
import sys
import hashlib
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FEEDS = os.path.join(ROOT, "config", "feeds.json")
TAXONOMY = os.path.join(ROOT, "config", "taxonomy.json")
OUT = os.path.join(ROOT, "news.json")
MAX_TOTAL = 800


def load(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default


def compile_terms(terms):
    out = []
    for t in terms:
        # Short all-caps acronyms (EV, US, GPU) match case-sensitively to avoid noise.
        flags = 0 if (t.isupper() and len(t) <= 5) else re.IGNORECASE
        out.append(re.compile(r"(?<![A-Za-z0-9])" + re.escape(t) + r"(?![A-Za-z0-9])", flags))
    return out


def build_tagger(tax):
    groups = {}
    for g in ("themes", "companies", "geographies"):
        groups[g] = {name: compile_terms(terms) for name, terms in tax.get(g, {}).items()}
    sev = {k: compile_terms(v) for k, v in tax.get("severity_words", {}).items()}

    def tag(text):
        res = {}
        for g, d in groups.items():
            res[g] = [name for name, pats in d.items() if any(p.search(text) for p in pats)]
        tone = "Neutral"
        if any(p.search(text) for p in sev.get("High", [])):
            tone = "Watch"
        elif any(p.search(text) for p in sev.get("Positive", [])):
            tone = "Positive"
        res["tone"] = tone
        return res

    return tag


def norm_title(t):
    return re.sub(r"[^a-z0-9 ]", "", t.lower()).strip()


def parse_rss(xml_bytes, query):
    items = []
    root = ET.fromstring(xml_bytes)
    for it in root.iter("item"):
        title = (it.findtext("title") or "").strip()
        link = (it.findtext("link") or "").strip()
        pub = it.findtext("pubDate") or ""
        src_el = it.find("source")
        source = (src_el.text or "").strip() if src_el is not None and src_el.text else ""
        if source and title.endswith(" - " + source):
            title = title[: -(len(source) + 3)].strip()
        try:
            dt = parsedate_to_datetime(pub).astimezone(timezone.utc)
        except Exception:
            dt = datetime.now(timezone.utc)
        if not title or not link.startswith("https://"):
            continue
        items.append({
            "title": title,
            "url": link,
            "source": source,
            "date": dt.strftime("%Y-%m-%d"),
            "ts": int(dt.timestamp()),
            "query": query,
        })
    return items


def fetch(query, timeout=20):
    q = urllib.parse.quote(query)
    url = "https://news.google.com/rss/search?q=" + q + "&hl=en-IN&gl=IN&ceid=IN:en"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; news-dashboard/1.0)"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def main(argv):
    feeds = load(FEEDS, {})
    tax = load(TAXONOMY, {})
    tag = build_tagger(tax)
    prev = load(OUT, {"items": []})
    max_items = int(feeds.get("max_items_per_query", 25))
    max_age = int(feeds.get("max_age_days", 60))
    cutoff = int((datetime.now(timezone.utc) - timedelta(days=max_age)).timestamp())

    # Optional: parse a local RSS file instead of the network (used for testing).
    local = argv[1] if len(argv) > 1 else None

    fresh, ok = [], 0
    for q in feeds.get("queries", []):
        try:
            data = open(local, "rb").read() if local else fetch(q)
            fresh.extend(parse_rss(data, q)[:max_items])
            ok += 1
        except Exception as e:  # keep going on any single failure
            print("query failed:", q, "-", e, file=sys.stderr)
        if local:
            break
        time.sleep(1.5)  # be gentle with the news service and avoid HTTP 429

    if ok == 0:
        print("No query succeeded; keeping previous news.json", file=sys.stderr)
        return 0

    merged = {}
    for it in prev.get("items", []) + fresh:
        key = norm_title(it["title"])[:120]
        if not key:
            continue
        if key in merged:
            qs = set(merged[key].get("queries", [])) | set(it.get("queries", [it.get("query")] if it.get("query") else []))
            merged[key]["queries"] = sorted(q for q in qs if q)
            continue
        it = dict(it)
        it["queries"] = it.get("queries") or ([it.pop("query")] if it.get("query") else [])
        it.pop("query", None)
        it["id"] = hashlib.sha1(key.encode()).hexdigest()[:12]
        it.update(tag(it["title"] + " " + it.get("source", "")))
        merged[key] = it

    items = [i for i in merged.values() if i.get("ts", 0) >= cutoff]
    items.sort(key=lambda i: i.get("ts", 0), reverse=True)
    items = items[:MAX_TOTAL]
    out = {
        "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "queries_ok": ok,
        "queries_total": len(feeds.get("queries", [])),
        "items": items,
    }
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=0)
    print("news.json:", len(items), "items from", ok, "queries")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
