/* ---- más variedad en tests: prioriza preguntas no vistas y mezcla repaso de niveles anteriores ---- */
const SEENK='alquimik.seen';
const SEEN=(()=>{try{return JSON.parse(localStorage.getItem(SEENK))||{}}catch(e){return {}}})();
const seenN=q=>SEEN[q.id]||0;
const markSeen=qs=>{qs.forEach(q=>{if(q&&q.id&&!q.guided&&!q.gn)SEEN[q.id]=(SEEN[q.id]||0)+1});try{localStorage.setItem(SEENK,JSON.stringify(SEEN))}catch(e){}};
/* menos vistas primero; entre iguales, al azar */
const fresh1=a=>shuf(a).sort((x,y)=>seenN(x)-seenN(y));
function buildTest(L){
  if(L.guided)return buildTest0(L);
  const u=UNITS.find(u=>u.t===L.t)||{ls:[]};
  const n=L.boss?10:7, ids=L.boss?L.ids:[L.id], nW=L.boss?3:2;
  const pool=[...BANK,...CAZA].filter(q=>ids.includes(q.l));
  const wis=fresh1(pool.filter(q=>q.kind==='whatif')).slice(0,nW);
  const st=fresh1(pool.filter(q=>q.kind!=='whatif'));
  /* repaso: niveles anteriores del mismo ramo (no en el desafío, que ya cubre todo) */
  const idx=u.ls.findIndex(l=>l.id===L.id);
  const prev=L.boss?[]:u.ls.slice(0,Math.max(0,idx)).filter(l=>!l.guided&&!l.boss);
  const prevIds=prev.map(l=>l.id);
  const rev=fresh1([...BANK,...CAZA].filter(q=>prevIds.includes(q.l)&&q.kind!=='whatif'));
  const gNames=[...(L.g||[]),...(L.boss?[]:prev.flatMap(l=>l.g||[]))];
  const own=new Set(L.g||[]);
  const gs=shuf(GALL.filter(g=>gNames.includes(g.n))).sort((a,b)=>(own.has(b.n)?1:0)-(own.has(a.n)?1:0));
  const nRev=L.boss?0:Math.min(rev.length?(R()<.5?1:2):0,2);
  const nGen=gs.length?Math.min(gs.length,L.boss?3:2):0;
  const nStat=Math.max(0,Math.min(st.length,n-wis.length-nRev-nGen));
  const out=[...wis,...st.slice(0,nStat),...rev.slice(0,nRev)];
  let k=0; while(out.length<n&&k<nGen){out.push({...gs[k].f()});k++}
  if(out.length<n){const more=fresh1(pool.filter(q=>!out.includes(q)));out.push(...more.slice(0,n-out.length))}
  if(out.length<n&&rev.length){out.push(...rev.slice(nRev).slice(0,n-out.length))}
  while(out.length<n&&gs.length){out.push({...gs[k%gs.length].f()});k++}
  if(out.length<5){const more=fresh1(BANK.filter(q=>q.topic===L.t&&!out.includes(q)));out.push(...more.slice(0,5-out.length))}
  markSeen(out);
  return shuf(out);
}
