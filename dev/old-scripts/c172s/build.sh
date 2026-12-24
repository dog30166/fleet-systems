#!/bin/bash
# rebuild every generated file
cd /home/claude/c172s/tools && python3 mk_engine.py && python3 mk_fuel.py && python3 mk_frame.py && python3 mk_app.py && node mk_data.js >/dev/null && node mk_text.js >/dev/null && python3 mk_index.py && python3 /home/claude/limits/hooks.py /home/claude/c172s c172s && for f in ../js/*.js;do node -e "new Function(require('fs').readFileSync('$f','utf8'))" || echo BAD $f;done
