/* ---- Vidas, reacciones de Kimi y test en pausa ---- */
const HK='alquimik.hearts',HMAX=5,HREG=30*60e3,PAUSEK='alquimik.pausa';
const hLoad=()=>{try{const h=JSON.parse(localStorage.getItem(HK));if(h&&typeof h.n==='number')return {n:Math.max(0,Math.min(HMAX,h.n)),t:h.t||Date.now()}}catch(e){}return {n:HMAX,t:Date.now()}};
const hNow=h=>{if(h.n>=HMAX)return h;const k=Math.floor((Date.now()-h.t)/HREG);if(k<=0)return h;const n=Math.min(HMAX,h.n+k);return {n,t:n>=HMAX?Date.now():h.t+k*HREG}};
const hSave=h=>{try{localStorage.setItem(HK,JSON.stringify(h))}catch(e){}};
const hNext=h=>h.n>=HMAX?0:Math.max(0,h.t+HREG-Date.now());
const fmtMs=ms=>{const m=Math.ceil(ms/60000);return m>=60?`${Math.floor(m/60)} h ${m%60} min`:`${m} min`};
const pauseGet=()=>{try{const s=JSON.parse(localStorage.getItem(PAUSEK)||'null');return s&&Date.now()-s.ts<7*864e5?s:null}catch(e){return null}};
const pauseSet=s=>{try{s?localStorage.setItem(PAUSEK,JSON.stringify(s)):localStorage.removeItem(PAUSEK)}catch(e){}};
function HeartI({off}){return (<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.3 2.4h2c.7-1.3 2.2-2.4 4.3-2.4 3.7 0 5.8 3.8 4.3 7.3C19.5 16.4 12 21 12 21z" fill={off?'none':'#ff5a6e'} stroke={off?'currentColor':'#c9344a'} strokeWidth="1.8" strokeLinejoin="round" opacity={off?.45:1}/></svg>)}
function Hearts({n}){return (<div className="hearts" aria-label={`${n} de ${HMAX} vidas`}>{Array.from({length:HMAX},(_,i)=><HeartI key={i} off={i>=n}/>)}</div>)}
const SAY={
 party:['¡Estás en racha! Sigue así.','¡Eso! Se nota que lo entendiste.','¡Imparable! Esta era difícil.','¡Qué nivel! Vamos por la siguiente.'],
 ok:['¡Bien! Vas por buen camino.','Correcto. Paso a paso.','¡Eso es! Sigue con la misma calma.','Bien pensado.'],
 sad:['Uy… no pasa nada, lee la explicación y sigue.','Casi. Fíjate en la explicación, la próxima sale.','Me dio penita… pero de los errores se aprende.','No te rindas, esta vuelve en unos días para que la domines.'],
 cut:['Se cortó la racha de {c}… ¡a armar otra!','¡Nooo, íbamos en {c} seguidas! Vamos de nuevo.'],
 rush:['¡Ey! Respondiste en {s} s. Lee con calma antes de elegir.','¡Muy rápido! Ni alcanzaste a leer. Apurarse sale caro.'],
 again:['¡Esta ya la habías fallado! Lee bien la explicación esta vez.','Otra vez esta… revísala con calma antes de seguir.']
};
const sayPick=(k,o={})=>pick(SAY[k]).replace('{c}',o.c).replace('{s}',o.s);
const readSecs=q=>{const n=(q.q||'').length+(q.choices||[]).join(' ').length+((q.scenario&&!q.guided)?Math.min(200,q.scenario.length):0);return Math.max(2.5,Math.min(9,n/45))};
function kimiReact({ok,dt,combo,repeat,q}){
  if(ok){const nc=combo+1;return nc>=3&&nc%3===0?{mood:'party',say:sayPick('party')}:{mood:'ok',say:sayPick('ok')}}
  if(dt<readSecs(q))return {mood:'angry',say:sayPick('rush',{s:Math.max(1,Math.round(dt))}),rush:true};
  if(repeat)return {mood:'angry',say:sayPick('again')};
  if(combo>=3)return {mood:'sad',say:sayPick('cut',{c:combo})};
  return {mood:'sad',say:sayPick('sad')};
}
const VQN=10;
const vidasGain=ok=>{const n=notaCL(ok/VQN);return n>=7?4:n>=5.5?3:n>=5?2:n>=4?1:0};
const RETON=10;
const b64e=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const b64d=s=>decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/'))));
const retoPick=(tp,calc=true)=>{const pool=BANK.filter(q=>(!tp.length||tp.includes(q.topic))&&q.choices&&q.choices.length>=3&&(calc||!isCalcQ(q)));return shuf(pool).slice(0,RETON)};
const retoLink=o=>location.origin+location.pathname+'#reto='+b64e(JSON.stringify(o));
const retoRead=()=>{try{const m=location.hash.match(/#reto=([\w-]+)/);if(!m)return null;const o=JSON.parse(b64d(m[1]));if(!o||!Array.isArray(o.i))return null;return o}catch(e){return null}};
const fmtS=s=>s>=60?Math.floor(s/60)+' min '+(s%60)+' s':s+' s';
/* Quiz de vidas: solo de lecciones ya jugadas, partiendo por temas de los fallos y con más cálculo y "¿qué pasaría?" */
const vidasPick=(t,fallos,prog,extra,recent)=>{
  const hard=q=>(q.kind==='whatif'?2:0)+(isCalcQ(q)?2:0)+((q.choices||[]).length>=4?0:-1);
  const tried=new Set([...Object.keys(prog||{}),...(extra||[]),...(fallos||[]).map(f=>f.q&&f.q.l).filter(Boolean)]);
  const okQ=q=>q&&q.choices&&q.choices.length>=3&&tried.has(q.l);
  const scope=pool=>t?pool.filter(q=>q.topic===t):pool;
  let pool=scope(BANK.filter(okQ));if(pool.length<VQN)pool=BANK.filter(okQ);
  if(pool.length<VQN)return null;
  const fl=(fallos||[]).map(f=>f.q).filter(q=>q&&(!t||q.topic===t||pool.some(p=>p.l===q.l)));
  const fids=new Set(fl.map(q=>q.id)),rec=new Set(recent||[]);
  const sortH=a=>shuf(a).sort((x,y)=>hard(y)-hard(x));
  const out=[],used=new Set(),add=q=>{if(q&&!used.has(q.id)&&!fids.has(q.id)&&out.length<VQN){used.add(q.id);out.push(q)}};
  /* 0) hasta 2 de los propios fallos pendientes, para poder superarlos */
  shuf((fallos||[]).filter(f=>f.q&&fids.has(f.q.id)&&pool.some(p=>p.id===f.q.id)&&(!f.due||f.due<=Date.now()))).slice(0,2).forEach(f=>{if(!used.has(f.q.id)){used.add(f.q.id);out.push(f.q)}});
  /* 1) hasta 6 preguntas hermanas de los fallos (misma lección, otra pregunta), las más difíciles primero */
  const byL={};fl.forEach(q=>{byL[q.l]=byL[q.l]||sortH(pool.filter(p=>p.l===q.l&&!rec.has(p.id)))});
  const ls=Object.keys(byL);for(let k=0;out.length<6&&ls.some(l=>byL[l].length);k++){const l=ls[k%ls.length];add(byL[l].shift())}
  /* 2) el resto: lecciones ya jugadas, priorizando cálculo y "¿qué pasaría?" */
  const rest=sortH(pool.filter(p=>!used.has(p.id)&&!rec.has(p.id)));
  const hardR=rest.filter(q=>hard(q)>=2),easyR=rest.filter(q=>hard(q)<2);
  [...hardR.slice(0,VQN),...easyR].forEach(add);
  if(out.length<VQN)sortH(pool).forEach(add);
  return shuf(out).map(q=>({...q,fromF:byL[q.l]!==undefined}));
};
