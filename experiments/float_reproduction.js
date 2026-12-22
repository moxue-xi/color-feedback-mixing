const fs=require('fs'),vm=require('vm');const h=fs.readFileSync(require('path').join(__dirname,'../demos/feedback-float.html'),'utf8');let nodes={};const document={getElementById(id){return nodes[id]??={value:({ah:'#FF0000',bh:'#0000FF',mode:'constant',precision:'float'})[id]??'',addEventListener(){},style:{}}},querySelectorAll(){return []}};let s={document,console,Math,Array};vm.createContext(s);for(const m of h.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(m[1],s);
const output=vm.runInContext(`
let seed=45321877;function random(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296}
function rh(){return '#'+Math.floor(random()*16777216).toString(16).padStart(6,'0').toUpperCase()}
const eps=1e-9,whiteEps=1e-12;
function full(a,b,N=100){a=rgb(a).map(x=>x/255);b=rgb(b).map(x=>x/255);let d=[deltaFloat(a,b)],whiteAt=null,monotone=true;for(let n=1;n<=N;n++){let old=b;[a,b]=mixFloat(a,b,'full');if(b.some((x,i)=>x+1e-14<old[i]))monotone=false;d.push(deltaFloat(a,b));if(whiteAt===null&&b.every(x=>x>=1-whiteEps))whiteAt=n}let n=N;if(d[N]>eps)n=N+1;else while(n>0&&d[n-1]<=eps)n--;return {n,d,whiteAt,a,b,monotone}}
let hist={},whiteHist={},max=0,late20=0,late50=0,nonwhite=0,mono=0,maxFinalDistance=0,N=10000,constantHist={};
for(let i=0;i<N;i++){let a=rh(),b=rh(),r=full(a,b);hist[r.n]=(hist[r.n]||0)+1;whiteHist[r.whiteAt]=(whiteHist[r.whiteAt]||0)+1;if(r.n>20)late20++;if(r.n>50)late50++;if(r.whiteAt===null)nonwhite++;if(r.monotone)mono++;max=Math.max(max,r.n);maxFinalDistance=Math.max(maxFinalDistance,...[...r.a,...r.b].map(x=>255*(1-x)));let z=simulateFloat(a,b,'constant').rows.map(x=>x.d),n=20;while(n>0&&z[n-1]<=eps)n--;constantHist[n]=(constantHist[n]||0)+1}
let r=full('#FF0000','#0000FF');({N,hist,constantHist,whiteHist,max,late20,late50,nonwhite,mono,maxFinalDistance,pureRedBlue:{n:r.n,whiteAt:r.whiteAt,d:[0,1,2,5,10,15,20,25,30,40,50,60,100].map(i=>[i,r.d[i]])}})
`,s);
console.log(JSON.stringify(output,null,2));fs.writeFileSync(require('path').join(__dirname,'../data/float_results.generated.json'),JSON.stringify(output,null,2));
