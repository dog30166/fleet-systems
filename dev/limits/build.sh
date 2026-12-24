#!/bin/bash
# data.js (the numbers) + page.js (the page that draws them) -> limits.js, which every page loads
cd "$(dirname "$0")" && cat data.js page.js > ../../limits.js && node --check ../../limits.js && echo "built limits.js"
