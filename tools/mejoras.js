/* ---- buscador sin tildes ni mayúsculas, por palabras ---- */
const srN=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[‐-―−·_/\\\-–—]/g,' ').replace(/[^a-z0-9ñαβγδεηθκλμνπρστφχψωΔ]+/g,' ').replace(/\s+/g,' ').trim();
const srToks=q=>srN(q).split(' ').filter(Boolean);
const srCard=c=>srN([c.h,c.b,c.f,c.tr,c.an,(c.list||[]).map(x=>[x.q,x.a,x.e].join(' ')).join(' ')].join(' '));
const srAll=q=>{const T=srToks(q);if(!T.length||T.join('').length<2)return {cards:[],levels:[]};
 const has=(s,t)=>(' '+s).includes(' '+t)||(t.length>=4&&s.includes(t));
 const cards=[],levels=[];
 UNITS.forEach(u=>{const rn=srN(TOP[u.t].n);u.ls.filter(l=>!l.boss).forEach((l,i)=>{const ln=srN(l.n+' '+(l.idea||''));
  if(T.every(t=>has(ln,t)||has(rn,t))&&T.some(t=>has(ln,t)||has(rn,t)))levels.push({u,l,i,score:T.every(t=>has(srN(l.n),t))?2:1});
  (l.teach||[]).forEach(c=>{const hh=srN(c.h),all=srCard(c);if(T.every(t=>has(all,t)||has(ln,t))&&T.some(t=>has(all,t)))cards.push({u,l,i,c,score:(T.every(t=>has(hh,t))?3:0)+(T.every(t=>has(all,t))?1:0)})})})});
 cards.sort((a,b)=>b.score-a.score);levels.sort((a,b)=>b.score-a.score);return {cards,levels}};

/* ---- prerrequisitos entre ramos (nivel → niveles previos que lo sostienen) ---- */
const PREREQ={bme0:['fing1'],bme1:['fing1','fing5'],bme2:['fing6'],bme4:['fing5'],bme7:['bme2'],
 fq2:['fing7'],fq3:['fing7','fing5'],fq4:['fq1'],fq6:['fing5'],
 tg1:['bme2'],tg2:['tg1','bme2'],tg3:['bme4','tg1'],tg4:['tg2'],tg5:['tg4'],tg6:['fq3'],tg7:['bme2','tg1'],tg8:['tg5'],
 tq0:['tg4'],tq1:['fq3'],tq2:['fq2'],tq3:['fq4','tq2'],tq4:['fq5'],tq5:['tg3','bme4'],
 mf1:['fing1'],mf3:['fing4'],mf4:['mf3','mf2'],mf5:['mf4','tg2'],mf6:['mf3','tg2'],mf8:['mf4','mf5'],mf8b:['mf5','fq1'],
 num2:['num1'],num5:['num1'],num6:['num1'],num8:['num6'],
 cp0:['bme2','bme3'],cp1:['tg2','tg3'],cp2:['tg6','fq3'],cp3:['tg7'],cp4:['bme4'],cp5:['bme3'],
 tc1:['fing0'],tc2:['mf4'],tc4:['tc1','tc2'],tc5:['tg2','tc4'],tc6:['tg3'],tc7:['tg7','tc4'],tc8:['tc6'],
 reac0:['bme4','tq5'],reac1:['fing0'],reac3:['num4'],reac4:['reac1','bme4'],reac5:['reac4'],reac6:['reac4','tg3'],reac7:['tm2','reac4'],reac8:['tm1'],
 elec1:['tq5'],elec2:['elec1'],elec3:['elec2'],elec4:['bme4'],elec5:['tm2'],elec6:['elec3'],
 tm1:['fing5'],tm2:['tm1','mf4'],tm3:['tm2','tq4'],tm4:['tq3','fq4'],tm5:['tm1'],tm6:['tq3'],tm7:['tm4'],
 eco2:['eco1'],eco3:['eco1'],eco5:['eco3','eco2'],
 rq21:['reac1'],rq22:['reac1'],rq23:['reac4'],rq24:['bme4'],rq25:['rq24','reac4'],
 opu1:['mf4'],opu2:['mf7'],opu5:['tc6','tg2'],opu6:['cp2'],opu3:['tq4'],opu4:['tm2'],opu7:['tm3','tm2'],
 sim3:['num2','num4'],sim4:['num6'],sim5:['rq24','num6'],sim6:['tc1','num5'],sim7:['tc4'],
 amb1:['opu2'],amb2:['rq24'],amb3:['rq24'],amb5:['mf0'],amb6:['opu1'],amb7:['tm3'],
 dmec1:['dmec0'],dmec3:['mf1','dmec1'],
 ctrl1:['bme2','num6'],ctrl1b:['num1'],ctrl2:['ctrl1b'],ctrl4:['mf4'],ctrl4b:['mf5','mf4'],ctrl6:['ctrl2'],ctrl6b:['ctrl2'],
 dpp2:['cp0','cp1'],dpp3:['prev2'],dpp4:['prev2'],dpp5:['eco3']};
