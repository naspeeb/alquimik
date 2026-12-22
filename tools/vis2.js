/* ---- más apoyo visual: simuladores con gráfico y animaciones interactivas ---- */
const findCardT=(t,hp)=>{for(const u of UNITS)if(u.t===t)for(const l of u.ls){const c=(l.teach||[]).find(c=>c.h&&c.h.startsWith(hp));if(c)return c}return null};
const erfA=x=>{const s=x<0?-1:1;x=Math.abs(x);const t=1/(1+0.3275911*x);return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x))};
const psatW=T=>Math.pow(10,8.07131-1730.63/(233.426+T))*0.133322;
const VIS2=[
 ['fing','Las leyes clásicas',{q:'Predice: si duplicas el volumen a temperatura constante, ¿qué le pasa a la presión?',x:'V',ps:[P_('V','Volumen',2,50,0.5,10,'L',1),P_('T','Temperatura',200,600,10,300,'K',0),P_('n','Moles',0.2,3,0.1,1,'mol',1)],yr:[0,12],yl:'P (atm)',s:[{n:'T',f:p=>p.n*0.08206*p.T/p.V},{n:'T + 150 K',f:p=>p.n*0.08206*(p.T+150)/p.V,dash:'5 4',nomk:true,c:CL.hot}],out:p=>[['P = nRT/V',nf(p.n*0.08206*p.T/p.V,2)+' atm']]}],
 ['fing','Dilución',{q:'Mueve el volumen final: la concentración cae como 1/V, no en línea recta.',x:'V2',ps:[P_('V2','Volumen final',50,1000,10,500,'mL',0),P_('C1','C₁',0.5,5,0.1,2,'M',1),P_('V1','V₁ tomado',5,100,1,25,'mL',0)],yr:[0,2],yl:'C₂ (M)',s:[{f:p=>p.C1*p.V1/p.V2}],out:p=>[['C₂ = C₁V₁/V₂',nf(p.C1*p.V1/p.V2,3)+' M']]}],
 ['cp','Humedad absoluta',{q:'Predice: con la misma humedad relativa, ¿el aire caliente lleva más o menos agua?',x:'T',ps:[P_('T','Temperatura',0,50,1,25,'°C',0),P_('HR','Humedad relativa',10,100,5,60,'%',0)],yr:[0,90],yl:'Y (g/kg a.s.)',s:[{n:'HR elegida',f:p=>{const pv=p.HR/100*psatW(p.T);return 622*pv/(101.325-pv)}},{n:'saturado',f:p=>{const pv=psatW(p.T);return 622*pv/(101.325-pv)},c:CL.cold,dash:'5 4',nomk:true}],out:p=>{const pv=p.HR/100*psatW(p.T);return [['Y',nf(622*pv/(101.325-pv),1)+' g/kg'],['p_v',nf(pv,2)+' kPa']]}}],
 ['ctrl','Primer orden',{q:'Mueve τ: después de 1τ la salida va en 63 %, después de 5τ ya llegó.',x:'t',ps:[P_('t','Tiempo',0,60,0.5,10,'min',1),P_('K','Ganancia K',0.5,3,0.1,2,'',1),P_('tau','Constante τ',1,20,0.5,5,'min',1),P_('th','Tiempo muerto θ',0,10,0.5,0,'min',1)],yr:[0,3],yl:'y(t) ante escalón 1',s:[{f:p=>p.t<p.th?0:p.K*(1-Math.exp(-(p.t-p.th)/p.tau))},{n:'valor final',f:p=>p.K,c:CL.mu,dash:'3 4',nomk:true}],out:p=>[['y(t)',nf(p.t<p.th?0:p.K*(1-Math.exp(-(p.t-p.th)/p.tau)),3)],['% del final',nf(p.t<p.th?0:100*(1-Math.exp(-(p.t-p.th)/p.tau)),1)+' %']]}],
 ['ctrl','Offset',{q:'Sube la ganancia del controlador P: el error baja, pero nunca llega a cero.',x:'Kc',ps:[P_('Kc','Ganancia K_c',0,20,0.1,2,'',1),P_('Kp','Ganancia del proceso',0.2,3,0.1,1,'',1)],yr:[0,1],yl:'fracción del set point',s:[{n:'salida final',f:p=>p.Kc*p.Kp/(1+p.Kc*p.Kp)},{n:'offset',f:p=>1/(1+p.Kc*p.Kp),c:CL.red}],out:p=>[['Offset',nf(100/(1+p.Kc*p.Kp),1)+' %']]}],
 ['ctrl','Polos',{q:'Baja ζ: los polos se vuelven complejos y la respuesta oscila con sobrepaso.',x:'t',ps:[P_('t','Tiempo',0,20,0.1,5,'s',1),P_('z','Amortiguamiento ζ',0.05,2,0.05,0.4,'',2),P_('wn','Frecuencia natural ω_n',0.5,3,0.1,1,'rad/s',1)],yr:[0,2],yl:'y(t) ante escalón',s:[{f:p=>{const z=p.z,w=p.wn,t=p.t;if(z<1){const wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z/Math.sqrt(1-z*z)*Math.sin(wd*t))}if(z===1)return 1-Math.exp(-w*t)*(1+w*t);const r=Math.sqrt(z*z-1),s1=-w*(z-r),s2=-w*(z+r);return 1+(s2*Math.exp(s1*t)-s1*Math.exp(s2*t))/(s1-s2)}}],out:p=>[['Sobrepaso',p.z<1?nf(100*Math.exp(-Math.PI*p.z/Math.sqrt(1-p.z*p.z)),1)+' %':'0 %'],['Polos',p.z<1?'complejos':'reales']]}],
 ['rq2','Michaelis-Menten',{q:'Agrega inhibidor competitivo: a sustrato alto igual se llega a V_máx, pero hace falta más S.',x:'S',ps:[P_('S','Sustrato S',0,50,0.5,10,'mM',1),P_('Vm','V_máx',1,10,0.5,5,'mM/min',1),P_('Km','K_M',0.5,20,0.5,5,'mM',1),P_('I','Inhibidor I/K_I',0,5,0.1,0,'',1)],yr:[0,10],yl:'v (mM/min)',s:[{n:'sin inhibidor',f:p=>p.Vm*p.S/(p.Km+p.S),c:CL.ok},{n:'con inhibidor',f:p=>p.Vm*p.S/(p.Km*(1+p.I)+p.S),c:CL.red}],out:p=>[['v',nf(p.Vm*p.S/(p.Km*(1+p.I)+p.S),2)+' mM/min'],['K_M aparente',nf(p.Km*(1+p.I),2)+' mM']]}],
 ['rq2','Modelo de Monod',{q:'Con S mucho mayor que K_S el crecimiento ya no depende del sustrato.',x:'S',ps:[P_('S','Sustrato S',0,20,0.1,2,'g/L',1),P_('mm','μ_máx',0.1,1,0.05,0.5,'1/h',2),P_('Ks','K_S',0.05,5,0.05,1,'g/L',2)],yr:[0,1],yl:'μ (1/h)',s:[{f:p=>p.mm*p.S/(p.Ks+p.S)}],out:p=>[['μ',nf(p.mm*p.S/(p.Ks+p.S),3)+' 1/h'],['t de duplicación',nf(Math.log(2)/(p.mm*p.S/(p.Ks+p.S)||1e-9),1)+' h']]}],
 ['rq2','Lavado',{q:'Sube D: la productividad D·X tiene un máximo justo antes del lavado.',x:'D',ps:[P_('D','Tasa de dilución D',0.01,0.6,0.01,0.2,'1/h',2),P_('mm','μ_máx',0.2,0.8,0.05,0.5,'1/h',2),P_('Ks','K_S',0.1,3,0.1,1,'g/L',1),P_('S0','S alimentado',5,40,1,20,'g/L',0)],yr:[0,12],yl:'g/L o g/(L·h)',s:[{n:'X',f:p=>{const S=p.Ks*p.D/(p.mm-p.D);return p.D>=p.mm||S>p.S0?0:0.5*(p.S0-S)},c:CL.ok},{n:'D·X',f:p=>{const S=p.Ks*p.D/(p.mm-p.D);return p.D>=p.mm||S>p.S0?0:p.D*0.5*(p.S0-S)*5},c:CL.hot}],out:p=>{const S=p.Ks*p.D/(p.mm-p.D),w=p.D>=p.mm||S>p.S0;return [['S en el reactor',w?'lavado':nf(S,2)+' g/L'],['Productividad',w?'0':nf(p.D*0.5*(p.S0-S),2)+' g/(L·h)']]},note:()=>'Y = 0,5 g/g. La curva D·X está multiplicada por 5 para que se vea.'}],
 ['tc','Capacitancia concentrada',{q:'Achica la pieza o sube h: se enfría más rápido porque τ = ρVc/(hA) baja.',x:'t',ps:[P_('t','Tiempo',0,600,5,120,'s',0),P_('tau','Constante τ',10,300,5,60,'s',0),P_('T0','T inicial',50,300,5,200,'°C',0),P_('Tinf','T ambiente',0,40,1,25,'°C',0)],yr:[0,300],yl:'T (°C)',s:[{f:p=>p.Tinf+(p.T0-p.Tinf)*Math.exp(-p.t/p.tau)}],out:p=>[['T(t)',nf(p.Tinf+(p.T0-p.Tinf)*Math.exp(-p.t/p.tau),1)+' °C'],['t/τ',nf(p.t/p.tau,2)]]}],
 ['tm','Destilación por lotes',{q:'Mientras más baja x₂ (destilar más), menos líquido queda; con α grande se pierde menos.',x:'x2',ps:[P_('x2','x₂ final',0.02,0.5,0.01,0.2,'',2),P_('x1','x₁ inicial',0.3,0.8,0.01,0.5,'',2),P_('a','α',1.5,6,0.1,2.5,'',1)],yr:[0,1],yl:'L₂/L₁',s:[{f:p=>{if(p.x2>=p.x1)return 1;const l=(Math.log(p.x1/p.x2)+p.a*Math.log((1-p.x2)/(1-p.x1)))/(p.a-1);return Math.exp(-l)}}],out:p=>{if(p.x2>=p.x1)return [['L₂/L₁','1']];const l=(Math.log(p.x1/p.x2)+p.a*Math.log((1-p.x2)/(1-p.x1)))/(p.a-1),r=Math.exp(-l);return [['Queda',nf(100*r,1)+' %'],['ȳ destilado',nf((p.x1-r*p.x2)/(1-r),3)]]}}],
 ['opu','Velocidad terminal',{q:'En Stokes la velocidad crece con d²: una partícula del doble de tamaño cae 4 veces más rápido.',x:'d',ps:[P_('d','Diámetro',5,100,1,40,'µm',0),P_('rs','ρ partícula',1200,8000,100,2650,'kg/m³',0),P_('mu','μ del fluido',0.5,5,0.1,1,'mPa·s',1)],yr:[0,6],yl:'v_t (mm/s)',s:[{f:p=>9.81*Math.pow(p.d*1e-6,2)*(p.rs-1000)/(18*p.mu*1e-3)*1000}],out:p=>{const v=9.81*Math.pow(p.d*1e-6,2)*(p.rs-1000)/(18*p.mu*1e-3);return [['v_t',nf(v*1000,3)+' mm/s'],['Re',nf(1000*v*p.d*1e-6/(p.mu*1e-3),4)]]},note:p=>{const v=9.81*Math.pow(p.d*1e-6,2)*(p.rs-1000)/(18*p.mu*1e-3);return 1000*v*p.d*1e-6/(p.mu*1e-3)<1?'Re < 1: Stokes vale.':'Re > 1: Stokes ya no vale, hay que usar la correlación intermedia.'}}],
 ['cmat','Segunda ley de Fick: cementación',{q:'Mueve el tiempo: la profundidad alcanzada crece con √t, así que el doble de profundidad cuesta 4 veces el tiempo.',x:'x',ps:[P_('x','Profundidad',0,3,0.02,0.5,'mm',2),P_('t','Tiempo',0.5,20,0.5,4,'h',1),P_('D','D',0.5,5,0.1,1.5,'×10⁻¹¹ m²/s',1)],yr:[0,1.2],yl:'% C',s:[{f:p=>0.2+(1.0-0.2)*(1-erfA(p.x*1e-3/(2*Math.sqrt(p.D*1e-11*p.t*3600))))},{n:'el doble de tiempo',f:p=>0.2+(0.8)*(1-erfA(p.x*1e-3/(2*Math.sqrt(p.D*1e-11*p.t*7200)))),c:CL.hot,dash:'5 4',nomk:true}],out:p=>[['C(x)',nf(0.2+0.8*(1-erfA(p.x*1e-3/(2*Math.sqrt(p.D*1e-11*p.t*3600)))),3)+' % C']],note:()=>'Superficie a 1,0 % C y acero inicial con 0,2 % C.'}],
 ['dmec','Fórmula de la flexión',{q:'Sube la altura de la viga: el esfuerzo cae como 1/h², mucho más rápido que al ensanchar.',x:'h',ps:[P_('h','Alto h',50,300,5,150,'mm',0),P_('b','Ancho b',30,200,5,80,'mm',0),P_('M','Momento M',1,50,1,15,'kN·m',0)],yr:[0,400],yl:'σ máx (MPa)',s:[{f:p=>6*p.M*1e6/(p.b*p.h*p.h)},{n:'admisible',f:()=>165,c:CL.red,dash:'4 4',nomk:true}],out:p=>[['σ = 6M/(b·h²)',nf(6*p.M*1e6/(p.b*p.h*p.h),1)+' MPa']]}]
];
VIS2.forEach(([t,hp,cfg])=>{const c=findCardT(t,hp);if(c&&c.sim===undefined){SIMS.push([t,hp,cfg]);c.sim=SIMS.length-1}});

