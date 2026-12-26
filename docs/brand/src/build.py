"""Rebuild every Skemify logo file. Run: python docs/brand/src/build.py (needs fonttools, brotli, pillow, Chrome)."""
import re
from pathlib import Path

from draw import outline, png, svg

HERE = Path(__file__).resolve().parent
BRAND, ROOT = HERE.parent, HERE.parents[2]
PUBLIC = ROOT / "public"
FONT = ROOT / "node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2"

CARBON, YELLOW, PINK, BLUE, WHITE = "#1C1F4A", "#FFDD55", "#F7A9BE", "#9CC9EE", "#FFFFFF"

# 96 unit grid, point symmetric around (48, 48). Each bar of the S sits on its own sheet, and the S never leaves the paper,
# so it stays whole on dark grounds.
SHEETS = [("M28 44H90V91H28Z", BLUE), ("M12 24H84V62H12Z", PINK), ("M6 5H68V34H6Z", YELLOW)]
S_PATH = "M61 19.5H26V48H70V76.5H35"
S_WIDTH = 12
SMALL_SHEETS = [("M26 44H94V95H26Z", BLUE), ("M8 22H88V63H8Z", PINK), ("M2 1H70V33H2Z", YELLOW)]
SMALL_S = "M62 17H24V48H72V79H34"


def mark(small=False, ink=CARBON, mono=None):
    sheets, s, w = (SMALL_SHEETS, SMALL_S, 15) if small else (SHEETS, S_PATH, S_WIDTH)
    if mono:
        # one colour: the sheets become outlines, the S stays solid
        lines = "".join(f'<path d="{d}" fill="none" stroke="{mono}" stroke-width="2.5"/>' for d in
                        ("M6 5H68V34H6Z", "M68 24H84V62H12V34", "M84 44H90V91H28V62"))
        return lines + f'<path d="{s}" fill="none" stroke="{mono}" stroke-width="{w}"/>'
    return "".join(f'<path d="{d}" fill="{c}"/>' for d, c in sheets) + f'<path d="{s}" fill="none" stroke="{ink}" stroke-width="{w}"/>'


def lockup(text_color):
    d, width = outline(FONT, {"wght": 800, "wdth": 108}, "Skemify", 66, -0.02)
    return svg(112 + width + 4, 96, f'<g>{mark()}</g><path transform="translate(108 71)" d="{d}" fill="{text_color}"/>', "Skemify")


def icon():
    return svg(512, 512, f'<rect width="512" height="512" fill="{CARBON}"/><g transform="translate(76 76) scale(3.75)">{mark()}</g>', "Skemify")


def write(name, text, folder=BRAND):
    (folder / name).write_text(text, encoding="utf8", newline="\n")


def main():
    write("mark.svg", svg(96, 96, mark(), "Skemify"))
    write("mark-mono.svg", svg(96, 96, mark(mono=CARBON), "Skemify"))
    write("mark-mono-white.svg", svg(96, 96, mark(mono=WHITE), "Skemify"))
    write("lockup.svg", lockup(CARBON))
    write("lockup-dark.svg", lockup(WHITE))
    write("icon.svg", icon())
    write("favicon.svg", svg(96, 96, mark(small=True), "Skemify"), PUBLIC)
    png(PUBLIC / "favicon.svg", PUBLIC / "favicon.png", 64, 64)
    png(BRAND / "icon.svg", PUBLIC / "app-icon.png", 512, 512)
    png(BRAND / "mark.svg", ROOT / "docs/logo.png", 480, 480)
    from page import page
    html = page(mark)
    write("index.html", re.sub(r"\n\s+\n", "\n\n", html))
    print("ok")


if __name__ == "__main__":
    main()
