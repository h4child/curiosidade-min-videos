"""Vídeo 081 - motor do navio de cruzeiro (como funciona). Viral: gancho no 1º quadro, cena nova a cada 3-4 s."""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import shorts_lib as L
from vlib import *  # noqa: F401,F403

ROOT = Path(__file__).parent
VID = ROOT / "assets" / "video"
L.CAPTION_Y = H - 430


def v_seis(img, draw, t, lt):
    k = ease_out_cubic(clamp01(t / 1.2))
    for i in range(6):
        r, c = divmod(i, 3)
        x, y = 90 + c * 300, 640 + r * 260
        draw.rounded_rectangle([x, y + 40, x + 270, y + 220], radius=16, fill=(60, 64, 80), outline=WHITE, width=4)
        if r == 0:
            piston_bank(draw, x + 15, y, 4, t + i * 0.4, 0, w=50, h=120, gap=10)
        else:
            piston_bank(draw, x + 15, y, 4, t + i * 0.4, 0, w=50, h=120, gap=10)
        draw.text((x + 135, y + 190), "MOTOR %d" % (i + 1), font=font(26), fill=WHITE, anchor="mm")
    label(draw, CX, 1230, "%d.000 CAVALOS" % int(130 * k), 58, ORANGE)
    label(draw, CX, 1300, "(CLASSE OASIS: 97 MW)", 30, WHITE)


def v_bolas(img, draw, t, lt, balls=True):
    R = 230
    cy = 930
    draw.ellipse([CX - R, cy - R, CX + R, cy + R], fill=(55, 60, 75), outline=WHITE, width=6)
    for dx in ((-R / 2, R / 2) if balls else ()):
        b = ease_out_cubic(clamp01(t / 0.6))
        draw.ellipse([CX + dx - R / 2 * b, cy - R / 2 * b, CX + dx + R / 2 * b, cy + R / 2 * b], fill=WHITE, outline=BLACK, width=3)
        for k in range(5):
            a = k * 2 * math.pi / 5
            draw.polygon([(CX + dx + 30 * math.cos(a + 0.3) * b, cy + 30 * math.sin(a + 0.3) * b),
                          (CX + dx + 12 * math.cos(a + 0.6) * b, cy + 12 * math.sin(a + 0.6) * b),
                          (CX + dx + 12 * math.cos(a) * b, cy + 12 * math.sin(a) * b)], fill=BLACK)
    arrow(draw, CX - R, cy + R + 50, CX + R, cy + R + 50, YELLOW, 8, 24)
    arrow(draw, CX + R, cy + R + 50, CX - R, cy + R + 50, YELLOW, 8, 24)
    label(draw, CX, cy + R + 120, "46 CM", 56, YELLOW)


def v_direto(img, draw, t, lt):
    box(draw, 130, 700, 460, 860, "MOTOR", HOT, 46)
    box(draw, 640, 700, 950, 860, "HÉLICE", (70, 70, 90), 46)
    draw.line([470, 780, 630, 780], fill=SOFTRED, width=10)
    pop = ease_out_cubic(clamp01(t / 0.4))
    r = 70 * pop
    draw.line([550 - r, 780 - r, 550 + r, 780 + r], fill=RED, width=22)
    draw.line([550 - r, 780 + r, 550 + r, 780 - r], fill=RED, width=22)
    label(draw, CX, 960, "NÃO GIRA DIRETO!", 56, SOFTRED)


def v_gerador(img, draw, t, lt):
    box(draw, 50, 700, 300, 840, "MOTOR DIESEL", HOT, 25)
    box(draw, 380, 700, 600, 840, "GERADOR", PURPLE, 32)
    box(draw, 680, 700, 1030, 840, "MOTOR ELÉTRICO", BLUE, 28)
    draw.line([300, 770, 380, 770], fill=WHITE, width=8)
    gear(draw, 340, 770, 24, t * 6, STEEL, 8)
    flow_dots(draw, [(600, 770), (680, 770)], t, YELLOW, n=3)
    lightning(draw, 640, 980, 1.5)
    label(draw, CX, 1130, "DIESEL → ELETRICIDADE → HÉLICE", 36, YELLOW)


def v_luzes(img, draw, t, lt):
    draw.rectangle([250, 640, 830, 1240], fill=(40, 44, 60), outline=WHITE, width=5)
    for r in range(8):
        for c in range(5):
            on = ((r * 7 + c * 3 + int(t * 3)) % 4) != 0
            draw.rectangle([280 + c * 108, 670 + r * 70, 280 + c * 108 + 80, 670 + r * 70 + 48],
                           fill=YELLOW if on else (70, 70, 90))
    lightning(draw, 130, 900, 1.3)
    ey = 1180 - 480 * (0.5 + 0.5 * math.sin(t * 2))
    draw.rectangle([840, ey, 900, ey + 60], fill=STEEL, outline=WHITE, width=3)
    label(draw, CX, 1320, "LUZES E ELEVADORES", 44, YELLOW)


