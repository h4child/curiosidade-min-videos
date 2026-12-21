# three.js + Remotion: A viagem de uma gota de sangue

Vídeo vertical 1080x1920, 10,3 s: 3D feito em three.js (@remotion/three) e montagem, legendas e áudio no Remotion. Vídeo pronto: `5-virais/106-a-viagem-de-uma-gota-de-sangue` no repositório curiosidade-min-videos.

## Como renderizar
```
cd remotion-threejs
npm install remotion @remotion/cli @remotion/three @remotion/bundler @remotion/renderer three @react-three/fiber@8 react@18 react-dom@18
npx remotion render src/index.ts Gota out/gota.mp4 --gl=angle --concurrency=4 --crf=18
```
- Sem GPU: `--gl=angle` (SwiftShader). Ajuste o caminho do Chrome em `remotion.config.ts` (chrome-headless-shell). Render ~5 min com 4 threads.
- Áudio: `audio/tts.py` gera a narração (edge-tts, voz Antonio) e `audio/mix.py` mistura narração + trilha sintetizada em `public/mix.wav` (já incluído) e grava `src/words.json` (tempos das palavras para legendas).

## Arquivos
- `src/Body.tsx`: corpo translúcido, costelas, pulmões, coração pulsando.
- `src/Vessel.tsx`: artéria até capilar, hemácias instanciadas, hemácia em destaque, tecido, moléculas de O2.
- `src/Video.tsx`: câmera, cenas, legendas, áudio.

## Lições
- Dentro do ThreeCanvas, mude a câmera com `useThree().camera` num layout effect (`makeDefault` não vale).
- `LatheGeometry` precisa de pontos com y crescente, senão as normais ficam invertidas.
- Luz pontual perto da câmera estoura; use intensidade ~1-2.

Status: teste do motor. O corpo é estilizado (não anatomicamente exato).

## Direção de câmera (camera.ts)
`src/camera.ts` = roteiro de câmera por cena (`Shot[]`) avaliado com `directCamera(shots,t)` e aplicado com `applyPose`. Exemplo completo: `src/DemoCam.tsx` (`npx remotion render src/index.ts CameraDemo out/cam.mp4 --gl=angle`).
Movimentos: still, dolly (push-in/pull-out), truck (travelling), pan, tilt (com seguimento), orbit, crane (up/down), dollyZoom (vertigo), dutch, whipPan; easing inOut/smooth/in/out; câmera na mão (`handheld` 0-1); `thirds()` para regra dos terços; ângulo baixo/alto pela altura do eye. Continuidade: o fim de um plano deve igualar o início do próximo (ou cortar casado).
Não incluso: rack focus/profundidade de campo.

## Técnicas do teste da corrida (20/12/2026) — `exemplo-corrida/Race.tsx`, `audio.py`
- Câmera que segue a ação: `pose(t,u)` recalcula eye/target a cada instante a partir da posição dos carros (`pack(t)`, `lead(t)`); ease `linear` nos planos de perseguição.
- 4 planos em 4 s: dolly baixo em perseguição, travelling lateral (paralaxe), pan+zoom+dutch fixo na linha de chegada (câmera de frente para o pelotão, sem poste na frente), crane up + órbita.
- Foto finish: instantes de cruzamento por carro (`TF`), flash branco, texto com pop, confete com física simples.
- Velocidade: meio-fio listrado, postes e faixas repetidos ao longo da pista; rodas com giro proporcional à posição; chama de escape.
- Enquadramento vertical 9:16: fov vertical menor (36-42), câmera mais alta que o meio-fio, assunto no centro.
- Áudio sintetizado (numpy): motor com harmônicos, trocas de marcha, 2 carros desafinados, whoosh a cada corte, torcida + bipe no final.
