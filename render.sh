#!/bin/sh
# Dev step: rebuild page.html from data/stories.json and screenshot it to entry.png (1024x1024).
cd "$(dirname "$0")" || exit 1
node build.mjs || exit 1
google-chrome --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --window-size=1024,1024 --force-device-scale-factor=1 \
  --screenshot="$PWD/entry.png" "file://$PWD/page.html" 2>/dev/null
ls -l entry.png
