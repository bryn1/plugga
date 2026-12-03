#!/usr/bin/env python3
"""extract-palette — make the Plugga palette come from the artwork.

Reads the generated illustrations in assets/img/, quantizes each to a small
dominant-colour set, counts pixel shares, and aggregates the samples into the
design-system ramp: background / ink / muted / accent / warm.  Every number
comes out of the PNGs — no colour is hard-coded in this script and nothing is
picked by taste.  Regenerating the artwork means re-running this script over
the new PNGs, never hand-editing hexes in the CSS.

Usage:
  tools/extract-palette.py             human-readable measurement table
  tools/extract-palette.py --json      machine-readable palette table
  tools/extract-palette.py --css       :root colour block for assets/plugga.css

The ink/muted/faint/accent roles are clamped toward readability when a sampled
value would break WCAG contrast against the sampled background (text on
background); the sampled and the applied value are reported side by side.

Requires: Python stdlib + Pillow only.  No network access.
"""

import argparse
import colorsys
import json
import sys
from pathlib import Path

from PIL import Image

ROLES = ("background", "ink", "muted", "accent", "warm")
# A small dominant-colour set per artwork.  24 buckets, not the textbook 8,
# because the lit accent blues (the sky-blue balloons, the prism, the map
# water) are minority populations in these night scenes and median-cut at 8
# merges them into the navy ground.  Every bucket still carries ≥ ~1 % of the
# pixels; nothing hand-picked enters the ramp.
QUANT_COLORS = 24         # dominant colours sampled per artwork
CLUSTER_DIST = 40.0       # RGB-space merge radius when aggregating roles
AA_TEXT = 4.5             # WCAG AA for body text
AA_LARGE = 3.0            # WCAG AA for large/display text
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)

REPO = Path(__file__).resolve().parent.parent
DEFAULT_IMG_DIR = REPO / "assets" / "img"


def to_hex(rgb):
    return "#{:02x}{:02x}{:02x}".format(*rgb)


def rel_lum(rgb):
    """WCAG relative luminance."""
    def ch(v):
        v /= 255.0
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = (ch(v) for v in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(a, b):
    la, lb = rel_lum(a), rel_lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def mix(a, b, t):
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))


def scale(rgb, f):
    return tuple(min(255, round(v * f)) for v in rgb)


def dist(a, b):
    return sum((a[i] - b[i]) ** 2 for i in range(3)) ** 0.5


def suggest_role(rgb):
    """Coverage-weighted role suggestion for one dominant colour of one file.

    The night-desk artwork puts its ground in shadow and its accents in lamp
    light, so the rules read HSV directly: darks are the ground family; the
    lit cool blues (190°-250°) are the interactive accent; *lit* warm hues are
    the lamp accent, while dark saturated warm tones are props (wood, chocolate,
    leather) and are reported as "object" but never enter the ramp; pale
    low-saturation tones are ink; slate midtones are muted.  These are
    classifier parameters (like the cluster radius), not palette values — every
    colour still comes out of the PNGs.
    """
    h, s, v = colorsys.rgb_to_hsv(*(c / 255 for c in rgb))
    hd = h * 360
    if v < 0.35:
        return "background"
    if 170 <= hd <= 265 and s >= 0.25 and v >= 0.45:
        return "accent"
    if (hd < 65 or hd >= 330) and s >= 0.28:
        return "warm" if v >= 0.55 else "object"
    if s < 0.30 and v >= 0.58:
        return "ink"
    if v < 0.62:
        return "muted"
    return "ink"


def file_clusters(path):
    """Quantize one artwork; return (hex, share, rgb) per dominant colour."""
    img = Image.open(path).convert("RGB")
    q = img.quantize(colors=QUANT_COLORS, method=Image.Quantize.MEDIANCUT,
                     dither=Image.Dither.NONE)
    palette = q.getpalette()
    total = img.width * img.height
    out = []
    for count, idx in sorted(q.getcolors(maxcolors=4096), reverse=True):
        rgb = tuple(palette[3 * idx:3 * idx + 3])
        out.append({"hex": to_hex(rgb), "share": count / total, "rgb": rgb,
                    "role": suggest_role(rgb)})
    return out


