P=[
("const e={q,given,mode:m==='retry'?(old?.mode||'quiz'):m,n:(old?.n||0)+1};",
 "const e={q,given,mode:m==='retry'?(old?.mode||'quiz'):m,n:(old?.n||0)+1,lv:0,due:dayStart(SPACE[0])};"),
("else if(ctx==='retry'){setFallos(f=>f.filter(x=>x.q.id!==q.id));tags.push('Fallo superado')}",
 "else if(ctx==='retry'){const e0=fallos.find(x=>x.q.id===q.id);if(e0&&isDue(e0)){const lv=(e0.lv||0)+1;if(lv>=SPACE.length){setFallos(f=>f.filter(x=>x.q.id!==q.id));tags.push('Fallo superado')}else{setFallos(f=>f.map(x=>x.q.id===q.id?{...x,lv,due:dayStart(SPACE[lv])}:x));tags.push('Vuelve en '+SPACE[lv]+' días')}}else if(e0)tags.push('Bien, sigue en su fecha')}"),
("{k==='fallos'&&fallos.length>0&&<span className=\"dot\">{fallos.length}</span>}",
 "{k==='fallos'&&fallos.some(isDue)&&<span className=\"dot\">{fallos.filter(isDue).length}</span>}"),
("<button className=\"btn red\" onClick={()=>startRetry(fallos.map(e=>e.q))}>Reintentar todos ({fallos.length})</button>",
 "{(()=>{const due=fallos.filter(isDue),nx=Math.min(...fallos.map(daysTo));return due.length?<button className=\"btn red\" onClick={()=>startRetry(due.map(e=>e.q))}>Repaso de hoy ({due.length})</button>:<div className=\"cierre\" style={{'--c':'#3ddc97'}}><b>Nada para hoy</b><p>Próximo repaso en {nx} {nx===1?'día':'días'}.</p></div>})()}<p className=\"note\" style={{marginTop:10}}>Cada fallo vuelve al día siguiente, después a los 3 días y después a los 7. Si lo respondes bien las tres veces, sale de la lista.</p><button className=\"link\" onClick={()=>startRetry(fallos.map(e=>e.q))}>Practicar todos ahora ({fallos.length})</button>"),
("<small>Fallada {e.n} {e.n>1?'veces':'vez'}</small>",
 "<small>{isDue(e)?'Repaso hoy':'Vuelve en '+daysTo(e)+(daysTo(e)===1?' día':' días')} · paso {Math.min(3,(e.lv||0)+1)} de 3</small>"),
("Lo que falles en niveles o juegos aparecerá aquí para reintentarlo cuando quieras.",
 "Lo que falles en niveles, pruebas o juegos vuelve aquí al día siguiente, a los 3 días y a los 7."),
("<h2 className=\"sec\">Ramos {topics.length?",
 "{SHOW_PRUEBAS&&<h2 className=\"sec\">Modo prueba</h2>}{SHOW_PRUEBAS&&PRUEBAS.map(P=>(<button key={P.id} className=\"mode\" onClick={()=>startLesson(P)}><span className=\"ic\" style={{background:`color-mix(in srgb, ${TOP[P.t].c} 20%, transparent)`,color:TOP[P.t].c}}>{ICON.cup}</span><span><b>{P.n}</b><span>{P.d} {P.nq} preguntas en {P.min} min.{prog[P.id]?' Mejor nota: '+nota1(prog[P.id].best)+'.':''}</span></span></button>))}"
 "<h2 className=\"sec\">Desafíos integradores</h2>{INTEG.map(I=>(<button key={I.id} className=\"mode\" onClick={()=>startLesson(I)}><span className=\"ic\" style={{background:`color-mix(in srgb, ${TOP[I.t].c} 20%, transparent)`,color:TOP[I.t].c}}>{ICON.path}</span><span><b>{I.n}</b><span>{I.ramos.map(t=>TOP[t]?TOP[t].n:t).join(' + ')}.{prog[I.id]?' Mejor nota: '+nota1(prog[I.id].best)+'.':''}</span></span></button>))}"
 "<h2 className=\"sec\">Ramos {topics.length?"),
("<button className=\"x\" aria-label=\"Salir\" onClick={()=>home('path')}>×</button>",
 "<button className=\"x\" aria-label=\"Salir\" onClick={()=>home(L.prueba||L.integ?'games':'path')}>×</button>"),
("{les.phase!=='teach'&&cards.length>0&&<button className=\"peekBtn\"",
 "{L.prueba&&les.phase==='test'&&les.end>0&&<PTimer end={les.end} onEnd={()=>setLes(l=>l&&!l.timeUp?{...l,timeUp:true}:l)}/>}{les.phase!=='teach'&&cards.length>0&&!L.prueba&&<button className=\"peekBtn\""),
("setLes({L,phase:'test',qs,i:0,ok:0,xp:0,step:0})",
 "setLes({L,phase:'test',qs,i:0,ok:0,xp:0,step:0,miss:[],end:L.prueba?Date.now()+L.min*60000:0})"),
("const i=les.i+1;","const i=les.timeUp?les.qs.length:les.i+1;"),
("{L.boss?'Desafío':L.guided?'Ejercicio guiado':'Test'} · {TOP[L.t].n} · {les.i+1} de {les.qs.length}</p>\n        {QCard()}{Opts()}",
 "{L.prueba?'Prueba '+L.prof:L.integ?'Desafío integrador':L.boss?'Desafío':L.guided?'Ejercicio guiado':'Test'} · {TOP[L.t].n} · {les.i+1} de {les.qs.length}</p>\n        {les.timeUp&&!ans?<div className=\"cierre miss\"><b>Se acabó el tiempo</b><p>Las preguntas que no alcanzaste a responder cuentan como incorrectas.</p><button className=\"btn red\" style={{marginTop:12}} onClick={lessonNext}>Ver mi nota</button></div>:<>{QCard()}{Opts()}</>}"),
("L.boss?'¡Ramo dominado!'","L.prueba?'¡Prueba aprobada!':L.integ?'¡Desafío superado!':L.boss?'¡Ramo dominado!'"),
("<b>{L.boss?'La idea del ramo'","<b>{L.prueba?'Sobre esta prueba':L.integ?'Por qué integrar':L.boss?'La idea del ramo'"),
("Con un 4,0 desbloqueas lo siguiente. Sin castigo: repite cuando quieras.",
 "{L.prueba||L.integ?'Repite cuando quieras: las preguntas y los números cambian.':'Con un 4,0 desbloqueas lo siguiente. Sin castigo: repite cuando quieras.'}"),
]
P+=[
 ("{c.d&&DG[c.d]&&DG[c.d]()}\n        <p>{c.b}</p>","{c.d&&DG[c.d]&&DG[c.d]()}\n        <p>{c.b}</p><AnBox c={c}/><SimBox c={c}/>"),
 ("{c.d&&DG[c.d]&&DG[c.d]()}{c.b&&<p>{c.b}</p>}","{c.d&&DG[c.d]&&DG[c.d]()}{c.b&&<p>{c.b}</p>}<AnBox c={c}/><SimBox c={c}/>"),
 ("{pc.d&&DG[pc.d]&&DG[pc.d]()}<p>{pc.b}</p>","{pc.d&&DG[pc.d]&&DG[pc.d]()}<p>{pc.b}</p><AnBox c={pc}/><SimBox c={pc}/>"),
]

