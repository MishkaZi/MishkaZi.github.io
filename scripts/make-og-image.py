#!/usr/bin/env python3
"""
Generate public/og-image.png (1200x630) - the social preview card.

Redraws the site's own world at poster scale: the --bg ground, the ambient
blue->violet wash from index.css, the Prompt M chip from Logo.tsx, the hero
headline, and the capability strip. Run only when the branding or hero copy
changes; the PNG is committed so the build stays dependency-free.

  python3 scripts/make-og-image.py
"""
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
SS = 2  # supersample factor, downscaled at the end for clean edges

BG = (13, 17, 23)
TEXT = (233, 237, 243)
MUTED = (139, 149, 163)
LINE = (36, 44, 55)
BLUE = (91, 140, 255)
VIOLET = (143, 107, 255)
LIVE = (63, 185, 80)
CHIP_BG = (16, 22, 31)

FONT_DIR = "/usr/share/fonts/truetype/liberation"
BOLD = f"{FONT_DIR}/LiberationSans-Bold.ttf"
REG = f"{FONT_DIR}/LiberationSans-Regular.ttf"
MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"


def lerp(a, b, t):
    return tuple(round(x + (y - x) * t) for x, y in zip(a, b))


def gradient_text(img, xy, text, font, c0, c1):
    """Draw text filled with a horizontal c0 -> c1 gradient."""
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).text(xy, text, font=font, fill=255)
    bbox = mask.getbbox()
    if not bbox:
        return
    grad = Image.new("RGB", img.size, c0)
    gd = ImageDraw.Draw(grad)
    x0, x1 = bbox[0], bbox[2]
    for x in range(x0, x1):
        gd.line([(x, 0), (x, img.size[1])], fill=lerp(c0, c1, (x - x0) / max(1, x1 - x0)))
    img.paste(grad, (0, 0), mask)


def ambient_wash(img):
    """The soft blue/violet glow index.css paints behind the top of the page."""
    w, h = img.size
    glow = Image.new("RGB", img.size, BG)
    gd = ImageDraw.Draw(glow)
    cx, cy, r = w * 0.30, -h * 0.10, h * 1.25
    for i in range(int(r), 0, -6):
        t = 1 - i / r
        gd.ellipse([cx - i, cy - i * 0.75, cx + i, cy + i * 0.75], fill=lerp(BG, (28, 40, 78), t * 0.55))
    img.paste(Image.blend(img, glow, 0.85), (0, 0))


def prompt_m(draw, x, y, size):
    """The Prompt M mark from src/components/Logo.tsx, scaled from its 32px grid."""
    u = size / 32

    def p(px, py):
        return (x + px * u, y + py * u)

    # keyline: a gradient-filled rounded rect with the chip ground punched back
    # into it, leaving a 1.8u ring - the SVG's stroke="url(#mzMark)".
    w = round(30.2 * u)
    ring = Image.new("RGB", (w, w), CHIP_BG)
    rd = ImageDraw.Draw(ring)
    for i in range(w):
        rd.line([(i, 0), (0, i)], fill=lerp(BLUE, VIOLET, i / (2 * w)))
        rd.line([(w, i), (i, w)], fill=lerp(BLUE, VIOLET, (w + i) / (2 * w)))
    mask = Image.new("L", (w, w), 0)
    md = ImageDraw.Draw(mask)
    md.rounded_rectangle([0, 0, w - 1, w - 1], radius=8 * u, fill=255)
    md.rounded_rectangle([1.8 * u, 1.8 * u, w - 1 - 1.8 * u, w - 1 - 1.8 * u], radius=7 * u, fill=0)
    chip = Image.new("L", (w, w), 0)
    ImageDraw.Draw(chip).rounded_rectangle([0, 0, w - 1, w - 1], radius=8 * u, fill=255)
    draw._image.paste(CHIP_BG, (round(x + 0.9 * u), round(y + 0.9 * u)), chip)
    draw._image.paste(ring, (round(x + 0.9 * u), round(y + 0.9 * u)), mask)

    m = [p(6.5, 22.5), p(6.5, 9.5), p(13, 16), p(19.5, 9.5), p(19.5, 22.5)]
    for i in range(len(m) - 1):
        col = lerp(BLUE, VIOLET, (i + 0.5) / (len(m) - 1))
        draw.line([m[i], m[i + 1]], fill=col, width=max(1, round(3.2 * u)), joint="curve")
    draw.rounded_rectangle([p(23, 16.3), p(27.2, 22.5)], radius=0.9 * u, fill=LIVE)


def main():
    img = Image.new("RGB", (W * SS, H * SS), BG)
    ambient_wash(img)
    d = ImageDraw.Draw(img)

    f_head = ImageFont.truetype(BOLD, 72 * SS)
    f_name = ImageFont.truetype(BOLD, 30 * SS)
    f_role = ImageFont.truetype(REG, 26 * SS)
    f_mono = ImageFont.truetype(MONO, 22 * SS)

    pad = 80 * SS

    # header: mark + wordmark
    prompt_m(d, pad, 64 * SS, 64 * SS)
    d.text((pad + 84 * SS, 74 * SS), "Michael Zinoviev", font=f_name, fill=TEXT)
    d.text((pad + 84 * SS, 111 * SS), "Full-Stack Developer", font=f_role, fill=MUTED)

    # headline - the site's h1, split so the payoff carries the gradient
    d.text((pad, 236 * SS), "I turn complex problems", font=f_head, fill=TEXT)
    gradient_text(img, (pad, 322 * SS), "into working solutions.", f_head, BLUE, VIOLET)

    # capability strip
    d.line([(pad, 470 * SS), (W * SS - pad, 470 * SS)], fill=LINE, width=1 * SS)
    chips = ["algorithms", "automation", "APIs", "AI systems", "WordPress"]
    x = pad
    for i, c in enumerate(chips):
        if i:
            d.text((x, 508 * SS), "/", font=f_mono, fill=(60, 70, 85))
            x += d.textlength("/", font=f_mono) + 22 * SS
        d.text((x, 508 * SS), c, font=f_mono, fill=MUTED)
        x += d.textlength(c, font=f_mono) + 22 * SS

    d.text((pad, 548 * SS), "mikezino.com", font=f_mono, fill=BLUE)

    img.resize((W, H), Image.LANCZOS).save("public/og-image.png", optimize=True)
    print("wrote public/og-image.png")


if __name__ == "__main__":
    main()
