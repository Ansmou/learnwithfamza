/* Reads the chapter files of a lab (in the order its index.html loads them) and prints JSON:
   words, concepts, misconceptions and episodes. Nothing in the lab is changed. */
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const labDir=process.argv[2];
const html=fs.readFileSync(path.join(labDir,'index.html'),'utf8');
const files=[...html.matchAll(/src="(js\/ep-[^"?]+\.js)/g)].map(m=>m[1]);
const out={words:{},concepts:{},miscs:[],episodes:[]};
function sink(){const f=function(){return p;};const p=new Proxy(f,{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='length'?0:p,apply:()=>p,construct:()=>p});return p;}
const PL=new Proxy({word:w=>{out.words[w.id]=w;}},{get:(t,k)=>k in t?t[k]:sink()});
const NEXT=new Proxy({concept:c=>{out.concepts[c.id]=c;},misc:m=>{out.miscs.push(m);},episode:e=>{out.episodes.push(e);}},{get:(t,k)=>k in t?t[k]:sink()});
for(const f of files){
  const ctx=new Proxy({PL,NEXT,Math,JSON,String,Number,Array,Object,console,parseInt,parseFloat,isNaN},{has:()=>true,get:(t,k)=>k in t?t[k]:(k===Symbol.unscopables?undefined:sink())});
  try{vm.runInNewContext('with(this){'+fs.readFileSync(path.join(labDir,f),'utf8')+'\n}',ctx,{filename:f});}
  catch(e){console.error('FAILED',f,e.message);process.exitCode=1;}
}
const qs=list=>(Array.isArray(list)?list:[]).map(q=>({type:q.type||'mc',c:q.c,q:q.q,a:q.a,why:q.why,hard:!!q.hard,unit:q.unit,
  opts:Array.isArray(q.opts)?q.opts.map(o=>typeof o==='string'?o:o&&o.t):undefined,bank:Array.isArray(q.bank)?q.bank.map(o=>typeof o==='string'?o:o&&o.t):undefined,items:q.items}));
const strip=e=>({id:e.id,age:e.age,title:e.title,world:e.world,serial:e.serial,room:e.room,concepts:e.concepts,words:e.words,turn:qs(e.turn),recall:qs(e.recall)});
out.episodes=out.episodes.map(strip);
process.stdout.write(JSON.stringify(out));
