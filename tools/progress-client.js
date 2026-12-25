/* The script of the progress page. tools/parents.js puts it into progress/index.html, with the chapter lists in place of the marker below.
   Read-only: it only LOOKS at the labs' saves (localStorage getItem). It never calls setItem, removeItem or clear. */
(function(){
  'use strict';
  /* one entry per subject: {label, pre: key prefix, worlds: [[name, [[chapter id, story title, topic title, topic page], ...]], ...], ideas: [ids]} */
  var SUBS=/*SUBJECTS*/[];
  var DAY=864e5,NOW=Date.now(),WEEK=NOW-7*DAY;
  /* the strength labels: the same table, in the same order, as the labs' own grown-ups pages */
  var LABELS=[['strong','Strong'],['today','Right so far: check again another day'],['faded','Was strong: time for a revisit'],['growing','Getting there'],['visit','Needs a visit'],['early','Too early to tell'],['new','Not started']];
  function strength(c){
    var n=c?num(c.n):0;
    if(!n)return 'new';
    if(n<3)return 'early';
    var p=num(c.p),box=num(c.box);
    if(p<.55)return 'visit';
    if(p<.8||n<4)return 'growing';
    if(box<2)return 'today';
    return NOW-num(c.due)>14*DAY?'faded':'strong';
  }
  function num(v){return typeof v==='number'&&isFinite(v)?v:0;}
  function obj(v){return v&&typeof v==='object'&&!Array.isArray(v)?v:{};}
  function read(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}}
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
  function day(t){return t>1e12?new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'';}
  function many(n,one,more){return n+' '+(n===1?one:more);}

  /* what one save says about one subject */
  function look(S,d){
    var done=obj(d.done),brain=obj(d.brain),ideas=obj(brain.c),prog=obj(d.prog),log=Array.isArray(brain.log)?brain.log:[];
    var r={S:S,total:0,fin:0,known:{},extra:0,count:{},last:0,weekCh:0,weekQ:0,weekMore:false,next:null,part:false,list:[]};
    function seen(t){t=num(t);if(t>r.last)r.last=t;}
    var all=[],latest=0,lastWorld=0;
    S.worlds.forEach(function(w,wi){w[1].forEach(function(c,ci){
      var x={w:wi,ch:ci+1,id:c[0],story:c[1],topic:c[2],href:c[3],t:done[c[0]]};
      all.push(x);r.known[x.id]=1;r.total++;
      if(x.t){r.fin++;r.list.push(x);if(num(x.t)>=latest){latest=num(x.t);lastWorld=wi;}}
    });});
    Object.keys(done).forEach(function(id){if(!done[id])return;if(!r.known[id])r.extra++;seen(done[id]);if(num(done[id])>WEEK)r.weekCh++;});
    /* next: a chapter left part way through, else the next one in the world played last, else the next one after that world */
    var left=all.filter(function(x){return !x.t;}),part=left.filter(function(x){return prog[x.id];}).sort(function(a,b){return num(prog[b.id].t)-num(prog[a.id].t);});
    r.part=part.length>0;
    r.next=part[0]||left.filter(function(x){return x.w===lastWorld;})[0]||left.filter(function(x){return x.w>lastWorld;})[0]||left[0]||null;
    var names={};
    S.ideas.concat(Object.keys(ideas).filter(function(id){return num(obj(ideas[id]).n)>0;})).forEach(function(id){
      if(names['$'+id])return;names['$'+id]=1;
      var k=strength(obj(ideas[id]));r.count[k]=(r.count[k]||0)+1;seen(obj(ideas[id]).last);
    });
    Object.keys(prog).forEach(function(id){seen(obj(prog[id]).t);});
    var oldest=NOW;
    log.forEach(function(e){if(!Array.isArray(e))return;seen(e[0]);oldest=Math.min(oldest,num(e[0]));if(num(e[0])>WEEK&&e[5]!=='predict')r.weekQ++;});
    r.weekMore=log.length>=400&&oldest>WEEK;   /* a lab keeps its last 400 answers only */
    return r;
  }

  /* find the saves, and put the ones with the same name together */
  var ks=[];try{ks=Object.keys(localStorage);}catch(e){}
  var kids=[],byName={};
  SUBS.forEach(function(S){
    ks.filter(function(k){return k.indexOf(S.pre)===0&&/^(F|H|p[1-9]\d?)$/.test(k.slice(S.pre.length));}).sort().forEach(function(k){
      var d=read(k);if(!d||typeof d!=='object'||Array.isArray(d))return;
      var name=typeof d.name==='string'?d.name.trim().replace(/\s+/g,' '):'';
      var id=name?'n:'+name.toLowerCase():'k:'+k,kid=byName[id];
      if(!kid){kid=byName[id]={name:name||'An explorer with no name',subs:[],made:num(d.made)||NOW};kids.push(kid);}
      kid.made=Math.min(kid.made,num(d.made)||NOW);
      var r=look(S,d);kid.subs.push(r);
      if(name&&r.last>(kid.at||0)){kid.at=r.last;kid.name=name;}   /* the spelling used in the save played last */
    });
  });
  kids.sort(function(a,b){return a.made-b.made;});

  function cell(tr,label,cls){var td=el('td',cls);td.setAttribute('data-l',label);tr.appendChild(td);return td;}
  function table(kid){
    var t=el('table','subs'),h=el('tr'),th=el('thead'),tb=el('tbody');
    ['Subject','Chapters finished','Ideas','Last played','Next chapter'].forEach(function(x){var c=el('th',null,x);c.scope='col';h.appendChild(c);});
    th.appendChild(h);t.appendChild(th);
    kid.subs.forEach(function(r){
      var tr=el('tr'),s=el('th',null,r.S.label);s.scope='row';tr.appendChild(s);
      var c=cell(tr,'Chapters finished');c.appendChild(el('b',null,r.fin+' of '+r.total));
      if(r.extra)c.appendChild(el('small',null,' and '+r.extra+' not on this list'));
      var ul=el('ul','str');
      LABELS.forEach(function(l){var n=r.count[l[0]];if(!n)return;var li=el('li','s-'+l[0]);li.appendChild(el('b',null,String(n)));li.appendChild(document.createTextNode(' '+l[1]));ul.appendChild(li);});
      cell(tr,'Ideas','ideas').appendChild(ul);
      cell(tr,'Last played').appendChild(document.createTextNode(day(r.last)||'Not yet'));
      var nx=cell(tr,'Next chapter');
      if(!r.next)nx.appendChild(document.createTextNode('All finished'));
      else{
        var title='“'+r.next.story+'”';
        if(r.next.href){var a=el('a',null,title);a.href=r.next.href;nx.appendChild(a);}else nx.appendChild(document.createTextNode(title));
        nx.appendChild(el('small',null,' World '+(r.next.w+1)+', chapter '+r.next.ch+(r.part?' (part way through)':'')));
      }
      tb.appendChild(tr);
    });
    t.appendChild(tb);return t;
  }
  /* the chapters with their dates: folded, and only printed if it is open */
  function finished(kid){
    var got=kid.subs.filter(function(r){return r.list.length;});if(!got.length)return null;
    var d=el('details','fins');d.appendChild(el('summary',null,'Chapters finished, with dates'));
    got.forEach(function(r){
      d.appendChild(el('h3',null,r.S.label));
      var ul=el('ul','fin');
      r.list.forEach(function(x){
        var li=el('li');li.appendChild(el('span','tick','✓'));
        if(x.href){var a=el('a',null,x.topic);a.href=x.href;li.appendChild(a);}else li.appendChild(document.createTextNode(x.story));
        var dt=day(num(x.t));if(dt)li.appendChild(el('small',null,' '+dt));ul.appendChild(li);
      });
      d.appendChild(ul);
    });
    return d;
  }

  var box=document.getElementById('report');
  if(!kids.length){
    var c=el('div','kid empty');
    c.appendChild(el('h2',null,'No saved progress found on this device'));
    c.appendChild(el('p',null,'Nobody has played here yet, or they played on another device or browser. Open this page where your child plays and it will appear.'));
    var p=el('p');[['Physics','/physics-lab/'],['Maths','/maths-lab/'],['Pakistan Studies','/pakistan-studies-lab/'],['English','/english-lab/'],['Geography','/geography-lab/'],['Coding','/coding-lab/'],['Biology','/biology-lab/'],['Chemistry','/chemistry-lab/'],['Money','/money-lab/'],['World History','/history-lab/'],['Business','/business-lab/'],['Urdu','/urdu-lab/'],['Arabic','/arabic-lab/'],['Islamiyat','/islamiyat-lab/']].forEach(function(x,i){if(i)p.appendChild(document.createTextNode(' · '));var a=el('a',null,'Open '+x[0]);a.href=x[1];p.appendChild(a);});c.appendChild(p);
    box.appendChild(c);
  }
  kids.forEach(function(kid){
    var c=el('section','kid'),ch=0,q=0,more=false;
    kid.subs.forEach(function(r){ch+=r.weekCh;q+=r.weekQ;more=more||r.weekMore;});
    c.appendChild(el('h2',null,kid.name));
    c.appendChild(el('p','when','Report made on '+day(NOW)));
    var w=el('p','week7');w.appendChild(el('b',null,'This week: '));
    w.appendChild(document.createTextNode(ch||q?many(ch,'chapter','chapters')+' finished and '+(more?'at least ':'')+many(q,'question','questions')+' answered in the last 7 days.':'nothing finished or answered in the last 7 days.'));
    c.appendChild(w);
    c.appendChild(table(kid));
    c.appendChild(el('p','key','“Strong” needs right answers on at least two different days. It changes to “Was strong” when a review is more than two weeks late.'));
    var f=finished(kid);if(f)c.appendChild(f);
    box.appendChild(c);
  });
  if(ks.some(function(k){return /^plabV2_/.test(k);}))box.appendChild(el('p','hint','Saves from the older classic Physics version are on this device too. They are not shown here.'));
  document.getElementById('printBtn').addEventListener('click',function(){window.print();});
})();
