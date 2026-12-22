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
 ("const EVO=[{lv:1,n:'Kimi gotita',c:'#5fb2ea',g:['#e2f4ff','#7cc4f2','#3a8fd0']},{lv:3,n:'Kimi aprendiz',c:'#45d6a0',g:['#dcfff2','#5fe0b0','#1f9e70']},{lv:6,n:'Kimi de laboratorio',c:'#b38cff',g:['#f1e8ff','#c3a3ff','#7d55d6']},{lv:10,n:'Kimi de terreno',c:'#ffa94d',g:['#ffeedd','#ffb766','#d07a2a']},{lv:15,n:'Kimi alquimista',c:'#ffd166',g:['#fff8d6','#ffd773','#c89a1e']}];","const EVO=[{lv:1,n:'Kimi gotita',c:'#5fb2ea',g:['#e2f4ff','#7cc4f2','#3a8fd0']},{lv:5,n:'Kimi aprendiz',c:'#45d6a0',g:['#dcfff2','#5fe0b0','#1f9e70']},{lv:12,n:'Kimi de laboratorio',c:'#b38cff',g:['#f1e8ff','#c3a3ff','#7d55d6']},{lv:22,n:'Kimi de terreno',c:'#ffa94d',g:['#ffeedd','#ffb766','#d07a2a']},{lv:34,n:'Kimi alquimista',c:'#ffd166',g:['#fff8d6','#ffd773','#c89a1e']},{lv:46,n:'Kimi profe Carlos Carlesi',c:'#5b8bd6',g:['#eaf2ff','#a9c6f0','#5b8bd6'],cos:'carlesi'},{lv:47,n:'Kimi profe Ernesto Pino',c:'#3cc7cf',g:['#e6fbfc','#9fe6ea','#3aaeb6'],cos:'pino'},{lv:48,n:'Kimi profe Samuel Carrasco',c:'#9aa3b2',g:['#f3f4f7','#c8ced8','#808a9a'],cos:'carrasco'},{lv:49,n:'Kimi profe Rodrigo Ortiz',c:'#d0607a',g:['#fde9ee','#f0a9b8','#c0566e'],cos:'ortiz'},{lv:50,n:'Kimi profe Javier Silva',c:'#ffd166',g:['#fff8d6','#ffd773','#c89a1e'],cos:'silva'}];"),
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

# Kimi con más expresiones
P+=[
 ("const eyes=mood==='ok'?",
  "const xm=mood;mood=mood==='party'?'ok':(mood==='sad'||mood==='angry')?'bad':mood;\n  const eyes=xm==='angry'?<><path d={`M39 ${ey-10}L54 ${ey-4}M81 ${ey-10}L66 ${ey-4}`} stroke=\"#1d3557\" strokeWidth=\"4\" strokeLinecap=\"round\"/><ellipse cx=\"48\" cy={ey+1} rx=\"4.5\" ry=\"4.5\" fill=\"#1d3557\"/><ellipse cx=\"72\" cy={ey+1} rx=\"4.5\" ry=\"4.5\" fill=\"#1d3557\"/></>:xm==='sad'?<><path d={`M41 ${ey-5}L52 ${ey-9}M79 ${ey-5}L68 ${ey-9}`} stroke=\"#1d3557\" strokeWidth=\"3\" strokeLinecap=\"round\"/><ellipse cx=\"48\" cy={ey+1} rx=\"5\" ry=\"6\" fill=\"#1d3557\"/><ellipse cx=\"72\" cy={ey+1} rx=\"5\" ry=\"6\" fill=\"#1d3557\"/><circle cx=\"50\" cy={ey-1} r=\"1.8\" fill=\"#fff\"/><circle cx=\"74\" cy={ey-1} r=\"1.8\" fill=\"#fff\"/></>:mood==='ok'?"),
 ("const mouth=mood==='wow'?",
  "const mouth=xm==='sad'?<path d=\"M51 98q9-9 18 0\" fill=\"none\" stroke=\"#1d3557\" strokeWidth=\"3\" strokeLinecap=\"round\"/>:xm==='angry'?<path d=\"M50 97q10-6 20 0\" fill=\"none\" stroke=\"#1d3557\" strokeWidth=\"3.4\" strokeLinecap=\"round\"/>:xm==='party'?<path d=\"M49 88q11 15 22 0z\" fill=\"#1d3557\" stroke=\"#1d3557\" strokeWidth=\"2\" strokeLinejoin=\"round\"/>:mood==='wow'?"),
 ("className={'kimi '+mood}","className={'kimi '+xm}"),
 ("{eyes}{mouth}{E.cos&&COS[E.cos].o(id)}",
  "{eyes}{mouth}{xm==='sad'&&<g className=\"tears\" fill=\"#8fd3ff\" stroke=\"#3a8fd0\" strokeWidth=\"1\"><path d=\"M45 88q-4 7 0 10q4-3 0-10z\"/><path d=\"M75 88q-4 7 0 10q4-3 0-10z\"/></g>}{xm==='angry'&&<g><ellipse cx=\"38\" cy=\"92\" rx=\"7\" ry=\"4\" fill=\"#ff5a5a\" opacity=\".45\"/><ellipse cx=\"82\" cy=\"92\" rx=\"7\" ry=\"4\" fill=\"#ff5a5a\" opacity=\".45\"/><path d=\"M95 30q4 4 0 8M101 30q-4 4 0 8M94 31q4-4 8 0M94 37q4 4 8 0\" fill=\"none\" stroke=\"#e0393e\" strokeWidth=\"2.6\" strokeLinecap=\"round\"/></g>}{xm==='party'&&<g fill=\"#ffd166\"><path d=\"M14 30l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z\"/><path d=\"M104 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"/><circle cx=\"20\" cy=\"74\" r=\"2.4\" fill=\"#ff6b9a\"/><circle cx=\"104\" cy=\"58\" r=\"2.4\" fill=\"#4f8cff\"/></g>}{E.cos&&COS[E.cos].o(id)}"),
]