const lesById=id=>LESSONS.find(L=>L.id===id);
const lesLabel=L=>{if(!L)return '';const u=UNITS.find(x=>x.t===L.t);const i=u?u.ls.filter(l=>!l.boss).findIndex(l=>l.id===L.id):-1;return `${TOP[L.t].n} · Nivel ${i+1}: ${L.n}`};
const prereqOf=id=>{const out=(PREREQ[id]||[]).slice();const L=lesById(id);if(L){const u=UNITS.find(x=>x.t===L.t);const ls=u.ls.filter(l=>!l.boss&&!l.guided);const i=ls.findIndex(l=>l.id===id);if(i>0)out.unshift(ls[i-1].id)}return [...new Set(out)].filter(lesById)};

/* ---- registro de dominio por nivel (ensayos, diagnósticos y repasos) ---- */
const DOMK='alquimik.dom',REVK='alquimik.rev',REV_INT=[3,7,21,45,90];
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d}catch(e){return d}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const domGet=()=>jget(DOMK,{});
const domAdd=res=>{const D=domGet();const now=Date.now();const by={};res.forEach(r=>{if(!r.l)return;(by[r.l]=by[r.l]||[]).push(r.ok?1:0)});
 Object.entries(by).forEach(([l,a])=>{const e=D[l]||{h:[]};e.h=[...(e.h||[]),...a].slice(-8);e.at=now;D[l]=e});jset(DOMK,D);return D};
const domAcc=(D,id)=>{const e=D[id];if(!e||!e.h||!e.h.length)return null;return e.h.reduce((s,x)=>s+x,0)/e.h.length};
const LEVEL_TXT=['Sin empezar','A reforzar','En camino','Aprobado','Dominado'];
const lesState=(id,prog,fallos,D,R)=>{const best=(prog[id]&&prog[id].best)||0;const acc=domAcc(D,id);const nf=fallos.filter(f=>f.q&&f.q.l===id).length;const rv=R&&R[id];
 if(!best&&acc===null)return 0;
 if(acc!==null&&acc<0.5)return 1;if(nf>=3)return 1;
 if(best<4)return acc!==null&&acc>=0.7?2:(best?1:2);
 if((rv&&rv.k>=2)||(acc!==null&&acc>=0.8&&best>=5.5))return 4;return 3};

