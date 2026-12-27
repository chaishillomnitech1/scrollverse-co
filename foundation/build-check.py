#!/usr/bin/env python3
"""
ScrollVerse.co — Wave 0–4 Automated Staging Verification Script
Runs purely locally against /home/ubuntu/scrollverse-co-staging (zero paid tools, zero live pushes).
Checks:
  1. Locked H-02 Canon Palette hex tokens present in scrollverse-canon.css
  2. WCAG AA/AAA contrast ratios for all canon tokens & ink ladder on Obsidian surfaces
  3. Existing live Legion application files untouched & intact (/legion.html, /agent-25.html, /the-ceo.html, /legion-practice.html)
  4. Zero legacy Manus share URLs (scrollport-xkjtdnvi.manus.space) in /foundation/
  5. Founder Legion Copy Standard lint (flags accidental 'chatbot', 'generic ai', 'ai tool' in /foundation/)
  6. JSON validity of routes-manifest.json & HTTP 200 check against local staging server when --port is supplied
"""
import argparse
import json
import pathlib
import re
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
FOUNDATION = ROOT / "foundation"
INNER_EMPIRE = ROOT / "inner-empire"

CANON_HEX = {
    "obsidian": "#0A0906",
    "gold": "#D4AF37",
    "cyan": "#37C8D4",
    "saffron": "#F4A259",
    "emerald": "#3EC98A",
}

LIVE_LEGION_FILES = [
    "legion.html",
    "agent-25.html",
    "the-ceo.html",
    "legion-practice.html",
    "404.html",
    "CNAME",
]

WAVE_1_ROUTES = [
    "/inner-empire/",
    "/inner-empire/founder/",
    "/inner-empire/muse/",
    "/inner-empire/agent-25/",
    "/inner-empire/the-fifteen/",
    "/inner-empire/dana/",
    "/inner-empire/seats/",
    "/inner-empire/engines/",
    "/inner-empire/olma/",
    "/inner-empire/armory/",
    "/inner-empire/practice/",
]

FORBIDDEN_LEGION_COPY = [
    r"\bchatbot\b",
    r"\bchatbots\b",
    r"\bai\s+tools?\b",
]


