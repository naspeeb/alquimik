/* ---- desafío: tiempo por pregunta y apoyo visual (sin calculadora) ---- */
const retoTime=q=>{if(!q)return 30;const w=s=>String(s||'').split(/\s+/).filter(Boolean).length;const n=w(q.q)+w(q.scenario)+(q.choices||[]).reduce((a,c)=>a+w(c),0);
  let t=10+n*0.4+(q.kind==='whatif'?8:0)+(isCalcQ(q)?40:0);return Math.max(15,Math.min(120,Math.round(t/5)*5))};
const RetoTimer=({T,t0,stop})=>{const [n,setN]=useState(Date.now());useEffect(()=>{if(stop)return;const id=setInterval(()=>setN(Date.now()),250);return ()=>clearInterval(id)},[stop,t0]);
  const left=Math.max(0,T-(n-t0)/1000),fr=left/T;return <div className={'rtimer'+(stop?' stop':'')+(left<=5&&!stop?' hot':'')}><span><i style={{width:(fr*100)+'%'}}/></span><b>⏱ {Math.ceil(left)} s</b></div>};
const RV_W=s=>new Set(String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]{5,}/g)||[]);
const RV_STOP=new Set(['cuando','porque','entre','donde','sobre','tiene','puede','mismo','misma','valor','cual','cuanto','siempre','mayor','menor','igual','sistema','proceso']);
const RV_C={};
const retoVis=q=>{if(!q||!q.l)return null;if(RV_C[q.id]!==undefined)return RV_C[q.id];const L=LESSONS.find(l=>l.id===q.l);let best=null,bs=0;
  if(L){const qw=RV_W(q.q+' '+(q.scenario||'')+' '+(q.choices||[]).join(' '));(L.teach||[]).forEach(c=>{const vis=c.anim?3:c.d&&DG[c.d]?2:c.sim!==undefined?1:0;if(!vis)return;
    const cw=RV_W(c.h+' '+(c.b||''));let s=0;qw.forEach(x=>{if(!RV_STOP.has(x)&&cw.has(x))s++});if(s>=2){s+=vis*0.5;if(s>bs){bs=s;best=c}}})}
  RV_C[q.id]=best;return best};
const RetoVis=({q})=>{const c=retoVis(q);const [o,setO]=useState(false);useEffect(()=>setO(false),[q&&q.id]);if(!c)return null;
  return <div className="rvis"><button className="chip" onClick={()=>setO(x=>!x)}>{o?'Ocultar apoyo visual':'👁 Ver apoyo visual'}</button>{o&&<div className="rvb"><b className="nh">{c.h}</b>{c.d&&DG[c.d]&&DG[c.d]()}<AnimBox c={c}/>{!c.anim&&<SimBox c={c}/>}</div>}</div>};
const retoPick2=(tp,calc=true)=>{const pool=shuf(BANK.filter(q=>(!tp.length||tp.includes(q.topic))&&q.choices&&q.choices.length>=3&&(calc||!isCalcQ(q))));
  if(calc)return pool.slice(0,RETON);const v=pool.filter(q=>retoVis(q)).slice(0,Math.ceil(RETON/2));const rest=pool.filter(q=>!v.includes(q)).slice(0,RETON-v.length);return shuf([...v,...rest])};
