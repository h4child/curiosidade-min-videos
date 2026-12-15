"""Narração do vídeo 080 (caminhão de mineração). edge-tts pt-BR-AntonioNeural, ritmo acelerado (~1,12x)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import shorts_lib as L

L.RATE = "+20%"
SEGMENTS = [
    ('abertura', 'Este caminhão carrega trezentas e sessenta e três toneladas de uma vez. Isso é o peso de mais de sessenta elefantes!'),
    ('motor', 'O motor tem vinte cilindros e quatro mil cavalos de potência. Cada cilindro tem mais de cinco litros.'),
    ('eletrico', 'Mas o motor não gira as rodas direto. Em muitos modelos, ele gira um gerador, que faz eletricidade. Essa energia move motores elétricos dentro das rodas de trás.'),
    ('freio', 'Na descida, os motores viram geradores e freiam o caminhão. A energia vira calor em grades de resistores.'),
    ('pneu', 'Cada pneu tem quase quatro metros de altura. Do lado dele, uma pessoa parece uma formiga.'),
    ('desfecho', 'Manda pra um amigo e vê de novo: são mesmo sessenta elefantes? Curte, salva e segue o Curiosidade Min!'),
]

if __name__ == "__main__":
    L.gen_narration(Path(__file__).parent / "assets" / "audio", SEGMENTS, max_total=60)
