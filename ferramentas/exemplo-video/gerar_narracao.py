"""Narracao (edge-tts, voz masculina PT-BR). Reels de ate ~90s. Logica em ../_lib/shorts_lib.py."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import shorts_lib as L

SEGMENTS = [
    ('abertura', 'Como funciona o concreto armado? Ele sustenta prédios e pontes gigantes. Mas sozinho, o concreto tem um ponto fraco.'),
    ('fraqueza', 'O concreto aguenta muito peso apertando, mas rompe fácil quando é esticado. Numa viga que entorta, a parte de baixo racha.'),
    ('p1', 'Primeiro problema: como resistir a ser esticado? Em mil oitocentos e sessenta e sete, o jardineiro Joseph Monier patenteou vasos de concreto com tela de aço dentro. O aço aguenta esticar, e o concreto aguenta apertar.'),
    ('porque', 'E isso funciona porque aço e concreto dilatam quase igual com o calor, e o concreto protege o aço da ferrugem.'),
    ('p2', 'Segundo problema: o concreto armado ainda racha um pouco sob carga. A partir de mil novecentos e vinte e oito, o engenheiro francês Eugène Freyssinet criou o concreto protendido: o aço é esticado antes, e aperta o concreto, que quase não racha.'),
    ('p3', 'Terceiro problema: concreto com muita água fica poroso e fraco. A partir dos anos mil novecentos e setenta, os aditivos superplastificantes permitiram usar menos água, e fazer concreto bem mais resistente.'),
    ('p4', 'Quarto problema: se a água chega no aço, ele enferruja e racha o concreto. Por isso o aço fica coberto por vários centímetros de concreto.'),
    ('desfecho', 'Curte, salva e segue o Curiosidade Min pra mais engenharia!'),
]

if __name__ == "__main__":
    L.gen_narration(Path(__file__).parent / "assets" / "audio", SEGMENTS, max_total=95)