# Vidas, reacción de Kimi en cada respuesta y test en pausa
P+=[
 ("  const [view,setView]=useState('tabs');",
  "  const [hearts,setHeartsS]=useState(()=>hNow(hLoad()));const setHearts=f=>setHeartsS(h=>{const n=f(hNow(h));hSave(n);return n});\n  useEffect(()=>{const id=setInterval(()=>setHeartsS(h=>{const n=hNow(h);if(n!==h)hSave(n);return n}),15000);return ()=>clearInterval(id)},[]);\n  const [view,setView]=useState('tabs');"),
 ("    setAns({pick:i,ok,...g,praise:pick(PRAISE)})};",
  "    const rx=kimiReact({ok,dt:(Date.now()-cur.t0)/1000,combo,repeat:fallos.some(e=>e.q.id===cur.q.id),q:cur.q});let lost=false;\n    if(!ok&&view==='lesson'&&les&&les.phase==='test'&&!les.L.prueba){lost=true;setHearts(h=>({n:Math.max(0,h.n-1),t:h.n>=HMAX?Date.now():h.t}))}\n    if(ok&&view==='play'&&(mode==='retry'||(mode==='quiz'&&(combo+1)%3===0))&&hNow(hearts).n<HMAX){setHearts(h=>({...h,n:Math.min(HMAX,h.n+1)}));g.tags=[...(g.tags||[]),'+1 vida']}\n    setAns({pick:i,ok,...g,praise:pick(PRAISE),...rx,lost})};"),
 ("<span className=\"shk\"><Kimi stage={stage} mood={ans.ok?'ok':'bad'} fill={prc/100} size={44}/></span>",
  "<span className=\"shk\" key={cur&&cur.t0}><Kimi stage={stage} mood={ans.mood||(ans.ok?'ok':'bad')} fill={prc/100} size={64}/></span>"),
 ("<span className=\"gain\">{ans.gain?`+${ans.gain} XP`:''}</span></div>",
  "<span className=\"gain\">{ans.gain?`+${ans.gain} XP`:''}</span></div>{ans.say&&<p className={'ksay '+(ans.mood||'')}>{ans.say}{ans.lost&&<span className=\"klost\"><HeartI/>−1 vida · te quedan {hNow(hearts).n}</span>}</p>}"),
 ("    if(i<les.qs.length){setLes(l=>({...l,i}));show(les.qs[i]);return}",
  "    if(i<les.qs.length){if(!les.L.prueba&&!les.timeUp&&hNow(hearts).n<=0){setLes(l=>({...l,i,phase:'nohearts'}));setCur(null);setAns(null);return}setLes(l=>({...l,i}));show(les.qs[i]);return}"),
 ("const runTest=calc=>{saveCalc(calc);",
  "const runTest=calc=>{saveCalc(calc);if(!les.L.prueba&&hNow(hearts).n<=0){setLes(l=>({...l,phase:'nohearts0'}));return}"),
 ("<span className=\"st sv\" title=\"Resueltas\"><Check/>{solved}</span>",
  "<span className={'st hr'+(hNow(hearts).n?'':' off')} title=\"Vidas\"><HeartI off={!hNow(hearts).n}/>{hNow(hearts).n}</span>"),
 ("{combo>=3&&<span className=\"combo\">",
  "{!L.prueba&&les.phase!=='teach'&&<span className=\"lhrt\"><HeartI/>{hNow(hearts).n}</span>}{combo>=3&&<span className=\"combo\">"),
 ("    if(les.phase==='calc'){const last=CALC_LAST!==false;return (",
  """    if(les.phase==='nohearts'||les.phase==='nohearts0'){const h=hNow(hearts),can=h.n>0;
      const park=()=>{const {L:L0,...r}=les;pauseSet({id:L0.id,t:L0.t,n:L0.n,r,ts:Date.now()})};
      return (<div className="wrap">{head}
      <div className="teach pop nohearts" style={{'--c':col}}>
        <div className="nhk"><Kimi stage={stage} mood={can?'party':'sad'} fill={prc/100} size={116}/></div>
        <h2>{can?'¡Volviste con vidas!':'Te quedaste sin vidas'}</h2>
        <Hearts n={h.n}/>
        <p>{can?`Tienes ${h.n} ${h.n===1?'vida':'vidas'}. Tu test sigue donde lo dejaste.`:`Cada respuesta incorrecta en un test cuesta una vida. Se recuperan solas, una cada 30 minutos (la próxima en ${fmtMs(hNext(h))}), y también las ganas repasando fallos o con 3 aciertos seguidos en el Quiz relámpago. Tu test queda en pausa, no pierdes lo avanzado.`}</p>
      </div>
      <div className="stack12">
        {can?<button className="btn" onClick={()=>{pauseSet(null);if(les.phase==='nohearts0')runTest(CALC_LAST!==false);else{setLes(l=>({...l,phase:'test'}));show(les.qs[les.i])}}}>Seguir el test</button>:<>
        {fallos.some(isDue)?<button className="btn red" onClick={()=>{park();home('fallos')}}>Repasar fallos (+1 vida por acierto)</button>:<button className="btn blue" onClick={()=>{park();setView('tabs');setLes(null);startGame('quiz')}}>Quiz relámpago (+1 vida cada 3 seguidas)</button>}
        <button className="btn ghost" onClick={()=>{park();home('path')}}>Volver al camino</button></>}
      </div></div>)}
    if(les.phase==='calc'){const last=CALC_LAST!==false;return ("""),
 ("      </section>\n      <PlanCard ",
  "      </section>\n      {(()=>{const ps=pauseGet();if(!ps)return null;const h=hNow(hearts);return <div className=\"pausebar\"><div><b>Test en pausa</b><small>{ps.n} · {h.n?`tienes ${h.n} ${h.n===1?'vida':'vidas'}`:`próxima vida en ${fmtMs(hNext(h))}`}</small></div><button className=\"btn\" disabled={!h.n} onClick={()=>{pauseSet(null);resumeSaved({...ps,r:{...ps.r,phase:ps.r.phase==='nohearts0'?'nohearts0':'nohearts'}})}}>Seguir</button></div>})()}\n      <PlanCard "),
 ("  useEffect(()=>{try{const s=JSON.parse(localStorage.getItem(LESK)||'null');if(!s||Date.now()-s.ts>3*864e5)return;const L0=[...LESSONS,...INTEG,...PRUEBAS].find(x=>x.id===s.id);if(!L0)return;\n    setLes({...s.r,L:{...L0,t:s.t||L0.t}});setCur(s.cur||null);setAns(s.ans||null);setView('lesson');setToast('Retomamos tu lección donde la dejaste')}catch(e){}},[]);",
  "  const resumeSaved=s=>{const L0=[...LESSONS,...INTEG,...PRUEBAS].find(x=>x.id===s.id);if(!L0)return false;setTrapOpen(false);setPeek(null);setLes({...s.r,L:{...L0,t:s.t||L0.t}});setCur(s.cur||null);setAns(s.ans||null);setView('lesson');return true};\n  useEffect(()=>{try{const s=JSON.parse(localStorage.getItem(LESK)||'null');if(!s||Date.now()-s.ts>3*864e5)return;if(resumeSaved(s))setToast('Retomamos tu lección donde la dejaste')}catch(e){}},[]);"),
]
P+=[("d:'Alternativas con bonus si respondes en menos de 8 s.'","d:'Alternativas con bonus si respondes en menos de 8 s. Cada 3 seguidas recuperas una vida.'")]

# Contador de ramos dominados
P+=[
 ("        {nextL&&<div style={{marginTop:16}}><button className=\"btn\" onClick={()=>startLesson(nextL)}>",
  "        {(()=>{const dom=UNITS.filter(u=>u.ls.filter(l=>l.boss).every(l=>passed(l.id))&&u.ls.some(l=>l.boss)).length;return <div className=\"domin\"><div className=\"domh\"><b>Ramos dominados</b><span>{dom} de {UNITS.length}</span></div><span className=\"dombar\"><i style={{width:(dom/UNITS.length*100)+'%'}}/></span><small>{dom?'Un ramo queda dominado cuando apruebas su desafío final.':'Aprueba el desafío final de un ramo para dominarlo.'}</small></div>})()}\n        {nextL&&<div style={{marginTop:16}}><button className=\"btn\" onClick={()=>startLesson(nextL)}>"),
]

