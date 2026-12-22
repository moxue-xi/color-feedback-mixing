const fs=require('fs'),vm=require('vm');const h=fs.readFileSync(require('path').join(__dirname,'../demos/feedback-integer.html'),'utf8');
const nodes={};const document={getElementById(id){return nodes[id]??={value:({ah:'#FF0000',bh:'#0000FF',mode:'constant'})[id]??'',addEventListener(){},style:{}}},querySelectorAll(){return []}};
const s={document,console,Math,Array};vm.createContext(s);for(const m of h.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(m[1],s);
vm.runInContext(`
let seed=0xa1b2c3d4;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296}
const palette=[0,1,2,8,16,64,128,192,239,253,254,255];
function color(edge){return edge?hex([0,0,0].map(()=>palette[Math.floor(rand()*palette.length)])):'#'+Math.floor(rand()*16777216).toString(16).padStart(6,'0').toUpperCase()}
function fast(a,b){let ds=[delta(a,b)],last=0,seen=new Map([[a+'|'+b,0]]);for(let i=1;i<=20;i++){let [x,y]=mix(a,b,'constant');ds.push(delta(x,y));if(ds[i]!==ds[i-1])last=i;let key=x+'|'+y;if(seen.has(key))return {d:last,p:i-seen.get(key),fixed:seen.get(key),ds,a:x,b:y};seen.set(key,i);a=x;b=y}return {d:20,p:0,fixed:20,ds,a,b}}
function batch(N,edge){let hist={},fixedHist={},max=-1,best,over=0,over5=0,cycles=0,unresolved=0;for(let i=0;i<N;i++){const a=color(edge),b=color(edge),r=fast(a,b);hist[r.d]=(hist[r.d]||0)+1;fixedHist[r.fixed]=(fixedHist[r.fixed]||0)+1;if(r.p>1)cycles++;if(r.p===0)unresolved++;if(r.d>4)over++;if(r.d>5)over5++;if(r.d>max){max=r.d;best={a,b,...r,initialA:a,initialB:b}}}return {N,edge,hist,fixedHist,max,over,over5,cycles,unresolved,best}}
console.log(JSON.stringify(batch(1000000,false)));console.log(JSON.stringify(batch(100000,true)));
`,s);
