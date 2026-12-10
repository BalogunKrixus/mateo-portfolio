"""
Build the web font used by the portfolio from the Jolibri sources
(the source files still use the working name "Sample Sans").

Jolibri v1.000 covers basic Latin only, so this script adds the Spanish
characters the site needs as composites of existing glyphs, without touching
the real font sources:

  á é í ó ú ü ñ  Á É Í Ó Ú Ü Ñ  ¡ ¿

The acute is the font's own grave accent, mirrored; the tilde is a smaller
copy of the ~; the dieresis is two small periods; ¡ and ¿ are ! and ? turned
upside down. Once Jolibri ships real accents, delete this patch and
build straight from the font repo.

Usage (from the portfolio repo root):
  pip install ufo2ft ufoLib2 fontTools brotli
  python tools/build-webfont.py path/to/samplesans/sources/SampleSans-Regular.ufo
"""
import sys
import ufoLib2
from ufo2ft import compileTTF
from fontTools.pens.boundsPen import BoundsPen

src = sys.argv[1] if len(sys.argv) > 1 else "../samplesans/sources/SampleSans-Regular.ufo"
font = ufoLib2.Font.open(src)


def bounds(name):
    pen = BoundsPen(font)
    font[name].draw(pen)
    return pen.bounds


def new_glyph(name, width, unicode=None):
    g = font.newGlyph(name)
    g.width = width
    if unicode:
        g.unicodes = [unicode]
    return g


# Marks ---------------------------------------------------------------
gx0, gy0, gx1, gy1 = bounds("grave")
acute = new_glyph("acute", font["grave"].width)
acute.components.append(ufoLib2.objects.Component("grave", transformation=(-1, 0, 0, 1, font["grave"].width, 0)))

tilde = new_glyph("tilde", 330)
s = 0.62
tx0, ty0, tx1, ty1 = bounds("asciitilde")
tilde.components.append(ufoLib2.objects.Component(
    "asciitilde", transformation=(s, 0, 0, s, -tx0 * s + 20, 600 - ty0 * s)))

dieresis = new_glyph("dieresis", 300)
d = 0.72
px0, py0, px1, py1 = bounds("period")
for x in (10, 150):
    dieresis.components.append(ufoLib2.objects.Component(
        "period", transformation=(d, 0, 0, d, x - px0 * d, 590 - py0 * d)))

# Dotless i: the i without its dot (the contour that starts highest)
dotless = new_glyph("dotlessi", font["i"].width)
contours = sorted(font["i"].contours, key=lambda c: min(p.y for p in c.points))
for c in contours[:1]:
    dotless.contours.append(c.copy() if hasattr(c, "copy") else c)


def compose(name, base, mark, unicode, lift=0, scale=1.0, nudge=18):
    bx0, by0, bx1, by1 = bounds(base)
    mx0, my0, mx1, my1 = bounds(mark)
    g = new_glyph(name, font[base].width, unicode)
    g.components.append(ufoLib2.objects.Component(base))
    # centre the mark over the letter, nudged right to follow the lean
    mcx = (mx0 + mx1) / 2 * scale
    dx = (bx0 + bx1) / 2 - mcx + nudge
    top = max(by1, 540)
    dy = top + 40 + lift - my0 * scale
    g.components.append(ufoLib2.objects.Component(mark, transformation=(scale, 0, 0, scale, dx, dy)))


lower = {"a": "a", "e": "e", "i": "dotlessi", "o": "o", "u": "u"}
codes = {"a": 0xE1, "e": 0xE9, "i": 0xED, "o": 0xF3, "u": 0xFA}
for k, base in lower.items():
    compose(k + "acute", base, "acute", codes[k])
compose("ntilde", "n", "tilde", 0xF1, lift=-20)
compose("udieresis", "u", "dieresis", 0xFC, lift=-10)

caps = {"A": 0xC1, "E": 0xC9, "I": 0xCD, "O": 0xD3, "U": 0xDA}
for k, code in caps.items():
    compose(k + "acute", k, "acute", code, lift=-5, scale=0.8)
compose("Ntilde", "N", "tilde", 0xD1, lift=-15, scale=0.85)
compose("Udieresis", "U", "dieresis", 0xDC, lift=-10, scale=0.85)


def turn(name, base, unicode, rise=540):
    g = new_glyph(name, font[base].width, unicode)
    g.components.append(ufoLib2.objects.Component(
        base, transformation=(-1, 0, 0, -1, font[base].width, rise)))


turn("exclamdown", "exclam", 0xA1)
turn("questiondown", "question", 0xBF)

# Rename the web family so it never clashes with an installed Jolibri
font.info.familyName = "Jolibri Web"
font.info.styleMapFamilyName = "Jolibri Web"
font.info.openTypeNamePreferredFamilyName = None
font.info.openTypeNamePreferredSubfamilyName = None
font.info.openTypeNameCompatibleFullName = None
font.info.postscriptFullName = "Jolibri Web Regular"
font.info.styleName = "Regular"
font.info.postscriptFontName = "JolibriWeb-Regular"

ttf = compileTTF(font, removeOverlaps=True)
ttf.save("fonts/JolibriWeb-Regular.ttf")
ttf.flavor = "woff2"
ttf.save("fonts/JolibriWeb-Regular.woff2")
print("built fonts/JolibriWeb-Regular.woff2 with", len(ttf.getGlyphOrder()), "glyphs")
