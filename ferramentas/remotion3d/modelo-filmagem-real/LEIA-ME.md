# Modelo: vídeo com filmagem real + destaques + 3D (vídeo 180, bússola)

Padrão aprovado pelo Rodgger em 23/12/2026. Imagem principal = filmagem real livre (Pexels/NASA/Internet Archive); sobre ela, destaques desenhados que seguem o objeto conforme a fala; 3D só onde não há como filmar.

Fluxo:
1. Roteiro em `scripts-exemplo/180.py` (frase = cena; chip = rótulo).
2. `python3 audio.py 180` (voz Narrador + música) e `python3 sfx.py public/180/mix.wav public/180/props.json mix_fx.wav` (efeitos sonoros).
3. Baixar clipes: `https://www.pexels.com/download/video/<id>/` (ids achados por busca na web). Conferir quadros antes de usar.
4. `mkclips.py` corta cada clipe (9:16, fundo desfocado), grava `public/180/clips/cN.mp4` e **rastreia a ponta vermelha da agulha** por cor, gerando `tracks.json` (um ponto por quadro). Para outro objeto, troque a máscara de cor e o centro.
5. Em `src/sets/v180.tsx`, cenas com `real: {src, kind, track}` usam o clipe; `kind` = `tip` (círculo na ponta), `magnet` (barras N/S sobre a agulha), `decl` (linhas e ângulo), `plain` (só o clipe). Cenas sem `real` são 3D. Os overlays ficam em `RealOver` (`src/Explainer.tsx`).
6. Render: `npx remotion render src/index.ts Video raw/180.mp4 --props=public/180/props.json --crf=22`; depois `ffmpeg` escala para 1080x1920, 30 fps, troca o áudio por `mix_fx.wav` e aplica loudnorm -14 LUFS.
Créditos dos clipes em `informacoes.txt` do vídeo. `public-180/tracks.json` é o rastreio usado no 180 (o Explainer importa `public/180/tracks.json`).
