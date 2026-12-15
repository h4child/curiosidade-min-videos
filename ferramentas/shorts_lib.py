"""Biblioteca compartilhada dos Shorts (1080x1920, 30fps).

Os 5 videos criados a partir de 2026-10-01 (lingua-do-gato-escova,
petricor-cheiro-de-chuva, dedos-enrugam-na-agua, bluetooth-rei-viking,
sensor-impressao-digital) importam daqui em vez de copiar ~400 linhas cada.
Cada pasta de video continua tendo seus 3 scripts (gerar_narracao.py,
render_video.py, gerar_audio_final.py), so que finos: so o roteiro e as cenas.
"""
import asyncio
import json
import math
import subprocess
import wave
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

CHANNEL_ASSETS = Path(__file__).resolve().parent.parent.parent / "assets"

W, H = 1080, 1920
FPS = 30
SR = 44100

PINK = (255, 27, 109)
MAGENTA = (184, 18, 127)
DARKPURPLE = (93, 31, 93)
WHITE = (255, 255, 255)
RED = (220, 40, 40)
CYAN = (80, 220, 230)
GREEN = (150, 255, 180)
SOFTRED = (255, 130, 130)
BLACK = (10, 10, 15)
NAVY_TOP = (10, 14, 30)
NAVY_BOTTOM = (25, 10, 30)

FONT_PATH = "C:/Windows/Fonts/arialbd.ttf"
VOICE = "pt-BR-AntonioNeural"
RATE = "+8%"
MIN_TOTAL_S = 15
MAX_TOTAL_S = 45


def font(size):
    return ImageFont.truetype(FONT_PATH, int(size))


# ---------- utilidades ----------

def ease_out_cubic(t):
    t = max(0.0, min(1.0, t))
    return 1 - (1 - t) ** 3


def clamp01(t):
    return max(0.0, min(1.0, t))


def lerp(a, b, f):
    return a + (b - a) * f


def lerp_color(c1, c2, f):
    f = clamp01(f)
    return tuple(int(c1[i] + (c2[i] - c1[i]) * f) for i in range(3))


def make_bg_gradient():
    grad = Image.new("RGB", (1, H), BLACK)
    for y in range(H):
        grad.putpixel((0, y), lerp_color(NAVY_TOP, NAVY_BOTTOM, y / (H - 1)))
    return grad.resize((W, H))


BG = make_bg_gradient()


def text_with_shadow(draw, xy, text, f, fill, anchor="mm", stroke=None):
    x, y = xy
    if stroke:
        draw.text((x, y), text, font=f, fill=fill, anchor=anchor,
                  stroke_width=stroke[0], stroke_fill=stroke[1])
    else:
        draw.text((x + 4, y + 4), text, font=f, fill=(0, 0, 0), anchor=anchor)
        draw.text((x, y), text, font=f, fill=fill, anchor=anchor)


def head(draw, text, y, size=40, color=WHITE, stroke=MAGENTA, sw=4, x=W / 2):
    """Linha de titulo/rotulo padrao com contorno."""
    text_with_shadow(draw, (x, y), text, font(size), color, stroke=(sw, stroke))


def paste_scaled(img, pil_img, cx, cy, width_px):
    aspect = pil_img.height / pil_img.width
    w = max(2, int(width_px))
    h = max(2, int(w * aspect))
    resized = pil_img.resize((w, h), Image.LANCZOS)
    img.paste(resized, (int(cx - resized.width / 2), int(cy - resized.height / 2)),
              resized if resized.mode == "RGBA" else None)


def darken_for_text(img, amount=100):
    ov = Image.new("RGBA", (W, H), (0, 0, 0, amount))
    img.paste(Image.alpha_composite(img.convert("RGBA"), ov).convert("RGB"), (0, 0))


def vignette_bar(img, y0, y1, amount=150):
    """Faixa escura translucida atras de texto sobre video/foto."""
    ov = Image.new("RGBA", (W, y1 - y0), (0, 0, 0, amount))
    img.paste(Image.alpha_composite(img.crop((0, y0, W, y1)).convert("RGBA"), ov).convert("RGB"), (0, y0))


# ---------- video real de fundo ----------

