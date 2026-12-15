"""Vídeo 080 - caminhão de mineração (como funciona). Viral: gancho no 1º quadro, cena nova a cada 3-4 s."""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import shorts_lib as L
from vlib import *  # noqa: F401,F403

ROOT = Path(__file__).parent
VID = ROOT / "assets" / "video"
L.CAPTION_Y = H - 430


def v_elefantes(img, draw, t, lt):
    # 66 bolinhas (elefantes de ~5,5 t) enchendo a caçamba
    n = int(66 * ease_out_cubic(clamp01(t / 2.6)))
    truck(draw, 640, 1000, 0.95, ang=t * 2)
    for i in range(n):
        r, c = divmod(i, 11)
        x, y = 300 + c * 30, 640 + r * 30
        draw.ellipse([x - 12, y - 12, x + 12, y + 12], fill=(170, 175, 190), outline=WHITE, width=2)
    label(draw, CX, 1230, "%d ELEFANTES" % max(n, 1), 56, YELLOW)
    label(draw, CX, 1300, "363 TONELADAS", 38, WHITE)


def v_motor(img, draw, t, lt):
    piston_bank(draw, 150, 700, 5, t, 0, w=70, h=160, gap=14)
    piston_bank(draw, 560, 700, 5, t + 0.7, 0, w=70, h=160, gap=14)
    draw.rectangle([120, 880, 960, 960], fill=(60, 64, 80), outline=WHITE, width=4)
    label(draw, CX, 600, "20 CILINDROS", 60, YELLOW)
    label(draw, CX, 1080, "4.000 CAVALOS", 64, ORANGE)
    label(draw, CX, 1160, "(MOTOR DIESEL CAT C175-20)", 28, WHITE)


def v_cilindro(img, draw, t, lt):
    ph = 0.5 + 0.5 * math.sin(t * 6)
    draw.rounded_rectangle([380, 620, 700, 1050], radius=20, fill=(55, 60, 75), outline=WHITE, width=5)
    py = 650 + 170 * ph
    draw.rectangle([395, py, 685, py + 90], fill=STEEL, outline=WHITE, width=3)
    draw.line([540, py + 90, 540, 1130], fill=WHITE, width=14)
    # garrafa de refrigerante 2 L ao lado
    draw.rounded_rectangle([780, 800, 860, 1050], radius=22, fill=(150, 60, 40), outline=WHITE, width=3)
    draw.rectangle([805, 760, 835, 800], fill=(150, 60, 40), outline=WHITE, width=3)
    label(draw, 820, 1100, "2 L", 34, WHITE)
    label(draw, 540, 1190, "+ DE 5 LITROS POR CILINDRO", 40, YELLOW)


def v_direto(img, draw, t, lt):
    box(draw, 130, 700, 460, 860, "MOTOR", HOT, 46)
    box(draw, 640, 700, 950, 860, "RODAS", (70, 70, 90), 46)
    draw.line([470, 780, 630, 780], fill=SOFTRED, width=10)
    # X vermelho
    pop = ease_out_cubic(clamp01(t / 0.4))
    r = 70 * pop
    draw.line([550 - r, 780 - r, 550 + r, 780 + r], fill=RED, width=22)
    draw.line([550 - r, 780 + r, 550 + r, 780 - r], fill=RED, width=22)
    label(draw, CX, 960, "NÃO GIRA DIRETO!", 56, SOFTRED)


def v_gerador(img, draw, t, lt):
    box(draw, 80, 700, 330, 840, "MOTOR DIESEL", HOT, 25)
    box(draw, 420, 700, 670, 840, "GERADOR", PURPLE, 34)
    box(draw, 760, 700, 1010, 840, "ELETRICIDADE", BLUE, 28)
    draw.line([330, 770, 420, 770], fill=WHITE, width=8)
    gear(draw, 375, 770, 26, t * 6, STEEL, 8)
    flow_dots(draw, [(670, 770), (760, 770)], t, YELLOW, n=3)
    lightning(draw, 880, 960, 1.4)
    label(draw, CX, 1100, "O MOTOR GIRA UM GERADOR", 44, YELLOW)


def v_rodas(img, draw, t, lt):
    truck(draw, 640, 1050, 0.9, ang=t * 4)
    wx, wy = 640 + 40 * 0.9, 1050 - 4
    flow_dots(draw, [(330, 760), (330, 800), (830, 800), (830, 940), (wx, wy)], t, YELLOW, n=9, r=11, speed=0.45)
    label(draw, CX, 640, "MOTORES ELÉTRICOS NAS RODAS", 40, YELLOW)
    label(draw, CX, 1290, "DIESEL-ELÉTRICO", 52, ORANGE)


