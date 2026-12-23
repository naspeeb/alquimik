/* ================= MULTIPLAYER: más modos, marcador y temperatura de duelo ================= */
const VSK='alquimik.vsk',VSREC='alquimik.vsrec';
const VS_KIND={q:{n:'Preguntas',d:'10 preguntas iguales para los dos. Gana quien acierta más; si empatan, el más rápido.'},
 wi:{n:'What-if rápido',d:'10 preguntas de "¿qué pasaría si…?" con poco tiempo cada una. Gana quien acierta más; si empatan, el más rápido.'},
 cruci:{n:'Crucigrama',d:'El mismo crucigrama para los dos. Gana quien resuelve más palabras; si empatan, el más rápido.'},
 ahor:{n:'Ahorcado',d:'Las mismas 6 definiciones para los dos: adivina la palabra letra por letra, con 6 errores por palabra. Gana quien adivina más; si empatan, el más rápido.'},
 turn:{n:'Ramos cruzados',d:'Cada uno elige de qué ramos son las 10 preguntas del otro. Gana quien acierta más; si empatan, el más rápido.'}};
const vsLoad=()=>{try{const o=JSON.parse(localStorage.getItem(VSK)||'null');if(o&&typeof o.k==='number')return o}catch(e){}return {k:300,w:0,l:0,t:0}};
const vsPhase=k=>k>=1200?{n:'Plasma',c:'#c792ff',nx:null}:k>=800?{n:'Gas',c:'#4fc3ff',nx:1200}:k>=500?{n:'Líquido',c:'#3d9bff',nx:800}:{n:'Sólido',c:'#9aa6b5',nx:500};
const vsDelta=r=>r==='w'?30:r==='t'?5:-15;
const vsApply=(rival,r)=>{const o=vsLoad();const d=vsDelta(r);o.k=Math.max(0,o.k+d);o[r]=(o[r]||0)+1;try{localStorage.setItem(VSK,JSON.stringify(o))}catch(e){}
 let rec={};try{rec=JSON.parse(localStorage.getItem(VSREC)||'{}')||{}}catch(e){}const key=String(rival||'Rival').slice(0,20);const x=rec[key]||{w:0,l:0,t:0};x[r]++;rec[key]=x;try{localStorage.setItem(VSREC,JSON.stringify(rec))}catch(e){}
 try{const rk=rkLoad();let nm='';try{nm=JSON.parse(localStorage.getItem(KEY)||'{}').name||''}catch(e){}if(RK_ON&&rk.on&&nm)rkRpc('submit_duel',{p_device:rk.dev,p_code:rk.code,p_name:nm,p_k:o.k,p_w:o.w,p_l:o.l,p_t:o.t}).catch(()=>{})}catch(e){}
 return {o,d,x}};