class VideoClipReader:
    def __init__(self, path, start=0.0, top_crop=0, bottom_crop=0, xfrac=0.5, loop=False):
        self.path, self.start, self.loop = str(path), start, loop
        self.top_crop, self.bottom_crop, self.xfrac = top_crop, bottom_crop, xfrac
        self.frame_bytes = W * H * 3
        self.last_frame = None
        self._open(start)

    def _open(self, start):
        crop_h = f"crop=iw:ih-{self.top_crop + self.bottom_crop}:0:{self.top_crop}," \
            if (self.top_crop or self.bottom_crop) else ""
        vf = (f"{crop_h}scale=-2:{H}:flags=lanczos,"
              f"crop={W}:{H}:(iw-{W})*{self.xfrac}:0,fps={FPS}")
        cmd = ["ffmpeg", "-v", "error", "-ss", str(start), "-i", self.path,
               "-vf", vf, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
        self.proc = subprocess.Popen(cmd, stdout=subprocess.PIPE)

    def read(self):
        data = self.proc.stdout.read(self.frame_bytes)
        if len(data) < self.frame_bytes and self.loop:
            self.proc.stdout.close()
            self.proc.wait()
            self._open(self.start)
            data = self.proc.stdout.read(self.frame_bytes)
        if len(data) < self.frame_bytes:
            return self.last_frame
        self.last_frame = Image.frombytes("RGB", (W, H), data)
        return self.last_frame


_clip_readers = {}


def video_frame(key, path, start=0.0, **kw):
    if key not in _clip_readers:
        _clip_readers[key] = VideoClipReader(path, start=start, **kw)
    return _clip_readers[key].read()


# ---------- foto real ----------

_photo_cache = {}


def _load_cover(path, zmax):
    k = ("cover", str(path))
    if k not in _photo_cache:
        im = Image.open(path).convert("RGB")
        s = max(W / im.width, H / im.height) * zmax
        _photo_cache[k] = im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.LANCZOS)
    return _photo_cache[k]


def kenburns_cover(img, path, t, dur, z0=1.0, z1=1.15, focus=(0.5, 0.5)):
    """Foto cobrindo a tela inteira, com zoom lento (Ken Burns)."""
    zmax = max(z0, z1)
    base = _load_cover(path, zmax)
    z = lerp(z0, z1, clamp01(t / max(dur, 0.01))) / zmax
    # recorte com a proporcao da tela (z=1 => maior recorte possivel)
    cw = min(base.width, (base.height * z) * W / H)
    ch = cw * H / W
    cx = focus[0] * base.width
    cy = focus[1] * base.height
    x0 = min(max(0, cx - cw / 2), base.width - cw)
    y0 = min(max(0, cy - ch / 2), base.height - ch)
    crop = base.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((W, H), Image.BILINEAR)
    img.paste(crop)


def photo_fit(img, path, t, dur, cy=H * 0.45, width_frac=0.94, z0=1.0, z1=1.08, radius=30):
    """Foto inteira (sem cortar) centralizada, com fundo borrado e zoom suave."""
    k = ("fit", str(path))
    if k not in _photo_cache:
        im = Image.open(path).convert("RGB")
        bg = im.copy()
        s = max(W / bg.width, H / bg.height)
        bg = bg.resize((int(bg.width * s) + 1, int(bg.height * s) + 1))
        bx, by = (bg.width - W) // 2, (bg.height - H) // 2
        bg = bg.crop((bx, by, bx + W, by + H)).filter(ImageFilter.GaussianBlur(40))
        ov = Image.new("RGB", (W, H), (0, 0, 0))
        bg = Image.blend(bg, ov, 0.55)
        _photo_cache[k] = (im, bg)
    im, bg = _photo_cache[k]
    img.paste(bg)
    z = lerp(z0, z1, clamp01(t / max(dur, 0.01)))
    w = int(W * width_frac * z)
    maxh = int(H * 0.52)
    h = int(w * im.height / im.width)
    if h > maxh:
        h = maxh
        w = int(h * im.width / im.height)
    r = im.resize((w, h), Image.LANCZOS)
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, w - 1, h - 1], radius=radius, fill=255)
    img.paste(r, (int(W / 2 - w / 2), int(cy - h / 2)), mask)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([W / 2 - w / 2, cy - h / 2, W / 2 + w / 2, cy + h / 2], radius=radius,
                        outline=WHITE, width=4)
    return (int(W / 2 - w / 2), int(cy - h / 2), w, h)


# ---------- CTA ----------

_THUMBS = None


def _thumbs():
    global _THUMBS
    if _THUMBS is None:
        _THUMBS = Image.open(CHANNEL_ASSETS / "thumbs_up.png").convert("RGBA")
    return _THUMBS


def draw_like_button(img, cx, cy, scale, pulse):
    s = scale * (1 + 0.06 * math.sin(pulse * 2 * math.pi))
    paste_scaled(img, _thumbs(), cx, cy, 260 * s)


