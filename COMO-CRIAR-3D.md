# Como criar os vídeos 3D (e quais vídeos são 3D x 2D)

> **Próximos vídeos 3D: siga o [RELATORIO-VIDEOS-VIVOS.md](RELATORIO-VIDEOS-VIVOS.md)** (27/12/2026).

> **Padrão atual (23/12/2026):** siga o [ROTEIRO-MESTRE.md](ROTEIRO-MESTRE.md). A imagem principal é filmagem real livre com destaques rastreados sobre o objeto; o 3D deste guia fica para o que não dá para filmar. Modelo: vídeo 180 em `ferramentas/remotion3d/modelo-filmagem-real/LEIA-ME.md` (cenas com `real:` em `src/sets/v180.tsx`, overlays em `RealOver` no `Explainer.tsx`; o Explainer importa `public/180/tracks.json`, troque o id ao criar outro vídeo).

Resumo: **os vídeos novos são 3D de verdade** (cenas 3D procedurais com câmera de cinema, feitas em Remotion + three.js). Os vídeos antigos foram feitos em 2D ou pseudo-3D com Python. Este guia explica o motor 3D atual. Para o fluxo com mídia real (Pexels/NASA), veja `GUIA_CRIAR_VIDEOS.md`.

## 1. Quais vídeos são 3D e quais são 2D

| Tipo | Vídeos | Como foi feito |
|---|---|---|
| **3D atual (Remotion + three.js, câmera de cinema)** | 106 (gota de sangue) e os 20 do dia a dia: 117, 119, 122, 124, 127, 129, 132, 134, 137, 139, 142, 144, 153, 155, 158, 160, 163, 165, 168, 170 | Código em `ferramentas/remotion3d/` |
| **Pseudo-3D em Python** (malhas próprias, `mesh3d.py`) | 070 (estômago), 071 (lago Nyos), 072 (ponto Nemo), 082 (viagem de um prompt) | PIL + malhas paramétricas, sem câmera de cinema |
| **2D** (ilustração em PIL, quadro a quadro) | 001 a 067 (engenharia, geologia, psicologia, cebola), 068 a 069 e maioria dos virais antigos | `ferramentas/vlib.py`, `eng_lib.py` |
| **Mídia real** (trechos Pexels/NASA/NOAA + legenda/gráficos por cima) | 079 em diante com clipes reais, e os virais de espaço (NASA) | `ferramentas/midia.py`, `shorts_lib.py` |

A lista completa e atual está em `INDICE.md`. Regra do projeto (20/12/2026): **todo vídeo novo usa jogo de câmeras** (planos com movimentos diferentes, nunca câmera parada).

## 2. Pipeline 3D

```
scripts/<id>.py  ->  audio.py  ->  remotion render  ->  finish.sh  ->  repositório
 (roteiro)          (voz+música)    (3D + legenda)       (compressão)
```

1. **Roteiro** (`scripts-exemplo/152.py`): `SLUG`, `TITLE`, `HOOK` (gancho em letras grandes), `SC` = lista de `(frase, chip)` onde cada frase vira **um plano** e `chip` é a etiqueta colorida `(texto, cor)` ou `None`; mais `CAP` (legenda do Instagram), `TAGS` e `FATOS` (fontes). Frases curtas, números por extenso, final sem "inscreva-se".
2. **Áudio** (`python3 audio.py <id>`): narração com edge-tts, voz **pt-BR-AntonioNeural** (`rate +8%`, `pitch -6Hz`), com tempo de cada palavra (para legenda palavra por palavra), silêncios cortados, trilha sintetizada (acordes, arpejo, bumbo) e `public/<id>/mix.wav` + `props.json`. Termos difíceis podem ser trocados por grafia fonética no dicionário `PH` do roteiro. No container, o edge-tts precisa do proxy (`HTTPS_PROXY`, já tratado no script).
3. **Cenas 3D** (`src/sets/v<id>.tsx`): uma lista de `SceneDef` (um item por frase), cada um com `bg` (gradiente de fundo), `cam` (movimento de câmera) e `set` (objetos 3D em função do tempo `t`). Peças prontas em `src/sets/common.tsx` e `src/lib.tsx`: `Box`, `Sph`, `Cyl`, `Tor`, `Cap`, `Floor`, `Water`, `Glow`, `Swarm` etc. O vídeo é montado por `Explainer.tsx` (cenas, legenda, gancho, chips, áudio).
4. **Render**: `npx remotion render src/index.ts Video raw/<id>.mp4 --props=public/<id>/props.json --crf=24 --concurrency=4` (composição `Video`, 720x1280, 24 fps; duração vem do `props.total`). Sem GPU o three.js roda por software; calcule ~6 min por vídeo de 30 s com 4 núcleos.
5. **Acabamento**: `sh finish.sh <id>` (H.264 crf 28, loudnorm -14 LUFS, faststart) e a capa é o quadro em 1,2 s.
6. **Publicar**: pasta `5-virais/<NNN-slug>/` com `video.mp4`, `capa.jpg`, `legenda.txt`, `hashtags.txt`, `informacoes.txt`; atualizar `INDICE.md`, `README.md` e `links.md` (próximo número livre no `INDICE.md`).