/* ---- repaso espaciado de lo aprobado ---- */
const revGet=()=>jget(REVK,{});
const examSoon=(plan,t)=>{try{const ev=(plan&&plan.ev&&plan.ev[t])||[];return ev.some(e=>{const d=plDays(e.d);return d!==null&&d>=0&&d<=10})}catch(e){return false}};
const revSync=(prog)=>{const R=revGet();let ch=false,k=0;LESSONS.forEach(L=>{if(L.boss||L.guided)return;if((prog[L.id]?.best||0)>=4&&!R[L.id]){R[L.id]={k:0,due:dayStart(1+(k++%7)),r:Date.now()};ch=true}});if(ch)jset(REVK,R);return R};
const revDueIds=(prog,plan)=>{const R=revSync(prog);const now=Date.now();return Object.entries(R).filter(([id,e])=>{if(!lesById(id)||(prog[id]?.best||0)<4)return false;const L=lesById(id);const due=examSoon(plan,L.t)?Math.min(e.due,(e.r||0)+2*864e5):e.due;return due<=now}).sort((a,b)=>a[1].due-b[1].due).map(x=>x[0])};
const revBuild=(ids,recent)=>{const out=[];ids.slice(0,5).forEach(id=>{const pool=shuf(BANK.filter(q=>q.l===id&&!isCalcQ(q)));const two=(pool.length?pool:shuf(BANK.filter(q=>q.l===id))).slice(0,ids.length<=3?3:2);out.push(...two)});return shuf(out).slice(0,10)};
const revDone=res=>{const R=revGet();const by={};res.forEach(r=>{if(!r.l)return;by[r.l]=(by[r.l]||true)&&r.ok});Object.entries(by).forEach(([id,ok])=>{const e=R[id]||{k:0};const k=ok?Math.min((e.k||0)+1,REV_INT.length-1):0;R[id]={k,due:dayStart(ok?REV_INT[k]:1),r:Date.now()}});jset(REVK,R)};

/* ---- ensayo y diagnóstico ---- */
const ramoLs=t=>{const u=UNITS.find(x=>x.t===t);return u?u.ls.filter(l=>!l.boss&&!l.guided&&BANK.some(q=>q.l===l.id)):[]};
const spreadPick=(ids,n,filt)=>{const pools=ids.map(id=>shuf(BANK.filter(q=>q.l===id&&(!filt||filt(q)))));const out=[];let r=0;while(out.length<n&&pools.some(p=>p.length>r)){pools.forEach(p=>{if(out.length<n&&p[r])out.push(p[r])});r++}return out};
const synL=(kind,t,o)=>{o=o||{};const R=TOP[t]?TOP[t].n:'';
 if(kind==='ens'){const ids=(o.ids&&o.ids.length?o.ids:ramoLs(t).map(l=>l.id));const n=o.n||12;return {id:'ens-'+t,t,teach:[],n:'Ensayo de prueba · '+R,boss:true,prueba:true,ens:true,syn:{kind,t,o},min:n*2,qsf:()=>shuf(spreadPick(ids,n)),idea:'Un ensayo mide lo que sabes sin ayudas: sin materia a la vista, con tiempo, y la corrección llega al final. Úsalo para ver qué niveles repasar antes de la prueba real.'}}
 if(kind==='diag'){const ids=ramoLs(t).map(l=>l.id);const per=ids.length<=6?3:2;return {id:'diag-'+t,t,teach:[],n:'Diagnóstico · '+R,boss:true,prueba:true,ens:true,diag:true,syn:{kind,t,o},min:0,qsf:()=>{const out=[];ids.forEach(id=>out.push(...shuf(BANK.filter(q=>q.l===id&&!isCalcQ(q))).slice(0,per)));return out},idea:'El diagnóstico muestra cómo estás en cada nivel del ramo. No cambia lo que tienes desbloqueado: sirve para decidir por dónde partir a estudiar.'}}
 if(kind==='rep'){const ids=o.ids||[];return {id:'rep',t:t||'bme',teach:[],n:'Repaso de lo aprobado',boss:true,prueba:true,rep:true,syn:{kind,t,o},min:0,qsf:()=>revBuild(ids),idea:'Volver a lo aprobado justo cuando empieza a olvidarse es lo que hace que llegue entero a la prueba. Cada tema vuelve a los 3, 7, 21 y 45 días, y más seguido si su prueba está cerca.'}}
 return null};
const synAfter=les=>{const res=les.res||[];if(les.L.rep)revDone(res);else domAdd(res)};

