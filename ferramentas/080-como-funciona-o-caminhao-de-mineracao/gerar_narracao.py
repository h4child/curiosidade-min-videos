"""Narração do vídeo 080 (versão longa, ~5 min): caminhão de mineração. edge-tts pt-BR-AntonioNeural, +20%."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import shorts_lib as L

L.RATE = "+20%"
SEGMENTS = [
    ('abertura', 'Este caminhão carrega trezentas e sessenta e três toneladas de uma vez. Isso é o peso de mais de sessenta elefantes! Hoje você vai ver, por dentro, como ele consegue andar com tudo isso.'),
    ('porque', 'Por que construir um caminhão tão grande? Porque, numa mina, o que manda é o custo por tonelada. Um caminhão maior leva mais carga por viagem, e precisa de menos motoristas para mover a mesma pedra. Escavadeiras gigantes enchem a caçamba em cerca de seis ou sete passadas.'),
    ('ciclo', 'Um dia de trabalho é sempre o mesmo ciclo. Ele é carregado, sobe a rampa da mina, descarrega e volta vazio. E repete isso dia e noite, em muitas minas, quase sem parar. Vazio, ele pesa mais de duzentas toneladas.'),
    ('motor', 'O coração do caminhão é um motor diesel de vinte cilindros. Ele tem quatro mil cavalos de potência e mais de cem litros de cilindrada. Como em qualquer diesel, cada cilindro faz quatro tempos. Primeiro, ele puxa ar. Depois, comprime esse ar até ficar muito quente. Então o combustível é injetado, pega fogo sozinho e empurra o pistão para baixo. Por fim, o pistão sobe de novo e expulsa os gases pelo escapamento.'),
    ('motor2', 'Quatro turbos enchem os cilindros de ar, para queimar mais combustível a cada giro. Todo esse calor precisa ir embora: o sistema de arrefecimento leva mais de mil litros de líquido. E o tanque guarda cerca de três mil e oitocentos litros de diesel.'),
    ('mecanico', 'Mas o motor não gira as rodas direto. Existem dois jeitos de levar essa força até o chão. O primeiro é mecânico. Um conversor de torque e uma transmissão de várias marchas levam a força às rodas de trás, como num caminhão comum, só que gigante.'),
    ('eletrico', 'O segundo jeito é o diesel-elétrico, usado em muitos modelos. O motor gira um gerador, o alternador, que faz eletricidade. Essa corrente passa por um conversor eletrônico, que controla a potência com precisão. Depois ela chega a motores elétricos instalados dentro das rodas de trás. Cada motor gira uma redução de engrenagens que multiplica a força mais de quarenta vezes. Não há caixa de marchas: o computador só controla a tensão e a corrente.'),
    ('velocidade', 'A velocidade máxima fica por volta de sessenta quilômetros por hora. Na subida, carregado, ela cai para uns quinze quilômetros por hora. Para ajudar, algumas minas instalam fios elétricos sobre a rampa, como num trólebus, e o caminhão sobe bem mais rápido.'),
    ('estrada', 'As estradas da mina são feitas sob medida. Elas são largas e têm inclinação em torno de dez por cento. Quando está vazio, o peso se divide meio a meio entre os eixos. Carregado, dois terços ficam nas rodas de trás.'),
    ('freio', 'Descer com tanta carga é o maior desafio. Um caminhão carregado pode pesar mais de seiscentas toneladas. Os freios comuns esquentariam demais. Então, na descida, o sistema elétrico faz o caminho inverso: os motores das rodas viram geradores. A resistência que eles criam segura o caminhão, e a energia sai em forma de calor. Esse calor é jogado em grades de resistores no teto, ventiladas por grandes ventoinhas. Esse freio elétrico pode dissipar até quatro mil e quinhentos quilowatts. Quando o caminhão precisa parar de vez, entram os freios a disco, que em alguns modelos ficam banhados em óleo.'),
    ('pneu', 'Os pneus têm quase quatro metros de altura. Do lado deles, uma pessoa parece uma formiga. O grande limite do pneu é o calor: rodar rápido demais com carga demais pode derreter a borracha por dentro. Por isso, muitas minas controlam a velocidade e a carga, e acompanham a pressão dos pneus por sensores. A suspensão usa cilindros com óleo e gás nitrogênio, que funcionam como molas e amortecem os buracos.'),
    ('cacamba', 'Para descarregar, cilindros hidráulicos levantam a caçamba, e a pedra escorre em segundos. A caçamba vazia já pesa mais de quarenta toneladas. O motorista sobe por uma escada até a cabine, lá no alto. De lá, ele enxerga pouco ao redor. Por isso, câmeras e radares avisam sobre carros pequenos e pessoas perto do caminhão.'),
    ('manut', 'Por ser tão caro parado, o caminhão é monitorado o tempo todo. Um sistema de telemetria acompanha a saúde do motor, a localização e o desempenho. Para trocar um pneu, a mina usa uma máquina própria, porque ele é pesado demais para erguer à mão. Só o óleo do motor passa de trezentos litros.'),
    ('futuro', 'Muitas minas já usam caminhões autônomos, sem motorista, guiados por GPS e sensores. E já existem testes com caminhões a bateria e a hidrogênio, para cortar o diesel.'),
    ('desfecho', 'Manda pra um amigo e vê de novo: são mesmo sessenta elefantes? Curte, salva e segue o Curiosidade Min!'),
]

if __name__ == "__main__":
    L.gen_narration(Path(__file__).parent / "assets" / "audio", SEGMENTS, max_total=305)
