#!/bin/sh
# Makes stand-alone copies of a few pages in .preview/ with the stylesheet pasted in, for looking at without a web server.
cd "$(dirname "$0")/.." && mkdir -p .preview
for p in "$@"; do n=$(echo "$p" | tr / _); node -e "
const fs=require('fs');const css=fs.readFileSync('assets/topic.css','utf8');
const h=fs.readFileSync(process.argv[1]+'/index.html','utf8').replace(/<link rel=\"stylesheet\"[^>]*>/,'<style>'+css+'</style>');
fs.writeFileSync('.preview/'+process.argv[2]+'.html',h);" "$p" "$n"; done