/* ---- tarjeta de resultados: niveles débiles y prerrequisitos ---- */
function SynRes({les,goNotes}){
 const by={};(les.res||[]).forEach(r=>{if(!r.l)return;const e=by[r.l]=by[r.l]||{ok:0,n:0};e.n++;if(r.ok)e.ok++});
 const rows=Object.entries(by).map(([id,e])=>({id,L:lesById(id),...e})).filter(r=>r.L);
 const ordered=les.L.diag?ramoLs(les.L.t).map(l=>rows.find(r=>r.id===l.id)).filter(Boolean):rows.sort((a,b)=>a.ok/a.n-b.ok/b.n);
 const weak=rows.filter(r=>r.ok/r.n<0.6);
 const pre=[...new Set(weak.flatMap(r=>(PREREQ[r.id]||[])))].filter(id=>lesById(id)&&!by[id]).slice(0,4);
 if(!rows.length)return null;
 return(<div className="cierre" style={{'--c':TOP[les.L.t]?.c}}>
  <b>{les.L.diag?'Cómo estás en cada nivel':les.L.rep?'Cómo te fue por tema':'Temas débiles'}</b>
  <ul className="domlist">{ordered.map(r=>{const a=r.ok/r.n;return <li key={r.id}><button className="domrow" onClick={()=>goNotes(r.id)}><span className="dn">{les.L.rep?lesLabel(r.L):r.L.n}</span><span className={'dchip '+(a>=0.8?'ok':a>=0.5?'mid':'bad')}>{r.ok}/{r.n}</span></button></li>})}</ul>
  {weak.length>0?<p className="why">Repasa primero {weak.slice(0,3).map(r=>r.L.n).join(', ')}. Toca un nivel para abrir su materia.</p>:<p className="why">Sin niveles débiles en esta vuelta.</p>}
  {pre.length>0&&<><p className="nmeta" style={{marginTop:10}}>Si te costó, puede que venga de antes:</p><ul className="domlist">{pre.map(id=><li key={id}><button className="domrow" onClick={()=>goNotes(id)}><span className="dn">{lesLabel(lesById(id))}</span><span className="dchip">ver</span></button></li>)}</ul></>}
 </div>)}

/* ---- prerrequisitos al reprobar un nivel ---- */
function PreBox({L,goNotes,prog}){const ids=prereqOf(L.id).filter(id=>lesById(id).t!==L.t||true);if(!ids.length)return null;
 return(<div className="cierre"><b>Lo que sostiene este nivel</b><p className="why">Si algo no calzó, revisa estos niveles antes de repetir.</p><ul className="domlist">{ids.slice(0,4).map(id=>{const P=lesById(id);const ok=(prog[id]?.best||0)>=4;return <li key={id}><button className="domrow" onClick={()=>goNotes(id)}><span className="dn">{lesLabel(P)}</span><span className={'dchip '+(ok?'ok':'bad')}>{ok?'aprobado':'pendiente'}</span></button></li>})}</ul></div>)}

/* ---- mapa de dominio del ramo (en Apuntes) ---- */
function DomMap({t,prog,fallos,goNotes}){
 const D=domGet(),R=revGet();const ls=UNITS.find(u=>u.t===t).ls.filter(l=>!l.boss);
 const st=ls.map(l=>lesState(l.id,prog,fallos,D,R));const cnt=[0,1,2,3,4].map(k=>st.filter(x=>x===k).length);
 return(<div className="ncard"><b className="nh">Tu dominio del ramo</b>
  <p className="nmeta" style={{marginBottom:8}}>{cnt[4]} dominados · {cnt[3]} aprobados · {cnt[1]} a reforzar · {cnt[0]+cnt[2]} por hacer</p>
  <ul className="domlist">{ls.map((l,i)=>{const s=st[i];const pr=(PREREQ[l.id]||[]).map(lesById).filter(Boolean);const weakPre=pr.filter(P=>lesState(P.id,prog,fallos,D,R)<=1&&((prog[P.id]?.best||0)>0||domAcc(D,P.id)!==null));
   return <li key={l.id}><button className="domrow" onClick={()=>goNotes(l.id)}><span className="dn">Nivel {i+1} · {l.n}{pr.length>0&&<small>Se apoya en: {pr.map(P=>P.t===t?P.n:TOP[P.t].n+' ('+P.n+')').join('; ')}</small>}{weakPre.length>0&&<small className="dwarn">Revisa antes: {weakPre.map(P=>P.n).join(', ')}</small>}</span><span className={'dchip s'+s}>{LEVEL_TXT[s]}</span></button></li>})}</ul>
 </div>)}