# Quiz de vidas (reemplaza vidas por reintentar fallos / combo en quiz)
P+=[
 ("d:'Alternativas con bonus si respondes en menos de 8 s. Cada 3 seguidas recuperas una vida.'","d:'Alternativas con bonus si respondes en menos de 8 s.'"),
 ("  const [view,setView]=useState('tabs');",
  "  const [vq,setVq]=useState(null);\n  const [view,setView]=useState('tabs');"),
 ("    if(ok&&view==='play'&&(mode==='retry'||(mode==='quiz'&&(combo+1)%3===0))&&hNow(hearts).n<HMAX){setHearts(h=>({...h,n:Math.min(HMAX,h.n+1)}));g.tags=[...(g.tags||[]),'+1 vida']}\n",
  "    if(view==='play'&&mode==='vidas')setVq(v=>v&&{...v,ok:v.ok+(ok?1:0)});\n"),
 ("  const startRetry=list=>{",
  "  const startVidas=t=>{const tp=t&&TOP[t]?[t]:topics;setMode('vidas');setVq({i:1,ok:0,tp,done:false});setView('play');const q=nextQuestion('quiz',tp,recent.current);recent.current=[...recent.current,q.gn||q.id].slice(-24);show(q)};\n  const startRetry=list=>{"),
 ("    if(mode==='retry'){if(!queue.length){home('fallos');setToast('Repaso terminado');return}",
  "    if(mode==='vidas'){if(vq.i>=VQN){const g=vidasGain(vq.ok);const h0=hNow(hearts).n,add=Math.min(g,HMAX-h0);if(add>0)setHearts(h=>({...h,n:Math.min(HMAX,h.n+add)}));if(g>0)buzz([30,40,30]);setVq(v=>({...v,done:true,nota:notaCL(v.ok/VQN),g,add}));setCur(null);setAns(null);return}\n      setVq(v=>({...v,i:v.i+1}));const q=nextQuestion('quiz',vq.tp,recent.current);recent.current=[...recent.current,q.gn||q.id].slice(-24);show(q);return}\n    if(mode==='retry'){if(!queue.length){home('fallos');setToast('Repaso terminado');return}"),
 ("    const q=cur.q, isFlash=mode==='flash';\n    const title=mode==='retry'?`Fallos · quedan ${queue.length+1}`:GAMES[mode].n;",
  """    if(mode==='vidas'&&vq&&vq.done){const ps=pauseGet(),h=hNow(hearts);
      return (<>{Top}<div className="wrap"><div className="res pop">{vq.g>0&&<Confetti/>}
        <div className="nhk"><Kimi stage={stage} mood={vq.g>0?'party':'sad'} fill={prc/100} size={110}/></div>
        <h2>{vq.g>0?`+${vq.g} ${vq.g===1?'vida':'vidas'}`:'Esta vez no hubo vidas'}</h2>
        <div className="big3"><div><b style={{color:'var(--ok)'}}>{vq.ok}/{VQN}</b><span>Correctas</span></div><div><b>{nota1(vq.nota)}</b><span>Nota</span></div><div><b style={{color:'var(--bad)'}}>{h.n}</b><span>Vidas</span></div></div>
        <Hearts n={h.n}/>
        <p className="note">{vq.g>0&&vq.add<vq.g?'Ya tenías casi todas tus vidas, así que algunas no se sumaron. ':''}{vq.g===0?'Necesitas al menos un 4,0 (5 de 10). Las que fallaste quedaron en Fallos para repasarlas.':'Las que fallaste quedaron en Fallos.'}</p>
        <div className="stack12">
          {ps&&h.n>0&&<button className="btn" onClick={()=>{pauseSet(null);setVq(null);resumeSaved({...ps,r:{...ps.r,phase:ps.r.phase==='nohearts0'?'nohearts0':'nohearts'}})}}>Seguir el test en pausa</button>}
          {h.n<HMAX&&<button className={'btn'+(ps&&h.n>0?' ghost':' blue')} onClick={()=>startVidas(vq.tp.length===1?vq.tp[0]:null)}>Otro quiz de vidas</button>}
          <button className="btn ghost" onClick={()=>{setVq(null);home('path')}}>Volver al camino</button>
        </div></div></div>{Toast()}</>);}
    const q=cur.q, isFlash=mode==='flash';
    const title=mode==='retry'?`Fallos · quedan ${queue.length+1}`:mode==='vidas'?`Quiz de vidas · ${vq.i}/${VQN}`:GAMES[mode].n;"""),
 ("<small>{combo>=3?combo+'× combo':'Infinito'}</small></div>\n        {mode==='quiz'&&",
  "<small>{mode==='vidas'?`${vq.ok} ✓`:combo>=3?combo+'× combo':'Infinito'}</small></div>\n        {mode==='quiz'&&"),
 ("onClick={()=>home(mode==='retry'?'fallos':'games')}>‹</button>;",
  "onClick={()=>{if(mode==='vidas'){setVq(null);home('path');setToast('Quiz de vidas cancelado');return}home(mode==='retry'?'fallos':'games')}}>‹</button>;"),
 ("y también las ganas repasando fallos o con 3 aciertos seguidos en el Quiz relámpago. Tu test queda en pausa, no pierdes lo avanzado.`}",
  "y también puedes ganarlas en un Quiz de vidas: 10 preguntas nuevas del ramo, y según tu nota recuperas de 1 a 4. Tu test queda en pausa, no pierdes lo avanzado.`}"),
 ("        {fallos.some(isDue)?<button className=\"btn red\" onClick={()=>{park();home('fallos')}}>Repasar fallos (+1 vida por acierto)</button>:<button className=\"btn blue\" onClick={()=>{park();setView('tabs');setLes(null);startGame('quiz')}}>Quiz relámpago (+1 vida cada 3 seguidas)</button>}",
  "        <button className=\"btn blue\" onClick={()=>{const t=les.L.t;park();setLes(null);startVidas(t)}}>Quiz de vidas (10 preguntas)</button>\n        {fallos.some(isDue)&&<button className=\"btn red\" onClick={()=>{park();home('fallos')}}>Repasar fallos (sin vidas, solo práctica)</button>}"),
 ("      <p style={{color:'var(--mu)',marginBottom:16}}>Extras para repasar lo de las lecciones, con números nuevos en cada vuelta.</p>\n",
  "      <p style={{color:'var(--mu)',marginBottom:16}}>Extras para repasar lo de las lecciones, con números nuevos en cada vuelta.</p>\n      {hNow(hearts).n<HMAX&&<button className=\"mode\" onClick={()=>startVidas(null)}><span className=\"ic\" style={{background:'color-mix(in srgb, #ff5c7a 20%, transparent)',color:'#ff5c7a'}}><HeartI/></span><span><b>Quiz de vidas</b><span>10 preguntas de los ramos elegidos abajo. Con 4,0 recuperas 1 vida, con 5,0 dos, con 5,5 tres y con 7,0 cuatro. Tienes {hNow(hearts).n} de {HMAX}.</span></span></button>}\n"),
 ("          <p className=\"c\">Correcta: {e.q.choices[0]}</p>\n", ""),
 ("vuelve aquí al día siguiente, a los 3 días y a los 7.</div>","vuelve aquí para que lo vuelvas a pensar.</div>"),
 ("Cada fallo vuelve al día siguiente, después a los 3 días y después a los 7. Si lo respondes bien las tres veces, sale de la lista.",
  "Aquí no se muestra la respuesta correcta: piénsala de nuevo. Si la respondes bien, sale de la lista; si la vuelves a fallar, se queda. El repaso no da vidas."),
 ("else if(ctx==='retry'){const e0=fallos.find(x=>x.q.id===q.id);if(e0&&isDue(e0)){const lv=(e0.lv||0)+1;if(lv>=SPACE.length){setFallos(f=>f.filter(x=>x.q.id!==q.id));tags.push('Fallo superado')}else{setFallos(f=>f.map(x=>x.q.id===q.id?{...x,lv,due:dayStart(SPACE[lv])}:x));tags.push('Vuelve en '+SPACE[lv]+' días')}}else if(e0)tags.push('Bien, sigue en su fecha')}",
  "else if(ctx==='retry'||ctx==='vidas'||ctx==='quiz'){if(fallos.some(x=>x.q.id===q.id)){setFallos(f=>f.filter(x=>x.q.id!==q.id));tags.push('Fallo superado')}}"),
 ("<small>{isDue(e)?'Repaso hoy':'Vuelve en '+daysTo(e)+(daysTo(e)===1?' día':' días')} · paso {Math.min(3,(e.lv||0)+1)} de 3</small>",
  "<small>{isDue(e)?'Repaso hoy':'Vuelve en '+daysTo(e)+(daysTo(e)===1?' día':' días')}{e.n>1?` · fallada ${e.n} veces`:''}</small>"),
]
P+=[
 ("    {!ans.ok&&!ans.flash&&<p className=\"ans\">Respuesta: {cur.q.choices[0]}</p>}\n    <p className=\"exp\">{ans.flash?'La guardé en Fallos para que la reintentes después.':cur.q.exp}</p>",
  "    {!ans.ok&&!ans.flash&&ctx!=='retry'&&<p className=\"ans\">Respuesta: {cur.q.choices[0]}</p>}\n    <p className=\"exp\">{ans.flash?'La guardé en Fallos para que la reintentes después.':!ans.ok&&ctx==='retry'?'Sigue en tu lista de fallos. No te muestro la respuesta: repasa la materia del nivel y vuelve a pensarla.':cur.q.exp}</p>"),
]

