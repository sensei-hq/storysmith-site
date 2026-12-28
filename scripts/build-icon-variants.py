#!/usr/bin/env python3
"""Generate forge/fire icon studies from the user's source SVGs.

Reads ../../fire.svg and ../../forge.svg (workspace root), extracts
their path geometry, and re-emits it in four compositions on the
existing StorySmith tile (brick #8C2B23, cream #FFF8F2):

  etched-book-flame.svg  closed book, flame etched into the cover
  etched-book-forge.svg  closed book, full forge etched into the cover
  centered-book-fire.svg  open book centered larger (unrotated),
                          flame badge covering bottom-right corner
  centered-book-forge.svg same, forge badge instead of flame

Etching = dark-brick incised fill with a cream highlight copy offset
2-3px below, faking an engraved groove. Light detail paths in the
forge source become cover-cream, so they read as uninked gaps.
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parents[1] / "static" / "logos" / "explore"

BRICK = "#8C2B23"
BRICK_DARK = "#6E1F18"
CREAM = "#FFF8F2"

# Bounds measured from the source path data.
FIRE_B = (90, 16, 440, 516)    # x0, y0, x1, y1
FORGE_B = (15, 20, 497, 492)


def load_paths(name):
    src = (ROOT / name).read_text()
    paths = []
    for d, attrs in re.findall(r'<path d="([^"]+)"([^/>]*)/>', src):
        fill_m = re.search(r'fill="([^"]+)"', attrs)
        fill = fill_m.group(1) if fill_m else "black"
        rule = "evenodd" if "evenodd" in attrs else "nonzero"
        paths.append((d, fill, rule))
    return paths


def is_light(fill):
    f = fill.lower()
    if f in ("white", "#ffffff", "#fefefd"):
        return True
    if f.startswith("#") and len(f) == 7:
        r, g, b = (int(f[i:i + 2], 16) for i in (1, 3, 5))
        return r > 230 and g > 230 and b > 230
    return False


def emit(paths, dark, light, dark_only=False):
    out = []
    for d, fill, rule in paths:
        light_path = is_light(fill)
        if dark_only and light_path:
            continue
        color = light if light_path else dark
        rule_attr = ' fill-rule="evenodd" clip-rule="evenodd"' if rule == "evenodd" else ""
        out.append(f'<path d="{d}" fill="{color}"{rule_attr}/>')
    return "".join(out)


def place(bounds, cx, cy, target_w=None, target_h=None):
    x0, y0, x1, y1 = bounds
    w, h = x1 - x0, y1 - y0
    s = target_w / w if target_w else target_h / h
    tx = cx - (x0 + x1) / 2 * s
    ty = cy - (y0 + y1) / 2 * s
    return f"translate({tx:.1f} {ty:.1f}) scale({s:.4f})"


def tile(title):
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" '
        f'aria-labelledby="title"><title id="title">{title}</title>'
        f'<rect width="512" height="512" rx="112" fill="{BRICK}"/>'
    )


def closed_book():
    return (
        f'<path d="M118 118 H366 a28 28 0 0 1 28 28 V386 a28 28 0 0 1 -28 28 H118 Z" '
        f'fill="{CREAM}" stroke="{BRICK}" stroke-width="10" stroke-linejoin="round"/>'
        f'<path d="M156 118 V414" stroke="{BRICK}" stroke-width="9" opacity="0.65"/>'
        f'<path d="M364 188 H384 M364 218 H384 M364 330 H384" stroke="{BRICK}" '
        f'stroke-width="8" opacity="0.4" stroke-linecap="round"/>'
    )


def open_book_centered():
    book = (
        f'<path d="M96 344 C152 318 208 320 256 348 C304 320 360 318 416 344 L416 436 '
        f'C360 410 304 412 256 440 C208 412 152 410 96 436 Z" fill="{CREAM}"/>'
        f'<path d="M256 348 L256 440" stroke="{BRICK}" stroke-width="10" opacity="0.45"/>'
        f'<g stroke="{BRICK}" stroke-width="10" stroke-linecap="round" opacity="0.45" fill="none">'
        '<path d="M140 368 C178 355 212 356 236 368"/>'
        '<path d="M140 396 C178 383 212 384 236 396"/>'
        '<path d="M276 368 C300 356 334 355 372 368"/>'
        '<path d="M276 396 C300 384 334 383 372 396"/></g>'
    )
    return (
        '<g transform="translate(256 264) scale(1.22) translate(-256 -379)">'
        f"{book}</g>"
    )


def etched(paths, bounds, cx, cy, target_h, title_lines=False):
    # Embossed print on cream: a dark-brick copy offset 4px down peeks
    # out along the lower edge of the brick main shape — the incised
    # groove shadow. Interior light paths stay cover-cream (uninked).
    tr = place(bounds, cx, cy, target_h=target_h)
    underlay = f'<g transform="translate(0 4)">{emit(paths, BRICK_DARK, BRICK_DARK, dark_only=True)}</g>'
    main = emit(paths, BRICK, CREAM)
    return f'<g transform="{tr}">{underlay}{main}</g>'


def badge(paths, bounds, title):
    cx, cy, r = 404, 404, 88
    tr = place(bounds, cx, cy, target_w=132 if bounds is FORGE_B else None,
               target_h=None if bounds is FORGE_B else 124)
    return (
        f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{CREAM}" stroke="{BRICK}" stroke-width="9"/>'
        f'<g transform="{tr}">{emit(paths, BRICK, CREAM)}</g>'
    )


SUITE_APPS = [
    "apple",
    "book-import",
    "booksmith",
    "image-import",
    "magpie",
    "promo",
    "story",
    "telly",
    "web",
]


def suite_variant(app, fire_paths):
    """Existing app mark minus anvil/tile, object centered larger
    (unrotated), flame badge covering bottom-right corner — the
    chosen badged-fire direction applied across the suite. Live
    logos are untouched; candidates land in explore/suite/."""
    src = (ROOT / "storysmith-site" / "static" / "logos" / f"{app}.svg").read_text()
    body = re.search(r"<rect width=\"512\".*?/>\s*(.*)</svg>", src, re.S).group(1)
    body = re.sub(r"<title.*?</title>", "", body, flags=re.S)
    body = re.sub(r"<!--.*?-->", "", body, flags=re.S)
    body = re.sub(r'<path d="M116 [^"]*"[^>]*/>', "", body)          # anvil
    body = re.sub(r"<!--.*?-->", "", body, flags=re.S)
    body = re.sub(r'<rect x="356"[^>]*/>', "", body)                  # hardy hole
    body = body.strip()
    badge_svg = badge(fire_paths, FIRE_B, "flame")
    return (
        tile(f"{app} study — object slanted, flame badge")
        + f'<g transform="translate(256 258) scale(1.15) translate(-256 -230)">{body}</g>'
        + badge_svg
        + "</svg>"
    )


def main():
    fire = load_paths("fire.svg")
    forge = load_paths("forge.svg")
    OUT.mkdir(parents=True, exist_ok=True)

    variants = {
        "etched-book-flame.svg": (
            tile("StorySmith study — flame etched on a closed book")
            + closed_book()
            + etched(fire, FIRE_B, 262, 270, 106)
            + "</svg>"
        ),
        "etched-book-forge.svg": (
            tile("StorySmith study — forge etched on a closed book")
            + closed_book()
            + etched(forge, FORGE_B, 262, 274, 116)
            + "</svg>"
        ),
        "centered-book-fire.svg": (
            tile("StorySmith study — centered book, flame badge")
            + open_book_centered()
            + badge(fire, FIRE_B, "flame")
            + "</svg>"
        ),
        "centered-book-forge.svg": (
            tile("StorySmith study — centered book, forge badge")
            + open_book_centered()
            + badge(forge, FORGE_B, "forge")
            + "</svg>"
        ),
    }
    for name, svg in variants.items():
        (OUT / name).write_text(svg)
        print("wrote", OUT / name)
    suite_dir = OUT / "suite"
    suite_dir.mkdir(parents=True, exist_ok=True)
    (suite_dir / "storysmith.svg").write_text(variants["centered-book-fire.svg"])
    print("wrote", suite_dir / "storysmith.svg")
    for app in SUITE_APPS:
        (suite_dir / f"{app}.svg").write_text(suite_variant(app, fire))
        print("wrote", suite_dir / f"{app}.svg")
    return 0


if __name__ == "__main__":
    sys.exit(main())