P+=[
 ("if(L.boss){const qs=buildTest(L);setLes({L,phase:'test',qs,i:0,ok:0,xp:0,step:0,miss:[],end:L.prueba?Date.now()+L.min*60000:0});setView('lesson');show(qs[0])}",
  "if(L.boss&&!L.prueba&&!L.integ){setLes({L,phase:'calc',step:0});setView('lesson')}else if(L.boss){const qs=buildTest(L);setLes({L,phase:'test',qs,i:0,ok:0,xp:0,step:0,miss:[],end:L.prueba?Date.now()+L.min*60000:0});setView('lesson');show(qs[0])}"),
 ("const toTest=()=>{const qs=buildTest(les.L);const rv=fallos.filter(e=>e.q.topic===les.L.t&&e.q.l!==les.L.id&&!qs.some(q=>q.id===e.q.id));if(rv.length&&qs.length>4)qs[qs.length-1]={...pick(rv).q,review:true};setLes(l=>({...l,phase:'test',qs,i:0,ok:0,xp:0,miss:[]}));show(qs[0])};",
  "const toTest=()=>{setTrapOpen(false);setLes(l=>({...l,phase:'calc'}))};const runTest=calc=>{saveCalc(calc);const qs=buildTest(les.L,calc);const rv=fallos.filter(e=>isDue(e)&&e.q.topic===les.L.t&&e.q.l!==les.L.id&&!qs.some(q=>q.id===e.q.id)&&(calc||!isCalcQ(e.q)));if(!les.L.boss&&rv.length&&qs.length>4&&Math.random()<0.3)qs[qs.length-1]={...pick(rv).q,review:true};setLes(l=>({...l,phase:'test',qs,i:0,ok:0,xp:0,miss:[],end:0,calc}));show(qs[0])};"),
 ("const done=les.phase==='teach'?les.step:les.phase==='test'?","const done=les.phase==='teach'?les.step:les.phase==='calc'?nT:les.phase==='test'?"),
 ("    if(les.phase==='test') return (<>",
  """    if(les.phase==='calc'){const last=CALC_LAST!==false;return (<div className="wrap">{head}
      <div className="teach pop calcask" style={{'--c':col}}>
        <small>{TOP[L.t].n} · {L.n}</small>
        <div className="calcic" aria-hidden="true"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2.5" width="14" height="19" rx="2.5"/><rect x="8" y="5.5" width="8" height="4" rx="1"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01"/></svg></div>
        <h2>¿Tienes calculadora a mano?</h2>
        <p>{L.guided?'Con calculadora resuelves el ejercicio paso a paso, con números. Sin ella, te tocan preguntas de planteamiento: qué ecuación usar, qué supuestos hacer y qué pasa si cambia un dato.':'Con calculadora, el '+(L.boss?'desafío':'test')+' incluye ejercicios con números. Sin ella, todas las preguntas se responden razonando, sin hacer cuentas.'}</p>
      </div>
      <div className="stack12">
        <button className={'btn'+(last?'':' ghost')} onClick={()=>runTest(true)}>Sí, tengo calculadora</button>
        <button className={'btn'+(last?' ghost':'')} onClick={()=>runTest(false)}>No, sin calculadora</button>
      </div>
    </div>)}
    if(les.phase==='test') return (<>"""),
]

