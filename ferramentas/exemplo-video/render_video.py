"""Reel "Como funciona o concreto armado?" (engenharia: como funciona + problemas resolvidos ao longo do tempo).
100% procedural (Pillow). Versão Instagram (final com curte/salva/segue, legenda na área segura)."""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import shorts_lib as L
from eng_lib import *  # noqa: F401,F403

ROOT = Path(__file__).parent
VID = ROOT / "assets" / "video"
L.CAPTION_Y = H - 430
TL = ["1867", "1928", "anos 1970", "hoje"]
BX0, BX1 = 130, 950   # viga


def pillars(draw, y):
    for x in (BX0 - 30, BX1 + 30 - 60):
        draw.rectangle([x, y, x + 60, y + 200], fill=CONC_DK, outline=WHITE, width=3)


def beam(draw, bend, y=800, h=150, color=CONC, rebar=False, prestress=False, cracks=0.0):
    """Viga como polígono com flecha 'bend' (px, para baixo) no meio."""
    n = 40
    top = [(BX0 + (BX1 - BX0) * i / n, y + bend * math.sin(math.pi * i / n)) for i in range(n + 1)]
    bot = [(x, yy + h) for x, yy in reversed(top)]
    draw.polygon(top + bot, fill=color, outline=WHITE)
    draw.line(top, fill=WHITE, width=4)
    draw.line([(x, yy) for x, yy in bot], fill=WHITE, width=4)
    if rebar:
        for dy in (h - 28, h - 52):
            draw.line([(x, yy - (h - dy)) for x, yy in bot][::1], fill=RUST if not prestress else STEEL, width=8)
    for k in range(int(cracks * 6)):
        cx = BX0 + 140 + k * 100
        yy = y + bend * math.sin(math.pi * (cx - BX0) / (BX1 - BX0)) + h
        draw.line([(cx, yy), (cx + 8, yy - 40), (cx - 6, yy - 80)], fill=BLACK, width=6)


def v_abertura(img, draw, t, lt):
    pillars(draw, 900)
    beam(draw, 10 * lt, y=760, h=140)
    label(draw, CX, 640, "SÓ CONCRETO?", 48, YELLOW)
    draw.text((CX, 830), "?", font=font(110), fill=WHITE, anchor="mm")


def v_fraqueza(img, draw, t, lt):
    pillars(draw, 900)
    bend = 70 * ease_out_cubic(clamp01(lt / 0.6))
    beam(draw, bend, y=760, h=140, cracks=clamp01((lt - 0.4) / 0.4))
    # topo: compressao (setas para dentro) / base: tracao (setas para fora)
    for x in (360, 540, 720):
        arrow(draw, x - 40, 705 + bend * 0.8, x + 5, 705 + bend * 0.8, (170, 220, 255), 7, 18)
        arrow(draw, x + 40, 705 + bend * 0.8, x - 5, 705 + bend * 0.8, (170, 220, 255), 7, 18)
    label(draw, CX, 660, "APERTADO: FORTE", 34, (170, 220, 255))
    label(draw, CX, 1090 + bend, "ESTICADO: RACHA!", 38, SOFTRED)
    for x in (320, 540, 760):
        arrow(draw, x + 30, 935 + bend * 0.9, x + 80, 935 + bend * 0.9, SOFTRED, 7, 18)
        arrow(draw, x - 30, 935 + bend * 0.9, x - 80, 935 + bend * 0.9, SOFTRED, 7, 18)


def v_p1_prob(img, draw, t, lt):
    v_fraqueza(img, draw, t, 0.9)


def v_p1_sol(img, draw, t, lt):
    pillars(draw, 900)
    beam(draw, 25, y=760, h=140, rebar=True)
    label(draw, CX, 650, "JOSEPH MONIER (1867)", 36, YELLOW)
    label(draw, CX, 1050, "AÇO AGUENTA ESTICAR", 40, SOFTRED)
    label(draw, CX, 1120, "CONCRETO AGUENTA APERTAR", 36, (170, 220, 255))