/* ---------- animaciones ---------- */
function useTick(on,ms=50){const [k,setK]=useState(0);useEffect(()=>{if(!on)return;const id=setInterval(()=>setK(x=>x+1),ms);return ()=>clearInterval(id)},[on,ms]);return k}
const SimR=({n,v,min,max,st,u,d,set})=><label className="simr"><span>{n}</span><input type="range" min={min} max={max} step={st} value={v} onChange={e=>set(+e.target.value)}/><b>{nf(v,d??0)}{u?' '+u:''}</b></label>;
function AnTanque(){const VM=1000;const [Qe,setQe]=useState(40),[Qs,setQs]=useState(15),[V,setV]=useState(300),[t,setT]=useState(0),[on,setOn]=useState(false);
  const k=useTick(on,100);useEffect(()=>{if(!on)return;setV(v=>{const n=v+(Qe-Qs)*0.5;if(n>=VM||n<=0)setOn(false);return Math.max(0,Math.min(VM,n))});setT(x=>x+0.5)},[k]);
  const lv=V/VM,net=Qe-Qs,msg=net>0?`Se llena en ${nf((VM-V)/net,1)} min`:net<0?`Se vacía en ${nf(V/(-net),1)} min`:'Nivel constante: estado estacionario';
  return <div className="sim"><div className="simh">▶ Animación: llenar y vaciar</div>
   <p className="simq">Ajusta los caudales y pulsa play. El volumen cambia según entra − sale; si son iguales, el nivel queda quieto.</p>
   <svg viewBox="0 0 320 190" className="dg" role="img" aria-label="Estanque animado">
    <rect x="110" y="30" width="100" height="140" rx="6" fill="none" stroke={CL.ink} strokeWidth="3"/>
    <rect x="112" y={168-136*lv} width="96" height={136*lv} fill="color-mix(in srgb, #4f8cff 45%, transparent)" style={{transition:'all .1s linear'}}/>
    <path d={`M30 40H120`} stroke={CL.bl} strokeWidth={2+Qe/8} className={on&&Qe>0?'flowd':''} strokeDasharray="8 6" fill="none"/>{Tx(60,30,`${Qe} L/min`,CL.bl,'middle',11)}
    <path d={`M200 160H295`} stroke={CL.hot} strokeWidth={2+Qs/8} className={on&&Qs>0&&V>0?'flowd':''} strokeDasharray="8 6" fill="none"/>{Tx(258,150,`${Qs} L/min`,CL.hot,'middle',11)}
    {Tx(160,186,`V = ${nf(V,0)} L de ${VM} L`,CL.ink,'middle',12)}{Tx(160,20,`t = ${nf(t,1)} min`,CL.mu,'middle',11)}
   </svg>
   <div className="simo"><div><small>Caudal neto</small><b>{net>0?'+':''}{net} L/min</b></div><div><small>Pronóstico</small><b>{msg}</b></div></div>
   <SimR n="Entra" v={Qe} min={0} max={60} st={1} u="L/min" set={setQe}/><SimR n="Sale" v={Qs} min={0} max={60} st={1} u="L/min" set={setQs}/>
   <div className="simbt"><button className="btn" onClick={()=>setOn(o=>!o)}>{on?'Pausa':'▶ Play'}</button><button className="btn ghost" onClick={()=>{setOn(false);setV(300);setT(0)}}>Reiniciar</button></div></div>}