def draw_subscribe_button(draw, cx, cy, w, h, t):
    glow = int(20 * (0.5 + 0.5 * math.sin(t * 2 * math.pi)))
    col = (RED[0], max(0, RED[1] - glow), max(0, RED[2] - glow))
    draw.rounded_rectangle([cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2], radius=h / 2, fill=col)
    draw.text((cx, cy), "INSCREVA-SE", font=font(46), fill=WHITE, anchor="mm")


def make_desfecho(title, subtitle, more):
    """Retorna a cena de CTA (curtir + inscrever-se) com textos do tema."""
    def scene_desfecho(img, draw, t, dur):
        lt = clamp01(t / dur)
        pop = ease_out_cubic(clamp01(lt / 0.3))
        text_with_shadow(draw, (W / 2, 340), title, font(64 * (0.8 + 0.2 * pop)), WHITE, stroke=(5, MAGENTA))
        text_with_shadow(draw, (W / 2, 430), subtitle, font(34), WHITE, stroke=(3, MAGENTA))
        if lt > 0.25:
            bt = clamp01((lt - 0.25) / 1.0)
            draw_like_button(img, W / 2, H / 2 - 60, ease_out_cubic(min(bt * 2, 1)), t)
            text_with_shadow(draw, (W / 2, H / 2 + 260), "CURTE O VÍDEO!", font(60), RED, stroke=(5, WHITE))
        if lt > 0.55:
            st = ease_out_cubic(clamp01((lt - 0.55) / 0.3))
            draw_subscribe_button(draw, W / 2, H / 2 + 460, 560 * (0.7 + 0.3 * st), 130, t)
        if lt > 0.92:
            text_with_shadow(draw, (W / 2, H / 2 + 620), more, font(36), WHITE, stroke=(3, MAGENTA))
    return scene_desfecho


def _heart_points(cx, cy, size, n=60):
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n
        x = 16 * math.sin(a) ** 3
        y = 13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a)
        pts.append((cx + x * size / 34, cy - y * size / 34))
    return pts


def make_desfecho_ig(title, subtitle, handle, more):
    """CTA de Reels (Instagram): curtir + salvar + seguir @perfil. Sem 'inscreva-se' (isso e do YouTube)."""
    def scene_desfecho(img, draw, t, dur):
        lt = clamp01(t / dur)
        pop = ease_out_cubic(clamp01(lt / 0.3))
        text_with_shadow(draw, (W / 2, 420), title, font(64 * (0.8 + 0.2 * pop)), WHITE, stroke=(5, MAGENTA))
        text_with_shadow(draw, (W / 2, 510), subtitle, font(34), WHITE, stroke=(3, MAGENTA))
        if lt > 0.2:
            bt = ease_out_cubic(clamp01((lt - 0.2) / 0.25))
            beat = 1 + 0.07 * math.sin(t * 2 * math.pi)
            draw.polygon(_heart_points(W / 2 - 170, 800, 330 * bt * beat), fill=PINK)
            # icone de salvar (marcador)
            bx, by, bw, bh = W / 2 + 170, 800, 190 * bt, 250 * bt
            draw.polygon([(bx - bw / 2, by - bh / 2), (bx + bw / 2, by - bh / 2), (bx + bw / 2, by + bh / 2),
                          (bx, by + bh * 0.22), (bx - bw / 2, by + bh / 2)], outline=WHITE, width=12)
            text_with_shadow(draw, (W / 2, 1040), "CURTE E SALVA!", font(60), WHITE, stroke=(5, MAGENTA))
        if lt > 0.5:
            st = ease_out_cubic(clamp01((lt - 0.5) / 0.3))
            w, h = 700 * (0.7 + 0.3 * st), 130
            cy = 1210
            draw.rounded_rectangle([W / 2 - w / 2, cy - h / 2, W / 2 + w / 2, cy + h / 2], radius=h / 2,
                                   fill=lerp_color(PINK, (255, 140, 40), 0.5 + 0.5 * math.sin(t * 3)))
            draw.text((W / 2, cy), "SEGUIR " + handle, font=font(44), fill=WHITE, anchor="mm")
        if lt > 0.85:
            text_with_shadow(draw, (W / 2, 1360), more, font(36), WHITE, stroke=(3, MAGENTA))
    return scene_desfecho


# ---------- legendas ----------

def load_words(audio_dir, name):
    return json.loads((Path(audio_dir) / f"{name}_words.json").read_text(encoding="utf-8"))


