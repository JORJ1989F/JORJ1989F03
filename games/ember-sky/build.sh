#!/bin/bash
# joins the page, the 3D library and the game code into index.html
# bash build.sh split  the game library's page: three.bundle.js beside it, photo.bin fetched by a worker, wvdata.js fetched when Real places is opened,
#                      and the library's shared scripts (src/library_head.html) in the head. This is the one that is published.
# bash build.sh        one self-contained file with everything inside it and none of the library's scripts
# After a build, run  node speed/repatch.mjs ../JORJ1989F03/games/ember-sky  from the JORJ1989F10 repo if three.bundle.js was replaced.
cd "$(dirname "$0")"
export LC_ALL=C
python3 mkshell.py "${1:-one}" >/dev/null || exit 1
if [ "$1" = split ]; then
{ sed '$d' src/shell_top.html; printf '<script src="three.bundle.js"></script>\n<script>\n'; cat src/[1-9]*.js; printf '</script>\n<script type="module" src="./field.js?v=2"></script></body>\n</html>\n'; } > index.html
else
{ cat src/shell_top.html; printf '/* three.js r160, MIT License, Copyright 2010-2023 three.js authors */\n'; cat three.bundle.js; printf '\n</script>\n<script>\nwindow.PHOTO_B64="'; base64 -w0 photo.bin; printf '";\n'; cat wvdata.js src/[1-9]*.js; printf '</script>\n</body>\n</html>\n'; } > ember-sky-one-file.html
fi
ls -la "$([ "$1" = split ] && echo index.html || echo ember-sky-one-file.html)" | awk '{print $5" bytes "$9}'
