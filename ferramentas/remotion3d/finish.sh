#!/bin/sh
# finish.sh <id> : pega /tmp/w/raw/<id>.mp4 -> /tmp/w/out/<id>.mp4 (crf 28, loudnorm) + capa
set -eu
N=$1
ffmpeg -loglevel error -y -i /tmp/w/raw/$N.mp4 -c:v libx264 -preset medium -crf 28 -maxrate 3500k -bufsize 7000k -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 44100 -c:a aac -b:a 128k -movflags +faststart /tmp/w/out/$N.mp4
ffmpeg -loglevel error -y -ss 1.2 -i /tmp/w/out/$N.mp4 -frames:v 1 /tmp/w/out/$N.png
