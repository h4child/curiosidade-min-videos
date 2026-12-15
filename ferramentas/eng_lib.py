"""Peças comuns dos vídeos de engenharia "como funciona + problemas resolvidos ao longo do tempo" (Reels 9:16).
Pílula de capítulo + título grande + área de desenho (y 520-1300) + linha do tempo (y~1340).
Textos ficam entre y=250 e y=1400, longe da interface do Instagram (a legenda fica em H-430)."""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from shorts_lib import *  # noqa: F401,F403

ORANGE = (255, 165, 40)
BLUE = (50, 120, 230)
GREEN = (40, 175, 90)
PURPLE = (140, 70, 210)
STEEL = (150, 160, 175)
CONC = (170, 170, 165)
CONC_DK = (120, 120, 118)
RUBBER = (35, 35, 40)
SKY = (120, 190, 240)
YELLOW = (255, 225, 90)
RUST = (170, 85, 45)
WATERC = (70, 160, 240)
CX = W / 2


def pill(draw, text, color, y=300, size=34):
    f = font(size)
    w = draw.textlength(text, font=f) + 70
    draw.rounded_rectangle([CX - w / 2, y - 32, CX + w / 2, y + 32], radius=32, fill=color, outline=WHITE, width=4)
    draw.text((CX, y), text, font=f, fill=WHITE, anchor="mm")


def title(draw, l1, l2=None):
    head(draw, l1, 395, 58 if l2 else 62, WHITE, DARKPURPLE, 6)
    if l2:
        head(draw, l2, 465, 58, YELLOW, DARKPURPLE, 6)


def timeline(draw, items, active, y=1305, t=0.0):
    """items: rótulos; active: índice ativo (-1 = nenhum; len(items) = todos). Pontos acesos até o ativo."""
    n = len(items)
    x0, x1 = 150, W - 150
    draw.line([x0, y, x1, y], fill=(120, 120, 150), width=6)
    for i, lab in enumerate(items):
        x = x0 + (x1 - x0) * i / (n - 1) if n > 1 else CX
        on = i <= active
        r = 17 + (4 * math.sin(t * 6) if i == active else 0)
        draw.ellipse([x - r, y - r, x + r, y + r], fill=GREEN if on else (70, 70, 100), outline=WHITE, width=3)
        draw.text((x, y + 40), lab, font=font(28), fill=WHITE if on else (150, 150, 180), anchor="mm")


def make_scene(tag, color, l1, l2, visual, tl_items=None, tl_active=-1):
    def scene(img, draw, t, dur):
        lt = clamp01(t / dur)
        pill(draw, tag, color)
        title(draw, l1, l2)
        visual(img, draw, t, lt)
        if tl_items:
            timeline(draw, tl_items, tl_active, t=t)
    return scene


def arrow(draw, x0, y0, x1, y1, color=WHITE, w=8, head_len=28):
    draw.line([x0, y0, x1, y1], fill=color, width=w)
    a = math.atan2(y1 - y0, x1 - x0)
    for s in (-0.5, 0.5):
        draw.line([x1, y1, x1 - head_len * math.cos(a + s), y1 - head_len * math.sin(a + s)], fill=color, width=w)


def label(draw, x, y, text, size=32, color=WHITE, stroke=DARKPURPLE):
    head(draw, text, y, size, color, stroke, 5, x=x)


# ---------- vídeo real (Pexels etc.) ----------
import subprocess

PANEL_W, PANEL_H = 1000, 562
_panels = {}


class _PanelReader:
    """Lê um clipe em loop já cortado (cover) no tamanho do painel."""
    def __init__(self, path, start=0.0):
        self.path, self.nb = str(path), PANEL_W * PANEL_H * 3
        self._open(start)

    def _open(self, start):
        vf = f"scale={PANEL_W}:{PANEL_H}:force_original_aspect_ratio=increase,crop={PANEL_W}:{PANEL_H},fps={FPS}"
        self.p = subprocess.Popen(["ffmpeg", "-v", "error", "-ss", str(start), "-i", self.path, "-vf", vf,
                                   "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)

    def read(self):
        d = self.p.stdout.read(self.nb)
        if len(d) < self.nb:
            self.p.wait()
            self._open(0)
            d = self.p.stdout.read(self.nb)
        return Image.frombytes("RGB", (PANEL_W, PANEL_H), d)


def panel_video(img, draw, key, path, start=0.0, cy=830):
    """Vídeo real num painel arredondado (16:9) com borda branca."""
    if key not in _panels:
        _panels[key] = _PanelReader(path, start)
    fr = _panels[key].read()
    x0, y0 = (W - PANEL_W) // 2, cy - PANEL_H // 2
    mask = Image.new("L", (PANEL_W, PANEL_H), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, PANEL_W - 1, PANEL_H - 1], radius=36, fill=255)
    img.paste(fr, (x0, y0), mask)
    draw.rounded_rectangle([x0, y0, x0 + PANEL_W, y0 + PANEL_H], radius=36, outline=WHITE, width=5)


def make_cover_scene(tag, color, l1, l2, key, path, start=0.0, extra=None):
    """Abertura com vídeo real em tela cheia (9:16) escurecido, com título por cima."""
    def scene(img, draw, t, dur):
        fr = video_frame(key, path, start=start)
        img.paste(fr, (0, 0))
        darken_for_text(img, 70)
        vignette_bar(img, 230, 520, 110)
        pill(draw, tag, color)
        title(draw, l1, l2)
        if extra:
            extra(img, draw, t, clamp01(t / dur))
    return scene