def build_captions(audio_dir, name, offset):
    words = load_words(audio_dir, name)
    chunks, cur, cur_start = [], [], None
    for w in words:
        if cur_start is None:
            cur_start = w["start"]
        cur.append(w["text"])
        if len(cur) >= 5 or (w["start"] + w["dur"]) - cur_start >= 2.0:
            chunks.append({"text": " ".join(cur), "start": offset + cur_start,
                           "end": offset + w["start"] + w["dur"]})
            cur, cur_start = [], None
    if cur:
        last = words[-1]
        chunks.append({"text": " ".join(cur), "start": offset + cur_start,
                       "end": offset + last["start"] + last["dur"]})
    return chunks


MAX_CAPTION_WIDTH = W - 100
# Linha de base da legenda. Padrao YouTube Shorts; videos de Reels sobrescrevem (L.CAPTION_Y = ...)
# pra ficar acima da area coberta pela interface do Instagram (~340px de baixo).
CAPTION_Y = H - 220


def wrap_to_width(draw, words, f):
    lines, cur = [], []
    for w in words:
        trial = " ".join(cur + [w])
        bbox = draw.textbbox((0, 0), trial, font=f, stroke_width=6)
        if bbox[2] - bbox[0] > MAX_CAPTION_WIDTH and cur:
            lines.append(" ".join(cur))
            cur = [w]
        else:
            cur.append(w)
    if cur:
        lines.append(" ".join(cur))
    return lines


def draw_caption(draw, t, captions):
    for c in captions:
        if c["start"] <= t <= c["end"] + 0.15:
            words = [w.upper() for w in c["text"].split()]
            size = 58
            while size > 30:
                f = font(size)
                lines = wrap_to_width(draw, words, f)
                if len(lines) <= 2:
                    break
                size -= 4
            else:
                f = font(size)
                lines = wrap_to_width(draw, words, f)
            line_h = size + 10
            y0 = CAPTION_Y - (len(lines) - 1) * line_h
            for i, line in enumerate(lines):
                text_with_shadow(draw, (W / 2, y0 + i * line_h), line, f, WHITE, stroke=(6, BLACK))
            return


# ---------- narracao ----------

async def _gen_one(audio_dir, name, text):
    import edge_tts
    out = Path(audio_dir) / f"{name}.mp3"
    communicate = edge_tts.Communicate(text, VOICE, rate=RATE)
    sentences = []
    with open(out, "wb") as f:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "SentenceBoundary":
                sentences.append({"text": chunk["text"], "start": chunk["offset"] / 1e7,
                                  "dur": chunk["duration"] / 1e7})
    words = []
    for s in sentences:
        toks = s["text"].split()
        weights = [len(w) + 1 for w in toks]
        total_w = sum(weights)
        t = s["start"]
        for tok, w in zip(toks, weights):
            d = s["dur"] * w / total_w
            words.append({"text": tok, "start": t, "dur": d})
            t += d
    (Path(audio_dir) / f"{name}_words.json").write_text(
        json.dumps(words, ensure_ascii=False, indent=2), encoding="utf-8")
    return out


def ffprobe_duration(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                        "-of", "json", str(path)], capture_output=True, text=True, check=True)
    return float(json.loads(r.stdout)["format"]["duration"])


def gen_narration(audio_dir, segments, max_total=MAX_TOTAL_S):
    audio_dir = Path(audio_dir)
    audio_dir.mkdir(parents=True, exist_ok=True)

    async def main():
        durations = {}
        for name, text in segments:
            path = await _gen_one(audio_dir, name, text)
            durations[name] = ffprobe_duration(path)
            print(f"{name}: {durations[name]:.2f}s")
        total = sum(durations.values())
        print(f"TOTAL narracao: {total:.2f}s")
        if not (MIN_TOTAL_S <= total <= max_total):
            raise SystemExit(f"Duracao fora do intervalo ({MIN_TOTAL_S}-{max_total}s): {total:.2f}s")
        (audio_dir / "durations.json").write_text(json.dumps(durations, indent=2), encoding="utf-8")
    asyncio.run(main())


# ---------- timeline / sub-cenas sincronizadas por frase ----------