function AnManometro(){const FL=[['Mercurio',13600],['Agua',1000],['Aceite',850]];const [dP,setDP]=useState(5),[fi,setFi]=useState(0),[proc,setProc]=useState(0);
  const rm=FL[fi][1],rf=proc?1000:1.2;const ok=rm>rf;const h=ok?dP*1000/((rm-rf)*9.81):0;const hc=h*100;const sc=Math.min(60,hc*(fi===0?6:0.6))/2;
  return <div className="sim"><div className="simh">▶ Interactivo: manómetro en U</div>
   <p className="simq">La rama conectada a la presión mayor empuja el líquido hacia abajo; la diferencia de alturas h mide la diferencia de presiones.</p>
   <svg viewBox="0 0 320 200" className="dg" role="img" aria-label="Manómetro en U">
    <path d="M110 20V150A30 30 0 0 0 170 150V20" fill="none" stroke={CL.ink} strokeWidth="18" strokeLinecap="round" opacity=".25"/>
    <path d={`M110 ${95+sc}V150A30 30 0 0 0 170 150V${95-sc}`} fill="none" stroke={fi===0?'#b8c2cc':fi===1?'#4f8cff':'#ffd166'} strokeWidth="14" style={{transition:'d .4s'}}/>
    {Ar('M110 8V24','hot')}{Tx(84,16,'P₁ (mayor)',CL.hot,'end',11)}{Ar('M170 8V24','bl')}{Tx(196,16,'P₂',CL.bl,'start',11)}
    {Ln(`M90 ${95+sc}H190`,CL.mu,1,'3 3')}{Ln(`M90 ${95-sc}H190`,CL.mu,1,'3 3')}
    <path d={`M205 ${95-sc}V${95+sc}`} stroke={CL.ok} strokeWidth="2"/>{Tx(212,99,`h = ${nf(hc,hc<10?2:1)} cm`,CL.ok,'start',12)}
    {Tx(160,196,'P₁ − P₂ = (ρₘ − ρ)·g·h',CL.ink,'middle',12)}</svg>
   <div className="chips">{FL.map((f,i)=><button key={i} className={'chip'+(fi===i?' on':'')} onClick={()=>setFi(i)}>{f[0]}</button>)}</div>
   <div className="chips"><button className={'chip'+(!proc?' on':'')} onClick={()=>setProc(0)}>Mide aire</button><button className={'chip'+(proc?' on':'')} onClick={()=>setProc(1)}>Mide agua</button></div>
   <SimR n="P₁ − P₂" v={dP} min={0} max={20} st={0.5} u="kPa" d={1} set={setDP}/>
   <p className="simn">{ok?`ρₘ − ρ = ${nf(rm-rf,1)} kg/m³. ${fi===0?'El mercurio es tan denso que da columnas cortas: sirve para presiones grandes.':'Un líquido liviano da columnas largas: más sensible, para presiones chicas.'}`:'El líquido manométrico debe ser más denso que el fluido medido y no mezclarse con él: así no sirve.'}</p></div>}
