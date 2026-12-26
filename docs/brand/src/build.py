"""Rebuild every Skemify logo file. Run: python docs/brand/src/build.py (needs fonttools, brotli, pillow, Chrome)."""
from pathlib import Path

from draw import outline, png, svg

HERE = Path(__file__).resolve().parent
BRAND, ROOT = HERE.parent, HERE.parents[2]
PUBLIC = ROOT / "public"
FONT = ROOT / "node_modules/@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2"

INK, GREEN, DARK, PINK, WHITE = "#12281C", "#2FC177", "#159A57", "#FFD0E0", "#FFFFFF"

# 96 unit grid. The S never leaves the certificate and the folder, so it stays whole on any ground.
BACK = "M4 40c0-5 3-8 8-8h72c5 0 8 3 8 8v40H4z"
CERT = "M18 10c0-4 2-6 6-6h48c4 0 6 2 6 6v50H18z"
FRONT = "M4 56c0-5 3-7 7-7h74c4 0 7 2 7 7v28c0 5-3 8-8 8H12c-5 0-8-3-8-8z"
S_PATH = "M65 25c-3-7-9-10-17-10-10 0-17 5-17 14 0 10 8 13 17 16.500S65 53 65 63.500C65 73 58 79 48 79c-9 0-15-4-18-11"
S_WIDTH = 12

# 24 px and below: no back flap, thicker S, less margin.
SMALL_CERT = "M12 6c0-4 2-6 6-6h60c4 0 6 2 6 6v54H12z"
SMALL_FRONT = "M0 52c0-5 3-7 7-7h82c4 0 7 2 7 7v34c0 6-4 10-10 10H10C4 96 0 92 0 86z"
SMALL_S = "M68 26c-3-8-10-12-20-12-11 0-19 6-19 16 0 11 9 14.500 19 17.500s20 7 20 18.500C68 76 60 82 48 82c-10 0-17-4-20-12"


def stroke(d, colour, width):
    return f'<path d="{d}" fill="none" stroke="{colour}" stroke-width="{width}"/>'


def mark(small=False, mono=None, uid="m"):
    if mono:
        # one colour: the S is cut out of the paper and the folder, a gap keeps the two apart
        return (f'<mask id="{uid}"><path d="M0 0H96V96H0z" fill="#fff"/>{stroke(S_PATH, "#000", S_WIDTH)}</mask>'
                f'<g mask="url(#{uid})" fill="{mono}"><path d="M18 10c0-4 2-6 6-6h48c4 0 6 2 6 6v35H18z"/>'
                f'<path d="M4 40c0-5 3-8 8-8h2v13H4zM82 32h2c5 0 8 3 8 8v5H82z"/><path d="{FRONT}"/></g>')
    if small:
        return f'<path d="{SMALL_CERT}" fill="{PINK}"/><path d="{SMALL_FRONT}" fill="{GREEN}"/>{stroke(SMALL_S, INK, 15)}'
    return f'<path d="{BACK}" fill="{DARK}"/><path d="{CERT}" fill="{PINK}"/><path d="{FRONT}" fill="{GREEN}"/>{stroke(S_PATH, INK, S_WIDTH)}'


def lockup(colour):
    d, width = outline(FONT, {"wght": 800}, "Skemify", 70, -0.01)
    return svg(114 + width + 4, 96, f'<g>{mark()}</g><path transform="translate(110 72)" d="{d}" fill="{colour}"/>', "Skemify")


def icon():
    return svg(512, 512, f'<rect width="512" height="512" fill="{WHITE}"/><g transform="translate(76 76) scale(3.75)">{mark()}</g>', "Skemify")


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
    write("index.html", page(mark, stroke, S_PATH))
    print("ok")


if __name__ == "__main__":
    main()
