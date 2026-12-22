const LESK='alquimik.les';
// Mi semestre: el usuario elige ramos y fechas de pruebas; la app arma un plan semanal.
const PLAN_K='alquimik.plan';
const loadPlan=()=>{try{const p=JSON.parse(localStorage.getItem(PLAN_K));if(p&&Array.isArray(p.ramos))return {ramos:p.ramos.filter(t=>TOP[t]),ev:p.ev||{},only:!!p.only}}catch(e){}return {ramos:[],ev:{},only:false}};
const savePlan=p=>{try{localStorage.setItem(PLAN_K,JSON.stringify(p))}catch(e){}};
const PL_DEF=['Prueba 1','Prueba 2','Examen'];
const plDate=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||'');return m?new Date(+m[1],+m[2]-1,+m[3]):null};
const plToday=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate())};
const plDays=s=>{const d=plDate(s);return d?Math.round((d-plToday())/864e5):null};
const PL_DIAS=['dom','lun','mar','mié','jue','vie','sáb'],PL_MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const plFmt=s=>{const d=plDate(s);return d?`${PL_DIAS[d.getDay()]} ${d.getDate()} ${PL_MES[d.getMonth()]}`:''};
const plWhen=n=>n===0?'hoy':n===1?'mañana':`en ${n} días`;
const plIso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function plRows(plan,passed,unlocked){
  return plan.ramos.map(t=>{const ls=LESSONS.filter(L=>L.t===t);const done=ls.filter(L=>passed(L.id)).length,left=ls.length-done;
    const evs=(plan.ev[t]||[]).filter(e=>plDays(e.d)!==null&&plDays(e.d)>=0).sort((a,b)=>plDays(a.d)-plDays(b.d));
    const nx=evs[0]||null,days=nx?plDays(nx.d):null,weeks=nx?Math.max(1,Math.ceil((days+1)/7)):null;
    const goal=nx&&left?Math.ceil(left/weeks):0;const next=ls.find(L=>unlocked(L)&&!passed(L.id))||null;
    return {t,ls,done,left,nx,days,goal,next}}).sort((a,b)=>(a.days===null?1e9:a.days)-(b.days===null?1e9:b.days));
}
function PlanCard({plan,setPlan,passed,unlocked,go}){
  const [ed,setEd]=useState(null);
  const startEdit=()=>setEd(JSON.parse(JSON.stringify(plan)));
  if(ed){
    const tog=t=>setEd(p=>{const on=p.ramos.includes(t);const ev={...p.ev};if(!on&&!ev[t])ev[t]=[{n:PL_DEF[0],d:''}];return {...p,ramos:on?p.ramos.filter(x=>x!==t):[...p.ramos,t],ev}});
    const setEv=(t,i,k,v)=>setEd(p=>({...p,ev:{...p.ev,[t]:(p.ev[t]||[]).map((e,j)=>j===i?{...e,[k]:v}:e)}}));
    const addEv=t=>setEd(p=>{const a=p.ev[t]||[];return {...p,ev:{...p.ev,[t]:[...a,{n:PL_DEF[a.length]||'Prueba',d:''}]}}});
    const delEv=(t,i)=>setEd(p=>({...p,ev:{...p.ev,[t]:(p.ev[t]||[]).filter((e,j)=>j!==i)}}));
    const save=()=>{const ev={};ed.ramos.forEach(t=>{ev[t]=(ed.ev[t]||[]).filter(e=>e.d).map(e=>({n:(e.n||'').trim()||'Prueba',d:e.d}))});setPlan({...ed,ev});setEd(null)};
    const min=plIso(plToday());
    return (<section className="plan edit">
      <div className="plh"><b>Mi semestre</b><small>Paso 1: elige los ramos que estás cursando.</small></div>
      <div className="plchips">{UNITS.map(u=>{const on=ed.ramos.includes(u.t);return <button key={u.t} className={'plchip'+(on?' on':'')} aria-pressed={on} style={{'--c':TOP[u.t].c}} onClick={()=>tog(u.t)}>{TOP[u.t].n}</button>})}</div>
      {ed.ramos.length>0&&<div className="plh" style={{marginTop:14}}><small>Paso 2: agrega las fechas de tus pruebas (hasta 3 por ramo).</small></div>}
      {ed.ramos.map(t=>(<div key={t} className="plev" style={{'--c':TOP[t].c}}>
        <b>{TOP[t].n}</b>
        {(ed.ev[t]||[]).map((e,i)=>(<div key={i} className="plrow">
          <input className="minp" aria-label="Nombre de la evaluación" value={e.n} maxLength={24} onChange={ev=>setEv(t,i,'n',ev.target.value)}/>
          <input className="minp" type="date" aria-label="Fecha" min={min} value={e.d} onChange={ev=>setEv(t,i,'d',ev.target.value)}/>
          <button className="plx" aria-label="Quitar fecha" onClick={()=>delEv(t,i)}>×</button></div>))}
        {(ed.ev[t]||[]).length<3&&<button className="link pladd" onClick={()=>addEv(t)}>+ Agregar fecha</button>}
      </div>))}
      <div className="plbtns"><button className="btn" onClick={save}>Guardar plan</button><button className="btn ghost" onClick={()=>setEd(null)}>Cancelar</button></div>
      {plan.ramos.length>0&&<button className="link" onClick={()=>{setPlan({ramos:[],ev:{},only:false});setEd(null)}}>Borrar mi plan</button>}
    </section>);
  }
  if(!plan.ramos.length)return (<section className="plan empty">
    <div className="plh"><b>Mi semestre</b><small>Elige tus ramos y las fechas de tus pruebas, y te armo un plan semanal para llegar con todo aprobado.</small></div>
    <button className="btn ghost" onClick={startEdit}>Armar mi plan</button></section>);
  const rows=plRows(plan,passed,unlocked);const week=rows.reduce((s,r)=>s+r.goal,0);
  return (<section className="plan">
    <div className="plh"><b>Mi semestre</b><small>{week?`Esta semana te tocan ${week} ${week===1?'nivel':'niveles'} en total.`:'Agrega fechas para calcular tu meta semanal.'}</small></div>
    {rows.map(r=>(<div key={r.t} className={'plram'+(r.days!==null&&r.days<=3?' soon':'')} style={{'--c':TOP[r.t].c}}>
      <div className="plt"><b>{TOP[r.t].n}</b><small>{r.done}/{r.ls.length}</small></div>
      <span className="ubar"><i style={{width:(r.done/r.ls.length*100)+'%'}}/></span>
      <p>{r.nx?<>{r.nx.n} {plWhen(r.days)} <span className="pld">({plFmt(r.nx.d)})</span>. </>:'Sin fechas próximas. '}
        {r.left?(r.nx?`Meta: ${r.goal} ${r.goal===1?'nivel':'niveles'} por semana (${r.left} pendientes).`:`${r.left} niveles pendientes.`):'Todo aprobado: repasa tus fallos antes de la prueba.'}</p>
      {r.next&&<button className="btn plgo" onClick={()=>go(r.next)}>Seguir: {r.next.n}</button>}
    </div>))}
    <label className="plonly"><input type="checkbox" checked={plan.only} onChange={e=>setPlan({...plan,only:e.target.checked})}/> Mostrar solo mis ramos en el camino</label>
    <button className="link" onClick={startEdit}>Editar plan</button>
  </section>);
}