# Desafío a un amigo (por link)
P+=[
 ("  const [vq,setVq]=useState(null);\n",
  "  const [vq,setVq]=useState(null);const [reto,setReto]=useState(null);\n"),
 ("  const startVidas=t=>{",
  "  const startReto=(ids,from)=>{const qs=ids.map(id=>BANK.find(q=>q.id===id)).filter(Boolean);if(qs.length<3){setToast('Ese desafío no está disponible en esta versión');return}setMode('reto');setReto({ids:qs.map(q=>q.id),qs,i:0,ok:0,t0:Date.now(),from:from||null,done:false});setView('play');show(qs[0])};\n  useEffect(()=>{const o=retoRead();if(!o)return;try{history.replaceState(null,'',location.pathname)}catch(e){}setMode('reto');setReto({ids:o.i,qs:[],intro:true,from:o.n!=null?{n:o.n||'Alguien',s:o.s,t:o.t,tot:o.i.length}:null});setView('play')},[]);\n  const startVidas=t=>{"),
 ("    if(view==='play'&&mode==='vidas')setVq(v=>v&&{...v,ok:v.ok+(ok?1:0)});\n",
  "    if(view==='play'&&mode==='vidas')setVq(v=>v&&{...v,ok:v.ok+(ok?1:0)});\n    if(view==='play'&&mode==='reto')setReto(v=>v&&{...v,ok:v.ok+(ok?1:0)});\n"),
 ("    if(mode==='vidas'){if(vq.i>=VQN){",
  "    if(mode==='reto'){const i=reto.i+1;if(i>=reto.qs.length){setReto(v=>({...v,done:true,secs:Math.round((Date.now()-v.t0)/1000)}));setCur(null);setAns(null);buzz([30,40,30]);return}setReto(v=>({...v,i}));show(reto.qs[i]);return}\n    if(mode==='vidas'){if(vq.i>=VQN){"),
 ("    if(mode==='vidas'&&vq&&vq.done){",
  """    if(mode==='reto'&&reto&&(reto.intro||reto.done)){const f=reto.from;
      if(reto.intro)return (<>{Top}<div className="wrap"><div className="res pop">
        <div className="nhk"><Kimi stage={stage} mood="wow" fill={prc/100} size={110}/></div>
        <h2>{f?`${f.n} te desafía`:'Desafío de 10 preguntas'}</h2>
        {f&&<p>{f.n} sacó <b>{f.s}/{f.tot}</b> en <b>{fmtS(f.t)}</b>. Responde las mismas preguntas y compara.</p>}
        <p className="note">No gastas vidas. Las que falles quedan en Fallos.</p>
        <div className="stack12"><button className="btn" onClick={()=>startReto(reto.ids,f)}>Aceptar el desafío</button><button className="btn ghost" onClick={()=>{setReto(null);home('path')}}>Ahora no</button></div></div></div>{Toast()}</>);
      const me=reto.ok,tot=reto.qs.length,win=f?(me>f.s||(me===f.s&&reto.secs<f.t)):null,tie=f&&me===f.s&&reto.secs===f.t;
      const share=async()=>{let n=name;if(!n){n=(prompt('¿Con qué nombre te ven tus amigos?')||'').trim().slice(0,20);if(n)setName(n)}
        const url=retoLink({i:reto.ids,n:n||'Un amigo',s:me,t:reto.secs});const txt=f?`Hice ${me}/${tot} en ${fmtS(reto.secs)} en tu desafío de Alquimik. ¿Revancha?`:`Te desafío en Alquimik: hice ${me}/${tot} en ${fmtS(reto.secs)}. ¿Me superas?`;
        try{if(navigator.share){await navigator.share({title:'Desafío Alquimik',text:txt,url});return}}catch(e){if(e&&e.name==='AbortError')return}
        try{await navigator.clipboard.writeText(txt+' '+url);setToast('Link copiado, pégalo en tu chat')}catch(e){setToast(url)}};
      return (<>{Top}<div className="wrap"><div className="res pop">{(win||!f)&&me>=tot/2&&<Confetti/>}
        <div className="nhk"><Kimi stage={stage} mood={f?(win?'party':tie?'ok':'sad'):(me>=tot*0.7?'party':'ok')} fill={prc/100} size={110}/></div>
        <h2>{f?(tie?'¡Empate!':win?`¡Le ganaste a ${f.n}!`:`${f.n} ganó esta vez`):'¡Desafío listo!'}</h2>
        <div className="big3"><div><b style={{color:'var(--ok)'}}>{me}/{tot}</b><span>Tú</span></div><div><b>{fmtS(reto.secs)}</b><span>Tu tiempo</span></div>{f?<div><b style={{color:'#ff9a3c'}}>{f.s}/{f.tot}</b><span>{f.n} · {fmtS(f.t)}</span></div>:<div><b>{nota1(notaCL(me/tot))}</b><span>Nota</span></div>}</div>
        <p className="note">{f?'Gana quien acierta más; si empatan, el más rápido. Mándale tu resultado para que intente la revancha.':'Comparte el link: tus amigos responden las mismas preguntas y ven tu puntaje.'}</p>
        <div className="stack12"><button className="btn" onClick={share}>{f?'Mandar mi resultado':'Desafiar a un amigo'}</button><button className="btn ghost" onClick={()=>{setReto(null);home('vs')}}>Salir</button></div></div></div>{Toast()}</>);}
    if(mode==='vidas'&&vq&&vq.done){"""),
 ("mode==='vidas'?`Quiz de vidas · ${vq.i}/${VQN}`:GAMES[mode].n;",
  "mode==='vidas'?`Quiz de vidas · ${vq.i}/${VQN}`:mode==='reto'?`Desafío · ${reto.i+1}/${reto.qs.length}`:GAMES[mode].n;"),
 ("<small>{mode==='vidas'?`${vq.ok} ✓`:",
  "<small>{mode==='reto'?`${reto.ok} ✓`:mode==='vidas'?`${vq.ok} ✓`:"),
 ("onClick={()=>{if(mode==='vidas'){setVq(null);home('path');setToast('Quiz de vidas cancelado');return}",
  "onClick={()=>{if(mode==='reto'){setReto(null);home('vs');return}if(mode==='vidas'){setVq(null);home('path');setToast('Quiz de vidas cancelado');return}"),
 ("Tienes {hNow(hearts).n} de {HMAX}.</span></span></button>}\n",
  "Tienes {hNow(hearts).n} de {HMAX}.</span></span></button>}\n      <button className=\"mode\" onClick={()=>startReto(retoPick(topics).map(q=>q.id),null)}><span className=\"ic\" style={{background:'color-mix(in srgb, #ff9a3c 20%, transparent)',color:'#ff9a3c'}}>{ICON.cup}</span><span><b>Desafío a un amigo</b><span>Respondes 10 preguntas de los ramos elegidos abajo y mandas el link: tus amigos responden las mismas y comparan puntaje y tiempo.</span></span></button>\n"),
]
P+=[
 ("<button className=\"mode\" onClick={()=>startReto(retoPick(topics).map(q=>q.id),null)}>",
  "<button className=\"mode\" onClick={()=>{setMode('reto');setReto({setup:true,sel:[]});setView('play')}}>"),
 ("<span>Respondes 10 preguntas de los ramos elegidos abajo y mandas el link: tus amigos responden las mismas y comparan puntaje y tiempo.</span>",
  "<span>Elige toda la carrera, un semestre o los ramos que quieras. Respondes 10 preguntas y mandas el link: tus amigos responden las mismas y comparan puntaje y tiempo.</span>"),
 ("    if(mode==='reto'&&reto&&(reto.intro||reto.done)){const f=reto.from;\n",
  """    if(mode==='reto'&&reto&&reto.setup){const sel=reto.sel,sems=[...new Set(ORDER.map(t=>SEM[t]))].sort((a,b)=>a-b);
      const tog=ts=>setReto(v=>{const all=ts.every(t=>v.sel.includes(t));return {...v,sel:all?v.sel.filter(t=>!ts.includes(t)):[...new Set([...v.sel,...ts])]}});
      return (<>{Top}<div className="wrap">
        <div className="ptop"><button className="back" aria-label="Volver" onClick={()=>{setReto(null);home('vs')}}>‹</button><h3>Desafío a un amigo</h3><small>{sel.length?sel.length+' ramos':'Toda la carrera'}</small></div>
        <p className="hint">¿De qué quieres el desafío? Sin selección, las preguntas son de toda la carrera.</p>
        <div className="chips"><button className={'chip'+(sel.length?'':' on')} onClick={()=>setReto(v=>({...v,sel:[]}))}>Toda la carrera</button></div>
        <h2 className="sec">Por semestre</h2>
        <div className="chips">{sems.map(s=>{const ts=ORDER.filter(t=>SEM[t]===s);const on=ts.every(t=>sel.includes(t));return <button key={s} className={'chip'+(on?' on':'')} onClick={()=>tog(ts)}>{s}° semestre</button>})}</div>
        <h2 className="sec">Por ramo</h2>
        <div className="chips">{ORDER.map(t=><button key={t} className={'chip'+(sel.includes(t)?' on':'')} style={{'--c':TOP[t].c}} onClick={()=>tog([t])}>{TOP[t].n}</button>)}</div>
        <div className="stack12" style={{marginTop:18}}><button className="btn" onClick={()=>startReto(retoPick(sel).map(q=>q.id),null,sel)}>Empezar el desafío</button></div>
      </div>{Toast()}</>);}
    if(mode==='reto'&&reto&&(reto.intro||reto.done)){const f=reto.from;
      const scope=(reto.tp&&reto.tp.length)?reto.tp.filter(t=>TOP[t]).map(t=>TOP[t].n).join(', '):'toda la carrera';
"""),
 ("  const startReto=(ids,from)=>{",
  "  const startReto=(ids,from,tp)=>{"),
 ("setReto({ids:qs.map(q=>q.id),qs,i:0,ok:0,t0:Date.now(),from:from||null,done:false});",
  "setReto(v=>({ids:qs.map(q=>q.id),qs,i:0,ok:0,t0:Date.now(),from:from||null,done:false,tp:tp||(v&&v.tp)||[]}));"),
 ("setReto({ids:o.i,qs:[],intro:true,",
  "setReto({ids:o.i,qs:[],intro:true,tp:Array.isArray(o.r)?o.r:[],"),
 ("        {f&&<p>{f.n} sacó <b>{f.s}/{f.tot}</b> en <b>{fmtS(f.t)}</b>. Responde las mismas preguntas y compara.</p>}",
  "        {f&&<p>{f.n} sacó <b>{f.s}/{f.tot}</b> en <b>{fmtS(f.t)}</b>. Responde las mismas preguntas y compara.</p>}\n        <p className=\"note\">Preguntas de {scope}.</p>"),
 ("const url=retoLink({i:reto.ids,n:n||'Un amigo',s:me,t:reto.secs});",
  "const url=retoLink({i:reto.ids,n:n||'Un amigo',s:me,t:reto.secs,r:reto.tp||[]});"),
 ("        <p className=\"note\">{f?'Gana quien acierta más;",
  "        <p className=\"note\">Preguntas de {scope}. {f?'Gana quien acierta más;"),
]