def aggregate_role(entries):
    """Weight-merge one role's samples across files; return winner + sources."""
    entries = sorted(entries, key=lambda e: -e["share"])
    clusters = []  # each: {"rgb", "weight", "members"}
    for e in entries:
        best, best_d = None, None
        for c in clusters:
            d = dist(c["rgb"], e["rgb"])
            if d <= CLUSTER_DIST and (best_d is None or d < best_d):
                best, best_d = c, d
        if best is None:
            clusters.append({"rgb": e["rgb"], "weight": e["share"],
                             "members": [e]})
        else:
            w = best["weight"] + e["share"]
            best["rgb"] = tuple(round((best["rgb"][i] * best["weight"]
                                       + e["rgb"][i] * e["share"]) / w)
                                for i in range(3))
            best["weight"] = w
            best["members"].append(e)
    winner = max(clusters, key=lambda c: c["weight"])
    by_file = {}
    for m in winner["members"]:
        by_file[m["file"]] = by_file.get(m["file"], 0.0) + m["share"]
    sources = sorted(by_file.items(), key=lambda kv: (-kv[1], kv[0]))
    return winner["rgb"], sources


def clamp_light(rgb, on, floor):
    """Nudge a light colour toward white until it clears `floor` on `on`."""
    if contrast(rgb, on) >= floor:
        return rgb, False
    out = rgb
    for step in range(1, 101):
        out = mix(rgb, WHITE, step / 100.0)
        if contrast(out, on) >= floor:
            return out, True
    return WHITE, True


def clamp_dark(rgb, on, floor):
    """Nudge a dark colour toward black until it clears `floor` on `on`."""
    if contrast(rgb, on) >= floor:
        return rgb, False
    out = rgb
    for step in range(1, 101):
        out = mix(rgb, BLACK, step / 100.0)
        if contrast(out, on) >= floor:
            return out, True
    return BLACK, True


def build(img_dir):
    files = sorted(p for p in img_dir.iterdir()
                   if p.suffix.lower() == ".png" and not p.name.startswith("."))
    if not files:
        sys.exit(f"no PNGs found in {img_dir}")
    per_file = []
    pooled = {r: [] for r in ROLES}
    for p in files:
        clusters = file_clusters(p)
        per_file.append({"file": p.name, "clusters": clusters})
        for c in clusters:
            if c["role"] in pooled:
                pooled[c["role"]].append({**c, "file": p.name})

    sampled = {}
    sources = {}
    for r in ROLES:
        if not pooled[r]:
            sys.exit(f"artwork produced no sample for role {r!r} — inspect "
                     f"{img_dir} before trusting any output")
        sampled[r], sources[r] = aggregate_role(pooled[r])

    bg = sampled["background"]
    applied, clamped = {}, {}
    applied["background"], clamped["background"] = bg, False
    applied["ink"], clamped["ink"] = clamp_light(sampled["ink"], bg, AA_TEXT)
    muted_raw, cl_m = clamp_light(sampled["muted"], bg, AA_TEXT)
    applied["muted"], clamped["muted"] = muted_raw, cl_m
    faint_sampled = mix(sampled["muted"], bg, 0.45)
    applied["faint"], clamped["faint"] = clamp_light(faint_sampled, bg, AA_TEXT)
    applied["accent"], clamped["accent"] = clamp_light(sampled["accent"], bg, AA_TEXT)
    warm_sampled = sampled["warm"]
    applied["warm"], clamped["warm"] = clamp_light(warm_sampled, bg, AA_LARGE)
    # --on-accent is the dark text sitting on the accent surfaces; the darker
    # of the two accents is the binding constraint, so clamp against it.
    on_accent_sampled = scale(bg, 0.8)
    darker = min(applied["warm"], applied["accent"], key=rel_lum)
    on_accent, clamped["on-accent"] = clamp_dark(on_accent_sampled, darker, AA_TEXT)
    applied["on-accent"] = on_accent

    # Derived ramp members — every one computed from a sampled value only.
    tokens = {
        "--navy-950": to_hex(scale(bg, 0.55)),
        "--navy-900": to_hex(bg),
        "--navy-800": to_hex(mix(bg, WHITE, 0.055)),
        "--navy-700": to_hex(mix(bg, WHITE, 0.12)),
        "--bg": "var(--navy-900)",
        "--bg-lift": "var(--navy-800)",
        "--text": to_hex(applied["ink"]),
        "--muted": to_hex(applied["muted"]),
        "--faint": to_hex(applied["faint"]),
        "--sky": to_hex(applied["accent"]),
        "--sky-bright": to_hex(mix(applied["accent"], WHITE, 0.38)),
        "--amber": to_hex(applied["warm"]),
        "--amber-bright": to_hex(mix(applied["warm"], WHITE, 0.42)),
        "--on-accent": to_hex(applied["on-accent"]),
        "--focus": "var(--sky-bright)",
    }
    ramp = {}
    for r in ROLES:
        ramp[r] = {
            "sampled": to_hex(sampled[r]),
            "applied": to_hex(applied[r]),
            "clamped": clamped[r],
            "sources": [{"file": f, "share": round(s, 4)} for f, s in sources[r]],
        }
    ramp["faint"] = {
        "sampled": to_hex(faint_sampled),
        "applied": to_hex(applied["faint"]),
        "clamped": clamped["faint"],
        "sources": [{"file": f, "share": round(s, 4)} for f, s in sources["muted"]],
    }
    ramp["on-accent"] = {
        "sampled": to_hex(on_accent_sampled),
        "applied": to_hex(applied["on-accent"]),
        "clamped": clamped["on-accent"],
        "sources": [{"file": f, "share": round(s, 4)} for f, s in sources["background"]],
    }
    checks = {
        "text_on_bg": round(contrast(applied["ink"], bg), 2),
        "muted_on_bg": round(contrast(applied["muted"], bg), 2),
        "faint_on_bg": round(contrast(applied["faint"], bg), 2),
        "accent_on_bg": round(contrast(applied["accent"], bg), 2),
        "warm_on_bg": round(contrast(applied["warm"], bg), 2),
        "on_accent_on_warm": round(contrast(applied["on-accent"], applied["warm"]), 2),
        "on_accent_on_accent": round(contrast(applied["on-accent"], applied["accent"]), 2),
    }
    return {"files": per_file, "ramp": ramp, "tokens": tokens, "contrast": checks}


