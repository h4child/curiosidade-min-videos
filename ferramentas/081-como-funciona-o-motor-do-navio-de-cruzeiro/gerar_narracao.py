"""Narração do vídeo 081 (versão longa, ~3 min): motor do navio de cruzeiro. edge-tts pt-BR-AntonioNeural, +20%."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import shorts_lib as L

L.RATE = "+20%"
SEGMENTS = [
    ('abertura', 'Um navio de cruzeiro gigante esconde mais de cem mil cavalos de potência no casco. São seis motores diesel enormes! Vamos ver como cada peça trabalha, da combustão até a hélice.'),
    ('motor', 'Esses motores são de quatro tempos, como os de carro, só que muito maiores e mais lentos. Cada cilindro tem quase meio metro de diâmetro. Cabem duas bolas de futebol lado a lado. Três motores têm dezesseis cilindros, e três têm doze, todos em forma de V. Eles giram devagar, bem menos de mil voltas por minuto.'),
    ('injecao', 'A injeção de combustível é eletrônica, em um sistema chamado common rail. Ela controla quando e quanto combustível entra em cada cilindro. Isso melhora o controle da carga e espaça as manutenções. Turbocompressores usam os gases do escapamento para empurrar mais ar para dentro dos cilindros. Todo esse calor é levado embora por água, que é resfriada com água do mar em trocadores de calor. Muitos navios também têm lavadores de gases, que limpam o enxofre da fumaça.'),
    ('eletrico', 'Mas esses motores não giram a hélice direto. Cada um gira um gerador, e a eletricidade vai para um grande quadro elétrico. É o sistema diesel-elétrico. Do quadro, a energia segue para dois lados: a propulsão e o resto do navio.'),
    ('uso', 'Na propulsão, motores elétricos giram as hélices. No resto do navio, a energia acende as luzes, liga os elevadores, o ar-condicionado e as cozinhas. Esse jeito tem uma grande vantagem: o navio liga só os motores de que precisa. Parado no porto, poucos bastam. A toda velocidade, os seis trabalham juntos.'),
    ('azipod', 'A hélice fica num pod giratório, o azipod, com o motor elétrico dentro dele. Ele gira trezentos e sessenta graus, e por isso o navio quase dispensa o leme. Os maiores navios têm três azipods de vinte megawatts, como o Harmony of the Seas. Para manobrar no porto, existem hélices laterais, os thrusters, de cinco megawatts e meio cada.'),
    ('controle', 'Uma equipe de engenheiros monitora tudo numa sala de controle, dia e noite. Sensores medem a temperatura, a pressão e a vibração de cada motor. Assim, uma peça pode ser trocada antes de quebrar.'),
    ('agua', 'E os motores ainda ajudam a produzir água doce. O calor que sobra aquece a água do mar, que evapora e vira água potável: mais de três mil toneladas por dia, num navio dessa classe. Por segurança, o sistema é duplicado: se um motor falha, os outros assumem.'),
    ('futuro', 'E o futuro? Navios novos já queimam gás natural liquefeito, que emite menos poluentes que o diesel comum.'),
    ('desfecho', 'Manda pra um amigo que ama cruzeiro e vê de novo o começo. Curte, salva e segue o Curiosidade Min!'),
]

if __name__ == "__main__":
    L.gen_narration(Path(__file__).parent / "assets" / "audio", SEGMENTS, max_total=185)
