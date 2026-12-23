/* ================= CRUCIGRAMA DE DEFINICIONES ================= */
const CRN=w=>String(w).toUpperCase().replace(/Ñ/g,'\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0001/g,'Ñ').replace(/[^A-ZÑ]/g,'');
function cruciBuild(pool,max=8){
 const cand=shuf(pool.filter(g=>{const w=CRN(g.w);return w.length>=4&&w.length<=12})).slice(0,40);
 const seen=new Set(),words=[];cand.forEach(g=>{const w=CRN(g.w);if(!seen.has(w)){seen.add(w);words.push({...g,W:w})}});
 words.sort((a,b)=>b.W.length-a.W.length);
 const G=new Map(),key=(r,c)=>r+','+c,at=(r,c)=>G.get(key(r,c));
 const placed=[];
 const fits=(W,r,c,d)=>{const dr=d?1:0,dc=d?0:1;let cross=0;
  if(at(r-dr,c-dc)||at(r+dr*W.length,c+dc*W.length))return -1;
  for(let i=0;i<W.length;i++){const rr=r+dr*i,cc=c+dc*i,x=at(rr,cc);
   if(x){if(x.ch!==W[i]||x.d.includes(d))return -1;cross++;continue}
   if(at(rr+dc,cc+dr)||at(rr-dc,cc-dr))return -1}
  return cross};
 const bb={r0:0,c0:0,r1:0,c1:0};
 const put=(g,r,c,d)=>{const dr=d?1:0,dc=d?0:1;bb.r0=Math.min(bb.r0,r);bb.c0=Math.min(bb.c0,c);bb.r1=Math.max(bb.r1,r+dr*(g.W.length-1));bb.c1=Math.max(bb.c1,c+dc*(g.W.length-1));for(let i=0;i<g.W.length;i++){const k=key(r+dr*i,c+dc*i),x=G.get(k);if(x)x.d.push(d);else G.set(k,{ch:g.W[i],d:[d]})}placed.push({...g,r,c,d})};
 for(const g of words){if(placed.length>=max)break;
  if(!placed.length){put(g,0,0,0);continue}
  let best=null;
  for(const [k,x] of G){const [r0,c0]=k.split(',').map(Number);
   for(let i=0;i<g.W.length;i++){if(g.W[i]!==x.ch)continue;
    for(const d of [0,1]){if(x.d.includes(d))continue;const r=d?r0-i:r0,c=d?c0:c0-i;const s=fits(g.W,r,c,d);
     if(s>0){const er=r+(d?g.W.length-1:0),ec=c+(d?0:g.W.length-1);const w=Math.max(bb.c1,ec)-Math.min(bb.c0,c)+1,h=Math.max(bb.r1,er)-Math.min(bb.r0,r)+1;if(w>12||h>15)continue;const sc=s+Math.random()*0.5;if(!best||sc>best.sc)best={r,c,d,sc}}}}}
  if(best)put(g,best.r,best.c,best.d)}
 if(placed.length<4)return null;
 let r0=1e9,c0=1e9,r1=-1e9,c1=-1e9;for(const k of G.keys()){const [r,c]=k.split(',').map(Number);r0=Math.min(r0,r);c0=Math.min(c0,c);r1=Math.max(r1,r);c1=Math.max(c1,c)}
 const ws=placed.map(p=>({...p,r:p.r-r0,c:p.c-c0}));
 const starts=[...new Set(ws.map(p=>p.r*100+p.c))].sort((a,b)=>a-b);ws.forEach(p=>p.n=starts.indexOf(p.r*100+p.c)+1);
 ws.sort((a,b)=>a.d-b.d||a.n-b.n);
 return {rows:r1-r0+1,cols:c1-c0+1,ws}}
function Cruci({tp,back,onWin,onExit,fixed,duel,rival,onProg,onDone}){
 const SK=fixed?'alquimik.cruci.duel':'alquimik.cruci';
 const mk=()=>{const pool=GLOS.filter(g=>!tp||!tp.length||tp.includes(g.t));for(let k=0;k<12;k++){const mx=DIF==='f'?6:DIF==='d'?10:8;const p=cruciBuild(pool.length>=10?pool:GLOS,mx);if(p&&p.ws.length>=Math.min(6,mx))return p}return cruciBuild(GLOS)};
 const sig=P=>P?JSON.stringify(cruciEnc(P).w):'';
 const cellsOf=P=>{const c={};if(P)P.ws.forEach((w,i)=>{for(let j=0;j<w.W.length;j++){const r=w.r+(w.d?j:0),cc=w.c+(w.d?0:j),k=r+','+cc;const o=c[k]||{ch:w.W[j],ws:[],num:null};o.ws.push(i);if(j===0)o.num=w.n;c[k]=o}});return c};
 const first=P0=>{const o={};if(!fixed&&DIF==='f'&&P0)P0.ws.forEach(w=>o[w.r+','+w.c]=w.W[0]);return o};
 const init=()=>{let saved=null;try{saved=JSON.parse(localStorage.getItem(SK)||'null')}catch(e){}
  if(fixed){if(saved&&saved.s===sig(fixed))return {P:fixed,fill:saved.fill||{},lock:saved.lock||{},hints:saved.hints||0};return {P:fixed,fill:{},lock:{},hints:0}}
  if(saved&&saved.z){const P=cruciDec(saved.z);if(P)return {P,fill:saved.fill||{},lock:saved.lock||{},hints:saved.hints||0}}
  const P=mk();const f=first(P);return {P,fill:f,lock:{...f},hints:0}};
 const [S,setS]=useState(init);const P=S.P;
 const [sel,setSel]=useState(0);const [pos,setPos]=useState(0);const [bad,setBad]=useState(-1);const doneRef=useRef(false);const paidRef=useRef(false);
 if(!P)return <div className="res"><p>No hay suficientes palabras para armar el crucigrama.</p><button className="btn" onClick={onExit}>Salir</button></div>;
 const cells=cellsOf(P);
 const keyOf=(w,j)=>(w.r+(w.d?j:0))+','+(w.c+(w.d?0:j));
 const okW=w=>{for(let j=0;j<w.W.length;j++)if(S.fill[keyOf(w,j)]!==w.W[j])return false;return true};
 const ok=P.ws.map(okW);const solved=ok.filter(Boolean).length,fin=solved===P.ws.length;
 const W=P.ws[sel];
 useEffect(()=>{try{if(fin&&!duel)localStorage.removeItem(SK);else localStorage.setItem(SK,JSON.stringify(fixed?{s:sig(P),fill:S.fill,lock:S.lock,hints:S.hints}:{z:cruciEnc(P),fill:S.fill,lock:S.lock,hints:S.hints}))}catch(e){}},[S,fin]);
 useEffect(()=>{onProg&&onProg(solved);if(fin){if(duel&&!doneRef.current){doneRef.current=true;onDone&&onDone(solved)}if(!duel&&!paidRef.current&&!S.rev){paidRef.current=true;onWin&&onWin(Math.max(10,P.ws.length*5+10-S.hints*3));buzzC([30,40,30])}}},[solved]);
 const vw=typeof window!=='undefined'?Math.min(window.innerWidth||390,560):390,vh=typeof window!=='undefined'?(window.innerHeight||800):800;
 const cs=Math.max(15,Math.min(34,Math.floor((vw-36-2*(P.cols-1))/P.cols),Math.floor((vh-430-2*(P.rows-1))/P.rows)));
 const firstFree=(i,from=0)=>{const w=P.ws[i];for(let j=from;j<w.W.length;j++){if(!S.fill[keyOf(w,j)]&&!S.lock[keyOf(w,j)])return j}for(let j=0;j<w.W.length;j++){if(!S.lock[keyOf(w,j)]&&!ok.some((o,x)=>o&&cells[keyOf(w,j)].ws.includes(x)))return j}return 0};
 const pick=(i,j)=>{setSel(i);setPos(j!=null?j:firstFree(i))};
 const tapCell=k=>{const o=cells[k];let i=o.ws.includes(sel)&&o.ws.length>1&&W&&keyOf(W,pos)===k?o.ws.find(x=>x!==sel):o.ws.includes(sel)?sel:(o.ws.find(x=>!ok[x])??o.ws[0]);const w=P.ws[i];let j=0;for(let t=0;t<w.W.length;t++)if(keyOf(w,t)===k)j=t;setSel(i);setPos(j)};
 const fixedCell=k=>S.lock[k]||cells[k].ws.some(x=>ok[x]);
 const nextOpen=()=>{for(let t=1;t<=P.ws.length;t++){const i=(sel+t)%P.ws.length;if(!ok[i])return i}return -1};
 const type=ch=>{if(fin||!W)return;let j=pos;while(j<W.W.length&&fixedCell(keyOf(W,j)))j++;if(j>=W.W.length)return;const k=keyOf(W,j);const fill={...S.fill,[k]:ch};setS({...S,fill});buzzC(8);
  let n=j+1;while(n<W.W.length&&fixedCell(keyOf(W,n)))n++;
  const full=W.W.split('').every((c,t)=>fill[keyOf(W,t)]);
  if(full){const good=W.W.split('').every((c,t)=>fill[keyOf(W,t)]===c);if(good){buzzC(15);const ni=(()=>{for(let t=1;t<=P.ws.length;t++){const i=(sel+t)%P.ws.length;const w=P.ws[i];if(!w.W.split('').every((c,u)=>fill[keyOf(w,u)]===c))return i}return -1})();if(ni>=0){setSel(ni);let jj=0;const w=P.ws[ni];while(jj<w.W.length&&fill[keyOf(w,jj)])jj++;setPos(jj<w.W.length?jj:0)}}else{setBad(sel);buzzC(50);setTimeout(()=>setBad(-1),650);setPos(Math.min(n,W.W.length-1))}}
  else setPos(Math.min(n,W.W.length-1))};
 const del=()=>{if(fin||!W)return;let j=pos;const k0=keyOf(W,j);if(S.fill[k0]&&!fixedCell(k0)){const f={...S.fill};delete f[k0];setS({...S,fill:f});return}j--;while(j>=0&&fixedCell(keyOf(W,j)))j--;if(j<0)return;const k=keyOf(W,j);const f={...S.fill};delete f[k];setS({...S,fill:f});setPos(j)};
 const hint=()=>{if(!W||ok[sel])return;for(let j=0;j<W.W.length;j++){const k=keyOf(W,j);if(S.fill[k]!==W.W[j]){setS({...S,fill:{...S.fill,[k]:W.W[j]},lock:{...S.lock,[k]:1},hints:S.hints+1});return}}};
 const reveal=()=>{const f={...S.fill};Object.keys(cells).forEach(k=>f[k]=cells[k].ch);setS({...S,fill:f,rev:true})};
 const again=()=>{try{localStorage.removeItem(SK)}catch(e){}const np=mk();const f=first(np);paidRef.current=false;setS({P:np,fill:f,lock:{...f},hints:0});setSel(0);setPos(0)};
 useEffect(()=>{const h=e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='Backspace'){e.preventDefault();del();return}const c=CRN(e.key);if(e.key.length===1&&c.length===1){e.preventDefault();type(c)}};addEventListener('keydown',h);return ()=>removeEventListener('keydown',h)});
 const curK=W&&!fin?keyOf(W,pos):null;
 const Clue=(w,i)=><button key={i} className={'cclue'+(i===sel?' on':'')+(ok[i]?' ok':'')} onClick={()=>pick(i)}><b>{w.n}</b><span>{w.def} <small>({w.W.length} letras{TOP[w.t]?' · '+TOP[w.t].n:''})</small></span></button>;
 const KB=[['Q','W','E','R','T','Y','U','I','O','P'],['A','S','D','F','G','H','J','K','L','Ñ'],['Z','X','C','V','B','N','M']];
 return (<>
  <div className="ptop">{back}<h3>Crucigrama</h3><small>{solved}/{P.ws.length}</small></div>
  {rival&&<div className="livebar"><span>{rival}</span></div>}
  <div className="cgrid" style={{gridTemplateColumns:`repeat(${P.cols},${cs}px)`,gridAutoRows:cs+'px'}}>
   {Array.from({length:P.rows*P.cols},(_,q)=>{const r=Math.floor(q/P.cols),c=q%P.cols,k=r+','+c,o=cells[k];
    if(!o)return <i key={k}/>;const isOk=o.ws.some(i=>ok[i]);
    return <button key={k} className={'ccell'+(o.ws.includes(sel)&&!fin?' on':'')+(k===curK?' cur':'')+(isOk?' ok':'')+(o.ws.includes(bad)?' bad':'')+(S.lock[k]&&!isOk?' hl':'')} style={{fontSize:Math.round(cs*0.55)}} onClick={()=>tapCell(k)}>{o.num&&<sup>{o.num}</sup>}{S.fill[k]||''}</button>})}
  </div>
  {!fin?<div className="cdock">
   <div className="cbar"><button className="cnav" aria-label="Anterior" onClick={()=>pick((sel-1+P.ws.length)%P.ws.length)}>‹</button>
    <div className="ctxt"><small>{W.n} {W.d?'vertical':'horizontal'} · {W.W.length} letras{TOP[W.t]?' · '+TOP[W.t].n:''}</small><p>{W.def}</p></div>
    <button className="cnav" aria-label="Siguiente" onClick={()=>pick((sel+1)%P.ws.length)}>›</button></div>
   <div className="ckb">{KB.map((row,ri)=><div key={ri} className="ckr">{row.map(ch=><button key={ch} className="ckk" onClick={()=>type(ch)}>{ch}</button>)}{ri===2&&<button className="ckk wide" aria-label="Borrar" onClick={del}>⌫</button>}</div>)}</div>
   <div className="crow2">{duel?<><span/><button className="link" onClick={()=>{if(doneRef.current)return;if(!confirm('¿Terminar el crucigrama? Cuentan las palabras que ya resolviste.'))return;doneRef.current=true;onDone&&onDone(solved)}}>Terminar aquí</button></>:<>{DIF==='d'?<span/>:<button className="link" onClick={hint}>Pista: una letra</button>}<button className="link" onClick={reveal}>Ver solución</button></>}</div>
  </div>:duel?null:<div className="res pop"><h2>{!S.rev&&S.hints===0?'¡Crucigrama completo!':'Crucigrama completo'}</h2>
   <div className="stack12"><button className="btn" onClick={again}>Otro crucigrama</button><button className="btn ghost" onClick={onExit}>Salir</button></div></div>}
  <h2 className="sec">Horizontales</h2><div className="cclues">{P.ws.map((w,i)=>w.d?null:Clue(w,i))}</div>
  <h2 className="sec">Verticales</h2><div className="cclues">{P.ws.map((w,i)=>w.d?Clue(w,i):null)}</div>
 </>)}
