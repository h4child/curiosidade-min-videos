"""Vídeo 080 (versão longa) - caminhão de mineração. Gancho no 1º quadro; uma cena por frase."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import shorts_lib as L
from vlib2 import *  # noqa: F401,F403
from v080.render_video import (v_elefantes, v_motor, v_direto, v_gerador, v_rodas, v_descida, v_grade,
                               v_pneu, v_formiga)

ROOT = Path(__file__).parent
VID = ROOT / "assets" / "video"
L.CAPTION_Y = H - 430
GROUND = (120, 100, 80)


def v_ciclo(img, draw, t, lt):
    pts = [(300, 760), (780, 760), (780, 1100), (300, 1100)]
    names = ["CARREGA", "SOBE", "DESCARREGA", "VOLTA VAZIO"]
    act = int(t / 1.0) % 4
    for i, (p, n) in enumerate(zip(pts, names)):
        box(draw, p[0] - 130, p[1] - 45, p[0] + 130, p[1] + 45, n, ORANGE if i == act else (60, 64, 90), 30)
    loop = pts + [pts[0]]
    for a, b in zip(loop[:-1], loop[1:]):
        draw.line([a, b], fill=WHITE, width=5)
    flow_dots(draw, loop, t, YELLOW, n=6, r=11, speed=0.25)


def v_trolley(img, draw, t, lt):
    ang = 0.22
    draw.polygon([(40, 760), (1040, 760 + 1000 * math.tan(ang)), (40, 1500)], fill=(95, 80, 65), outline=WHITE)
    lay = Image.new("RGBA", (1000, 600), (0, 0, 0, 0))
    d2 = ImageDraw.Draw(lay)
    truck(d2, 560, 380, 0.7, ang=t * 4)
    d2.line([100, 40, 960, 40], fill=YELLOW, width=6)
    d2.line([370, 40, 420, 120], fill=YELLOW, width=6)
    lay = lay.rotate(math.degrees(-ang), resample=Image.BICUBIC, center=(500, 300))
    img.paste(lay, (190, 560), lay)
    label(draw, CX, 640, "FIO ELÉTRICO SOBRE A RAMPA", 38, YELLOW)
    label(draw, CX, 710, "14,9 → 23,9 KM/H (LIEBHERR T 284)", 28, WHITE)


def v_estrada(img, draw, t, lt):
    draw.polygon([(60, 1100), (1020, 800), (1020, 1000), (60, 1260)], fill=(110, 95, 80), outline=WHITE)
    draw.line([60, 1100, 1020, 800], fill=YELLOW, width=4)
    draw.line([60, 1260, 1020, 1000], fill=YELLOW, width=4)
    draw.line([60, 1100, 1020, 1100], fill=WHITE, width=3)
    draw.line([1020, 800, 1020, 1100], fill=WHITE, width=3)
    label(draw, 880, 1050, "≈ 10 %", 44, YELLOW)
    arrow(draw, 300, 1000, 300, 1160, YELLOW, 6, 20)
    arrow(draw, 300, 1160, 300, 1000, YELLOW, 6, 20)
    label(draw, 200, 1080, "LARGA", 34, WHITE)


def v_eixos(loaded):
    def v(img, draw, t, lt):
        truck(draw, 640, 1000, 0.95, ang=0)
        fx, rx = 350, 680
        f, r = (33, 67) if loaded else (50, 50)
        for x, p in ((fx, f), (rx, r)):
            h = p * 5
            draw.rectangle([x - 50, 1250 - h, x + 50, 1250], fill=ORANGE if loaded else BLUE, outline=WHITE, width=3)
            draw.text((x, 1250 - h - 30), "%d%%" % p, font=font(46), fill=WHITE, anchor="mm")
        label(draw, CX, 1330, "CARREGADO" if loaded else "VAZIO", 40, YELLOW)
    return v


def v_tilt(img, draw, t, lt):
    k = ease_out_cubic(clamp01(t / 2.5))
    truck(draw, 640, 1050, 0.9, tilt=0.6 * k)
    for i in range(10):
        a = (t * 0.8 + i / 10) % 1
        if k > 0.4:
            draw.ellipse([780 + 160 * a - 12, 790 + 330 * a * a - 12, 780 + 160 * a + 12, 790 + 330 * a * a + 12], fill=(120, 110, 100), outline=WHITE, width=2)
    label(draw, CX, 640, "CILINDROS HIDRÁULICOS LEVANTAM", 34, YELLOW)


def v_escada(img, draw, t, lt):
    truck(draw, 700, 1100, 0.9)
    k = clamp01(t / 4)
    draw.line([240, 1230, 300, 870], fill=STEEL, width=8)
    draw.line([262, 1230, 322, 870], fill=STEEL, width=8)
    for i in range(7):
        y = 1210 - i * 52
        draw.line([244 + (1210 - y) * 0.165, y, 266 + (1210 - y) * 0.165, y], fill=STEEL, width=6)
    person(draw, 180 + 100 * k, 1230 - 340 * k, 90, YELLOW)
    label(draw, CX, 650, "ESCADA ATÉ A CABINE", 42, YELLOW)


def v_radar(img, draw, t, lt):
    truck(draw, 700, 1050, 0.9)
    for k in range(3):
        a = (t * 0.8 + k / 3) % 1
        r = 60 + 330 * a
        draw.arc([480 - r, 860 - r, 480 + r, 860 + r], 150, 210, fill=lerp_color(YELLOW, (60, 60, 80), a), width=8)
    draw.rounded_rectangle([130, 1120, 250, 1180], radius=14, fill=SKY, outline=WHITE, width=3)
    draw.ellipse([140, 1160, 170, 1190], fill=BLACK)
    draw.ellipse([210, 1160, 240, 1190], fill=BLACK)
    label(draw, CX, 650, "CÂMERAS E RADARES AVISAM", 38, YELLOW)


def v_telemetria(img, draw, t, lt):
    truck(draw, 520, 1050, 0.7)
    for k in range(3):
        a = (t * 0.7 + k / 3) % 1
        r = 40 + 200 * a
        draw.arc([520 - r, 640 - r, 520 + r, 640 + r], 220, 320, fill=lerp_color(CYAN, (60, 60, 80), a), width=8)
    for i, (n, v) in enumerate((("MOTOR", 0.8), ("POSIÇÃO", 1.0), ("DESEMPENHO", 0.6))):
        y = 760 + i * 70
        draw.text((730, y), n, font=font(26), fill=WHITE, anchor="lm")
        draw.rectangle([730, y + 18, 730 + 280 * v, y + 36], fill=GREEN)
    label(draw, CX, 1330, "TELEMETRIA", 40, YELLOW)


def v_autonomo(img, draw, t, lt):
    truck(draw, 640, 1050, 0.9)
    draw.ellipse([CX - 40, 640 - 40, CX + 40, 640 + 40], fill=BLUE, outline=WHITE, width=4)
    draw.text((CX, 640), "GPS", font=font(30), fill=WHITE, anchor="mm")
    flow_dots(draw, [(CX, 690), (500, 840)], t, CYAN, n=3, r=8)
    label(draw, CX, 1330, "SEM MOTORISTA", 44, YELLOW)


S = {}
S["abertura"] = [hook_scene(["363", "TONELADAS", "DE UMA VEZ"], "hook", VID / "hook.mp4", [YELLOW, WHITE, WHITE]),
                 make_scene("PESO", ORANGE, "MAIS DE 60", "ELEFANTES", v_elefantes),
                 make_scene("O PLANO", ORANGE, "POR DENTRO", None, stat("POR DENTRO", "COMO ELE ANDA COM TUDO ISSO", YELLOW, 130))]
S["porque"] = [make_scene("POR QUÊ?", BLUE, "TÃO GRANDE?", None, stat("?", "POR QUE CONSTRUIR TÃO GRANDE?", YELLOW, 300)),
               make_scene("POR QUÊ?", BLUE, "O QUE MANDA", None, stat("CUSTO / t", "O CUSTO POR TONELADA", YELLOW, 150)),
               make_scene("POR QUÊ?", BLUE, "UM GRANDE VENCE", None, bullets(["MAIS CARGA POR VIAGEM", "MENOS MOTORISTAS"], BLUE)),
               make_scene("CARGA", ORANGE, "6 A 7 PASSADAS", None, panel("carga", VID / "carga.mp4", "ESCAVADEIRA ENCHE A CAÇAMBA", "EM CERCA DE 6 A 7 PASSADAS"))]
S["ciclo"] = [make_scene("UM DIA", GREEN, "O MESMO CICLO", None, stat("CICLO", "O MESMO TRABALHO TODO DIA", YELLOW, 170)),
              make_scene("UM DIA", GREEN, "CARREGA, SOBE...", None, v_ciclo),
              make_scene("UM DIA", GREEN, "DIA E NOITE", None, stat("24 h", "EM MUITAS MINAS, QUASE SEM PARAR", YELLOW, 200)),
              make_scene("PESO", GREEN, "VAZIO", None, stat("> 200 t", "O CAMINHÃO VAZIO", YELLOW, 170))]
S["motor"] = [make_scene("O MOTOR", BLUE, "20 CILINDROS", None, v_motor),
              make_scene("O MOTOR", BLUE, "CILINDRADA", None, stat("106 L", "CILINDRADA TOTAL", YELLOW, 200)),
              make_scene("O MOTOR", BLUE, "4 TEMPOS", None, stat("4 TEMPOS", "EM CADA CILINDRO", YELLOW, 170)),
              make_scene("O MOTOR", BLUE, "PUXA AR", None, ciclo(0)),
              make_scene("O MOTOR", BLUE, "COMPRIME", None, ciclo(1)),
              make_scene("O MOTOR", BLUE, "COMBUSTÃO", None, ciclo(2)),
              make_scene("O MOTOR", BLUE, "ESCAPE", None, ciclo(3))]
S["motor2"] = [make_scene("O MOTOR", BLUE, "4 TURBOS", None, stat("4 TURBOS", "ENCHEM OS CILINDROS DE AR", YELLOW, 170)),
               make_scene("ARREFECIMENTO", BLUE, "TIRA O CALOR", None, stat("1.160 L", "DE LÍQUIDO DE ARREFECIMENTO", WATERC, 170)),
               make_scene("COMBUSTÍVEL", BLUE, "TANQUE", None, stat("3.800 L", "DE DIESEL NO TANQUE", YELLOW, 170))]
S["mecanico"] = [make_scene("COMO FUNCIONA", ORANGE, "NÃO GIRA DIRETO", None, v_direto),
                 make_scene("COMO FUNCIONA", ORANGE, "DOIS JEITOS", None, stat("2 JEITOS", "DE LEVAR A FORÇA AO CHÃO", YELLOW, 170)),
                 make_scene("JEITO 1", PURPLE, "MECÂNICO", None, stat("MECÂNICO", "COMO NUM CAMINHÃO COMUM, SÓ QUE GIGANTE", YELLOW, 150)),
                 make_scene("JEITO 1", PURPLE, "MECÂNICO", None, flowv(["MOTOR", "CONVERSOR DE TORQUE", "TRANSMISSÃO", "RODAS DE TRÁS"], None, [HOT, PURPLE, BLUE, GREEN]))]
S["eletrico"] = [make_scene("JEITO 2", ORANGE, "DIESEL-ELÉTRICO", None, stat("DIESEL-ELÉTRICO", "USADO EM MUITOS MODELOS", YELLOW, 110)),
                 make_scene("JEITO 2", ORANGE, "GERADOR", None, v_gerador),
                 make_scene("JEITO 2", ORANGE, "CONTROLE", None, flowv(["ALTERNADOR", "CONVERSOR ELETRÔNICO", "CONTROLA A POTÊNCIA"], None, [PURPLE, BLUE, GREEN])),
                 make_scene("JEITO 2", ORANGE, "MOTORES NAS RODAS", None, v_rodas),
                 make_scene("JEITO 2", ORANGE, "MULTIPLICA A FORÇA", None, stat("43,7 : 1", "REDUÇÃO DE ENGRENAGENS (LIEBHERR T 284)", YELLOW, 170)),
                 make_scene("JEITO 2", ORANGE, "SEM CÂMBIO", None, stat("SEM MARCHAS", "O COMPUTADOR CONTROLA TUDO", YELLOW, 130))]
S["velocidade"] = [make_scene("VELOCIDADE", GREEN, "NO PLANO", None, stat("≈ 60 km/h", "VELOCIDADE MÁXIMA", YELLOW, 150)),
                   make_scene("VELOCIDADE", GREEN, "NA SUBIDA", None, stat("≈ 15 km/h", "NA SUBIDA, CARREGADO", SOFTRED, 150)),
                   make_scene("VELOCIDADE", GREEN, "TRÓLEBUS", None, v_trolley)]
S["estrada"] = [make_scene("ESTRADA", GREEN, "SOB MEDIDA", None, stat("SOB MEDIDA", "AS ESTRADAS DA MINA", YELLOW, 150)),
                make_scene("ESTRADA", GREEN, "LARGA E INCLINADA", None, v_estrada),
                make_scene("PESO NOS EIXOS", GREEN, "VAZIO: 50 / 50", None, v_eixos(False)),
                make_scene("PESO NOS EIXOS", GREEN, "CARREGADO: 33 / 67", None, v_eixos(True))]
S["freio"] = [make_scene("FREIO", PURPLE, "O MAIOR DESAFIO", None, stat("DESCIDA", "O MAIOR DESAFIO", YELLOW, 170)),
              make_scene("FREIO", PURPLE, "MUITO PESO", None, stat("> 600 t", "CARREGADO", YELLOW, 190)),
              make_scene("FREIO", PURPLE, "FREIO COMUM", None, stat("FREIO COMUM", "ESQUENTARIA DEMAIS", SOFTRED, 130)),
              make_scene("FREIO ELÉTRICO", PURPLE, "VIRAM GERADORES", None, v_descida),
              make_scene("FREIO ELÉTRICO", PURPLE, "VIRA CALOR", None, stat("ENERGIA → CALOR", "A RESISTÊNCIA SEGURA O CAMINHÃO", HOT, 110)),
              make_scene("FREIO ELÉTRICO", PURPLE, "GRADES NO TETO", None, v_grade),
              make_scene("FREIO ELÉTRICO", PURPLE, "4.500 kW", None, stat("4.500 kW", "DISSIPADOS PELO FREIO ELÉTRICO", HOT, 170)),
              make_scene("FREIO", PURPLE, "FREIO A DISCO", None, stat("DISCOS", "EM ALGUNS MODELOS, BANHADOS EM ÓLEO", YELLOW, 150))]
S["pneu"] = [make_scene("PNEU", GREEN, "QUASE 4 METROS", None, v_pneu),
             make_scene("PNEU", GREEN, "UMA FORMIGA", "AO LADO", v_formiga),
             make_scene("PNEU", GREEN, "O LIMITE", None, stat("CALOR", "O GRANDE LIMITE DO PNEU", HOT, 190)),
             make_scene("PNEU", GREEN, "CONTROLE", None, bullets(["CONTROLA A VELOCIDADE", "CONTROLA A CARGA", "SENSORES DE PRESSÃO"], GREEN)),
             make_scene("SUSPENSÃO", GREEN, "ÓLEO + NITROGÊNIO", None, susp())]
S["cacamba"] = [make_scene("CAÇAMBA", ORANGE, "DESCARREGA", None, v_tilt),
                make_scene("CAÇAMBA", ORANGE, "VAZIA JÁ PESA", None, stat("> 40 t", "A CAÇAMBA VAZIA", YELLOW, 190)),
                make_scene("CABINE", ORANGE, "LÁ NO ALTO", None, v_escada),
                make_scene("CABINE", ORANGE, "PONTO CEGO", None, stat("PONTO CEGO", "ELE ENXERGA POUCO AO REDOR", SOFTRED, 150)),
                make_scene("SEGURANÇA", ORANGE, "CÂMERAS E RADARES", None, v_radar)]
S["manut"] = [make_scene("MANUTENÇÃO", PURPLE, "CARO PARADO", None, stat("CARO PARADO", "MONITORADO O TEMPO TODO", YELLOW, 150)),
              make_scene("MANUTENÇÃO", PURPLE, "TELEMETRIA", None, v_telemetria),
              make_scene("MANUTENÇÃO", PURPLE, "TROCA DE PNEU", None, stat("PNEU", "TROCADO POR UMA MÁQUINA PRÓPRIA", YELLOW, 190)),
              make_scene("MANUTENÇÃO", PURPLE, "SÓ O ÓLEO", None, stat("> 300 L", "SÓ O ÓLEO DO MOTOR", YELLOW, 190))]
S["futuro"] = [make_scene("FUTURO", GREEN, "AUTÔNOMOS", None, v_autonomo),
               make_scene("FUTURO", GREEN, "SEM DIESEL?", None, stat("BATERIA", "E HIDROGÊNIO: TESTES PARA CORTAR O DIESEL", GREEN, 170))]
S["desfecho"] = [make_desfecho_ig("AGORA VOCÊ SABE!", "CURIOSIDADE DE ENGENHARIA", "@curiosidade.min", "Mais engenharia todo dia")]

ORDER = ["abertura", "porque", "ciclo", "motor", "motor2", "mecanico", "eletrico", "velocidade", "estrada", "freio", "pneu", "cacamba", "manut", "futuro", "desfecho"]
SPLITS = {k: [1] * len(v) for k, v in S.items() if len(v) > 1}

if __name__ == "__main__":
    L.render(ROOT, ORDER, S, SPLITS)
