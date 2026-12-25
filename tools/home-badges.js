  function read(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}}
  function plural(n,one,many){return n+' '+(n===1?one:many);}
  function keys(){try{return Object.keys(localStorage);}catch(e){return [];}}
  function chapterBadge(re){var st=0,w=0;keys().filter(function(k){return re.test(k);}).forEach(function(k){var d=read(k);if(d){if(d.done)st=Math.max(st,Object.keys(d.done).length);if(d.words)w=Math.max(w,Object.keys(d.words).length);}});return st>0||w>0?'📚 '+plural(w,'word','words')+' · 📖 '+plural(st,'chapter','chapters'):'';}
  var BADGES={
    'physics-lab':function(){var st=0,w=0,disc=0,w2=0;keys().filter(function(k){return /^plabNext_(F|H|p[1-9]\d?)$/.test(k);}).forEach(function(k){var d=read(k);if(d){if(d.done)st=Math.max(st,Object.keys(d.done).length);if(d.words)w=Math.max(w,Object.keys(d.words).length);}});if(st>0||w>0)return '📚 '+plural(w,'word','words')+' · 📖 '+plural(st,'chapter','chapters');['A','B'].forEach(function(p){var d=read('plabV2_'+p);if(d&&d.disc)disc=Math.max(disc,Object.keys(d.disc).length);if(d&&d.words)w2=Math.max(w2,Object.keys(d.words).length);});return disc>0||w2>0?'📚 '+plural(w2,'word','words')+' · 🔬 '+plural(disc,'discovery','discoveries'):'';},
    'maths-lab':function(){return chapterBadge(/^mathsLab_p[1-9]\d?$/);},
    'pakistan-studies-lab':function(){return chapterBadge(/^pkStudies_p[1-9]\d?$/);},
    'english-lab':function(){return chapterBadge(/^engLab_p[1-9]\d?$/);},
    'geography-lab':function(){return chapterBadge(/^geoStory_p[1-9]\d?$/);},
    'coding-lab':function(){return chapterBadge(/^codingLab_p[1-9]\d?$/);},
    'biology-lab':function(){return chapterBadge(/^bioLab_p[1-9]\d?$/);},
    'chemistry-lab':function(){return chapterBadge(/^chemLab_p[1-9]\d?$/);},
    'money-lab':function(){return chapterBadge(/^moneyLab_p[1-9]\d?$/);},
    'history-lab':function(){return chapterBadge(/^historyLab_p[1-9]\d?$/);},
    'business-lab':function(){return chapterBadge(/^businessLab_p[1-9]\d?$/);},
    'urdu-lab':function(){return chapterBadge(/^urduLab_p[1-9]\d?$/);},
    'arabic-lab':function(){return chapterBadge(/^arabicLab_p[1-9]\d?$/);},
    'islamiyat-lab':function(){return chapterBadge(/^islamiyatLab_p[1-9]\d?$/);}
  };
  document.querySelectorAll('[data-g]').forEach(function(a){
    var f=BADGES[a.getAttribute('data-g')],t='';
    try{t=f?f():'';}catch(e){t='';}
    var b=a.querySelector('.badge');
    if(t&&b){b.textContent=t;b.hidden=false;}
  });