def print_human(data):
    print(f"Measurement table — {len(data['files'])} artworks, "
          f"top {QUANT_COLORS} dominant colours each (pixel share, role):")
    for f in data["files"]:
        print(f"\n  {f['file']}")
        for c in f["clusters"]:
            print(f"    {c['hex']}  {100*c['share']:5.1f}%  {c['role']}")
    print("\nRamp — which artwork produced which token (share of that artwork):")
    token_of = {"background": "--bg (--navy-*)", "ink": "--text",
                "muted": "--muted", "faint": "--faint", "accent": "--sky",
                "warm": "--amber", "on-accent": "--on-accent"}
    for r in ("background", "ink", "muted", "faint", "accent", "warm", "on-accent"):
        e = data["ramp"][r]
        src = " · ".join(f"{s['file']} {100*s['share']:.1f}%" for s in e["sources"][:6])
        note = "  [clamped for contrast]" if e["clamped"] else ""
        print(f"  {r:<10} {token_of[r]:<18} sampled {e['sampled']} → applied {e['applied']}{note}")
        print(f"             ← {src}")
    print("\nContrast of applied values: "
          + "  ".join(f"{k}={v}:1" for k, v in data["contrast"].items()))


def print_css(data):
    print("""  /* extracted-palette — colour values below are measured, not chosen:
     generated by tools/extract-palette.py over the illustrations in
     assets/img/ (quantize → count → aggregate).  Re-run the script after any
     art regeneration; do not hand-pick hexes.  Contrast-clamped roles report
     sampled vs applied side by side in DESIGN.md. */""")
    for k, v in data["tokens"].items():
        print(f"  {k}: {v};")


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--dir", type=Path, default=DEFAULT_IMG_DIR,
                    help="directory of generated PNGs (default: assets/img)")
    mode = ap.add_mutually_exclusive_group()
    mode.add_argument("--json", action="store_true", help="machine-readable table")
    mode.add_argument("--css", action="store_true", help=":root colour block")
    args = ap.parse_args()
    data = build(args.dir)
    if args.json:
        json.dump(data, sys.stdout, indent=2)
        print()
    elif args.css:
        print_css(data)
    else:
        print_human(data)


if __name__ == "__main__":
    main()
