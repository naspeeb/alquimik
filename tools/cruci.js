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
 const mk=()=>{const pool=GLOS.filter(g=>!tp||!tp.length||tp.includes(g.t));for(let k=0;k<12;k++){const mx=DIF==='f'?6:DIF==='d'?10:8;const p=cruciBuild(pool.length>=10?pool:GLOS,mx);if(p&&p.ws.length>=Math.min(6,mx))return p}return cruciBuild(GLOS)};
 const [P,setP]=useState(()=>fixed||mk());const doneRef=useRef(false);const [ok,setOk]=useState({});const first=P0=>{const o={};if(!fixed&&DIF==='f'&&P0)P0.ws.forEach(w=>o[w.r+','+w.c]=true);return o};const [shown,setShown]=useState(()=>first(P));const [sel,setSel]=useState(0);const [inp,setInp]=useState('');const [bad,setBad]=useState(false);const [hints,setHints]=useState(0);const [paid,setPaid]=useState(false);
 const inpRef=useRef(null);
 if(!P)return <div className="res"><p>No hay suficientes palabras para armar el crucigrama.</p><button className="btn" onClick={onExit}>Salir</button></div>;
 const W=P.ws[sel];const solved=P.ws.filter((w,i)=>ok[i]).length,fin=solved===P.ws.length;
 const cs=Math.max(16,Math.min(34,Math.floor((336-2*(P.cols-1))/P.cols)));
 const cells={};P.ws.forEach((w,i)=>{for(let j=0;j<w.W.length;j++){const r=w.r+(w.d?j:0),c=w.c+(w.d?0:j),k=r+','+c;const o=cells[k]||{ch:w.W[j],ws:[],num:null};o.ws.push(i);if(j===0)o.num=w.n;cells[k]=o}});
 const showCh=(k)=>{const o=cells[k];return o.ws.some(i=>ok[i])||shown[k]?o.ch:''};
 const inSel=(k)=>cells[k].ws.includes(sel);
 const pick=i=>{setSel(i);setInp('');setBad(false);setTimeout(()=>inpRef.current&&inpRef.current.focus(),30)};
 const tapCell=k=>{const o=cells[k];const nx=o.ws.find(i=>!ok[i]&&i!==sel);pick(o.ws.includes(sel)&&nx!==undefined?nx:o.ws.find(i=>!ok[i])??o.ws[0])};
 const go=()=>{if(ok[sel])return;const g=CRN(inp);if(g===W.W){const n={...ok,[sel]:true};setOk(n);setInp('');buzzC(12);const nx=P.ws.findIndex((w,i)=>!n[i]);if(nx>=0)setSel(nx);else if(!paid){setPaid(true);onWin&&onWin(Math.max(10,P.ws.length*5+10-hints*3))}const sv=P.ws.filter((w,i)=>n[i]).length;onProg&&onProg(sv);if(nx<0&&duel&&!doneRef.current){doneRef.current=true;onDone&&onDone(sv)}}else{setBad(true);buzzC(50);setTimeout(()=>setBad(false),500)}};
 const hint=()=>{if(ok[sel])return;for(let j=0;j<W.W.length;j++){const k=(W.r+(W.d?j:0))+','+(W.c+(W.d?0:j));if(!showCh(k)){setShown(s=>({...s,[k]:true}));setHints(h=>h+1);return}}};
 const reveal=()=>{const n={};P.ws.forEach((w,i)=>n[i]=true);setOk(n);setPaid(true)};
 const again=()=>{const np=mk();setP(np);setOk({});setShown(first(np));setSel(0);setInp('');setHints(0);setPaid(false)};
 const Clue=(w,i)=><button key={i} className={'cclue'+(i===sel?' on':'')+(ok[i]?' ok':'')} onClick={()=>pick(i)}><b>{w.n}</b><span>{w.def} <small>({w.W.length} letras{TOP[w.t]?' · '+TOP[w.t].n:''})</small></span></button>;
 return (<>
  <div className="ptop">{back}<h3>Crucigrama</h3><small>{solved}/{P.ws.length}</small></div>
  {rival&&<div className="livebar"><span>{rival}</span></div>}
  <div className="cgrid" style={{gridTemplateColumns:`repeat(${P.cols},${cs}px)`,gridAutoRows:cs+'px'}}>
   {Array.from({length:P.rows*P.cols},(_,q)=>{const r=Math.floor(q/P.cols),c=q%P.cols,k=r+','+c,o=cells[k];
    if(!o)return <i key={k}/>;
    return <button key={k} className={'ccell'+(inSel(k)&&!fin?' on':'')+(o.ws.some(i=>ok[i])?' ok':'')} style={{fontSize:Math.round(cs*0.5)}} onClick={()=>tapCell(k)}>{o.num&&<sup>{o.num}</sup>}{showCh(k)}</button>})}
  </div>
  {!fin?<div className={'cbox'+(bad?' shake':'')}>
   <small>{W.n} {W.d?'vertical':'horizontal'} · {W.W.length} letras</small>
   <p>{W.def}</p>
   <div className="crow"><input ref={inpRef} value={inp} maxLength={W.W.length+4} autoCapitalize="characters" autoComplete="off" autoCorrect="off" spellCheck={false} placeholder={'_ '.repeat(W.W.length).trim()} onChange={e=>setInp(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')go()}}/><button className="btn" onClick={go}>Probar</button></div>
   {duel?<div className="crow2"><span/><button className="link" onClick={()=>{if(doneRef.current)return;if(!confirm('¿Terminar el crucigrama? Cuentan las palabras que ya resolviste.'))return;doneRef.current=true;onDone&&onDone(solved)}}>Terminar aquí</button></div>:<div className="crow2">{DIF==='d'?<span/>:<button className="link" onClick={hint}>Pista: una letra</button>}<button className="link" onClick={reveal}>Ver solución</button></div>}
  </div>:duel?null:<div className="res pop"><h2>{paid&&Object.keys(shown).length===0&&hints===0?'¡Crucigrama completo!':'Crucigrama completo'}</h2>
   <div className="stack12"><button className="btn" onClick={again}>Otro crucigrama</button><button className="btn ghost" onClick={onExit}>Salir</button></div></div>}
  <h2 className="sec">Horizontales</h2><div className="cclues">{P.ws.map((w,i)=>w.d?null:Clue(w,i))}</div>
  <h2 className="sec">Verticales</h2><div className="cclues">{P.ws.map((w,i)=>w.d?Clue(w,i):null)}</div>
 </>)}
const buzzC=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
(()=>{if(typeof document==='undefined'||!document.createElement)return;const st=document.createElement('style');st.textContent=`
.cgrid{display:grid;gap:2px;justify-content:center;margin:6px auto 14px;max-width:100%;overflow-x:auto}
.cgrid>i{display:block}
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