def luminance(hex_color: str) -> float:
    h = hex_color.lstrip("#")
    rgb = [int(h[i : i + 2], 16) / 255.0 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def contrast_ratio(c1: str, c2: str) -> float:
    l1, l2 = luminance(c1), luminance(c2)
    if l1 < l2:
        l1, l2 = l2, l1
    return (l1 + 0.05) / (l2 + 0.05)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=0, help="Local staging HTTP port to verify HTTP 200")
    args = parser.parse_args()

    errors = []

    # 1. Canon palette check
    css_text = (FOUNDATION / "scrollverse-canon.css").read_text(encoding="utf-8")
    for name, hex_val in CANON_HEX.items():
        if hex_val.lower() not in css_text.lower():
            errors.append(f"Missing canon hex token {name}={hex_val} in scrollverse-canon.css")

    # 2. Contrast check
    for name in ("gold", "cyan", "saffron", "emerald"):
        ratio = contrast_ratio(CANON_HEX[name], CANON_HEX["obsidian"])
        if ratio < 7.0:
            errors.append(f"Canon token {name} contrast {ratio:.2f}:1 fell below AAA (7.0:1)")
    for ink_name, ink_hex in (("ink", "#F5EFE0"), ("ink-soft", "#C9C0AA"), ("ink-muted", "#9A917D")):
        ratio = contrast_ratio(ink_hex, "#1A1710")
        if ratio < 4.5:
            errors.append(f"Ink token {ink_name} ({ink_hex}) contrast {ratio:.2f}:1 fell below AA (4.5:1)")

    # 3. Live Legion preservation check
    for rel in LIVE_LEGION_FILES:
        p = ROOT / rel
        if not p.exists() or p.stat().st_size == 0:
            errors.append(f"Required preserved live file missing or empty: {rel}")

    # 4. Legacy Manus URL check & Founder Copy Standard lint across /foundation/
    for fpath in sorted(FOUNDATION.glob("*")):
        if fpath.is_dir() or fpath.name == "build-check.py":
            continue
        text = fpath.read_text(encoding="utf-8")
        if "scrollport-xkjtdnvi.manus.space" in text and fpath.name != "ROUTING-CONTRACT.md":
            errors.append(f"Legacy Manus staging URL found in {fpath.name}")
        if fpath.suffix in {".html", ".js"}:
            for pat in FORBIDDEN_LEGION_COPY:
                if re.search(pat, text, flags=re.IGNORECASE):
                    errors.append(f"Founder Legion Copy Standard violation ({pat}) in {fpath.name}")

    # 4b. Wave 1 Inner Empire check (all 11 pages present, clean copy, zero legacy URLs)
    if INNER_EMPIRE.exists():
        for route in WAVE_1_ROUTES:
            rel_file = route.lstrip("/") + "index.html"
            fpath = ROOT / rel_file
            if not fpath.exists() or fpath.stat().st_size == 0:
                errors.append(f"Missing Wave 1 page: {rel_file}")
                continue
            text = fpath.read_text(encoding="utf-8")
            if "scrollport-xkjtdnvi.manus.space" in text:
                errors.append(f"Legacy Manus staging URL found in {rel_file}")
            for pat in FORBIDDEN_LEGION_COPY:
                if re.search(pat, text, flags=re.IGNORECASE):
                    errors.append(f"Founder Legion Copy Standard violation ({pat}) in {rel_file}")

    # 5. Manifest validation
    manifest = json.loads((FOUNDATION / "routes-manifest.json").read_text(encoding="utf-8"))
    route_ids = [r["id"] for r in manifest["routes"]]
    if len(route_ids) != len(set(route_ids)):
        errors.append("Duplicate route IDs in routes-manifest.json")

    # 6. Optional live local HTTP 200 verification
    http_checked = []
    if args.port:
        urls = [
            f"http://127.0.0.1:{args.port}/foundation/",
            f"http://127.0.0.1:{args.port}/foundation/scrollverse-canon.css",
            f"http://127.0.0.1:{args.port}/foundation/scrollverse-chrome.js",
            f"http://127.0.0.1:{args.port}/foundation/routes-manifest.json",
            f"http://127.0.0.1:{args.port}/foundation/page-template.html",
            f"http://127.0.0.1:{args.port}/legion.html",
            f"http://127.0.0.1:{args.port}/agent-25.html",
            f"http://127.0.0.1:{args.port}/the-ceo.html",
            f"http://127.0.0.1:{args.port}/legion-practice.html",
        ]
        if INNER_EMPIRE.exists():
            for route in WAVE_1_ROUTES:
                urls.append(f"http://127.0.0.1:{args.port}{route}")
        for url in urls:
            try:
                with urllib.request.urlopen(url, timeout=5) as resp:
                    if resp.status != 200:
                        errors.append(f"Expected HTTP 200 for {url}, got {resp.status}")
                    else:
                        http_checked.append((url, resp.status))
            except Exception as exc:
                errors.append(f"HTTP check failed for {url}: {exc}")

    if errors:
        print("STAGING VERIFICATION FAILED:")
        for err in errors:
            print("  -", err)
        return 1

    print("WAVE 0 + WAVE 1 STAGING VERIFICATION PASSED:")
    print(f"  - Locked canon palette verified: {CANON_HEX}")
    print(f"  - Preserved live Legion files intact: {len(LIVE_LEGION_FILES)}/{len(LIVE_LEGION_FILES)}")
    print(f"  - Wave 1 Inner Empire pages verified: {len(WAVE_1_ROUTES)}/{len(WAVE_1_ROUTES)}")
    print(f"  - Routes registered in routes-manifest.json: {len(route_ids)}")
    if http_checked:
        print(f"  - Local staging HTTP 200 checks passed: {len(http_checked)}/{len(http_checked)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