def v_porque(img, draw, t, lt):
    # duas barras dilatando igual + escudo
    k = 0.5 + 0.5 * math.sin(t * 2)
    for i, (col, nm) in enumerate([(CONC, "CONCRETO"), (RUST, "AÇO")]):
        y = 640 + i * 110
        draw.rectangle([200, y, 700 + 40 * k, y + 60], fill=col, outline=WHITE, width=3)
        draw.text((CX + 280, y + 30), nm, font=font(30), fill=WHITE, anchor="mm")
    draw.ellipse([870 - 50, 620 - 50, 870 + 50, 620 + 50], fill=(255, 150, 40), outline=WHITE, width=3)
    label(draw, CX, 900, "DILATAM QUASE IGUAL COM O CALOR", 34, YELLOW)
    # escudo protegendo
    draw.polygon([(CX - 90, 980), (CX + 90, 980), (CX + 90, 1100), (CX, 1180), (CX - 90, 1100)], fill=GREEN, outline=WHITE)
    label(draw, CX, 1050, "AÇO", 36)
    label(draw, CX, 1250, "O CONCRETO PROTEGE DA FERRUGEM", 34, WHITE)


def v_p2_prob(img, draw, t, lt):
    pillars(draw, 900)
    beam(draw, 35, y=760, h=140, rebar=True, cracks=0.4 + 0.4 * lt)
    label(draw, CX, 650, "AINDA RACHA UM POUCO", 42, SOFTRED)


def v_p2_sol(img, draw, t, lt):
    pillars(draw, 900)
    k = ease_out_cubic(clamp01(lt / 0.5))
    beam(draw, -18 * k, y=760, h=140, rebar=True, prestress=True)
    for dx, sgn in ((BX0 - 80, 1), (BX1 + 80, -1)):
        arrow(draw, dx, 830, dx + sgn * 90, 830, (170, 220, 255), 12, 28)
        arrow(draw, dx, 870, dx + sgn * 90, 870, (170, 220, 255), 12, 28)
    label(draw, CX, 650, "AÇO ESTICADO ANTES", 40, YELLOW)
    label(draw, CX, 1070, "APERTA O CONCRETO", 38, (170, 220, 255))
    label(draw, CX, 1140, "FREYSSINET (1928)", 34, YELLOW)


def _concrete_block(draw, x0, y0, x1, y1, pores, seed=3):
    draw.rectangle([x0, y0, x1, y1], fill=CONC, outline=WHITE, width=4)
    import random
    rnd = random.Random(seed)
    for _ in range(pores):
        x, y = rnd.uniform(x0 + 20, x1 - 20), rnd.uniform(y0 + 20, y1 - 20)
        r = rnd.uniform(5, 13)
        draw.ellipse([x - r, y - r, x + r, y + r], fill=WATERC)


def v_p3_prob(img, draw, t, lt):
    _concrete_block(draw, 300, 640, 780, 1040, 70)
    label(draw, CX, 1110, "MUITA ÁGUA: POROSO E FRACO", 36, SOFTRED)


def v_p3_sol(img, draw, t, lt):
    _concrete_block(draw, 140, 700, 480, 1000, 70)
    _concrete_block(draw, 600, 700, 940, 1000, 8, seed=9)
    label(draw, 310, 1060, "ANTES", 32, SOFTRED)
    label(draw, 770, 1060, "COM ADITIVO", 32, GREEN)
    label(draw, CX, 640, "MENOS ÁGUA, MAIS RESISTÊNCIA", 36, YELLOW)


def v_p4_prob(img, draw, t, lt):
    draw.rectangle([240, 700, 840, 1000], fill=CONC, outline=WHITE, width=4)
    draw.ellipse([CX - 20, 940 - 20, CX + 20, 940 + 20], fill=RUST)
    for i in range(8):
        a = (t * 0.7 + i / 8) % 1
        draw.ellipse([300 + i * 70 - 9, 640 + 300 * a - 9, 300 + i * 70 + 9, 640 + 300 * a + 9], fill=WATERC)
    if lt > 0.5:
        draw.line([(CX, 940), (CX + 30, 860), (CX - 20, 780), (CX + 10, 700)], fill=BLACK, width=7)
    label(draw, CX, 1090, "ÁGUA CHEGA: FERRUGEM RACHA TUDO", 34, SOFTRED)