# Ranking en línea
P+=[
 ("  const [vq,setVq]=useState(null);const [reto,setReto]=useState(null);\n",
  "  const [vq,setVq]=useState(null);const [reto,setReto]=useState(null);\n  const [rk,setRkS]=useState(rkLoad);const setRk=o=>{setRkS(o);rkSave(o)};const [friends,setFriendsS]=useState(frLoad);const setFriends=a=>{setFriendsS(a);frSave(a)};const [board,setBoard]=useState(null);const [rkTab,setRkTab]=useState('global');const [frIn,setFrIn]=useState('');\n"),
 ("  /* ---- juegos ---- */\n",
  """  const loadBoard=async(t,fr)=>{setBoard({busy:true,rows:[]});try{const codes=t==='amigos'?[rk.code,...(fr||friends)]:null;const rows=await rkBoard(codes,t==='semana'?weekId():null);setBoard({rows:rows||[]})}catch(e){setBoard({err:'No pude cargar el ranking. Revisa tu conexión.',rows:[]})}};
  if(view==='rank'){const join=async()=>{let n=name;if(!n){n=(prompt('¿Con qué nombre apareces en el ranking? (máx. 20 letras)')||'').trim().slice(0,20);if(!n)return;setName(n)}const o={...rk,on:true};setRk(o);await rkSubmit(o,n,...rkStats());loadBoard(rkTab)};
    const addFr=()=>{const c=frIn.trim().toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length!==6){setToast('El código tiene 6 letras o números');return}if(c===rk.code){setToast('Ese es tu propio código');return}const nf2=friends.includes(c)?friends:[...friends,c];setFriends(nf2);setFrIn('');setToast('Amigo agregado');if(rkTab==='amigos')loadBoard('amigos',nf2)};
    return (<>{Top}<div className="wrap">
      <div className="ptop"><button className="back" aria-label="Volver" onClick={()=>home('vs')}>‹</button><h3>Ranking</h3><small>{rk.on?'Tu código: '+rk.code:''}</small></div>
      {!rk.on?<div className="res pop"><div className="nhk"><Kimi stage={stage} mood="wow" fill={prc/100} size={100}/></div><h2>Compite con tu XP</h2><p>Apareces con tu nombre, tu XP, tu nivel y tus ramos dominados. No se comparte nada más.</p><div className="stack12"><button className="btn" onClick={join}>Unirme al ranking</button></div></div>:<>
        <div className="chips">{[['global','Global'],['semana','Esta semana'],['amigos','Amigos']].map(([k,n])=><button key={k} className={'chip'+(rkTab===k?' on':'')} onClick={()=>{setRkTab(k);loadBoard(k)}}>{n}</button>)}</div>
        {rkTab==='amigos'&&<div className="frbox"><p className="note">Comparte tu código <b>{rk.code}</b> y agrega el de tus amigos.</p><div className="row2"><input className="frin" value={frIn} onChange={e=>setFrIn(e.target.value)} placeholder="Código de 6" maxLength={8}/><button className="btn" onClick={addFr}>Agregar</button></div></div>}
        {!board?<button className="btn blue" onClick={()=>loadBoard(rkTab)}>Ver ranking</button>:board.busy?<p className="note">Cargando…</p>:board.err?<p className="note">{board.err}</p>:
        <div className="rklist">{board.rows.map((r,i)=><div key={r.code} className={'rkrow'+(r.code===rk.code?' me':'')}><span className="rkpos">{i<3?['🥇','🥈','🥉'][i]:i+1}</span><span className="rkname"><b>{r.name}</b><small>Nv {r.lvl} · {r.dominated} {r.dominated===1?'ramo dominado':'ramos dominados'}</small></span><span className="rkxp">{rkTab==='semana'?r.week_xp:r.xp} XP</span></div>)}{!board.rows.length&&<p className="note">Todavía no hay nadie aquí.</p>}</div>}
        <button className="link" style={{marginTop:14}} onClick={()=>{setRk({...rk,on:false});setToast('Ya no envías tu puntaje')}}>Salir del ranking</button></>}
    </div>{Toast()}</>);}
  /* ---- juegos ---- */
"""),
 ("      <button className=\"mode\" onClick={()=>{setMode('reto');",
  "      {RK_ON&&<button className=\"mode\" onClick={()=>{setView('rank');setBoard(null)}}><span className=\"ic\" style={{background:'color-mix(in srgb, #ffc93c 20%, transparent)',color:'#ffc93c'}}>{ICON.cup}</span><span><b>Ranking</b><span>Global, de la semana y entre amigos con un código.</span></span></button>}\n      <button className=\"mode\" onClick={()=>{setMode('reto');"),
]

P+=[("  const startVidas=t=>{const tp=",
  """  const rkStats=()=>{const passedN=LESSONS.filter(L=>(prog[L.id]?.best||0)>=4).length;const dom=UNITS.filter(u=>u.ls.some(l=>l.boss)&&u.ls.filter(l=>l.boss).every(l=>(prog[l.id]?.best||0)>=4)).length;return [xp,lvlOf(xp),passedN,dom]};
  useEffect(()=>{if(!RK_ON||!rk.on||!name)return;const id=setTimeout(()=>rkSubmit(rk,name,...rkStats()),4000);return ()=>clearTimeout(id)},[xp,rk.on,name]);
  const startVidas=t=>{const tp=""")]

