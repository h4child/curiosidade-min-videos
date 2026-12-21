#!/bin/bash
# fila: /tmp/w/queue.txt (um id por linha). feitos em /tmp/w/done.txt
cd /tmp/w/rm; mkdir -p /tmp/w/raw; touch /tmp/w/done.txt
while [ ! -f /tmp/w/STOP ]; do
  N=$(grep -vxFf /tmp/w/done.txt /tmp/w/queue.txt | head -1)
  if [ -z "$N" ]; then sleep 10; continue; fi
  echo "== $N $(date +%T)" >> /tmp/w/worker.log
  [ -f public/$N/props.json ] || python3 audio.py $N >> /tmp/w/worker.log 2>&1
  [ -f /tmp/w/raw/$N.mp4 ] || npx remotion render src/index.ts Video /tmp/w/raw/$N.mp4 --props=public/$N/props.json --crf=24 --concurrency=4 >> /tmp/w/render_$N.log 2>&1
  sh finish.sh $N >> /tmp/w/worker.log 2>&1
  echo $N >> /tmp/w/done.txt; echo "ok $N $(date +%T)" >> /tmp/w/worker.log
done