function AnMcCabe(){const [a,setA]=useState(2.5),[xD,setXD]=useState(0.95),[xB,setXB]=useState(0.05),[f,setF]=useState(1.5),[n,setN]=useState(99);const xF=0.5;
  const Rm=Math.max(0.05,(xD/xF-a*(1-xD)/(1-xF))/(a-1)),R=f*Rm,yI=R/(R+1)*xF+xD/(R+1);
  const eqx=y=>y/(a-(a-1)*y),op=x=>x>=xF?R/(R+1)*x+xD/(R+1):xB+(yI-xB)/(xF-xB)*(x-xB);
  const st=[];let x=xD,y=xD,feed=0;for(let i=0;i<40&&x>xB;i++){const x2=eqx(y);st.push([x,y,x2]);if(!feed&&x2<xF)feed=i+1;x=x2;y=op(x2)}
  useEffect(()=>{setN(0)},[a,xD,xB,f]);const k=useTick(n<st.length,350);useEffect(()=>{if(n<st.length)setN(m=>m+1)},[k]);
  const S=180,o=[60,190],P=(x,y)=>(o[0]+x*S).toFixed(1)+' '+(o[1]-y*S).toFixed(1);
  let eq='';for(let i=0;i<=40;i++){const xx=i/40;eq+=(i?'L':'M')+P(xx,a*xx/(1+(a-1)*xx))}
  let path='';st.slice(0,n).forEach(([x0,y0,x1],i)=>{path+=`M${P(x0,y0)}L${P(x1,y0)}L${P(x1,op(x1))}`});
  return <div className="sim"><div className="simh">▶ Animación: McCabe-Thiele</div>
   <p className="simq">Cada escalón es una etapa ideal: horizontal hasta el equilibrio y vertical hasta la recta de operación. Baja R hacia el mínimo y mira cómo se multiplican las etapas.</p>
   <svg viewBox="0 0 320 210" className="dg" role="img" aria-label="Diagrama de McCabe-Thiele animado">
    {Ln(`M${P(0,0)}L${P(1,0)}L${P(1,1)}`,CL.mu,1)}{Ln(`M${P(0,0)}L${P(0,1)}`,CL.mu,1)}{Ln(`M${P(0,0)}L${P(1,1)}`,CL.mu,1,'3 4')}
    <path d={eq} fill="none" stroke={CL.ok} strokeWidth="2.5"/>
    {Ln(`M${P(xD,xD)}L${P(xF,yI)}`,CL.bl,2)}{Ln(`M${P(xF,yI)}L${P(xB,xB)}`,CL.hot,2)}{Ln(`M${P(xF,xF)}L${P(xF,yI)}`,CL.mu,1.5,'4 3')}
    <path d={path} fill="none" stroke={CL.yl} strokeWidth="2"/>
    {Tx(o[0]+S/2,o[1]+16,'x (líquido)',CL.mu,'middle',10)}{Tx(o[0]-6,o[1]-S-4,'y',CL.mu,'end',10)}
    {Tx(250,40,'equilibrio',CL.ok,'start',10)}{Tx(250,54,'rectificación',CL.bl,'start',10)}{Tx(250,68,'agotamiento',CL.hot,'start',10)}{Tx(250,82,'línea q',CL.mu,'start',10)}
   </svg>
   <div className="simo"><div><small>R mínimo</small><b>{nf(Rm,2)}</b></div><div><small>R usado</small><b>{nf(R,2)}</b></div><div><small>Etapas</small><b>{st.length>=40?'≥ 40':st.length}</b></div><div><small>Alimentación</small><b>etapa {feed||'—'}</b></div></div>
   <SimR n="α" v={a} min={1.5} max={6} st={0.1} d={1} set={setA}/><SimR n="xD (destilado)" v={xD} min={0.8} max={0.99} st={0.01} d={2} set={setXD}/><SimR n="xB (fondo)" v={xB} min={0.01} max={0.2} st={0.01} d={2} set={setXB}/><SimR n="R ÷ R mínimo" v={f} min={1.05} max={4} st={0.05} d={2} set={setF}/>
   <p className="simn">Alimentación líquido saturado con x_F = 0,5 (línea q vertical).</p></div>}
