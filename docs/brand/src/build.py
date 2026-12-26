"""Rebuild every Skemify logo file. Run: python docs/brand/src/build.py (needs fonttools, brotli, pillow, Chrome)."""
from pathlib import Path

from draw import outline, png, svg

HERE = Path(__file__).resolve().parent
BRAND, ROOT = HERE.parent, HERE.parents[2]
PUBLIC = ROOT / "public"
FONT = ROOT / "node_modules/@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2"

INK, GREEN, PINK, ROSE, WHITE = "#12281C", "#2FC177", "#FF94BD", "#E85F95", "#FFFFFF"

# 96 unit grid. Three bars of 24 and two slots of 8 make the S. Both halves are the same hook turned 180 degrees:
# the upper one is a certificate with a folded corner, the lower one a folder with its tab.
CERT = "M70 4H38a28 28 0 0 0 0 56h12L62 36H38a4 4 0 0 1 0-8h40a8 8 0 0 0 8-8z"
FOLD = "M70 4l16 16H76a6 6 0 0 1-6-6z"
FOLDER = "M10 70a6 6 0 0 1 6-6h12c3 0 4 1 6 4h24a4 4 0 0 0 0-8H40l12-24h6a28 28 0 0 1 0 56H18a8 8 0 0 1-8-8z"

# 24 px and below: slots grow to 11, the folded corner and the tab go.
SMALL_CERT = "M78 4H37.5a27.5 27.5 0 0 0 0 55H50l11-22H37.5a5.5 5.5 0 0 1 0-11H78a8 8 0 0 0 8-8v-6a8 8 0 0 0-8-8z"
SMALL_FOLDER = "M18 92h40.5a27.5 27.5 0 0 0 0-55H52L41 59h17.5a5.5 5.5 0 0 1 0 11H18a8 8 0 0 0-8 8v6a8 8 0 0 0 8 8z"

# one colour: a gap keeps the two halves apart, the folded corner becomes a cut
MONO_CERT = "M70 4H38a28 28 0 0 0 0 56h8L58 36H38a4 4 0 0 1 0-8h40a8 8 0 0 0 8-8z"


def mark(small=False, mono=None):
    if mono:
        return f'<path d="{MONO_CERT}" fill="{mono}"/><path d="{FOLDER}" fill="{mono}"/>'
    if small:
        return f'<path d="{SMALL_CERT}" fill="{PINK}"/><path d="{SMALL_FOLDER}" fill="{GREEN}"/>'
    return f'<path d="{CERT}" fill="{PINK}"/><path d="{FOLD}" fill="{ROSE}"/><path d="{FOLDER}" fill="{GREEN}"/>'


def lockup(colour):
    d, width = outline(FONT, {"wght": 800}, "Skemify", 70, -0.01)
    return svg(108 + width + 4, 96, f'<g>{mark()}</g><path transform="translate(104 72)" d="{d}" fill="{colour}"/>', "Skemify")


def icon():
    return svg(512, 512, f'<rect width="512" height="512" fill="{INK}"/><g transform="translate(83 83) scale(3.6)">{mark()}</g>', "Skemify")


def write(name, text, folder=BRAND):
    (folder / name).write_text(text, encoding="utf8", newline="\n")


def main():
    from page import page
    write("mark.svg", svg(96, 96, mark(), "Skemify"))
    write("mark-mono.svg", svg(96, 96, mark(mono=INK), "Skemify"))
    write("mark-mono-white.svg", svg(96, 96, mark(mono=WHITE), "Skemify"))
    write("lockup.svg", lockup(INK))
    write("lockup-dark.svg", lockup(WHITE))
    write("icon.svg", icon())
    write("favicon.svg", svg(96, 96, mark(small=True), "Skemify"), PUBLIC)
    png(PUBLIC / "favicon.svg", PUBLIC / "favicon.png", 64, 64)
    png(BRAND / "icon.svg", PUBLIC / "app-icon.png", 512, 512)
    png(BRAND / "mark.svg", ROOT / "docs/logo.png", 480, 480)
    write("index.html", page(mark, CERT, FOLD, FOLDER))
    print("ok")


if __name__ == "__main__":
    main()