P+=[
 ("const EVO=[{lv:1,n:'Kimi gotita',c:'#5fb2ea',g:['#e2f4ff','#7cc4f2','#3a8fd0']},{lv:3,n:'Kimi aprendiz',c:'#45d6a0',g:['#dcfff2','#5fe0b0','#1f9e70']},{lv:6,n:'Kimi de laboratorio',c:'#b38cff',g:['#f1e8ff','#c3a3ff','#7d55d6']},{lv:10,n:'Kimi de terreno',c:'#ffa94d',g:['#ffeedd','#ffb766','#d07a2a']},{lv:15,n:'Kimi alquimista',c:'#ffd166',g:['#fff8d6','#ffd773','#c89a1e']}];","const EVO=[{lv:1,n:'Kimi gotita',c:'#5fb2ea',g:['#e2f4ff','#7cc4f2','#3a8fd0']},{lv:8,n:'Kimi aprendiz',c:'#45d6a0',g:['#dcfff2','#5fe0b0','#1f9e70']},{lv:22,n:'Kimi de laboratorio',c:'#b38cff',g:['#f1e8ff','#c3a3ff','#7d55d6']},{lv:42,n:'Kimi de terreno',c:'#ffa94d',g:['#ffeedd','#ffb766','#d07a2a']},{lv:68,n:'Kimi alquimista',c:'#ffd166',g:['#fff8d6','#ffd773','#c89a1e']},{lv:96,n:'Kimi profe Carlos Carlesi',c:'#5b8bd6',g:['#eaf2ff','#a9c6f0','#5b8bd6'],cos:'carlesi'},{lv:97,n:'Kimi profe Ernesto Pino',c:'#3cc7cf',g:['#e6fbfc','#9fe6ea','#3aaeb6'],cos:'pino'},{lv:98,n:'Kimi profe Samuel Carrasco',c:'#9aa3b2',g:['#f3f4f7','#c8ced8','#808a9a'],cos:'carrasco'},{lv:99,n:'Kimi profe Rodrigo Ortiz',c:'#d0607a',g:['#fde9ee','#f0a9b8','#c0566e'],cos:'ortiz'},{lv:100,n:'Kimi profe Javier Silva',c:'#ffd166',g:['#fff8d6','#ffd773','#c89a1e'],cos:'silva'}];"),
 ("<path d={KBODY} fill=\"none\" stroke={c2} strokeWidth=\"2.5\" strokeLinejoin=\"round\"/>","{E.cos&&COS[E.cos].u(id)}<path d={KBODY} fill=\"none\" stroke={c2} strokeWidth=\"2.5\" strokeLinejoin=\"round\"/>"),
 ("{eyes}{mouth}","{eyes}{mouth}{E.cos&&COS[E.cos].o(id)}"),
 ("const lvl=Math.floor(xp/LV)+1, prc=(xp%LV)/LV*100;","const lvl=lvlOf(xp), prc=lvlFrac(xp)*100;"),
 ("stageOf(Math.floor(xp/LV)+1)","stageOf(lvlOf(xp))"),
 ("fill={(xp%LV)/LV}","fill={lvlFrac(xp)}"),
 ("const bonus=(pass?(les.L.boss?40:20):0)+(p===1?15:0);","const pe=prog[les.L.id]||{};const bonus=(pass&&!((pe.best||0)>=4)?(les.L.boss?40:20):0)+(p===1&&!((pe.stars||0)>=3)?15:0);"),
]

