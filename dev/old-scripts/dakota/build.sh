#!/bin/bash
# rebuild every generated file (yours.js, kit.js and home.js are written by hand or copied)
cd /home/claude/dakota/tools && cp ../../shared/efis.js ../../shared/efisunit.js ../js/; for f in plane lever engine fuel instr panel app;do [ -f mk_$f.py ] && python3 mk_$f.py;done; node mk_text.js >/tmp/dakota_words.txt; python3 mk_search.py; python3 mk_index.py && python3 /home/claude/limits/hooks.py /home/claude/dakota dakota; for f in ../js/*.js;do node -e "new Function(require('fs').readFileSync('$f','utf8'))" || echo BAD $f;done
