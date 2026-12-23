9# Como criar um vídeo novo (guia completo)

Serve para qualquer sessão (ou pessoa) criar um Reel só com este repositório. O código está em `ferramentas/`; o exemplo pronto para copiar está em `ferramentas/exemplo-video/` (é o vídeo do concreto armado; os clipes dele ficam no `videos_ia`, então troque os caminhos de `assets/video/` pelos seus clipes). Os vídeos antigos (001-067) foram feitos com outro processo (narração Chatterbox, ilustração completa) e não seguem este guia.


> **PADRÃO OBRIGATÓRIO (23/12/2026):** todo vídeo segue o [ROTEIRO-MESTRE.md](ROTEIRO-MESTRE.md) (capa, abertura, narração, música **e efeitos sonoros**, legendas, conclusão, chamada de interação, 1080x1920 a 30 fps, checklist final). Imagem principal = **filmagem real livre com destaques desenhados sobre o objeto conforme a fala**, e 3D só onde não dá para filmar. Modelo completo: `ferramentas/remotion3d/modelo-filmagem-real/` (vídeo 180). Em caso de conflito, o ROTEIRO-MESTRE vence este guia.

## 1. Regras fixas

- **Para Instagram:** Reels 9:16 (1080x1920, 30 fps, H.264 + AAC). Final com "curte, salva e segue @curiosidade.min", sem "inscreva-se" (isso é de YouTube).
- **Área segura:** nada importante nos ~250 px de cima nem nos ~340 px de baixo (interface dos Reels). A legenda queimada fica em `L.CAPTION_Y = H - 430`.
- **Mídia real antes de criar:** primeiro pesquisar na internet vídeos e fotos reais de licença livre (item 3). Diagramas feitos por código só onde não existir imagem que mostre o fato. **O vídeo sempre abre com vídeo real** (tela cheia), nunca com imagem parada.
- **Fatos conferidos:** datas, nomes e números vêm de fontes (item 2). O que for aproximado vai em "O QUE É APROXIMADO" no `informacoes.txt`.
- Duração: 30 a 90 s (a biblioteca recusa narração fora de 15-45 s por padrão; para mais, passar `max_total=95` em `gen_narration`).
- Não publicar no Instagram sem o Rodgger pedir.

## 2. Roteiro

1. **Escolher o tema ao acaso.** Se o Rodgger não indicar o assunto, o tema é aleatório: sorteie de qualquer área (natureza, corpo humano, história, tecnologia, animais, física, comida, cidades, linguagem, esportes, espaço, etc.), sem seguir os exemplos deste guia e sem repetir o tema ou a área do último vídeo do repositório (confira a lista no README). Nada neste guia indica um assunto: os exemplos (concreto armado, NASA) são só de como fazer.
2. Pesquisar os fatos em fontes confiáveis para aquele tema (órgãos oficiais, enciclopédias, universidades, revistas científicas, fabricantes). Anotar a fonte de cada número.
3. Escrever os `SEGMENTS` em `gerar_narracao.py`: lista `(nome, texto)`. Frases curtas, **com acento certo desde o início**, números por extenso ("mil oitocentos e sessenta e sete") para a voz ler direito. Não começar com "Você sabia".
4. Cada frase vira uma cena (veja `SPLITS` no passo 5). A ordem das cenas tem de seguir a ordem em que os fatos são ditos.
5. Último segmento: o final de Instagram ("Curte, salva e segue o Curiosidade Min pra mais ...!").

## 3. Mídia real (buscar ANTES de montar)

Fontes que funcionaram (use a que combinar com o tema; vale buscar outras também):
- **NASA / JPL** (domínio público): `science.nasa.gov/photojournal` e `assets.science.nasa.gov` (GIF/MOV baixam com curl).
- **Pexels** (licença livre, sem atribuição obrigatória): a página `pexels.com` dá 403 no curl, mas o arquivo baixa. Ache o link `videos.pexels.com/video-files/<id>/<arquivo>.mp4` (aparece como `file-url` no link "Edit in Canva" da página, por exemplo numa busca na web) e baixe com `curl -L -A "Mozilla/5.0" -o clipe.mp4 <url>`.
- **Wikimedia Commons** (CC, exige atribuição): a API costuma dar 429 por muito tempo; se bloquear, use as outras fontes. Para vídeos grandes, a versão `transcoded/` 1080p resolve o 429.
- Pixabay: licença livre, mas o download direto pode exigir navegador.