const vsRec=rival=>{try{return (JSON.parse(localStorage.getItem(VSREC)||'{}')||{})[String(rival||'').slice(0,20)]||{w:0,l:0,t:0}}catch(e){return {w:0,l:0,t:0}}};
/* preguntas what-if para el modo rápido */
const wiPick=tp=>{const all=BANK.filter(q=>(!tp.length||tp.includes(q.topic))&&q.choices&&q.choices.length>=3);let p=fresh1(all.filter(q=>q.kind==='whatif'&&!isCalcQ(q)));if(p.length<RETON)p=[...p,...fresh1(all.filter(q=>q.kind!=='whatif'&&!isCalcQ(q)))];const o=p.slice(0,RETON);markSeen(o);return shuf(o)};
/* palabras para crucigrama y ahorcado */
const glosPool=tp=>{const p=GLOS.filter(g=>!tp||!tp.length||tp.includes(g.t));return p.length>=12?p:GLOS};
const cruciEnc=P=>({R:P.rows,C:P.cols,w:P.ws.map(w=>[w.i,w.r,w.c,w.d,w.n])});
const cruciDec=z=>z&&Array.isArray(z.w)?{rows:z.R,cols:z.C,ws:z.w.map(([i,r,c,d,n])=>({...GLOS[i],W:CRN(GLOS[i].w),r,c,d,n}))}:null;
const cruciNew=tp=>{const pool=glosPool(tp);for(let k=0;k<12;k++){const p=cruciBuild(pool);if(p&&p.ws.length>=6)return p}return cruciBuild(GLOS)};
const ahorPick=(tp,n=6)=>shuf(glosPool(tp).filter(g=>{const w=CRN(g.w);return w.length>=4&&w.length<=13})).slice(0,n).map(g=>g.i);
const VS_PICK=(kind,tp,calc)=>kind==='wi'?{ids:wiPick(tp).map(q=>q.id)}:kind==='cruci'?{ids:[],pz:cruciEnc(cruciNew(tp))}:kind==='ahor'?{ids:ahorPick(tp)}:kind==='turn'?{ids:[]}:{ids:retoPick(tp,calc).map(q=>q.id)};
/* ---- Ahorcado ---- */
const AH_L='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
function Ahorc({words,back,rival,onProg,onDone,onWin,onExit,tp}){
 const mk=()=>words||ahorPick(tp||[],6);const SK=words?'alquimik.ahor.duel':'alquimik.ahor';
 const sv0=(()=>{try{const o=JSON.parse(localStorage.getItem(SK)||'null');if(o&&Array.isArray(o.W)&&(!words||o.W.join()===words.join())&&!o.fin)return o}catch(e){}return null})();
 const [W,setW]=useState(()=>sv0?sv0.W:mk());const [i,setI]=useState(sv0?sv0.i:0);const [g,setG]=useState(sv0?sv0.g:[]);const [ok,setOk]=useState(sv0?sv0.ok:0);const [fin,setFin]=useState(false);const [res,setRes]=useState(sv0?sv0.res:[]);
 useEffect(()=>{try{if(fin)localStorage.removeItem(SK);else localStorage.setItem(SK,JSON.stringify({W,i,g,ok,res}))}catch(e){}},[W,i,g,ok,fin]);
 const doneRef=useRef(false);
 const e=GLOS[W[i]];const T=e?CRN(e.w):'';const MX=rival?6:DIF==='f'?8:DIF==='d'?4:6;const miss=g.filter(c=>!T.includes(c)).length;const solved=T&&T.split('').every(c=>g.includes(c));const lost=miss>=MX;
 const nextW=(won)=>{const nok=ok+(won?1:0);const nr=[...res,{w:e.w,won}];setOk(nok);setRes(nr);onProg&&onProg(i+1,nok);
  if(i+1>=W.length){setFin(true);if(!doneRef.current){doneRef.current=true;onDone&&onDone(nok);onWin&&nok&&onWin(nok*4)}}else{setI(i+1);setG([])}};
 const tap=c=>{if(solved||lost||g.includes(c))return;const ng=[...g,c];setG(ng);buzzC(T.includes(c)?10:40)};
 useEffect(()=>{if(!e)return;if(solved||lost){const id=setTimeout(()=>nextW(solved),solved?700:1400);return ()=>clearTimeout(id)}},[solved,lost]);
 const again=()=>{setW(mk());setI(0);setG([]);setOk(0);setFin(false);setRes([]);doneRef.current=false};
 return (<>
  <div className="ptop">{back}<h3>Ahorcado</h3><small>{Math.min(i+(fin?0:1),W.length)}/{W.length} · {ok} ✓</small></div>
  {rival&&<div className="livebar"><span>{rival}</span></div>}
  {!fin&&e?<>
   <div className="cbox"><small>{TOP[e.t]?TOP[e.t].n:''} · {T.length} letras</small><p>{e.def}</p></div>
   <div className="ahw">{T.split('').map((c,k)=><span key={k} className={'ahc'+(lost&&!g.includes(c)?' miss':'')}>{g.includes(c)||lost?c:''}</span>)}</div>
   <div className="ahlives">{Array.from({length:MX},(_,k)=><i key={k} className={k<miss?'off':''}/>)}<small>{MX-miss} {MX-miss===1?'error disponible':'errores disponibles'}</small></div>
   <div className="ahkb">{AH_L.map(c=><button key={c} className={'ahk'+(g.includes(c)?(T.includes(c)?' good':' bad'):'')} disabled={g.includes(c)||solved||lost} onClick={()=>tap(c)}>{c}</button>)}</div>
   {(solved||lost)&&<p className="note" style={{textAlign:'center'}}>{solved?'¡Bien!':'Era '+e.w+'.'}</p>}
  </>:<div className="res pop">{!rival&&<><h2>{ok}/{W.length} palabras</h2>
   <div style={{textAlign:'left'}}>{res.map((r,k)=><div className="fitem" key={k}><p className={r.won?'c':'y'}>{r.won?'✓':'✗'} {r.w}</p></div>)}</div>
   <div className="stack12"><button className="btn" onClick={again}>Otra ronda</button><button className="btn ghost" onClick={onExit}>Salir</button></div></>}</div>}
 </>)}