`worker.sh` roda uma fila de ids (`/tmp/w/queue.txt`) fazendo áudio, render e finish em sequência.

## 3. Instalação

```
npm i remotion@4.0.250 @remotion/cli@4.0.250 @remotion/three@4.0.250 @remotion/bundler@4.0.250 @remotion/renderer@4.0.250 \
      three@0.160 @react-three/fiber@8 react@18 react-dom@18 typescript@5.5
pip install edge-tts soundfile numpy Pillow
```
Também precisa de `ffmpeg`. Em ambiente sem navegador, aponte `Config.setBrowserExecutable(...)` em `remotion.config.ts` para um `chrome-headless-shell` (o caminho do arquivo é o do container onde foi criado; ajuste). O código-fonte está em `ferramentas/remotion3d/` (`package.json`, `src/`, `audio.py`, `finish.sh`, `worker.sh`). Ele lê os roteiros de `/tmp/w/scripts/` e escreve em `/tmp/w/`; copie os roteiros para lá ou ajuste os caminhos no topo de `audio.py`.

## 4. Regras de câmera (cinema)

Arquivo `src/camera.ts`. Cada plano é um `Shot` com um movimento; use **um movimento diferente por plano** e deixe o fim de um plano parecido com o início do seguinte.

- Movimentos: `dolly` (push-in/pull-out), `truck` (travelling lateral), `pan`, `tilt`, `orbit`, `crane` (sobe/desce), `dollyZoom` (vertigo), `dutch` (câmera inclinada), `whipPan`, `still`.
- Easing `inOut`/`smooth` por padrão (começa e termina suave); `linear` só em perseguição.
- `handheld` de 0 (tripé) a 1 (câmera na mão forte); 0,15 a 0,3 dá vida sem enjoar.
- Regra dos terços com `thirds()`; ângulo baixo dá poder, alto dá visão geral.
- Câmera que segue a ação: calcular `eye/target` a cada instante a partir da posição do objeto.
- Vertical 9:16: fov menor (36 a 46) e assunto no centro.
- Não implementado: profundidade de campo (rack focus). Detalhes e demos em `ferramentas/remotion3d/camera-README.md`.

## 5. Layout seguro (interface do Instagram)

Quadro de 720x1280 (no 1080x1920 multiplique por 1,5). A interface dos Reels cobre o topo e, principalmente, a parte de baixo e o lado direito.

- **Gancho** (1º plano): `top: 120 px`; a etiqueta (chip) do 1º plano fica em `top: 560 px`; nos demais, o chip fica em `top: 150 px`.
- **Legenda palavra por palavra**: `bottom: 190 px`, com 20 px de margem lateral, fonte Impact 62 px com contorno preto. Ela é subida em relação ao padrão antigo para ficar fora da área dos botões do Instagram.
- **O desenho 3D** deve ficar centralizado e um pouco acima do centro, longe dos ~190 px de baixo e dos ~120 px de cima. Se for ajustar, edite `src/Explainer.tsx` (posições da legenda e dos chips) e a posição do alvo da câmera em cada cena.
- Regra geral (vale também para os vídeos 2D/mídia real): nada importante nos ~250 px de cima nem nos ~340 px de baixo do quadro 1080x1920.

## 6. Regras de conteúdo (análise de desempenho)

Gancho em letras grandes já no 1º quadro, 25 a 50 s, uma cena nova a cada 3 a 4 s, narração Antonio, sem pedido de "inscreva-se", legenda com gancho e 3 a 5 hashtags. Fatos conferidos com fonte em `informacoes.txt`.

## 7. Lições do motor

- `metalness` alto fica preto sem mapa de ambiente (limitado a 0,3 em `lib.tsx`).
- TypeScript tem que ser 5.x.
- Dentro do `ThreeCanvas`, troque a câmera com `useThree().camera` num layout effect.
- `LatheGeometry` precisa de pontos com y crescente; luz pontual perto da câmera estoura (intensidade 1 a 2).
- Um quadro 3D leva ~4 s para testar; para conferir, renderize só alguns quadros com `remotion still` antes do render completo.