**Ferramenta pronta: `ferramentas/midia.py`** (só `python3` + `ffmpeg`/`curl`):
- `midia.py nasa "tema"` e `midia.py ia "tema"` listam vídeos de domínio público (NASA; Internet Archive só com licença de domínio público/CC0 ou coleção Prelinger/NASA). Funcionam sem chave.
- Pexels: com `PEXELS_API_KEY` (grátis em pexels.com/api) use `midia.py pexels-busca "tema"` (vídeos verticais); sem chave, ache o id numa busca na web e use `midia.py baixa pexels <id> <pasta>` (testado: baixa o arquivo pelo id).
- `midia.py baixa <nasa|ia|pexels> <id> <pasta>` baixa e anota fonte, título e licença em `<pasta>/creditos.json` (use no `informacoes.txt`).
- `midia.py prep <entrada> <saida.mp4> <ini> <dur>` corta, deixa 1080x1920 30 fps sem áudio; `midia.py quadros <video> <png>` faz a folha de contato para ver ANTES de usar (corte trechos sem cartão de título, marca d'água ou corte de cena no meio).
- Nos virais (pipeline do lote 8: `stagev3.py` + `vcommon.py`), basta pôr o clipe preparado em `<video>/clips/<nome>.mp4` e `clip='<nome>'` na cena: o fundo vira o vídeo real e só o texto/chips ficam por cima. A abertura sempre usa clipe real. Exemplo: 105.
- Pixabay (se precisar): a URL direta do vídeo aparece no HTML da busca como `file-url=`.

Como usar:
- Olhar um quadro de cada clipe antes de usar (ffmpeg `-ss 3 -frames:v 1`).
- Cortar e padronizar: `ffmpeg -ss <ini> -t <dur> -i orig.mp4 -an -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" -c:v libx264 -crf 22 -pix_fmt yuv420p -r 30 clipe.mp4` (painel 16:9) ou `scale=1080:1920:...,crop=1080:1920` (abertura em tela cheia a partir de vídeo vertical; de um 16:9, `scale=-2:1920,crop=1080:1920`).
- Guardar em `assets/video/` da pasta de trabalho e anotar autor, ID e licença.
- Imagem ilustrativa que não mostra exatamente o processo citado deve ser dita como "ilustrativa" no `informacoes.txt`.

## 4. Ambiente (Linux na nuvem ou Windows)

- `pip install edge-tts numpy Pillow` e `ffmpeg`/`ffprobe` no PATH.
- Os scripts usam `C:/Windows/Fonts/arialbd.ttf`. No Linux: criar uma pasta de trabalho com o caminho relativo `C:/Windows/Fonts/arialbd.ttf` como link para `LiberationSans-Bold.ttf` e rodar os scripts de dentro dela.
- Atrás de proxy, acrescentar o certificado (ex.: `~/.ccr/ca-bundle.crt`) ao `cacert.pem` do `certifi` para o edge-tts funcionar.
- Voz: `pt-BR-AntonioNeural` (edge-tts).

## 5. Montar e renderizar

1. Copiar `ferramentas/exemplo-video/` para uma pasta nova (por exemplo `meu-video/`), mantendo `shorts_lib.py` e `eng_lib.py` uma pasta acima dela (os scripts fazem `sys.path.insert` da pasta pai).
2. Editar `gerar_narracao.py` (roteiro) e rodar: gera `assets/audio/*.mp3` e o tempo de cada palavra.
3. Editar `render_video.py`: uma função por cena, `make_scene(...)` para cena com título/diagrama, `panel_video(...)` para vídeo real num painel, `make_cover_scene(...)` para a abertura em tela cheia, `make_desfecho_ig(...)` para o final. `ORDER` lista os segmentos e `SPLITS` diz quantas frases cada sub-cena cobre (a troca de cena cai na primeira palavra da frase seguinte). Rodar: gera `output/video_mudo.mp4`.
4. `gerar_audio_final.py`: mistura narração + efeitos (whoosh nas trocas, click no fim) em `output/audio_final.wav`. Lista os mesmos segmentos de `ORDER`.
5. Juntar: `ffmpeg -y -i output/video_mudo.mp4 -i output/audio_final.wav -c:v copy -c:a aac -b:a 192k -shortest output/<nome>_short.mp4`
6. Música de fundo baixinha: `python ferramentas/gerar_versao_classica.py output/<nome>_short.mp4 <musica.mp3> <offset_s>` gera `<nome>_short_classica.mp4` (volume ~7%). Use música de licença livre (ex.: Kevin MacLeod, CC BY 4.0, que exige crédito) e cite faixa e offset no `informacoes.txt`. As músicas estão no repositório privado `videos_ia` (`assets/preview_music/classica/`).
7. **Olhar os quadros** (um a cada ~8 s) antes de aprovar: texto sobreposto, legenda colidindo, vídeo esticado, clipe que acaba antes da cena, margens do Instagram.
8. Se o render for interrompido, `video_mudo.mp4` fica truncado: rodar de novo até o fim.

## 5b. Erros que já aconteceram

- Roteiro sem acento; legenda sobre outro elemento; imagem larga esticada para vertical; sub-cenas fora da ordem em que os fatos são ditos; interromper o render; digitar `draw.text(..., font(44), ...)` sem `font=` (dá erro de argumento duplicado).

## 6. Entrega neste repositório

1. Pasta `tema/NNN-slug/` (temas: `1-engenharia`, `2-geologia`, `3-psicologia`, `4-curiosidades-do-dia-a-dia`, `5-virais`). NNN = próximo número livre (hoje: 106; veja o INDICE.md).
2. Arquivos: `video.mp4` (o `_short_classica.mp4`), `capa.jpg` (`ffmpeg -ss 1 -i video.mp4 -frames:v 1 -q:v 2 capa.jpg`), `legenda.txt` (gancho + corpo + "Segue @curiosidade.min..." + hashtags + créditos), `hashtags.txt`, `informacoes.txt` (título, série, duração, fontes, créditos de mídia e música, o que é aproximado, roteiro, dicas).
3. Atualizar a tabela do tema em `README.md` (número, título, duração, link da pasta), o contador de vídeos e o "próximo número livre", e `links.md`.
4. **Push direto na `main`, sem PR** (pedido do Rodgger). Nunca publicar no Instagram sem ele pedir.
5. Se tiver acesso ao `videos_ia` (privado), guardar lá o código-fonte do vídeo em `videos/<nome>/` e atualizar `CONTEXTO_CANAL.md`.