# Duelo en vivo
P+=[
 ("  const [rk,setRkS]=useState(rkLoad);",
  "  const duelRef=useRef(null);const [rk,setRkS]=useState(rkLoad);"),
 ("setReto(v=>({ids:qs.map(q=>q.id),qs,i:0,ok:0,t0:Date.now(),from:from||null,done:false,tp:tp||(v&&v.tp)||[]}));",
  "setReto(v=>({ids:qs.map(q=>q.id),qs,i:0,ok:0,t0:Date.now(),from:from||null,done:false,tp:tp||(v&&v.tp)||[],live:v&&v.live?{...v.live,rival:v.live.rival?{n:v.live.rival.n,i:0,ok:0}:null}:null}));"),
 ("  const startVidas=t=>{const tp=",
  """  const askName=()=>{let n=name;if(!n){n=(prompt('¿Con qué nombre te ve tu rival? (máx. 20 letras)')||'').trim().slice(0,20);if(n)setName(n)}return n};
  const duelMsg=(ev,p)=>{if(ev==='hola'){setReto(v=>v&&v.live?{...v,live:{...v.live,rival:{n:String(p.n||'Rival').slice(0,20)}}}:v);const c=duelRef.current;c&&c.send('sala',{n:c.me})}
    else if(ev==='sala')setReto(v=>v&&v.live&&!(v.live.rival)?{...v,live:{...v.live,rival:{n:String(p.n||'Rival').slice(0,20)}}}:v);
    else if(ev==='start'&&Array.isArray(p.ids))setReto(v=>v&&v.lobby?{...v,ids:p.ids,tp:p.tp||[],go:Date.now()+3000}:v);
    else if(ev==='prog')setReto(v=>v&&v.live&&v.live.rival?{...v,live:{...v.live,rival:{...v.live.rival,i:p.i|0,ok:p.ok|0}}}:v);
    else if(ev==='fin')setReto(v=>v&&v.live&&v.live.rival?{...v,live:{...v.live,rival:{...v.live.rival,done:true,s:p.s|0,t:p.t|0}}}:v);
    else if(ev==='chau')setReto(v=>v&&v.live&&v.live.rival&&!v.live.rival.done?{...v,live:{...v.live,rival:{...v.live.rival,left:true}}}:v)};
  const duelOpen=(room,role,me)=>{duelRef.current&&duelRef.current.close();const c=duelConnect(room,duelMsg,st=>setReto(v=>v&&v.live?{...v,live:{...v.live,st}}:v));c.me=me;duelRef.current=c;if(role==='guest')c.send('hola',{n:me})};
  const duelClose=()=>{const c=duelRef.current;if(c){c.send('chau',{});setTimeout(()=>c.close(),300);duelRef.current=null}};
  const createDuel=sel=>{const n=askName();if(!n)return;const room=duelCode();setMode('reto');setReto({lobby:true,ids:retoPick(sel).map(q=>q.id),tp:sel,live:{room,role:'host',me:n,rival:null,st:'conectando'}});setView('play');duelOpen(room,'host',n)};
  const joinDuel=code=>{code=(code||'').trim().toUpperCase();if(!/^[A-Z0-9]{5}$/.test(code)){setToast('El código del duelo tiene 5 letras o números');return}const n=askName();if(!n)return;setMode('reto');setReto({lobby:true,ids:[],tp:[],live:{room:code,role:'guest',me:n,rival:null,st:'conectando'}});setView('play');duelOpen(code,'guest',n)};
  useEffect(()=>{if(!reto||!reto.lobby||!reto.go)return;const id=setTimeout(()=>startReto(reto.ids,null,reto.tp),Math.max(0,reto.go-Date.now()));return ()=>clearTimeout(id)},[reto&&reto.go]);
  useEffect(()=>{if(!RK_ON)return;const c=duelRead();if(!c)return;try{history.replaceState(null,'',location.pathname)}catch(e){}setTimeout(()=>joinDuel(c),300)},[]);
  useEffect(()=>()=>{duelRef.current&&duelRef.current.close()},[]);
  const startVidas=t=>{const tp="""),
 ("    if(view==='play'&&mode==='reto')setReto(v=>v&&{...v,ok:v.ok+(ok?1:0)});\n",
  "    if(view==='play'&&mode==='reto'){setReto(v=>v&&{...v,ok:v.ok+(ok?1:0)});if(reto&&reto.live&&duelRef.current)duelRef.current.send('prog',{i:reto.i+1,ok:reto.ok+(ok?1:0)})}\n"),
 ("if(i>=reto.qs.length){setReto(v=>({...v,done:true,secs:Math.round((Date.now()-v.t0)/1000)}));",
  "if(i>=reto.qs.length){const secs=Math.round((Date.now()-reto.t0)/1000);if(reto.live&&duelRef.current)duelRef.current.send('fin',{s:reto.ok,t:secs});setReto(v=>({...v,done:true,secs}));"),
 ("    if(mode==='reto'&&reto&&(reto.intro||reto.done)){const f=reto.from;\n",
  """    if(mode==='reto'&&reto&&reto.lobby){const L=reto.live,riv=L.rival,host=L.role==='host',cd=reto.go?Math.max(0,Math.ceil((reto.go-now)/1000)):null;
      const shareD=async()=>{const url=duelLink(L.room),txt=`¡Duelo en vivo en Alquimik! Entra con el código ${L.room}:`;try{if(navigator.share){await navigator.share({title:'Duelo Alquimik',text:txt,url});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(txt+' '+url);setToast('Link copiado')}catch(e){setToast(url)}};
      return (<>{Top}<div className="wrap"><div className="res pop">
        <div className="nhk"><Kimi stage={stage} mood={riv?'party':'wow'} fill={prc/100} size={100}/></div>
        <h2>{cd!=null?(cd>0?cd:'¡Ya!'):host?'Duelo en vivo':'Entrando al duelo'}</h2>
        {host&&<div className="duelcode">{L.room}</div>}
        <p>{L.st==='error'?'No pude conectar. Revisa tu conexión e intenta de nuevo.':L.st!=='ok'?'Conectando…':riv?(host?`${riv.n} está listo.`:`${riv.n} va a empezar el duelo.`):host?'Comparte el código y espera a tu rival.':'Esperando al anfitrión…'}</p>
        <p className="note">10 preguntas iguales para los dos. Gana quien acierta más; si empatan, el más rápido. No gasta vidas.</p>
        <div className="stack12">
          {host&&!riv&&<button className="btn blue" onClick={shareD}>Compartir código</button>}
          {host&&riv&&cd==null&&<button className="btn" onClick={()=>{duelRef.current&&duelRef.current.send('start',{ids:reto.ids,tp:reto.tp});setReto(v=>({...v,go:Date.now()+3000}))}}>¡Empezar!</button>}
          <button className="btn ghost" onClick={()=>{duelClose();setReto(null);home('vs')}}>Salir</button>
        </div></div></div>{Toast()}</>);}
    if(mode==='reto'&&reto&&(reto.intro||reto.done)){const LV=reto.live,RV=LV&&LV.rival;const f=LV?(RV&&RV.done?{n:RV.n,s:RV.s,t:RV.t,tot:reto.qs.length}:null):reto.from;const waiting=LV&&RV&&!RV.done;
"""),
 ("        <h2>{f?(tie?'¡Empate!':win?`¡Le ganaste a ${f.n}!`:`${f.n} ganó esta vez`):'¡Desafío listo!'}</h2>",
  "        <h2>{waiting?(RV.left?`${RV.n} salió del duelo`:`Esperando a ${RV.n}…`):f?(tie?'¡Empate!':win?`¡Le ganaste a ${f.n}!`:`${f.n} ganó esta vez`):'¡Desafío listo!'}</h2>\n        {waiting&&!RV.left&&<p className=\"note\">Va en la pregunta {Math.min(RV.i+1,reto.qs.length)} de {reto.qs.length} con {RV.ok} correctas.</p>}"),
 ("<div className=\"stack12\"><button className=\"btn\" onClick={share}>{f?'Mandar mi resultado':'Desafiar a un amigo'}</button><button className=\"btn ghost\" onClick={()=>{setReto(null);home('vs')}}>Salir</button></div>",
  "<div className=\"stack12\">{LV?<button className=\"btn\" onClick={()=>{duelClose();createDuel(reto.tp||[])}}>Otro duelo</button>:<button className=\"btn\" onClick={share}>{f?'Mandar mi resultado':'Desafiar a un amigo'}</button>}<button className=\"btn ghost\" onClick={()=>{duelClose();setReto(null);home('vs')}}>Salir</button></div>"),
 ("        {mode==='quiz'&&<div className={'timer'+(ans?' stop':'')} key={cur.t0}><i/></div>}",
  "        {mode==='reto'&&reto.live&&reto.live.rival&&<div className=\"livebar\"><span><b>{reto.live.rival.n}</b> {reto.live.rival.done?'terminó':`pregunta ${Math.min(reto.live.rival.i+1,reto.qs.length)}/${reto.qs.length}`}</span><span className=\"lvok\">{reto.live.rival.ok} ✓</span><i style={{width:((reto.live.rival.done?reto.qs.length:reto.live.rival.i)/reto.qs.length*100)+'%'}}/></div>}\n        {mode==='quiz'&&<div className={'timer'+(ans?' stop':'')} key={cur.t0}><i/></div>}"),
 ("onClick={()=>{if(mode==='reto'){setReto(null);home('vs');return}",
  "onClick={()=>{if(mode==='reto'){duelClose();setReto(null);home('vs');return}"),
 ("        <div className=\"stack12\" style={{marginTop:18}}><button className=\"btn\" onClick={()=>startReto(retoPick(sel).map(q=>q.id),null,sel)}>Empezar el desafío</button></div>",
  "        <div className=\"stack12\" style={{marginTop:18}}><button className=\"btn\" onClick={()=>startReto(retoPick(sel).map(q=>q.id),null,sel)}>Desafío por link</button>{RK_ON&&<button className=\"btn blue\" onClick={()=>createDuel(sel)}>Duelo en vivo</button>}</div>"),
 ("      <button className=\"mode\" onClick={()=>{setMode('reto');",
  "      {RK_ON&&<button className=\"mode\" onClick={()=>{const c=prompt('Código del duelo (5 letras o números)');if(c)joinDuel(c)}}><span className=\"ic\" style={{background:'color-mix(in srgb, #4f8cff 20%, transparent)',color:'#4f8cff'}}>{ICON.cup}</span><span><b>Unirme a un duelo en vivo</b><span>Ingresa el código que te mandó tu amigo y respondan al mismo tiempo.</span></span></button>}\n      <button className=\"mode\" onClick={()=>{setMode('reto');"),
 ("<span>Elige toda la carrera, un semestre o los ramos que quieras. Respondes 10 preguntas y mandas el link: tus amigos responden las mismas y comparan puntaje y tiempo.</span>",
  "<span>Elige toda la carrera, un semestre o los ramos que quieras. Juega por link (cada uno a su tiempo) o en vivo, al mismo tiempo.</span>"),
]
P+=[
 ("        {host&&<div className=\"duelcode\">{L.room}</div>}",
  "        {host&&!riv&&<><p className=\"note\" style={{marginBottom:0}}>Código de la sala</p><div className=\"duelcode\">{L.room}</div><div className=\"qrbox\"><QR text={duelLink(L.room)} size={180}/><small>Escanéalo con la cámara</small></div></>}"),
 ("          {host&&!riv&&<button className=\"btn blue\" onClick={shareD}>Compartir código</button>}",
  "          {host&&!riv&&<><button className=\"btn blue\" onClick={shareD}>Compartir link</button><button className=\"btn ghost\" onClick={async()=>{try{await navigator.clipboard.writeText(L.room);setToast('Código copiado')}catch(e){setToast(L.room)}}}>Copiar código</button></>}"),
]
P+=[("        <p className=\"note\">Preguntas de {scope}. {f?'Gana quien acierta más;",
  "        <p className=\"note\">Preguntas de {scope}. {LV?'Duelo en vivo: gana quien acierta más y, si empatan, el más rápido.':f?'Gana quien acierta más;")]

