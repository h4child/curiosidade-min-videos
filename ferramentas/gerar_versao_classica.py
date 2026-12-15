"""Gera uma segunda versao de um video ja finalizado, com um trecho de musica
classica tocando bem baixo por baixo do audio original (narracao + SFX).
Nao mexe no arquivo original -- sempre grava em "<entrada>_classica.mp4".

Uso:
    python gerar_versao_classica.py <video_final.mp4> <musica.mp3> <offset_s> [--duracao_video D] [--volume 0.07]
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path


def ffprobe_duration(path: Path) -> float:
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
        capture_output=True, text=True, check=True,
    )
    return float(r.stdout.strip())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video", type=Path)
    ap.add_argument("musica", type=Path)
    ap.add_argument("offset", type=float, help="Ponto (segundos) da musica onde comecar o trecho")
    ap.add_argument("--volume", type=float, default=0.07)
    args = ap.parse_args()

    if not args.video.exists():
        sys.exit(f"Video nao encontrado: {args.video}")
    if not args.musica.exists():
        sys.exit(f"Musica nao encontrada: {args.musica}")

    dur = ffprobe_duration(args.video)
    saida = args.video.with_name(args.video.stem + "_classica.mp4")

    filt = (
        f"[1:a]atrim=start={args.offset}:duration={dur},asetpts=PTS-STARTPTS,"
        f"volume={args.volume},afade=t=in:st=0:d=1.5,afade=t=out:st={max(dur-1.5,0)}:d=1.5[music];"
        f"[0:a][music]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[aout]"
    )

    cmd = [
        "ffmpeg", "-y",
        "-i", str(args.video),
        "-i", str(args.musica),
        "-filter_complex", filt,
        "-map", "0:v", "-map", "[aout]",
        "-c:v", "copy",
        "-c:a", "aac", "-b:a", "192k",
        str(saida),
    ]
    subprocess.run(cmd, check=True, capture_output=True)
    print("OK ->", saida)


if __name__ == "__main__":
    main()
