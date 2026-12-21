/* ---- más variedad en tests: prioriza preguntas no vistas y mezcla repaso de niveles anteriores ---- */
const SEENK='alquimik.seen';
const SEEN=(()=>{try{return JSON.parse(localStorage.getItem(SEENK))||{}}catch(e){return {}}})();
const seenN=q=>SEEN[q.id]||0;
const markSeen=qs=>{qs.forEach(q=>{if(q&&q.id&&!q.guided&&!q.gn)SEEN[q.id]=(SEEN[q.id]||0)+1});try{localStorage.setItem(SEENK,JSON.stringify(SEEN))}catch(e){}};
/* menos vistas primero; entre iguales, al azar */
const fresh1=a=>shuf(a).sort((x,y)=>seenN(x)-seenN(y));
/* ---- con o sin calculadora ---- */
const CALCK='alquimik.calc';
let CALC_LAST=(()=>{try{const v=localStorage.getItem(CALCK);return v===null?null:v==='1'}catch(e){return null}})();
const saveCalc=c=>{CALC_LAST=c;try{localStorage.setItem(CALCK,c?'1':'0')}catch(e){}};
const nNum=s=>(String(s).match(/\d+([.,]\d+)?/g)||[]).length;
const numChoice=x=>/\d/.test(x)&&String(x).replace(/[^a-záéíóúñ]/gi,'').length<12;
/* pide calculadora: generadores, pasos guiados o preguntas con datos numéricos y alternativas numéricas */
const isCalcQ=q=>!!(q&&(q.gen||q.guided||((q.choices||[]).filter(numChoice).length>=3&&nNum(q.q)>=2)));
function buildTest(L,calc){
  if(calc===undefined)calc=true;
  if(!calc&&L.guided){
    /* sin calculadora: preguntas de planteamiento del mismo problema + conceptuales del ramo */
    const plan=fresh1([...BANK,...CAZA].filter(q=>q.l===L.id)).slice(0,5);
    const more=fresh1([...BANK,...CAZA].filter(q=>q.topic===L.t&&q.l!==L.id&&!isCalcQ(q))).slice(0,7-plan.length);
    const out=[...plan,...more];markSeen(out);return shuf(out);
  }

  if(L.prueba){const qs=fresh1(L.pool).slice(0,L.nq).map(r=>({id:r.id,topic:L.t,q:r[0],choices:[r[1],...r[2]],exp:r[3]+' Fuente: '+r[4]+'.'}));markSeen(qs);return shuf(qs)}
  if(L.integ){const p=L.f();return p.steps.map((s,k)=>({id:uid('int'),topic:L.t,guided:true,scenario:`Paso ${k+1} de ${p.steps.length}\n${p.st}`,q:s.q,choices:s.choices,exp:s.exp}))}
  if(L.guided){
    /* dos problemas distintos entre el original y los nuevos del ramo, priorizando los menos vistos */
    const fns=[L.guided,...(GX[L.t]||[])].map((f,i)=>({f,k:'g:'+L.t+':'+i}));
    const two=shuf(fns).sort((a,b)=>(SEEN[a.k]||0)-(SEEN[b.k]||0)).slice(0,2);
    two.forEach(x=>SEEN[x.k]=(SEEN[x.k]||0)+1);try{localStorage.setItem(SEENK,JSON.stringify(SEEN))}catch(e){}
    const out=[];two.forEach((x,r)=>{const p=x.f();p.steps.forEach((s,k)=>out.push({id:uid('guia'),topic:L.t,guided:true,scenario:`Ejercicio ${r+1} · paso ${k+1} de ${p.steps.length}\n${p.st}`,q:s.q,choices:s.choices,exp:s.exp}))});
    return out;
  }
  const u=UNITS.find(u=>u.t===L.t)||{ls:[]};
  const n=L.boss?10:7, ids=L.boss?L.ids:[L.id], nW=L.boss?3:2;
  const pool=[...BANK,...CAZA].filter(q=>ids.includes(q.l)&&(calc||!isCalcQ(q)));
  const wis=fresh1(pool.filter(q=>q.kind==='whatif')).slice(0,nW);
  const st=fresh1(pool.filter(q=>q.kind!=='whatif'));
  /* repaso: niveles anteriores del mismo ramo (no en el desafío, que ya cubre todo) */
  const idx=u.ls.findIndex(l=>l.id===L.id);
  const prev=L.boss?[]:u.ls.slice(0,Math.max(0,idx)).filter(l=>!l.guided&&!l.boss);
  const prevIds=prev.map(l=>l.id);
  const rev=fresh1([...BANK,...CAZA].filter(q=>prevIds.includes(q.l)&&q.kind!=='whatif'&&(calc||!isCalcQ(q))));
  const gNames=[...(L.g||[]),...(L.boss?[]:prev.flatMap(l=>l.g||[]))];
  const own=new Set(L.g||[]);
  const gs=calc?shuf(GALL.filter(g=>gNames.includes(g.n))):[].sort((a,b)=>(own.has(b.n)?1:0)-(own.has(a.n)?1:0));
  const nRev=L.boss?0:Math.min(rev.length?(R()<.5?1:2):0,2);
  const nGen=gs.length?Math.min(gs.length,L.boss?4:3):0;
  const nStat=Math.max(0,Math.min(st.length,n-wis.length-nRev-nGen));
  const out=[...wis,...st.slice(0,nStat),...rev.slice(0,nRev)];
  let k=0; while(out.length<n&&k<nGen){out.push({...gs[k].f()});k++}
  if(out.length<n){const more=fresh1(pool.filter(q=>!out.includes(q)));out.push(...more.slice(0,n-out.length))}
  if(out.length<n&&rev.length){out.push(...rev.slice(nRev).slice(0,n-out.length))}
  while(out.length<n&&gs.length){out.push({...gs[k%gs.length].f()});k++}
  if(out.length<5){const more=fresh1(BANK.filter(q=>q.topic===L.t&&!out.includes(q)&&(calc||!isCalcQ(q))));out.push(...more.slice(0,5-out.length))}
  markSeen(out);
  return shuf(out);
}
/* el nivel guiado ya no es un solo problema: título genérico */
[...UNITS.flatMap(u=>u.ls),...LESSONS].forEach(l=>{if(l.guided){l.n='Ejercicio guiado';const c=l.teach&&l.teach[0];if(c&&c.h==='Plan de ataque')c.h='Plan de ataque (un ejemplo)'}});
