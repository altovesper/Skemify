"""Shared helpers: outline a word from a variable font, and export SVG to PNG through Chrome."""
import os
import subprocess
import tempfile
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

CHROME = os.environ.get("CHROME", "C:/Program Files/Google/Chrome/Application/chrome.exe")


def outline(font_path, axes, text, size, tracking=0.0):
    """Return (path data, advance width) with the baseline at y=0."""
    font = instantiateVariableFont(TTFont(font_path), axes)
    glyphs, cmap = font.getGlyphSet(), font.getBestCmap()
    scale = size / font["head"].unitsPerEm
    x, parts = 0.0, []
    for ch in text:
        name = cmap[ord(ch)]
        pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
        glyphs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, x, 0)))
        parts.append(pen.getCommands())
        x += glyphs[name].width * scale + tracking * size
    return "".join(parts), x - tracking * size


def svg(w, h, body, title):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:g} {h:g}" role="img" aria-label="{title}">{body}</svg>\n'


def png(svg_file, out, w, h):
    with tempfile.TemporaryDirectory() as tmp:
        page = Path(tmp) / "p.html"
        page.write_text(f'<style>*{{margin:0}}svg{{display:block;width:{w}px;height:{h}px}}</style>' + Path(svg_file).read_text(encoding="utf8"), encoding="utf8")
        subprocess.run([CHROME, "--headless", "--disable-gpu", "--hide-scrollbars", "--default-background-color=00000000",
                        f"--user-data-dir={tmp}/profile", f"--window-size={max(w, 500)},{max(h, 500)}", f"--screenshot={tmp}/shot.png", page.as_uri()],
                       check=True, capture_output=True, timeout=60)
        from PIL import Image
        Image.open(f"{tmp}/shot.png").crop((0, 0, w, h)).save(out, optimize=True)