def sub_bounds(audio_dir, name, dur, n_subs, splits):
    """Instantes (relativos ao inicio do segmento) em que cada sub-cena comeca.

    `splits` = quantas FRASES cada sub-cena cobre (ex.: [2, 1, 1]); a troca de
    cena cai exatamente no inicio da primeira palavra da frase seguinte, pra
    cena sempre bater com o que esta sendo dito. Sem `splits`, divide igual.
    """
    if n_subs == 1:
        return [0.0]
    if not splits:
        return [dur * i / n_subs for i in range(n_subs)]
    assert len(splits) == n_subs, (name, splits, n_subs)
    words = load_words(audio_dir, name)
    starts, first = [], True
    for w in words:
        if first:
            starts.append(w["start"])
            first = False
        if w["text"].rstrip().endswith((".", "!", "?")):
            first = True
    assert sum(splits) == len(starts), f"{name}: {len(starts)} frases, splits somam {sum(splits)}"
    bounds, idx = [0.0], 0
    for s in splits[:-1]:
        idx += s
        bounds.append(starts[idx])
    return bounds


def build_timeline(audio_dir, order, scenes, splits):
    durations = json.loads((Path(audio_dir) / "durations.json").read_text())
    offset, timeline, captions, cuts = 0.0, [], [], []
    for name in order:
        d = durations[name]
        fns = scenes[name]
        bounds = sub_bounds(audio_dir, name, d, len(fns), splits.get(name))
        for i, fn in enumerate(fns):
            s = bounds[i]
            e = bounds[i + 1] if i + 1 < len(bounds) else d
            timeline.append((offset + s, offset + e, fn))
            if i > 0:
                cuts.append(offset + s)
        captions.extend(build_captions(audio_dir, name, offset))
        offset += d
        if name != order[-1]:
            cuts.append(offset)
    return timeline, captions, offset, cuts


def render(root, order, scenes, splits=None):
    root = Path(root)
    audio_dir = root / "assets" / "audio"
    out_dir = root / "output"
    out_dir.mkdir(exist_ok=True)
    timeline, captions, total, cuts = build_timeline(audio_dir, order, scenes, splits or {})
    (out_dir / "cuts.json").write_text(json.dumps(cuts))
    print(f"Total: {total:.2f}s -> {int(total * FPS)} frames; cuts={[round(c, 2) for c in cuts]}")
    out_path = out_dir / "video_mudo.mp4"
    cmd = ["ffmpeg", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
           "-i", "-", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "veryfast",
           str(out_path)]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    n_frames = int(total * FPS)
    for i in range(n_frames):
        t = i / FPS
        s, e, fn = timeline[-1]
        for s0, e0, f0 in timeline:
            if s0 <= t < e0:
                s, e, fn = s0, e0, f0
                break
        img = BG.copy()
        draw = ImageDraw.Draw(img, "RGBA")
        fn(img, draw, t - s, e - s)
        draw_caption(draw, t, captions)
        proc.stdin.write(img.tobytes())
        if i % 90 == 0:
            print(f"frame {i}/{n_frames} t={t:.1f}s", flush=True)
    proc.stdin.close()
    proc.wait()
    for r in _clip_readers.values():
        r.proc.kill()
    print("OK ->", out_path)


# ---------- audio final (narracao + SFX sintetizados) ----------

def _decode_mp3(path):
    cmd = ["ffmpeg", "-v", "error", "-i", str(path), "-f", "s16le", "-acodec", "pcm_s16le",
           "-ac", "1", "-ar", str(SR), "-"]
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0


def _whoosh(dur=0.4):
    n = int(dur * SR)
    noise = np.random.uniform(-1, 1, n)
    t = np.arange(n) / SR
    env = np.sin(np.pi * t / dur) ** 2
    return (np.convolve(noise, np.ones(30) / 30, mode="same") * env * 0.35).astype(np.float32)


def _click(dur=0.12):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 2200 * t) * np.exp(-t * 40) * 0.6).astype(np.float32)


def _mix_add(base, sfx, start_time):
    s = int(start_time * SR)
    e = min(len(base), s + len(sfx))
    if s < len(base):
        base[s:e] += sfx[: e - s]


def build_audio(root, order):
    root = Path(root)
    audio_dir, out_dir = root / "assets" / "audio", root / "output"
    narration = np.concatenate([_decode_mp3(audio_dir / f"{n}.mp3") for n in order])
    total = len(narration) / SR
    mix = narration.copy()
    for ct in json.loads((out_dir / "cuts.json").read_text()):
        _mix_add(mix, _whoosh(), max(0.0, ct - 0.05))
    _mix_add(mix, _click(), max(0.0, total - 0.35))
    peak = np.max(np.abs(mix))
    if peak > 0.98:
        mix = mix / peak * 0.98
    out_wav = out_dir / "audio_final.wav"
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes((mix * 32767).astype(np.int16).tobytes())
    print(f"Narracao total: {total:.2f}s  OK ->", out_wav)
