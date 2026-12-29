#!/bin/bash
# data.js and plan-data.js (the numbers) + plan.js and page.js (the pages that draw them) -> limits.js, which every page loads
cd "$(dirname "$0")" && cat data.js plan-data.js plan.js page.js > ../../limits.js && node --check ../../limits.js && echo "built limits.js"
