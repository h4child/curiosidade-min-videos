"""Visuais comuns dos vídeos 080 (caminhão de mineração) e 081 (motor do navio de cruzeiro)."""
import math
from eng_lib import *  # noqa: F401,F403

DARK = (30, 34, 48)
YEL = (245, 190, 40)
HOT = (255, 90, 50)


def hook_scene(lines, key, path, colors=None, start=0.0, zoom=True):
    """Gancho: vídeo real em tela cheia e letras GRANDES no 1º quadro (sem cartão de título)."""
    colors = colors or [WHITE, YELLOW, WHITE]

    def scene(img, draw, t, dur):
        fr = video_frame(key, path, start=start)
        img.paste(fr, (0, 0))
        darken_for_text(img, 90)
        vignette_bar(img, 300, 300 + 190 * len(lines) + 30, 120)
        pop = ease_out_cubic(clamp01(t / 0.25))
        for i, ln in enumerate(lines):
            size = 150 if len(ln) <= 9 else (120 if len(ln) <= 12 else 96)
            text_with_shadow(draw, (W / 2, 400 + i * 190), ln, font(size * (0.85 + 0.15 * pop)),
                             colors[i % len(colors)], stroke=(9, BLACK))
    return scene


def scene_wrap(tag, color, l1, l2, visual):
    return make_scene(tag, color, l1, l2, visual)


def gear(draw, cx, cy, r, ang, color=STEEL, teeth=10):
    pts = []
    for i in range(teeth * 2):
        a = ang + math.pi * i / teeth
        rr = r if i % 2 == 0 else r * 0.82
        for da in (0, math.pi / teeth * 0.5):
            pts.append((cx + rr * math.cos(a + da), cy + rr * math.sin(a + da)))
    draw.polygon(pts, fill=color, outline=WHITE)
    draw.ellipse([cx - r * 0.35, cy - r * 0.35, cx + r * 0.35, cy + r * 0.35], fill=DARK, outline=WHITE, width=3)


def wheel(draw, cx, cy, r, ang):
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(25, 25, 28), outline=WHITE, width=4)
    r2 = r * 0.55
    draw.ellipse([cx - r2, cy - r2, cx + r2, cy + r2], fill=(150, 150, 150), outline=WHITE, width=3)
    for k in range(6):
        a = ang + k * math.pi / 3
        draw.line([cx, cy, cx + r2 * math.cos(a), cy + r2 * math.sin(a)], fill=(70, 70, 70), width=5)


def truck(draw, x, y, s=1.0, tilt=0.0, ang=0.0, glow=0.0):
    """Caminhão de mineração visto de lado, x,y = centro do eixo traseiro no chão. Cabine à esquerda."""
    R = 110 * s
    # chassi
    draw.rectangle([x - 380 * s, y - 150 * s, x + 120 * s, y - 100 * s], fill=(70, 70, 80), outline=WHITE, width=3)
    # caçamba
    bx0, bx1 = x - 250 * s, x + 170 * s
    pivot = (bx1, y - 160 * s)
    pts = [(bx0 - 40 * s, y - 175 * s), (bx0 + 40 * s, y - 300 * s), (bx1, y - 320 * s), (bx1 + 20 * s, y - 165 * s)]
    ca, sa = math.cos(-tilt), math.sin(-tilt)
    pts = [(pivot[0] + (px - pivot[0]) * ca - (py - pivot[1]) * sa,
            pivot[1] + (px - pivot[0]) * sa + (py - pivot[1]) * ca) for px, py in pts]
    draw.polygon(pts, fill=YEL, outline=WHITE)
    # cabine e motor
    draw.polygon([(x - 400 * s, y - 150 * s), (x - 400 * s, y - 290 * s), (x - 300 * s, y - 290 * s),
                  (x - 280 * s, y - 150 * s)], fill=YEL, outline=WHITE)
    draw.rectangle([x - 385 * s, y - 275 * s, x - 320 * s, y - 225 * s], fill=SKY, outline=WHITE, width=2)
    # grade de resistores no teto
    if glow >= 0:
        c = lerp_color((90, 90, 100), HOT, clamp01(glow))
        draw.rectangle([x - 290 * s, y - 305 * s, x - 215 * s, y - 285 * s], fill=c, outline=WHITE, width=2)
    wheel(draw, x - 290 * s, y - R * 0.0 - 4 * s, R, ang)
    wheel(draw, x + 40 * s, y - R * 0.0 - 4 * s, R, ang)
    draw.line([x - 600 * s, y + R - 4 * s, x + 400 * s, y + R - 4 * s], fill=(120, 100, 80), width=6)


def person(draw, x, y_ground, h, color=WHITE):
    hd = h * 0.13
    draw.ellipse([x - hd, y_ground - h, x + hd, y_ground - h + 2 * hd], fill=color)
    draw.line([x, y_ground - h + 2 * hd, x, y_ground - h * 0.4], fill=color, width=max(4, int(h * 0.05)))
    draw.line([x, y_ground - h * 0.4, x - h * 0.12, y_ground], fill=color, width=max(4, int(h * 0.05)))
    draw.line([x, y_ground - h * 0.4, x + h * 0.12, y_ground], fill=color, width=max(4, int(h * 0.05)))
    draw.line([x - h * 0.18, y_ground - h * 0.62, x + h * 0.18, y_ground - h * 0.62], fill=color, width=max(4, int(h * 0.05)))


def flow_dots(draw, pts, t, color=YELLOW, n=7, r=10, speed=0.5):
    """Pontinhos de energia correndo por uma polilinha."""
    segs, total = [], 0.0
    for a, b in zip(pts[:-1], pts[1:]):
        d = math.dist(a, b)
        segs.append((a, b, d))
        total += d
    for i in range(n):
        pos = ((t * speed + i / n) % 1.0) * total
        for a, b, d in segs:
            if pos <= d:
                f = pos / d
                x, y = a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f
                draw.ellipse([x - r, y - r, x + r, y + r], fill=color, outline=WHITE, width=2)
                break
            pos -= d


def box(draw, x0, y0, x1, y1, text, fill, size=30):
    draw.rounded_rectangle([x0, y0, x1, y1], radius=22, fill=fill, outline=WHITE, width=4)
    draw.text(((x0 + x1) / 2, (y0 + y1) / 2), text, font=font(size), fill=WHITE, anchor="mm")


def piston_bank(draw, x, y, n, t, angle, color=STEEL, w=64, h=150, gap=10):
    """Banco de cilindros inclinado com pistões subindo e descendo."""
    for i in range(n):
        cx = x + i * (w + gap)
        ph = 0.5 + 0.5 * math.sin(t * 9 + i * 1.3)
        draw.rounded_rectangle([cx, y, cx + w, y + h], radius=8, fill=(55, 60, 75), outline=WHITE, width=3)
        py = y + 12 + (h - 70) * ph
        draw.rectangle([cx + 8, py, cx + w - 8, py + 38], fill=color, outline=WHITE, width=2)
        draw.line([cx + w / 2, py + 38, cx + w / 2, y + h + 30], fill=WHITE, width=6)
        if ph < 0.15:
            draw.ellipse([cx + 10, y + 2, cx + w - 10, y + 40], fill=lerp_color(HOT, YELLOW, 0.4))


def lightning(draw, x, y, s=1.0, color=YELLOW):
    pts = [(0, -60), (-30, 5), (-5, 5), (-20, 60), (30, -10), (5, -10), (25, -60)]
    draw.polygon([(x + px * s, y + py * s) for px, py in pts], fill=color, outline=WHITE)