(()=>{if(typeof document==='undefined'||!document.createElement)return;const st=document.createElement('style');st.textContent=`
.ahw{display:flex;flex-wrap:nowrap;justify-content:center;gap:3px;margin:14px 0 10px}
.ahc{width:22px;flex:0 1 22px;height:34px;border-bottom:3px solid var(--ink);display:flex;align-items:flex-end;justify-content:center;font-weight:800;font-size:20px;color:var(--ink)}
.ahc.miss{color:var(--bad)}
.ahlives{display:flex;align-items:center;justify-content:center;gap:5px;margin-bottom:12px}
.ahlives i{width:12px;height:12px;border-radius:50%;background:var(--ok)}.ahlives i.off{background:var(--s2);box-shadow:inset 0 0 0 1.5px var(--ln)}
.ahlives small{color:var(--mu);margin-left:6px;font-weight:700}
.ahkb{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-bottom:12px}
.ahk{height:42px;border-radius:10px;border:1.5px solid var(--ln);background:var(--s1);color:var(--ink);font-weight:800;font-size:16px;padding:0}
.ahk.good{background:color-mix(in srgb,var(--ok) 25%,var(--s1));border-color:var(--ok)}
.ahk.bad{opacity:.35}
.vsk{display:flex;align-items:center;gap:12px;background:var(--s1);border:1.5px solid var(--ln);border-radius:16px;padding:12px 14px;margin-bottom:14px}
.vsk b{font-size:22px}.vsk small{display:block;color:var(--mu);font-weight:600}
.vsk .ph{font-weight:800;padding:3px 10px;border-radius:99px;background:color-mix(in srgb,var(--c) 22%,transparent);color:var(--c)}
.vstally{background:var(--s1);border:1.5px solid var(--ln);border-radius:14px;padding:10px 12px;margin:10px 0;text-align:left;color:var(--ink);font-size:14px}
.vstally div{display:flex;justify-content:space-between;padding:2px 0}.vstally span{color:var(--mu)}
`;document.head.appendChild(st)})();
function VsCard(){const o=vsLoad(),p=vsPhase(o.k);return <div className="vsk" style={{'--c':p.c}}><span className="ph">{p.n}</span><span style={{flex:1}}><b>{o.k} K</b><small>Temperatura de duelo · {o.w} {o.w===1?'victoria':'victorias'}, {o.l} {o.l===1?'derrota':'derrotas'}, {o.t} {o.t===1?'empate':'empates'}{p.nx?` · a ${p.nx} K pasas a ${vsPhase(p.nx).n.toLowerCase()}`:''}</small></span></div>}
/* ---- dificultad de los juegos sin conexión ---- */
const DIFK='alquimik.dif';
let DIF=(()=>{try{const v=localStorage.getItem(DIFK);return v==='f'||v==='d'?v:'m'}catch(e){return 'm'}})();
const qWords=q=>[q.q,...(q.choices||[])].join(' ').split(/\s+/).length;
const qDif=q=>isCalcQ(q)?3:(q.kind==='whatif'||qWords(q)>40)?2:1;
const difF=a=>{if(DIF==='m')return a;const b=a.filter(q=>DIF==='f'?qDif(q)===1:qDif(q)>=2);return b.length>=5?b:a};
const DIF_N={f:'Fácil',m:'Medio',d:'Difícil'};
const DIF_D={f:'Preguntas más directas, sin cálculos. Más tiempo, menos palabras en el crucigrama con la primera letra a la vista y más errores permitidos en el ahorcado.',m:'La mezcla normal de preguntas conceptuales, what-if y ejercicios con números.',d:'Más what-if y ejercicios con números, menos tiempo, crucigramas más grandes sin pistas y solo 4 errores en el ahorcado.'};
function DifChips(){const [d,setD]=useState(DIF);return <><div className="chips" style={{marginBottom:4}}>{['f','m','d'].map(k=><button key={k} className={'chip'+(d===k?' on':'')} onClick={()=>{DIF=k;setD(k);try{localStorage.setItem(DIFK,k)}catch(e){}}}>{DIF_N[k]}</button>)}</div><p className="note" style={{marginTop:0,marginBottom:12}}>{DIF_D[d]}</p></>}
