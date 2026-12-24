#!/bin/bash
# rebuild every generated file (yours.js, panel.js and ice.js are written by hand; kit.js and home.js are copied)
cd /home/claude/sr22/tools && cp ../../shared/efis.js ../../shared/efisunit.js ../js/; for f in plane frame lever engine fuel instr app;do python3 mk_$f.py;done; node mk_text.js >/tmp/sr22_words.txt; python3 mk_search.py; python3 mk_index.py && python3 /home/claude/limits/hooks.py /home/claude/sr22 sr22; for f in ../js/*.js;do node -e "new Function(require('fs').readFileSync('$f','utf8'))" || echo BAD $f;done