P+=[
 ("const [tab,setTab]=useState('path');","const [tab,setTab]=useState('path');const [openU,setOpenU]=useState({});"),
 ("onClick={()=>{const el=document.getElementById('u-'+u.t);el&&el.scrollIntoView({behavior:'smooth',block:'start'})}}>",
  "onClick={()=>{setOpenU(o=>({...o,[u.t]:true}));setTimeout(()=>{const el=document.getElementById('u-'+u.t);el&&el.scrollIntoView({behavior:'smooth',block:'start'})},60)}}>"),
 ("      {UNITS.map((u,ui)=>{const ok=u.ls.filter(l=>passed(l.id)).length;\n",
  "      <div className=\"ufold\"><small>Toca un ramo para ver u ocultar sus niveles.</small><button className=\"link\" onClick={()=>{const all=UNITS.every(u=>openU[u.t]);setOpenU(all?Object.fromEntries(UNITS.map(u=>[u.t,false])):Object.fromEntries(UNITS.map(u=>[u.t,true])))}}>{UNITS.every(u=>openU[u.t])?'Ocultar todos':'Ver todos'}</button></div>\n      {UNITS.map((u,ui)=>{const ok=u.ls.filter(l=>passed(l.id)).length;const isOpen=openU[u.t]!==undefined?openU[u.t]:!!(nextL&&u.ls.some(l=>l.id===nextL.id));\n"),
 ("<div className=\"unit\" style={{'--c':TOP[u.t].c}}><small>Semestre {SEM[u.t]} · {CODE[u.t]} · {ok}/{u.ls.length}</small><h2>{TOP[u.t].n}</h2><p>{u.d}</p></div>\n          <div className=\"path\">",
  "<button className={'unit ubtn'+(isOpen?' open':'')} aria-expanded={isOpen} style={{'--c':TOP[u.t].c}} onClick={()=>setOpenU(o=>({...o,[u.t]:!isOpen}))}><small>Semestre {SEM[u.t]} · {CODE[u.t]} · {ok}/{u.ls.length}</small><h2>{TOP[u.t].n}</h2>{isOpen&&<p>{u.d}</p>}<span className=\"ubar\"><i style={{width:(ok/u.ls.length*100)+'%'}}/></span><svg className=\"uchev\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" strokeWidth=\"3\" strokeLinecap=\"round\" strokeLinejoin=\"round\"><path d=\"M6 9l6 6 6-6\"/></svg></button>\n          {isOpen&&<div className=\"path\">"),
 ("              <b>{L.boss?L.n:`Nivel ${i+1} · ${L.n}`}</b>\n            </button>)})}</div>\n",
  "              <b>{L.boss?L.n:`Nivel ${i+1} · ${L.n}`}</b>\n            </button>)})}</div>}\n"),
]
P+=[("<p className=\"nmeta\" style={{marginTop:10}}>Propio de {p}</p>","<p className=\"nmeta\" style={{marginTop:10}}>Propio del enfoque {p}</p>")]
def apply(j):
    for o,n in P:
        assert j.count(o)==1,(j.count(o),o[:70])
        j=j.replace(o,n)
    return j

