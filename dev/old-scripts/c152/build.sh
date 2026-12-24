#!/bin/bash
# rebuild every generated file (yours.js, panel.js, kit.js and home.js are written by hand)
cd /home/claude/c152/tools && python3 mk_plane.py && python3 mk_misc.py && python3 mk_fuel.py && python3 mk_app.py && node mk_text.js >/tmp/c152_words.txt && python3 mk_search.py && python3 mk_index.py && python3 /home/claude/limits/hooks.py /home/claude/c152 c152 && for f in ../js/*.js;do node -e "new Function(require('fs').readFileSync('$f','utf8'))" || echo BAD $f;done