const buzzC=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
(()=>{if(typeof document==='undefined'||!document.createElement)return;const st=document.createElement('style');st.textContent=`
.cgrid{display:grid;gap:2px;justify-content:center;margin:6px auto 14px;max-width:100%;overflow-x:auto}
.cgrid>i{display:block}
.ccell.cur{box-shadow:inset 0 0 0 2.5px var(--pri)}
.ccell.bad{background:color-mix(in srgb,var(--bad) 22%,var(--s1));border-color:var(--bad);animation:shake .35s}
.ccell.hl{color:var(--mu)}
.cdock{position:sticky;bottom:0;z-index:5;background:var(--bg);padding:6px 0 calc(8px + env(safe-area-inset-bottom));margin:0 -4px 10px;border-top:1px solid var(--ln)}
.cbar{display:flex;align-items:center;gap:6px;background:var(--s1);border:1.5px solid var(--ln);border-radius:14px;padding:6px;margin:0 4px 8px}
.cbar .ctxt{flex:1;min-width:0}.cbar small{color:var(--mu);font-weight:700;font-size:12px}.cbar p{margin:2px 0 0;font-weight:600;font-size:14px;line-height:1.3;color:var(--ink)}
.cnav{width:34px;height:44px;border-radius:10px;border:none;background:var(--s2);color:var(--ink);font-size:22px;font-weight:800;flex:0 0 auto;padding:0}
.ckb{display:flex;flex-direction:column;gap:6px;padding:0 4px}.ckr{display:flex;gap:5px;justify-content:center}
.ckk{flex:1 1 0;max-width:40px;height:44px;border-radius:9px;border:1.5px solid var(--ln);background:var(--s1);color:var(--ink);font-weight:800;font-size:17px;padding:0}
.ckk.wide{max-width:64px;flex:1.6 1 0}.ckk:active{background:var(--s2)}

.ccell{position:relative;border:1.5px solid var(--ln);background:var(--s1);border-radius:5px;font-weight:800;color:var(--ink);padding:0;display:flex;align-items:center;justify-content:center;text-transform:uppercase}
.ccell sup{position:absolute;top:1px;left:2px;font-size:8px;font-weight:700;color:var(--mu);line-height:1}
.ccell.on{background:color-mix(in srgb,var(--pri) 18%,var(--s1));border-color:var(--pri)}
.ccell.ok{color:var(--okd)}
.cbox{background:var(--s1);border:1.5px solid var(--ln);border-radius:16px;padding:12px 14px;margin-bottom:6px}
.cbox small{color:var(--mu);font-weight:700}
.cbox p{margin:4px 0 10px;font-weight:600}
.crow{display:flex;gap:8px}.crow input{flex:1;min-width:0;font-size:18px;font-weight:800;letter-spacing:2px;text-transform:uppercase;padding:10px 12px;border-radius:12px;border:1.5px solid var(--ln);background:var(--s2);color:var(--ink)}
.crow .btn{width:auto;padding:10px 16px}
.crow2{display:flex;justify-content:space-between;margin-top:8px}
.cclues{display:flex;flex-direction:column;gap:6px;margin-bottom:10px}
.cclue{display:flex;gap:10px;text-align:left;background:var(--s1);border:1.5px solid var(--ln);border-radius:12px;padding:8px 10px;color:var(--ink);font-size:14px}
.cclue b{min-width:18px;color:var(--pri)}.cclue small{color:var(--mu)}
.cclue.on{border-color:var(--pri)}.cclue.ok{opacity:.55;text-decoration:line-through}
`;document.head.appendChild(st)})();
