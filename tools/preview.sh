#!/bin/sh
# Makes stand-alone copies of a few pages in .preview/ with the stylesheet and quiz script pasted in, for looking at without a web server.
cd "$(dirname "$0")/.." && mkdir -p .preview
for p in "$@"; do n=$(echo "$p" | tr / _); node -e "
const fs=require('fs');const css=fs.readFileSync('assets/topic.css','utf8'),js=fs.readFileSync('assets/quiz.js','utf8');
const h=fs.readFileSync(process.argv[1]+'/index.html','utf8').replace(/<link rel=\"stylesheet\" href=\"[^\"]*topic.css\">/,()=>'<style>'+css+'</style>').replace(/<script src=\"[^\"]*quiz.js\" defer><\/script>/,'').replace('</body>',()=>'<script>'+js+'</script></body>');
fs.writeFileSync('.preview/'+process.argv[2]+'.html',h);" "$p" "$n"; done