def v_p4_sol(img, draw, t, lt):
    draw.rectangle([240, 700, 840, 1000], fill=CONC, outline=WHITE, width=4)
    draw.ellipse([CX - 20, 940 - 20, CX + 20, 940 + 20], fill=STEEL)
    arrow(draw, CX + 80, 700, CX + 80, 940, YELLOW, 6, 20)
    arrow(draw, CX + 80, 940, CX + 80, 700, YELLOW, 6, 20)
    label(draw, CX + 160, 820, "COBRIMENTO", 28, YELLOW)
    for i in range(6):
        a = (t * 0.7 + i / 6) % 1
        draw.ellipse([300 + i * 60 - 9, 640 + 100 * a - 9, 300 + i * 60 + 9, 640 + 100 * a + 9], fill=WATERC)
    label(draw, CX, 1090, "VÁRIOS CM DE CONCRETO PROTEGEM", 34, GREEN)


# ---------- cenas com vídeo real (Pexels, licença livre) ----------
def v_p1_sol_real(img, draw, t, lt):
    panel_video(img, draw, "arm", VID / "armadura.mp4")
    label(draw, CX, 1160, "AÇO DENTRO DO CONCRETO", 40, YELLOW)
    label(draw, CX, 1225, "JOSEPH MONIER (1867)", 32, WHITE)


def v_porque_real(img, draw, t, lt):
    panel_video(img, draw, "pour", VID / "concretagem.mp4")
    label(draw, CX, 1160, "DILATAM QUASE IGUAL COM O CALOR", 34, YELLOW)
    label(draw, CX, 1225, "E O CONCRETO PROTEGE DA FERRUGEM", 32, WHITE)


def v_p4_sol_real(img, draw, t, lt):
    panel_video(img, draw, "estr", VID / "estrutura.mp4")
    label(draw, CX, 1160, "VÁRIOS CM DE CONCRETO PROTEGEM O AÇO", 30, GREEN)


S = {}
S["abertura"] = [make_cover_scene("ENGENHARIA DE HOJE", ORANGE, "COMO FUNCIONA O", "CONCRETO ARMADO?", "abertura", VID / "abertura_concreto.mp4")]
S["fraqueza"] = [make_scene("COMO FUNCIONA", ORANGE, "O PONTO FRACO", "DO CONCRETO", v_fraqueza)]
S["p1"] = [make_scene("PROBLEMA 1", BLUE, "ELE ROMPE AO ESTICAR", None, v_p1_prob, TL, -1),
           make_scene("A SOLUÇÃO", GREEN, "O CONCRETO ARMADO", None, v_p1_sol_real, TL, 0)]
S["porque"] = [make_scene("POR QUE FUNCIONA", ORANGE, "AÇO + CONCRETO", "SE DÃO BEM", v_porque_real, TL, 0)]
S["p2"] = [make_scene("PROBLEMA 2", BLUE, "AINDA RACHA", None, v_p2_prob, TL, 0),
           make_scene("A SOLUÇÃO", GREEN, "CONCRETO PROTENDIDO", None, v_p2_sol, TL, 1)]
S["p3"] = [make_scene("PROBLEMA 3", BLUE, "MUITA ÁGUA ENFRAQUECE", None, v_p3_prob, TL, 1),
           make_scene("A SOLUÇÃO", GREEN, "ADITIVOS", None, v_p3_sol, TL, 2)]
S["p4"] = [make_scene("PROBLEMA 4", BLUE, "A FERRUGEM", None, v_p4_prob, TL, 2),
           make_scene("A SOLUÇÃO", GREEN, "COBRIMENTO", None, v_p4_sol_real, TL, 3)]
S["desfecho"] = [make_desfecho_ig("AGORA VOCÊ SABE!", "CURIOSIDADE DE ENGENHARIA", "@curiosidade.min", "Mais engenharia todo dia")]

ORDER = ["abertura", "fraqueza", "p1", "porque", "p2", "p3", "p4", "desfecho"]
SPLITS = {"p1": [1, 2], "p2": [1, 1], "p3": [1, 1], "p4": [1, 1]}

if __name__ == "__main__":
    L.render(ROOT, ORDER, S, SPLITS)
