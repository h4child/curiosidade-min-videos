"""Construtores genéricos para vídeos longos (explicação detalhada), usados em 080 e 081."""
import math
from vlib import *  # noqa: F401,F403


def _fit(draw, text, size, maxw=940):
    while size > 40 and draw.textlength(text, font=font(size)) > maxw:
        size -= 6
    return size


def stat(big, sub, color=YELLOW, size=170, sub2=None):
    def v(img, draw, t, lt):
        pop = ease_out_cubic(clamp01(t / 0.35))
        s = _fit(draw, big, size) * (0.8 + 0.2 * pop)
        text_with_shadow(draw, (CX, 820), big, font(s), color, stroke=(8, BLACK))
        label(draw, CX, 960, sub, 44, WHITE)
        if sub2:
            label(draw, CX, 1030, sub2, 36, YELLOW)
    return v


def flowv(items, note=None, colors=None):
    """Caixas empilhadas ligadas por setas com energia correndo."""
    cols = colors or [HOT, PURPLE, BLUE, GREEN, ORANGE]

    def v(img, draw, t, lt):
        n = len(items)
        step = 150 if n <= 4 else 125
        y0 = 620
        for i, txt in enumerate(items):
            vis = clamp01((t - i * 0.5) / 0.3)
            if vis <= 0:
                continue
            y = y0 + i * step
            box(draw, 190, y, 890, y + 90, txt, cols[i % len(cols)], 32)
            if i < n - 1:
                draw.line([CX, y + 90, CX, y + step], fill=WHITE, width=6)
        flow_dots(draw, [(CX, y0 + 90), (CX, y0 + (n - 1) * step)], t, YELLOW, n=6, r=9, speed=0.35)
        if note:
            label(draw, CX, y0 + (n - 1) * step + 160, note, 36, YELLOW)
    return v


def bullets(lines, color=GREEN):
    def v(img, draw, t, lt):
        for i, ln in enumerate(lines):
            vis = ease_out_cubic(clamp01((t - i * 0.7) / 0.35))
            if vis <= 0:
                continue
            y = 700 + i * 150
            draw.ellipse([110, y - 32, 174, y + 32], fill=color, outline=WHITE, width=4)
            draw.line([126, y, 140, y + 14, 160, y - 14], fill=WHITE, width=8)
            text_with_shadow(draw, (200 + (1 - vis) * 80, y), ln, font(_fit(draw, ln, 52, 800)), WHITE,
                             anchor="lm", stroke=(5, DARKPURPLE))
    return v


def versus(lt_, lv, rt_, rv, lc=BLUE, rc=ORANGE):
    def v(img, draw, t, lt):
        for x0, ttl, val, c in ((50, lt_, lv, lc), (550, rt_, rv, rc)):
            draw.rounded_rectangle([x0, 640, x0 + 480, 1120], radius=30, fill=(40, 44, 66), outline=c, width=6)
            draw.text((x0 + 240, 700), ttl, font=font(_fit(draw, ttl, 40, 430)), fill=c, anchor="mm")
            for k, ln in enumerate(val.split("|")):
                draw.text((x0 + 240, 840 + k * 70), ln, font=font(_fit(draw, ln, 44, 430)), fill=WHITE, anchor="mm")
    return v


def panel(key, path, cap1, cap2=None, col=YELLOW):
    def v(img, draw, t, lt):
        panel_video(img, draw, key, path)
        label(draw, CX, 1160, cap1, 38, col)
        if cap2:
            label(draw, CX, 1225, cap2, 32, WHITE)
    return v


def ciclo(phase):
    """Um tempo do motor de quatro tempos: 0 admissão, 1 compressão, 2 combustão, 3 escape."""
    names = ["1. ADMISSÃO: ENTRA AR", "2. COMPRESSÃO: O AR ESQUENTA", "3. COMBUSTÃO: PISTÃO DESCE", "4. ESCAPE: SAEM OS GASES"]

    def v(img, draw, t, lt):
        x0, x1, ytop, ybot = 380, 700, 660, 1100
        draw.rounded_rectangle([x0, ytop, x1, ybot], radius=16, fill=(50, 54, 72), outline=WHITE, width=5)
        s = 0.5 - 0.5 * math.cos(t * 2.4)
        down = {0: s, 1: 1 - s, 2: s, 3: 1 - s}[phase]
        py = ytop + 40 + 220 * down
        # gás dentro do cilindro
        gas = {0: (80, 140, 220), 1: (230, 150, 70), 2: HOT, 3: (140, 140, 150)}[phase]
        draw.rectangle([x0 + 8, ytop + 8, x1 - 8, py], fill=lerp_color((50, 54, 72), gas, 0.65))
        draw.rectangle([x0 + 8, py, x1 - 8, py + 60], fill=STEEL, outline=WHITE, width=3)
        draw.line([CX, py + 60, CX, ybot + 90], fill=WHITE, width=16)
        # válvulas
        draw.rectangle([450, ytop - 40, 490, ytop + 12], fill=GREEN if phase == 0 else (90, 90, 100))
        draw.rectangle([590, ytop - 40, 630, ytop + 12], fill=GREEN if phase == 3 else (90, 90, 100))
        if phase == 0:
            arrow(draw, 470, ytop - 120, 470, ytop - 40, (150, 200, 255), 10, 22)
        if phase == 3:
            arrow(draw, 610, ytop - 40, 610, ytop - 120, (200, 200, 205), 10, 22)
        if phase == 2:
            draw.ellipse([CX - 40, ytop + 15, CX + 40, ytop + 95], fill=YELLOW)
            draw.line([CX, ytop - 70, CX, ytop + 15], fill=YELLOW, width=8)
        label(draw, CX, 1260, names[phase], 38, YELLOW)
    return v


def susp():
    def v(img, draw, t, lt):
        k = 0.5 + 0.5 * math.sin(t * 3)
        draw.rounded_rectangle([430, 640, 650, 1180], radius=30, fill=(50, 54, 72), outline=WHITE, width=5)
        draw.rectangle([440, 650, 640, 800], fill=(110, 170, 230))
        draw.text((CX, 725), "GÁS NITROGÊNIO", font=font(26), fill=BLACK, anchor="mm")
        py = 800 + 60 * k
        draw.rectangle([440, 800, 640, py + 200], fill=(150, 100, 40))
        draw.text((CX, 960), "ÓLEO", font=font(30), fill=WHITE, anchor="mm")
        draw.rectangle([500, py, 580, py + 30], fill=STEEL, outline=WHITE, width=3)
        draw.line([CX, 1180, CX, 1260], fill=WHITE, width=14)
        draw.line([CX, 560, CX, 650], fill=WHITE, width=14)
        label(draw, CX, 1310, "O GÁS FAZ O PAPEL DE MOLA", 36, YELLOW)
    return v


def trolley(t_, lt_):
    pass