def v_agua(img, draw, t, lt):
    draw.rectangle([60, 980, 1020, 1240], fill=(30, 90, 170))
    for i in range(10):
        x = 60 + i * 100 + 20 * math.sin(t * 2 + i)
        draw.arc([x, 960, x + 100, 1000], 0, 180, fill=WHITE, width=4)
    draw.rounded_rectangle([380, 700, 700, 900], radius=24, fill=(70, 70, 90), outline=WHITE, width=5)
    draw.text((540, 800), "DESSALINIZADOR", font=font(32), fill=WHITE, anchor="mm")
    flow_dots(draw, [(540, 1000), (540, 900)], t, WATERC, n=3, r=9)
    for k in range(4):
        a = (t * 0.7 + k / 4) % 1
        x, y = 700 + 200 * a, 760 + 120 * a
        draw.ellipse([x - 14, y - 14, x + 14, y + 14], fill=(160, 220, 255), outline=WHITE, width=2)
    label(draw, CX, 1310, "ÁGUA DO MAR → ÁGUA DOCE", 42, WATERC)


def _hull(draw, y):
    draw.polygon([(CX, y - 380), (CX + 150, y - 230), (CX + 150, y + 330), (CX + 90, y + 400),
                  (CX - 90, y + 400), (CX - 150, y + 330), (CX - 150, y - 230)], fill=(200, 205, 215), outline=WHITE)


def v_pod(img, draw, t, lt):
    y = 850
    _hull(draw, y)
    for dx in (-70, 70):
        draw.ellipse([CX + dx - 38, y + 340, CX + dx + 38, y + 440], fill=(70, 70, 90), outline=WHITE, width=3)
    label(draw, CX, 650, "ELE FICA SOB O CASCO", 36, YELLOW)
    label(draw, CX, 1340, "AZIPOD = MOTOR + HÉLICE", 40, ORANGE)


def v_giro(img, draw, t, lt):
    y = 850
    _hull(draw, y)
    ang = 2 * math.pi * ease_out_cubic(clamp01(t / 2.8))
    for dx in (-70, 70):
        cx, cy = CX + dx, y + 390
        draw.ellipse([cx - 60, cy - 60, cx + 60, cy + 60], outline=YELLOW, width=3)
        dx2, dy2 = 55 * math.cos(ang), 55 * math.sin(ang)
        draw.line([cx - dx2, cy - dy2, cx + dx2, cy + dy2], fill=WHITE, width=16)
        draw.ellipse([cx - 15, cy - 15, cx + 15, cy + 15], fill=HOT, outline=WHITE, width=2)
    label(draw, CX, 650, "GIRA 360°: SEM LEME", 44, YELLOW)


S = {}
S["abertura"] = [hook_scene(["130 MIL", "CAVALOS", "NUM NAVIO"], "hook", VID / "hook.mp4", [YELLOW, WHITE, WHITE]),
                 make_scene("MOTORES", BLUE, "SEIS MOTORES", "DIESEL GIGANTES", v_seis)]
S["cilindro"] = [make_scene("O CILINDRO", BLUE, "QUASE MEIO METRO", None, lambda i, d, t, lt: v_bolas(i, d, t, lt, False)),
                 make_scene("O CILINDRO", BLUE, "2 BOLAS DE FUTEBOL", None, v_bolas)]
S["eletrico"] = [make_scene("COMO FUNCIONA", ORANGE, "NÃO GIRA A HÉLICE", None, v_direto),
                 make_scene("COMO FUNCIONA", ORANGE, "DIESEL-ELÉTRICO", None, v_gerador)]
S["hotel"] = [make_scene("BÔNUS", GREEN, "A MESMA ENERGIA", None, v_luzes),
              make_scene("BÔNUS", GREEN, "ÁGUA DOCE DO MAR", None, v_agua)]
S["azipod"] = [make_scene("PROPULSÃO", PURPLE, "PODS GIRATÓRIOS", None, v_pod),
               make_scene("PROPULSÃO", PURPLE, "AZIPOD", None, v_giro)]
S["desfecho"] = [make_desfecho_ig("AGORA VOCÊ SABE!", "CURIOSIDADE DE ENGENHARIA", "@curiosidade.min", "Mais engenharia todo dia")]

ORDER = ["abertura", "cilindro", "eletrico", "hotel", "azipod", "desfecho"]
SPLITS = {"abertura": [1, 1], "cilindro": [1, 1], "eletrico": [1, 1], "hotel": [1, 1], "azipod": [1, 1]}

if __name__ == "__main__":
    L.render(ROOT, ORDER, S, SPLITS)