# Pestaña Versus
P+=[
 ("      {RK_ON&&<button className=\"mode\" onClick={()=>{setView('rank');setBoard(null)}}><span className=\"ic\" style={{background:'color-mix(in srgb, #ffc93c 20%, transparent)',color:'#ffc93c'}}>{ICON.cup}</span><span><b>Ranking</b><span>Global, de la semana y entre amigos con un c\u00f3digo.</span></span></button>}\n      {RK_ON&&<button className=\"mode\" onClick={()=>{const c=prompt('C\u00f3digo del duelo (5 letras o n\u00fameros)');if(c)joinDuel(c)}}><span className=\"ic\" style={{background:'color-mix(in srgb, #4f8cff 20%, transparent)',color:'#4f8cff'}}>{ICON.cup}</span><span><b>Unirme a un duelo en vivo</b><span>Ingresa el c\u00f3digo que te mand\u00f3 tu amigo y respondan al mismo tiempo.</span></span></button>}\n      <button className=\"mode\" onClick={()=>{setMode('reto');setReto({setup:true,sel:[]});setView('play')}}><span className=\"ic\" style={{background:'color-mix(in srgb, #ff9a3c 20%, transparent)',color:'#ff9a3c'}}>{ICON.cup}</span><span><b>Desaf\u00edo a un amigo</b><span>Elige toda la carrera, un semestre o los ramos que quieras. Juega por link (cada uno a su tiempo) o en vivo, al mismo tiempo.</span></span></button>\n", ""),
 ("{[['path','Camino'],['notes','Apuntes'],['games','Juegos'],['fallos','Fallos']].map(([k,n])=>(",
  "{[['path','Camino'],['notes','Apuntes'],['games','Juegos'],['vs','Versus'],['fallos','Fallos']].map(([k,n])=>("),
 ("{ICON[k==='fallos'?'err':k==='notes'?'book':k]}", "{k==='vs'?VSI:ICON[k==='fallos'?'err':k==='notes'?'book':k]}"),
 ("  } else if(tab==='games'){\n",
  "  } else if(tab==='vs'){\n    body=(<>\n      <div className=\"ptop\"><h3 style={{fontSize:26}}>Versus</h3><small>{name||''}</small></div>\n      <p style={{color:'var(--mu)',marginBottom:16}}>Compite con tus amigos o con toda la carrera. No gasta vidas.</p>\n"+"      {RK_ON&&<button className=\"mode\" onClick={()=>{setView('rank');setBoard(null)}}><span className=\"ic\" style={{background:'color-mix(in srgb, #ffc93c 20%, transparent)',color:'#ffc93c'}}>{ICON.cup}</span><span><b>Ranking</b><span>Global, de la semana y entre amigos con un c\u00f3digo.</span></span></button>}\n      {RK_ON&&<button className=\"mode\" onClick={()=>{const c=prompt('C\u00f3digo del duelo (5 letras o n\u00fameros)');if(c)joinDuel(c)}}><span className=\"ic\" style={{background:'color-mix(in srgb, #4f8cff 20%, transparent)',color:'#4f8cff'}}>{ICON.cup}</span><span><b>Unirme a un duelo en vivo</b><span>Ingresa el c\u00f3digo que te mand\u00f3 tu amigo y respondan al mismo tiempo.</span></span></button>}\n      <button className=\"mode\" onClick={()=>{setMode('reto');setReto({setup:true,sel:[]});setView('play')}}><span className=\"ic\" style={{background:'color-mix(in srgb, #ff9a3c 20%, transparent)',color:'#ff9a3c'}}>{ICON.cup}</span><span><b>Desaf\u00edo a un amigo</b><span>Elige toda la carrera, un semestre o los ramos que quieras. Juega por link (cada uno a su tiempo) o en vivo, al mismo tiempo.</span></span></button>\n"+"      {!RK_ON&&<p className=\"note\">El ranking y los duelos en vivo necesitan conexión.</p>}\n    </>);\n  } else if(tab==='games'){\n"),
]

P+=[("<span><b>Desafío a un amigo</b>","<span><b>Crear un desafío o duelo</b>")]

# ---- duelos: revancha en la misma sala y opción con o sin calculadora ----
P+=[
 ("const createDuel=sel=>{const n=askName();if(!n)return;const room=duelCode();setMode('reto');setReto({lobby:true,ids:retoPick(sel).map(q=>q.id),tp:sel,",
  "const createDuel=(sel,calc=true)=>{const n=askName();if(!n)return;const room=duelCode();setMode('reto');setReto({lobby:true,ids:retoPick(sel,calc).map(q=>q.id),tp:sel,calc,"),
 ("  const joinDuel=code=>{",
  "  const duelAgain=()=>{const c=duelRef.current,v=reto,L=v&&v.live;if(!c||!L||!L.rival||L.rival.left){duelClose();createDuel(v&&v.tp||[],v?v.calc!==false:true);return}\n    c.send('otra',{n:L.me});setReto({lobby:true,ids:L.role==='host'?retoPick(v.tp||[],v.calc!==false).map(q=>q.id):[],tp:v.tp||[],calc:v.calc!==false,live:{...L,rival:L.rival.again?{n:L.rival.n}:null,wait:L.rival.n}})};\n  const joinDuel=code=>{"),
 ("    else if(ev==='start'&&Array.isArray(p.ids))setReto(v=>v&&v.lobby?{...v,ids:p.ids,tp:p.tp||[],go:Date.now()+3000}:v);",
  "    else if(ev==='start'&&Array.isArray(p.ids))setReto(v=>v&&v.lobby?{...v,ids:p.ids,tp:p.tp||[],calc:p.c!==0,go:Date.now()+3000}:v);\n    else if(ev==='otra')setReto(v=>!v||!v.live?v:v.lobby?{...v,live:{...v.live,rival:{n:String(p.n||'Rival').slice(0,20)}}}:v.live.rival?{...v,live:{...v.live,rival:{...v.live.rival,again:true,left:false}}}:v);"),
 ("    else if(ev==='chau')setReto(v=>v&&v.live&&v.live.rival&&!v.live.rival.done?{...v,live:{...v.live,rival:{...v.live.rival,left:true}}}:v)};",
  "    else if(ev==='chau')setReto(v=>v&&v.live&&v.live.rival?(v.lobby?{...v,live:{...v.live,rival:null,wait:null}}:{...v,live:{...v.live,rival:{...v.live.rival,left:true,again:false}}}):v)};"),
 ("duelRef.current.send('start',{ids:reto.ids,tp:reto.tp});",
  "duelRef.current.send('start',{ids:reto.ids,tp:reto.tp,c:reto.calc===false?0:1});"),
 (":host?'Comparte el código y espera a tu rival.':'Esperando al anfitrión…'}</p>",
  ":L.wait?`Esperando a que ${L.wait} vuelva a la sala…`:host?'Comparte el código y espera a tu rival.':'Esperando al anfitrión…'}</p>"),
 ("        <p className=\"note\">10 preguntas iguales para los dos. Gana quien acierta más; si empatan, el más rápido. No gasta vidas.</p>",
  "        <p className=\"note\">10 preguntas iguales para los dos{host||reto.ids.length?(reto.calc===false?', sin calculadora':', con calculadora'):''}. Gana quien acierta más; si empatan, el más rápido. No gasta vidas.</p>"),
 ("{host&&!riv&&<><p className","{host&&!riv&&!L.wait&&<><p className"),
 ("{host&&!riv&&<><button className","{host&&!riv&&!L.wait&&<><button className"),
 ("{LV?<button className=\"btn\" onClick={()=>{duelClose();createDuel(reto.tp||[])}}>Otro duelo</button>",
  "{LV?<button className=\"btn\" onClick={duelAgain}>{RV&&RV.again&&!RV.left?'Aceptar la revancha':'Otro duelo'}</button>"),
 ("        <div className=\"chips\">{ORDER.map(t=><button key={t} className={'chip'+(sel.includes(t)?' on':'')} style={{'--c':TOP[t].c}} onClick={()=>tog([t])}>{TOP[t].n}</button>)}</div>\n",
  "        <div className=\"chips\">{ORDER.map(t=><button key={t} className={'chip'+(sel.includes(t)?' on':'')} style={{'--c':TOP[t].c}} onClick={()=>tog([t])}>{TOP[t].n}</button>)}</div>\n        <h2 className=\"sec\">Calculadora</h2>\n        <div className=\"chips\"><button className={'chip'+(reto.calc!==false?' on':'')} onClick={()=>setReto(v=>({...v,calc:true}))}>Con calculadora</button><button className={'chip'+(reto.calc===false?' on':'')} onClick={()=>setReto(v=>({...v,calc:false}))}>Sin calculadora</button></div>\n        <p className=\"hint\">{reto.calc===false?'Sin calculadora quedan fuera los ejercicios con cálculos numéricos.':'Con calculadora también entran ejercicios con cálculos.'}</p>\n"),
 ("onClick={()=>startReto(retoPick(sel).map(q=>q.id),null,sel)}>Desafío por link</button>{RK_ON&&<button className=\"btn blue\" onClick={()=>createDuel(sel)}>Duelo en vivo</button>}",
  "onClick={()=>startReto(retoPick(sel,reto.calc!==false).map(q=>q.id),null,sel)}>Desafío por link</button>{RK_ON&&<button className=\"btn blue\" onClick={()=>createDuel(sel,reto.calc!==false)}>Duelo en vivo</button>}"),
 ("done:false,tp:tp||(v&&v.tp)||[],live:",
  "done:false,tp:tp||(v&&v.tp)||[],calc:v?v.calc!==false:true,live:"),
 ("const url=retoLink({i:reto.ids,n:n||'Un amigo',s:me,t:reto.secs,r:reto.tp||[]});",
  "const url=retoLink({i:reto.ids,n:n||'Un amigo',s:me,t:reto.secs,r:reto.tp||[],c:reto.calc===false?0:1});"),
 ("setReto({ids:o.i,qs:[],intro:true,tp:Array.isArray(o.r)?o.r:[],",
  "setReto({ids:o.i,qs:[],intro:true,tp:Array.isArray(o.r)?o.r:[],calc:o.c!==0,"),
 ("const scope=(reto.tp&&reto.tp.length)?reto.tp.filter(t=>TOP[t]).map(t=>TOP[t].n).join(', '):'toda la carrera';",
  "const scope=((reto.tp&&reto.tp.length)?reto.tp.filter(t=>TOP[t]).map(t=>TOP[t].n).join(', '):'toda la carrera')+(reto.calc===false?' (sin calculadora)':'');"),
]