function AnDifusion(){const N=70;const mk=()=>Array.from({length:N},(_,i)=>({x:10+Math.random()*130,y:10+Math.random()*140}));const [ps,setPs]=useState(mk),[T,setT]=useState(1),[on,setOn]=useState(true),[poro,setPoro]=useState(3);
  const k=useTick(on,60);useEffect(()=>{if(!on)return;setPs(a=>a.map(p=>{let x=p.x+(Math.random()-0.5)*6*T,y=p.y+(Math.random()-0.5)*6*T;y=Math.max(5,Math.min(155,y));x=Math.max(5,Math.min(295,x));
    const holes=[...Array(poro)].map((_,i)=>(i+0.5)*160/poro),pass=holes.some(h=>Math.abs(y-h)<8);if((p.x<150)!==(x<150)&&!pass)x=p.x;return {x,y}}))},[k]);
  const L=ps.filter(p=>p.x<150).length,R=N-L;
  return <div className="sim"><div className="simh">▶ Animación: difusión</div>
   <p className="simq">Cada molécula se mueve al azar. Nadie la empuja hacia la derecha, pero como a la izquierda hay más, pasan más de izquierda a derecha: eso es la ley de Fick.</p>
   <svg viewBox="0 0 320 175" className="dg" role="img" aria-label="Moléculas difundiendo a través de una membrana">
    <rect x="2" y="2" width="296" height="158" rx="8" fill="none" stroke={CL.mu}/>
    {[...Array(poro+1)].map((_,i)=>{const y0=i===0?2:(i-0.5)*160/poro+8,y1=i===poro?160:(i+0.5)*160/poro-8;return <line key={i} x1="150" y1={y0} x2="150" y2={y1} stroke={CL.ink} strokeWidth="4"/>})}
    {ps.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r="3.2" fill={CL.pk}/>)}
    {Tx(75,172,`izquierda: ${L}`,CL.ink,'middle',11)}{Tx(225,172,`derecha: ${R}`,CL.ink,'middle',11)}</svg>
   <SimR n="Temperatura (agitación)" v={T} min={0.3} max={2.5} st={0.1} d={1} set={setT}/><SimR n="Poros en la membrana" v={poro} min={1} max={8} st={1} set={setPoro}/>
   <div className="simbt"><button className="btn" onClick={()=>setOn(o=>!o)}>{on?'Pausa':'▶ Play'}</button><button className="btn ghost" onClick={()=>setPs(mk())}>Reiniciar</button></div>
   <p className="simn">Más temperatura = mayor D; más poros = más área. Cuando ambos lados se igualan, el flujo neto se detiene aunque las moléculas sigan moviéndose.</p></div>}
const ANIMS={tanque:AnTanque,manometro:AnManometro,mccabe:AnMcCabe,difusion:AnDifusion};
const AnimBox=({c})=>{const A=c&&c.anim&&ANIMS[c.anim];return A?<A/>:null};
[['fing','Acumulación = entra − sale','tanque'],['cp','Balance con acumulación','tanque'],['mf','Manómetros','manometro'],['tm','McCabe-Thiele','mccabe'],['tm','Primera ley de Fick','difusion'],['cmat','Mecanismos de difusión','difusion']].forEach(([t,hp,a])=>{const c=findCardT(t,hp);if(c&&!c.anim)c.anim=a});