# Mi semestre (plan)
P+=[
 ("const [tab,setTab]=useState('path');const [openU,setOpenU]=useState({});",
  "const [tab,setTab]=useState('path');const [openU,setOpenU]=useState({});const [plan,setPlanS]=useState(loadPlan);const setPlan=p=>{setPlanS(p);savePlan(p)};"),
 ("    const nPass=LESSONS.filter(L=>passed(L.id)).length;\n    body=(<>",
  "    const nPass=LESSONS.filter(L=>passed(L.id)).length;const UV=plan.only&&plan.ramos.length?UNITS.filter(u=>plan.ramos.includes(u.t)):UNITS;\n    body=(<>"),
 ("      </section>\n      <div className=\"jump\">{UNITS.map(u=>",
  "      </section>\n      <PlanCard plan={plan} setPlan={setPlan} passed={passed} unlocked={unlocked} go={L=>startLesson(L)}/>\n      <div className=\"jump\">{UV.map(u=>"),
 ("const all=UNITS.every(u=>openU[u.t]);setOpenU(all?Object.fromEntries(UNITS.map(u=>[u.t,false])):Object.fromEntries(UNITS.map(u=>[u.t,true])))}}>{UNITS.every(u=>openU[u.t])",
  "const all=UV.every(u=>openU[u.t]);setOpenU(all?Object.fromEntries(UV.map(u=>[u.t,false])):Object.fromEntries(UV.map(u=>[u.t,true])))}}>{UV.every(u=>openU[u.t])"),
 ("      {UNITS.map((u,ui)=>{const ok=u.ls.filter(l=>passed(l.id)).length;const isOpen=",
  "      {UV.map((u,ui)=>{const ok=u.ls.filter(l=>passed(l.id)).length;const isOpen="),
 ("newY=ui===0||Math.ceil(SEM[UNITS[ui-1].t]/2)!==yr;","newY=ui===0||Math.ceil(SEM[UV[ui-1].t]/2)!==yr;"),
]

# Versión visible
P+=[
 ("        <button className=\"btn blue\" onClick={()=>setMenu(null)}>Listo</button>",
  "        <button className=\"btn blue\" onClick={()=>setMenu(null)}>Listo</button>\n        <p className=\"appver\">Alquimik versión {APP_VER} · build {APP_BUILD}</p>"),
 ("<p className=\"note\">Tu progreso queda guardado en este navegador.</p>",
  "<p className=\"note\">Tu progreso queda guardado en este navegador.<br/><span className=\"appver\">Versión {APP_VER} · build {APP_BUILD}</span></p>"),
]

# Actualización automática: recargar cuando no hay lección en curso
P+=[
 ("  const [view,setView]=useState('tabs');",
  "  const [view,setView]=useState('tabs');useEffect(()=>{window.__busy=view!=='tabs';if(view==='tabs'&&window.__swReady)window.__swReady()},[view]);"),
]

# Guardado robusto: retomar lección en curso tras cerrar la app (Android mata la app en segundo plano)
P+=[
 ("  useEffect(()=>{saveLS(snap.current)},[xp,solved,days,lastDay,fallos,topics,prog,name]);",
  """  useEffect(()=>{saveLS(snap.current)},[xp,solved,days,lastDay,fallos,topics,prog,name]);
  useEffect(()=>{const f=()=>{saveLS(snap.current)};const v=()=>{if(document.visibilityState==='hidden')f()};document.addEventListener('visibilitychange',v);addEventListener('pagehide',f);return ()=>{document.removeEventListener('visibilitychange',v);removeEventListener('pagehide',f)}},[]);
  useEffect(()=>{try{const s=JSON.parse(localStorage.getItem(LESK)||'null');if(!s||Date.now()-s.ts>3*864e5)return;const L0=[...LESSONS,...INTEG,...PRUEBAS].find(x=>x.id===s.id);if(!L0)return;
    setLes({...s.r,L:{...L0,t:s.t||L0.t}});setCur(s.cur||null);setAns(s.ans||null);setView('lesson');setToast('Retomamos tu lección donde la dejaste')}catch(e){}},[]);
  useEffect(()=>{try{if(view==='lesson'&&les&&les.L&&les.phase!=='result'){const {L,...r}=les;localStorage.setItem(LESK,JSON.stringify({id:L.id,t:L.t,r,cur,ans,ts:Date.now()}))}else if(view!=='lesson'||!les||les.phase==='result')localStorage.removeItem(LESK)}catch(e){}},[view,les,cur,ans]);"""),
]
