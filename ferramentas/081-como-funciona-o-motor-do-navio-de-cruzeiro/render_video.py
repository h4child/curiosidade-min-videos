"""Vídeo 081 (versão longa) - motor do navio de cruzeiro. Gancho no 1º quadro; uma cena por frase."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import shorts_lib as L
from vlib2 import *  # noqa: F401,F403
from v081.render_video import v_seis, v_bolas, v_direto, v_gerador, v_luzes, v_agua, v_pod, v_giro

ROOT = Path(__file__).parent
VID = ROOT / "assets" / "video"
L.CAPTION_Y = H - 430


def v_thrusters(img, draw, t, lt):
    from v081.render_video import _hull
    y = 850
    _hull(draw, y)
    for yy in (y - 250, y - 160, y + 200):
        draw.rectangle([CX - 150, yy - 14, CX + 150, yy + 14], fill=(70, 70, 90), outline=WHITE, width=2)
        a = 0.5 + 0.5 * math.sin(t * 5)
        arrow(draw, CX - 150, yy, CX - 150 - 70 * a - 20, yy, WATERC, 8, 20)
        arrow(draw, CX + 150, yy, CX + 150 + 70 * a + 20, yy, WATERC, 8, 20)
    label(draw, CX, 1330, "THRUSTERS: HÉLICES LATERAIS", 38, YELLOW)


def v_seis_n(n):
    def v(img, draw, t, lt):
        for i in range(6):
            r, c = divmod(i, 3)
            x, y = 90 + c * 300, 640 + r * 260
            on = i < n
            draw.rounded_rectangle([x, y + 40, x + 270, y + 220], radius=16, fill=(60, 64, 80) if on else (35, 38, 50),
                                   outline=WHITE if on else (90, 90, 110), width=4)
            if on:
                piston_bank(draw, x + 15, y, 4, t + i * 0.4, 0, w=50, h=120, gap=10)
            draw.text((x + 135, y + 190), "MOTOR %d" % (i + 1), font=font(26), fill=WHITE if on else (110, 110, 130), anchor="mm")
        label(draw, CX, 1260, "%d MOTORES LIGADOS" % n, 48, YELLOW)
    return v


def v_ventoinha_gas(img, draw, t, lt):
    draw.rounded_rectangle([200, 700, 880, 1000], radius=30, fill=(50, 54, 72), outline=WHITE, width=5)
    for k in range(5):
        a = (t * 0.6 + k / 5) % 1
        draw.ellipse([260 + a * 540 - 16, 780 - 16, 260 + a * 540 + 16, 780 + 16], fill=(150, 150, 160))
    draw.text((CX, 900), "LAVADOR DE GASES", font=font(40), fill=WHITE, anchor="mm")
    label(draw, CX, 1100, "TIRA O ENXOFRE DA FUMAÇA", 40, GREEN)


S = {}
S["abertura"] = [hook_scene(["130 MIL", "CAVALOS", "NUM NAVIO"], "hook", VID / "hook.mp4", [YELLOW, WHITE, WHITE]),
                 make_scene("MOTORES", BLUE, "SEIS MOTORES", "DIESEL GIGANTES", v_seis),
                 make_scene("O PLANO", ORANGE, "DA COMBUSTÃO", "ATÉ A HÉLICE", stat("DO DIESEL", "ATÉ A HÉLICE", YELLOW, 120))]
S["motor"] = [make_scene("O MOTOR", BLUE, "QUATRO TEMPOS", None, ciclo(2)),
              make_scene("O CILINDRO", BLUE, "QUASE MEIO METRO", None, lambda i, d, t, lt: v_bolas(i, d, t, lt, False)),
              make_scene("O CILINDRO", BLUE, "2 BOLAS DE FUTEBOL", None, v_bolas),
              make_scene("O MOTOR", BLUE, "3 DE 16 + 3 DE 12", "CILINDROS EM V", stat("3 × 16 + 3 × 12", "CILINDROS EM V", YELLOW, 130)),
              make_scene("O MOTOR", BLUE, "GIRAM DEVAGAR", None, stat("< 1.000", "VOLTAS POR MINUTO", YELLOW, 170))]
S["injecao"] = [make_scene("COMBUSTÍVEL", PURPLE, "INJEÇÃO ELETRÔNICA", None, stat("COMMON RAIL", "INJEÇÃO CONTROLADA POR COMPUTADOR", YELLOW, 120)),
                make_scene("COMBUSTÍVEL", PURPLE, "NA HORA CERTA", None, bullets(["QUANDO INJETAR", "QUANTO INJETAR", "EM CADA CILINDRO"], PURPLE)),
                make_scene("COMBUSTÍVEL", PURPLE, "MELHOR CONTROLE", None, bullets(["MELHOR CONTROLE DA CARGA", "MENOS MANUTENÇÃO"], GREEN)),
                make_scene("TURBO", PURPLE, "TURBOCOMPRESSOR", None, flowv(["GASES DO ESCAPE", "TURBINA GIRA", "EMPURRA MAIS AR", "MAIS POTÊNCIA"])),
                make_scene("RESFRIAMENTO", BLUE, "ÁGUA DO MAR", "LEVA O CALOR", flowv(["MOTOR QUENTE", "ÁGUA DE RESFRIAMENTO", "TROCADOR DE CALOR", "ÁGUA DO MAR"], None, [HOT, ORANGE, PURPLE, BLUE])),
                make_scene("MEIO AMBIENTE", GREEN, "LAVADORES", "DE GASES", v_ventoinha_gas)]
S["eletrico"] = [make_scene("COMO FUNCIONA", ORANGE, "NÃO GIRA A HÉLICE", None, v_direto),
                 make_scene("COMO FUNCIONA", ORANGE, "GERADORES", None, v_gerador),
                 make_scene("COMO FUNCIONA", ORANGE, "DIESEL-ELÉTRICO", None, stat("DIESEL-ELÉTRICO", "MOTOR → GERADOR → QUADRO ELÉTRICO", YELLOW, 100)),
                 make_scene("COMO FUNCIONA", ORANGE, "DOIS DESTINOS", None, flowv(["QUADRO ELÉTRICO", "PROPULSÃO (HÉLICES)", "RESTO DO NAVIO"], None, [PURPLE, BLUE, GREEN]))]
S["uso"] = [make_scene("PROPULSÃO", BLUE, "MOTORES ELÉTRICOS", "GIRAM AS HÉLICES", stat("HÉLICES", "GIRADAS POR MOTORES ELÉTRICOS", YELLOW, 150)),
            make_scene("RESTO DO NAVIO", GREEN, "LUZES, ELEVADORES", "COZINHAS...", v_luzes),
            make_scene("VANTAGEM", ORANGE, "SÓ LIGA O", "QUE PRECISA", stat("SÓ O NECESSÁRIO", "LIGA OS MOTORES QUE PRECISA", YELLOW, 100)),
            make_scene("NO PORTO", GREEN, "POUCOS MOTORES", None, v_seis_n(2)),
            make_scene("A TODA VELOCIDADE", HOT, "OS SEIS JUNTOS", None, v_seis_n(6))]
S["azipod"] = [make_scene("PROPULSÃO", PURPLE, "PODS GIRATÓRIOS", None, v_pod),
               make_scene("PROPULSÃO", PURPLE, "AZIPOD", None, v_giro),
               make_scene("POTÊNCIA", PURPLE, "TRÊS AZIPODS", None, stat("3 × 20 MW", "NO HARMONY OF THE SEAS", YELLOW, 150)),
               make_scene("MANOBRAS", BLUE, "THRUSTERS", None, v_thrusters)]
S["controle"] = [make_scene("OPERAÇÃO", GREEN, "SALA DE CONTROLE", None, stat("24 HORAS", "ENGENHEIROS MONITORAM TUDO", YELLOW, 150)),
                 make_scene("SENSORES", GREEN, "O QUE ELES MEDEM", None, bullets(["TEMPERATURA", "PRESSÃO", "VIBRAÇÃO"], GREEN)),
                 make_scene("MANUTENÇÃO", GREEN, "TROCA ANTES", "DE QUEBRAR", stat("ANTES", "A PEÇA É TROCADA ANTES DE QUEBRAR", YELLOW, 170))]
S["agua"] = [make_scene("BÔNUS", BLUE, "ÁGUA DOCE", "DO MAR", v_agua),
             make_scene("BÔNUS", BLUE, "3.300 TONELADAS", "POR DIA", stat("3.300 t", "DE ÁGUA DOCE POR DIA (CLASSE OASIS)", WATERC, 170)),
             make_scene("SEGURANÇA", GREEN, "SISTEMA DUPLICADO", None, bullets(["UM MOTOR FALHA", "OS OUTROS ASSUMEM"], GREEN))]
S["futuro"] = [make_scene("FUTURO", ORANGE, "E O FUTURO?", None, stat("?", "O QUE VEM A SEGUIR", YELLOW, 300)),
               make_scene("FUTURO", ORANGE, "GÁS NATURAL", "LIQUEFEITO", stat("GNL", "EMITE MENOS POLUENTES QUE O DIESEL", GREEN, 220))]
S["desfecho"] = [make_desfecho_ig("AGORA VOCÊ SABE!", "CURIOSIDADE DE ENGENHARIA", "@curiosidade.min", "Mais engenharia todo dia")]

ORDER = ["abertura", "motor", "injecao", "eletrico", "uso", "azipod", "controle", "agua", "futuro", "desfecho"]
SPLITS = {k: [1] * len(v) for k, v in S.items() if len(v) > 1}

if __name__ == "__main__":
    L.render(ROOT, ORDER, S, SPLITS)