def v_descida(img, draw, t, lt):
    # rampa em descida
    ang = 0.28
    draw.polygon([(40, 760), (1040, 760 + 1000 * math.tan(ang)), (40, 1500)], fill=(95, 80, 65), outline=WHITE)
    rot = ang
    # caminhão sobre a rampa (desenhado em offscreen e rotacionado)
    lay = Image.new("RGBA", (1000, 600), (0, 0, 0, 0))
    d2 = ImageDraw.Draw(lay)
    truck(d2, 560, 380, 0.7, ang=t * 3, glow=clamp01(lt * 2))
    lay = lay.rotate(-math.degrees(rot), resample=Image.BICUBIC, center=(500, 300))
    img.paste(lay, (190, 560), lay)
    label(draw, CX, 640, "DESCIDA: MOTORES VIRAM GERADORES", 34, YELLOW)


def v_grade(img, draw, t, lt):
    heat = clamp01(lt * 1.6)
    draw.rectangle([180, 700, 900, 1000], fill=(40, 40, 52), outline=WHITE, width=5)
    for i in range(8):
        x = 220 + i * 85
        c = lerp_color((110, 110, 120), HOT, heat)
        draw.line([x, 730, x, 970], fill=c, width=16)
    for k in range(6):
        a = (t * 0.8 + k / 6) % 1
        draw.ellipse([260 + k * 110 - 18, 690 - 130 * a - 18, 260 + k * 110 + 18, 690 - 130 * a + 18],
                     fill=lerp_color(HOT, (255, 220, 120), a))
    label(draw, CX, 1090, "GRADES DE RESISTORES", 46, WHITE)
    label(draw, CX, 1160, "ENERGIA VIRA CALOR", 46, HOT)


def v_pneu(img, draw, t, lt):
    k = ease_out_cubic(clamp01(t / 0.8))
    r = 330 * k
    cy = 1000
    draw.ellipse([CX - r, cy - r, CX + r, cy + r], fill=(25, 25, 28), outline=WHITE, width=6)
    draw.ellipse([CX - r * 0.5, cy - r * 0.5, CX + r * 0.5, cy + r * 0.5], fill=(140, 140, 145), outline=WHITE, width=4)
    for kk in range(12):
        a = t * 1.5 + kk * math.pi / 6
        draw.line([CX + r * 0.55 * math.cos(a), cy + r * 0.55 * math.sin(a),
                   CX + r * 0.95 * math.cos(a), cy + r * 0.95 * math.sin(a)], fill=(60, 60, 64), width=12)
    arrow(draw, 960, cy - 330, 960, cy + 330, YELLOW, 8, 24)
    arrow(draw, 960, cy + 330, 960, cy - 330, YELLOW, 8, 24)
    label(draw, 890, cy, "4 m", 50, YELLOW)


def v_formiga(img, draw, t, lt):
    ground = 1230
    draw.ellipse([CX - 330 + 100, ground - 660, CX + 330 + 100, ground], fill=(25, 25, 28), outline=WHITE, width=6)
    draw.ellipse([CX - 165 + 100, ground - 495, CX + 165 + 100, ground - 165], fill=(140, 140, 145), outline=WHITE, width=4)
    pk = ease_out_cubic(clamp01(t / 0.5))
    person(draw, 190, ground, 118 * pk, YELLOW)
    label(draw, 190, ground + 60, "1,8 m", 34, YELLOW)
    draw.line([60, ground, 1020, ground], fill=(120, 100, 80), width=6)


S = {}
S["abertura"] = [L_hook := hook_scene(["363", "TONELADAS", "DE UMA VEZ"], "hook", VID / "hook.mp4", [YELLOW, WHITE, WHITE]),
                 make_scene("PESO", ORANGE, "MAIS DE 60", "ELEFANTES", v_elefantes)]
S["motor"] = [make_scene("O MOTOR", BLUE, "20 CILINDROS", None, v_motor),
              make_scene("O MOTOR", BLUE, "CADA CILINDRO", "É ENORME", v_cilindro)]
S["eletrico"] = [make_scene("COMO FUNCIONA", ORANGE, "MOTOR NÃO LIGA", "NAS RODAS", v_direto),
                 make_scene("COMO FUNCIONA", ORANGE, "MOTOR + GERADOR", None, v_gerador),
                 make_scene("COMO FUNCIONA", ORANGE, "MOTORES NAS RODAS", None, v_rodas)]
S["freio"] = [make_scene("FREIO", PURPLE, "NA DESCIDA", None, v_descida),
              make_scene("FREIO", PURPLE, "VIRA CALOR", None, v_grade)]
S["pneu"] = [make_scene("PNEU", GREEN, "QUASE 4 METROS", None, v_pneu),
             make_scene("PNEU", GREEN, "UMA FORMIGA", "AO LADO", v_formiga)]
S["desfecho"] = [make_desfecho_ig("AGORA VOCÊ SABE!", "CURIOSIDADE DE ENGENHARIA", "@curiosidade.min", "Mais engenharia todo dia")]

ORDER = ["abertura", "motor", "eletrico", "freio", "pneu", "desfecho"]
SPLITS = {"abertura": [1, 1], "motor": [1, 1], "eletrico": [1, 1, 1], "freio": [1, 1], "pneu": [1, 1]}

if __name__ == "__main__":
    L.render(ROOT, ORDER, S, SPLITS)
