"""Narração do vídeo 081 (motor do navio de cruzeiro). edge-tts pt-BR-AntonioNeural, ritmo acelerado (~1,12x)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import shorts_lib as L

L.RATE = "+20%"
SEGMENTS = [
    ('abertura', 'Um navio de cruzeiro gigante esconde mais de cem mil cavalos de potência no casco. São seis motores diesel enormes!'),
    ('cilindro', 'Cada cilindro desses motores tem quase meio metro de diâmetro. Cabem duas bolas de futebol lado a lado.'),
    ('eletrico', 'Mas eles não giram a hélice direto. Eles giram geradores, e a eletricidade vai para motores elétricos.'),
    ('hotel', 'A mesma eletricidade acende as luzes e liga os elevadores. E ainda faz água doce a partir da água do mar.'),
    ('azipod', 'A propulsão fica em pods giratórios, os azipods. Eles giram em trezentos e sessenta graus, e o navio quase dispensa o leme.'),
    ('desfecho', 'Manda pra um amigo que ama cruzeiro e vê de novo o começo. Curte, salva e segue o Curiosidade Min!'),
]

if __name__ == "__main__":
    L.gen_narration(Path(__file__).parent / "assets" / "audio", SEGMENTS, max_total=60)
