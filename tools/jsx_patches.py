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
def apply(j):
    for o,n in P:
        assert j.count(o)==1,(j.count(o),o[:70])
        j=j.replace(o,n)
    return j
