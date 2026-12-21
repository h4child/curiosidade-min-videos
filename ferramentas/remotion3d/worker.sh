#!/bin/bash
# fila: /tmp/w/queue.txt (um id por linha). feitos em /tmp/w/done.txt, falhas em /tmp/w/failed.txt
# Cada etapa é verificada; só marca "feito" se tudo passou e as saídas foram validadas.
set -uo pipefail
cd /tmp/w/rm; mkdir -p /tmp/w/raw /tmp/w/out; touch /tmp/w/done.txt /tmp/w/failed.txt
LOG=/tmp/w/worker.log

# mp4 legível e (se $2 dado) com duração dentro de 1,5 s do esperado
valid_mp4() {
  local f=$1 exp=${2:-} d
  [ -s "$f" ] || return 1
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f") || return 1
  [ -n "$d" ] && awk -v d="$d" 'BEGIN{exit !(d>1)}' || return 1
  if [ -n "$exp" ]; then
    awk -v d="$d" -v e="$exp" 'BEGIN{x=d-e; if(x<0)x=-x; exit !(x<=1.5)}' || return 1
  fi
  ffmpeg -v error -i "$f" -f null - 2>&1 | grep -q . && return 1
  return 0
}
# áudio não vazio com duração > 1 s
valid_audio() {
  local f=$1 d
  [ -s "$f" ] || return 1
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f") || return 1
  [ -n "$d" ] && awk -v d="$d" 'BEGIN{exit !(d>1)}'
}
fail() { echo "FALHA $N: $1 $(date +%T)" >> $LOG; echo "$N" >> /tmp/w/failed.txt; }

process() {
  # 1) áudio
  if [ ! -f public/$N/props.json ] || ! valid_audio public/$N/mix.wav; then
    rm -f public/$N/props.json
    python3 audio.py $N >> $LOG 2>&1 || { fail "audio.py"; return 1; }
    [ -s public/$N/props.json ] && valid_audio public/$N/mix.wav || { fail "áudio vazio/inválido"; return 1; }
  fi
  local TOTAL; TOTAL=$(python3 -c "import json,sys;print(json.load(open('public/$N/props.json'))['total'])") || { fail "props.json ilegível"; return 1; }
  # 2) render: bruto existente só vale se íntegro; escreve em temporário e move após validar
  if [ -f /tmp/w/raw/$N.mp4 ] && ! valid_mp4 /tmp/w/raw/$N.mp4 "$TOTAL"; then
    echo "raw $N inválido, refazendo" >> $LOG; rm -f /tmp/w/raw/$N.mp4
  fi
  if [ ! -f /tmp/w/raw/$N.mp4 ]; then
    local TMP=/tmp/w/raw/$N.part.mp4
    rm -f $TMP
    npx remotion render src/index.ts Video $TMP --props=public/$N/props.json --crf=24 --concurrency=4 >> /tmp/w/render_$N.log 2>&1 \
      || { rm -f $TMP; fail "render"; return 1; }
    valid_mp4 $TMP "$TOTAL" || { rm -f $TMP; fail "render gerou MP4 inválido"; return 1; }
    mv $TMP /tmp/w/raw/$N.mp4 || { fail "mv raw"; return 1; }
  fi
  # 3) finish: também via temporário (finish.sh escreve em out/<id>.mp4 e .png)
  rm -f /tmp/w/out/$N.mp4 /tmp/w/out/$N.png
  sh finish.sh $N >> $LOG 2>&1 || { rm -f /tmp/w/out/$N.mp4 /tmp/w/out/$N.png; fail "finish.sh"; return 1; }
  if ! valid_mp4 /tmp/w/out/$N.mp4 "$TOTAL" || [ ! -s /tmp/w/out/$N.png ]; then
    rm -f /tmp/w/out/$N.mp4 /tmp/w/out/$N.png; fail "saída final inválida"; return 1
  fi
  return 0
}

while [ ! -f /tmp/w/STOP ]; do
  N=$(cat /tmp/w/done.txt /tmp/w/failed.txt | grep -vxFf - /tmp/w/queue.txt | head -1)
  if [ -z "$N" ]; then sleep 10; continue; fi
  echo "== $N $(date +%T)" >> $LOG
  if process; then
    echo $N >> /tmp/w/done.txt; echo "ok $N $(date +%T)" >> $LOG   # só aqui marca concluído
  fi
done