/* ---- ensayo y diagnóstico (en Juegos) ---- */
function PracticaBox({plan,prog,start}){
 const order=[...(plan&&plan.ramos||[]),...UNITS.map(u=>u.t).filter(t=>!(plan&&plan.ramos||[]).includes(t))];
 const [t,setT]=useState(order[0]);const [sel,setSel]=useState(null);const [n,setN]=useState(12);
 const ls=ramoLs(t);const ids=sel||ls.map(l=>l.id);
 const tog=id=>{const cur=sel||ls.map(l=>l.id);const nx=cur.includes(id)?cur.filter(x=>x!==id):[...cur,id];setSel(nx.length?nx:null)};
 const D=domGet();const lastD=ls.filter(l=>D[l.id]).length;
 return(<div className="ncard" style={{'--c':TOP[t].c}}>
  <label className="mlab" htmlFor="ensr">Ramo</label>
  <select id="ensr" className="minp" value={t} onChange={e=>{setT(e.target.value);setSel(null)}}>{order.map(x=><option key={x} value={x}>{TOP[x].n}</option>)}</select>
  <p className="nmeta" style={{margin:'10px 0 6px'}}>Niveles que entran ({ids.length} de {ls.length})</p>
  <div className="chips" style={{flexWrap:'wrap'}}>{ls.map((l,i)=><button key={l.id} className={'chip'+(ids.includes(l.id)?' on':'')} style={{'--c':TOP[t].c}} onClick={()=>tog(l.id)}>{i+1}. {l.n}</button>)}</div>
  <div className="chips" style={{marginTop:10}}>{[8,12,20].map(k=><button key={k} className={'chip'+(n===k?' on':'')} style={{'--c':TOP[t].c}} onClick={()=>setN(k)}>{k} preguntas · {k*2} min</button>)}</div>
  <div className="stack12" style={{marginTop:12}}>
   <button className="btn" onClick={()=>start(synL('ens',t,{ids,n}))}>Ensayo de prueba</button>
   <button className="btn ghost" onClick={()=>start(synL('diag',t))}>Diagnóstico del ramo</button>
  </div>
  <p className="note" style={{marginTop:8}}>Ensayo: con tiempo, sin materia a la vista y con la corrección al final. Diagnóstico: unas preguntas de cada nivel, sin tiempo, para ver cómo estás; no desbloquea niveles.{lastD?` Tienes registro en ${lastD} de ${ls.length} niveles: míralo en Apuntes.`:''}</p>
 </div>)}

(function(){if(typeof document==='undefined'||!document.createElement||!document.head)return;const st=document.createElement('style');st.textContent=`.domlist{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-direction:column;gap:6px}.domrow{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;background:none;border:0;border-bottom:1px solid rgba(127,127,127,.18);padding:7px 0;color:inherit;font:inherit;cursor:pointer}.domrow .dn{display:flex;flex-direction:column;font-weight:700;font-size:14px}.domrow .dn small{font-weight:500;opacity:.7;font-size:12px;margin-top:2px}.domrow .dn small.dwarn{color:var(--bad);opacity:1}.dchip{flex:none;font-size:12px;font-weight:800;padding:3px 9px;border-radius:99px;background:rgba(127,127,127,.15)}.dchip.ok,.dchip.s4{background:color-mix(in srgb,var(--ok) 22%,transparent);color:var(--ok)}.dchip.s3{background:color-mix(in srgb,var(--ok) 12%,transparent)}.dchip.mid,.dchip.s2{background:color-mix(in srgb,var(--xp) 22%,transparent)}.dchip.bad,.dchip.s1{background:color-mix(in srgb,var(--bad) 20%,transparent);color:var(--bad)}.opt.pick{outline:3px solid var(--blue,#5b8def);outline-offset:-3px}`;document.head.appendChild(st)})();