# ---- quiz de vidas ligado a fallos y a lo ya jugado ----
P+=[
 ("  const startVidas=t=>{const tp=t&&TOP[t]?[t]:topics;setMode('vidas');setVq({i:1,ok:0,tp,done:false});setView('play');const q=nextQuestion('quiz',tp,recent.current);recent.current=[...recent.current,q.gn||q.id].slice(-24);show(q)};",
  "  const startVidas=t=>{const tp=t&&TOP[t]?[t]:topics;const ps=pauseGet();const qs=vidasPick(t&&TOP[t]?t:null,fallos,prog,ps?[ps.id]:[],recent.current);setMode('vidas');setVq({i:1,ok:0,tp,done:false,qs});setView('play');const q=qs?qs[0]:nextQuestion('quiz',tp,recent.current);recent.current=[...recent.current,q.gn||q.id].slice(-24);show(q)};"),
 ("      setVq(v=>({...v,i:v.i+1}));const q=nextQuestion('quiz',vq.tp,recent.current);",
  "      setVq(v=>({...v,i:v.i+1}));const q=vq.qs&&vq.qs[vq.i]?vq.qs[vq.i]:nextQuestion('quiz',vq.tp,recent.current);"),
 ("Quiz de vidas: 10 preguntas nuevas del ramo, y según tu nota recuperas de 1 a 4.",
  "Quiz de vidas: 10 preguntas de lecciones que ya jugaste, partiendo por los temas de tus fallos y con más cálculo y casos de \u201c¿qué pasaría?\u201d. Según tu nota recuperas de 1 a 4."),
 ("<b>Quiz de vidas</b><span>10 preguntas de los ramos elegidos abajo.",
  "<b>Quiz de vidas</b><span>10 preguntas de lecciones que ya jugaste, partiendo por los temas de tus fallos."),
]

# ---- desafío con tiempo por pregunta y apoyo visual ----
P+=[
 ("const choose=i=>{if(ans)return;const ok=cur.order[i]===0;const g=grade(ok,cur.q.choices[cur.order[i]]);",
  "const choose=i=>{if(ans)return;const ok=i>=0&&cur.order[i]===0;const g=grade(ok,i<0?'Sin responder (se acabó el tiempo)':cur.q.choices[cur.order[i]]);"),
 ("setAns({pick:i,ok,...g,praise:pick(PRAISE),...rx,lost})};",
  "setAns({pick:i,ok,...g,praise:pick(PRAISE),...rx,lost,tout:i<0})};"),
 ("ans.flash?'A la lista de fallos':'Ojo con esta'",
  "ans.tout?'Se acabó el tiempo':ans.flash?'A la lista de fallos':'Ojo con esta'"),
 ("  const startVidas=t=>{",
  "  useEffect(()=>{if(view!=='play'||mode!=='reto'||!cur||ans||!reto||reto.done||reto.lobby||reto.intro||reto.setup)return;const ms=retoTime(cur.q)*1000-(Date.now()-cur.t0);const id=setTimeout(()=>choose(-1),Math.max(0,ms));return ()=>clearTimeout(id)},[cur&&cur.t0,!!ans,mode,view]);\n  const startVidas=t=>{"),
 ("        {mode==='quiz'&&<div className={'timer'+(ans?' stop':'')} key={cur.t0}><i/></div>}",
  "        {mode==='reto'&&<RetoTimer key={cur.t0} T={retoTime(cur.q)} t0={cur.t0} stop={!!ans}/>}\n        {mode==='quiz'&&<div className={'timer'+(ans?' stop':'')} key={cur.t0}><i/></div>}"),
 ("</div>):<>{QCard()}{Opts()}</>}",
  "</div>):<>{QCard()}{mode==='reto'&&reto&&reto.calc===false&&<RetoVis q={cur.q}/>}{Opts()}</>}"),
 ("Preguntas de {scope}. {LV?",
  "Preguntas de {scope}. Cada pregunta tiene su propio tiempo según lo larga que es; si se acaba, cuenta como mala.{reto.calc===false?' Algunas traen apoyo visual.':''} {LV?"),
]

# ---- versus: íconos distintos ----
P+=[
 ("color:'#4f8cff'}}>{ICON.cup}</span><span><b>Unirme a un duelo en vivo</b><span>Ingresa el código que te mandó tu amigo y respondan al mismo tiempo.</span>",
  "color:'#4f8cff'}}><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" strokeWidth=\"2.4\" strokeLinejoin=\"round\" strokeLinecap=\"round\"><path d=\"M13 2 4 14h7l-1 8 9-12h-7z\"/></svg></span><span><b>Unirme a un duelo en vivo</b><span>Ingresa el código de 5 letras que te mandó tu amigo y respondan las mismas preguntas al mismo tiempo.</span>"),
 ("color:'#ff9a3c'}}>{ICON.cup}</span><span><b>Crear un desafío o duelo</b><span>Elige toda la carrera, un semestre o los ramos que quieras. Juega por link (cada uno a su tiempo) o en vivo, al mismo tiempo.</span>",
  "color:'#ff9a3c'}}><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" strokeWidth=\"2.4\" strokeLinejoin=\"round\" strokeLinecap=\"round\"><path d=\"M4 21V4h11l-1 4 6 0-2 6h-9\"/><path d=\"M4 14h10\"/></svg></span><span><b>Crear un desafío o duelo</b><span>Elige toda la carrera, un semestre o los ramos, con o sin calculadora. Juega por link (cada uno cuando pueda) o en vivo. Cada pregunta tiene tiempo.</span>"),
]
