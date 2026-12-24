#!/bin/bash
# rebuild every generated file (yours.js, kit.js and home.js are written by hand or copied)
cd /home/claude/warrior/tools && python3 mk_plane.py && python3 mk_misc.py && python3 mk_panel.py && python3 mk_app.py && node mk_text.js >/tmp/warrior_words.txt && python3 mk_search.py && python3 mk_index.py && python3 /home/claude/limits/hooks.py /home/claude/warrior warrior && for f in ../js/*.js;do node -e "new Function(require('fs').readFileSync('$f','utf8'))" || echo BAD $f;done
