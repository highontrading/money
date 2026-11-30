#!/bin/sh
# Stock clip -> H.264 MP4 for Remotion (no audio, keyframe every 0.5 s for fast seeking,
# long side capped at 1920).  usage: sh tools/prep_video.sh in.webm out.mp4
set -e
ffmpeg -y -v error -i "$1" -an -vf "scale='if(gt(iw,ih),min(1920,iw),-2)':'if(gt(iw,ih),-2,min(1920,ih))',fps=30" \
  -c:v libx264 -preset medium -crf 20 -g 15 -pix_fmt yuv420p -movflags +faststart "$2"
