/* ---- diagramas que calzan con el tema de cada tarjeta ---- */
const fcl=(lid,h)=>{const L=LESSONS.find(l=>l.id===lid);return L&&(L.teach||[]).find(c=>c.h===h)};
DG.reactors=()=><Svg h={170} label="Reactores ideales">
   {Tank(18,40,70,74,.75)}{Stir(53,26,90)}{Tx(53,136,'Batch')}{Tx(53,152,'sin flujo',CL.mu,'middle',11)}
   {Tank(128,40,70,74,.75)}{Stir(163,26,90)}{Ar('M104 50H126','bl')}{Ar('M200 104H222','bl')}{Tx(163,136,'CSTR')}{Tx(163,152,'mezcla perfecta',CL.mu,'middle',11)}
   <defs><linearGradient id="pfrg2" x1="0" x2="1"><stop offset="0" stopColor={CL.bl} stopOpacity=".7"/><stop offset="1" stopColor={CL.bl} stopOpacity=".1"/></linearGradient></defs>
   {Ar('M228 78H240','bl')}<rect x="242" y="64" width="62" height="28" rx="12" fill="url(#pfrg2)" stroke={CL.ink} strokeWidth="2"/>{Ar('M304 78H316','bl')}{Tx(273,136,'PFR')}{Tx(273,152,'C baja a lo largo',CL.mu,'middle',11)}</Svg>;
DG.stoich=()=><Svg h={170} label="Velocidades y estequiometría">
   {Tx(160,26,'A + 2B → 3C',CL.ink,'middle',15)}
   {Bx(16,48,88,46,'',CL.red)}{Tx(60,67,'A se consume',CL.red,'middle',11)}{Tx(60,84,'−r_A = r',CL.ink,'middle',12)}
   {Bx(116,48,88,46,'',CL.hot)}{Tx(160,67,'B se consume',CL.hot,'middle',11)}{Tx(160,84,'−r_B = 2r',CL.ink,'middle',12)}
   {Bx(216,48,88,46,'',CL.ok)}{Tx(260,67,'C se forma',CL.ok,'middle',11)}{Tx(260,84,'r_C = 3r',CL.ink,'middle',12)}
   {Tx(160,122,'r_A/(−1) = r_B/(−2) = r_C/3 = r',CL.yl,'middle',12)}
   {Tx(160,146,'basta medir una especie: las demás salen',CL.mu,'middle',11)}{Tx(160,160,'de los coeficientes ν (negativos si se consumen)',CL.mu,'middle',11)}</Svg>;
DG.cvalve=()=><Svg h={176} label="Válvula de control">
   {Ln('M10 132H118',CL.ink,3)}{Ln('M202 132H310',CL.ink,3)}{Ar('M20 120H70','bl')}{Tx(44,112,'caudal',CL.bl,'middle',11)}
   <path d="M118 112L160 132L118 152Z M202 112L160 132L202 152Z" fill={CL.f} stroke={CL.ink} strokeWidth="2.5" strokeLinejoin="round"/>
   {Ln('M160 132V74',CL.ink,2.5)}<path d="M124 74H196A36 22 0 0 0 124 74Z" fill={CL.f2} stroke={CL.ink} strokeWidth="2.5"/>
   {Tx(160,66,'actuador',CL.ink,'middle',10)}{Ar('M286 40H214','yl')}{Tx(300,34,'señal 4–20 mA',CL.yl,'end',11)}{Tx(300,56,'del controlador',CL.mu,'end',10)}
   {Tx(160,172,'apertura x (0 a 1) → f(x) → caudal = f(x)·Q_máx',CL.mu,'middle',11)}</Svg>;
DG.ctrlpl=()=><Svg h={176} label="Medición y control de nivel y presión">
   {Tank(110,36,96,110,.55)}{Ar('M60 50H108','bl')}{Tx(56,44,'entrada',CL.bl,'end',11)}
   {Ln('M206 132H240',CL.ink,3)}<path d="M240 122L256 132L240 142Z M272 122L256 132L272 142Z" fill={CL.f} stroke={CL.ink} strokeWidth="2"/>{Ar('M272 132H312','bl')}
   <circle cx="232" cy="88" r="15" fill={CL.f} stroke={CL.cold} strokeWidth="2"/>{Tx(232,92,'LT',CL.cold,'middle',11)}{Ln('M206 88H217',CL.cold,2,'3 3')}
   <circle cx="282" cy="88" r="15" fill={CL.f} stroke={CL.yl} strokeWidth="2"/>{Tx(282,92,'LC',CL.yl,'middle',11)}{Ln('M247 88H267',CL.cold,2,'3 3')}{Ar('M282 103V120','yl',2,'3 3')}
   <circle cx="158" cy="18" r="13" fill={CL.f} stroke={CL.hot} strokeWidth="2"/>{Tx(158,22,'PT',CL.hot,'middle',10)}{Ln('M158 31V36',CL.hot,2)}{Tx(178,22,'presión del gas',CL.hot,'start',10)}
   {Tx(158,166,'LT mide el nivel, LC mueve la válvula de salida',CL.mu,'middle',11)}</Svg>;
DG.hazop=()=><Svg h={176} label="Nodo HAZOP">
   {Bx(10,30,70,40,'Estanque')}{Ln('M80 50H230',CL.ink,3)}{Bx(232,30,78,40,'Reactor')}
   <rect x="100" y="38" width="110" height="24" rx="6" fill="none" stroke={CL.yl} strokeWidth="2" strokeDasharray="5 4"/>{Tx(155,32,'nodo: línea de alimentación',CL.yl,'middle',10)}
   {[['NO','no hay flujo'],['MÁS','flujo excesivo'],['MENOS','flujo bajo'],['INVERSO','flujo devuelto']].map(([g,t],i)=><g key={i}>{Bx(12+i*76,88,70,24,g,CL.red,CL.f,11)}{Tx(47+i*76,128,t,CL.mu,'middle',10)}</g>)}
   {Tx(160,152,'palabra guía + variable = desviación',CL.ink,'middle',12)}{Tx(160,168,'→ causas, consecuencias, salvaguardas y acciones',CL.mu,'middle',11)}</Svg>;
DG.trencat=()=><Svg h={150} label="Categorías de tratamiento de aguas">
   {[['Preliminar','rejas, desarenador',CL.mu],['Primario','sedimentación',CL.cold],['Secundario','biológico (DBO)',CL.ok],['Terciario','nutrientes, desinfección',CL.bl]].map(([n,t,c],i)=><g key={i}>{Bx(6+i*79,40,70,40,n,c,CL.f,11)}{Tx(41+i*79,98,t.split(', ')[0],CL.mu,'middle',10)}{t.includes(', ')&&Tx(41+i*79,112,t.split(', ')[1],CL.mu,'middle',10)}{i<3&&Ar(`M${76+i*79} 60H${84+i*79}`)}</g>)}
   {Tx(160,26,'agua cruda →',CL.ink,'middle',11)}{Tx(160,138,'cada etapa saca algo más fino que la anterior',CL.mu,'middle',11)}</Svg>;
DG.sxstage=()=><Svg h={170} label="Extracción en contracorriente por etapas">
   {['Etapa 1','Etapa 2','Etapa N'].map((n,i)=><g key={i}>{Bx(34+i*90,56,60,44,n,CL.ink,CL.f,11)}</g>)}{Tx(199,82,'…',CL.mu,'middle',14)}
   {Ar('M4 68H32','hot')}{Ar('M94 68H122','hot')}{Ar('M184 68H212','hot')}{Ar('M274 68H316','hot')}{Tx(10,60,'F',CL.hot,'start',12)}{Tx(316,52,'refinado X_N',CL.hot,'end',10)}
   {Ar('M316 90H276','bl')}{Ar('M212 90H186','bl')}{Ar('M122 90H96','bl')}{Ar('M32 90H4','bl')}{Tx(316,112,'solvente S',CL.bl,'end',10)}{Tx(4,112,'extracto Y₁',CL.bl,'start',10)}
   {Tx(160,138,'X = soluto/diluyente,  Y = soluto/solvente',CL.yl,'middle',11)}{Tx(160,156,'operación: F·(X₀ − X_N) = S·(Y₁ − Y_N+1)',CL.mu,'middle',10)}</Svg>;
DG.pidresp=()=>{const X=t=>40+t*26,Y=v=>150-v*100;const p=(f)=>Array.from({length:61},(_,i)=>{const t=i/6;return [X(t),Y(f(t))]});
  return <Svg label="Respuesta P, PI y PID">{Ax('tiempo','y')}{Ln(`M40 ${Y(1)}H300`,CL.mu,1.5,'5 4')}{Tx(298,Y(1)-5,'set point',CL.mu,'end',10)}
   {Pl(p(t=>0.75*(1-Math.exp(-t*0.9)*Math.cos(1.2*t))),CL.hot,2.5)}{Pl(p(t=>1-Math.exp(-0.45*t)*(Math.cos(1.1*t)+0.4*Math.sin(1.1*t))),CL.bl,2.5)}{Pl(p(t=>1-Math.exp(-0.9*t)*(Math.cos(1.3*t)+0.7*Math.sin(1.3*t))),CL.ok,2.5)}
   {Tx(298,Y(0.75)+14,'P: queda offset',CL.hot,'end',11)}{Tx(200,Y(1.22),'PI: sin offset, oscila',CL.bl,'middle',11)}{Tx(110,Y(0.45),'PID: más rápido',CL.ok,'start',11)}</Svg>};
[['ctrl4','Característica de la válvula','cvalve'],['ctrl3','Presión y nivel','ctrlpl'],['prev2','Método AFO (HAZOP)','hazop'],['amb2','Lodos activados','wwtp'],['amb1','Cuatro categorías','trencat'],['reac1','Estequiometría de velocidades','stoich'],['opu3','Extracción por etapas con fases inmiscibles','sxstage'],['ctrl5','P, PI y PID','pidresp']].forEach(([l,h,d])=>{const c=fcl(l,h);if(c)c.d=d;else VIS_MISS.push('dg2 '+l+' '+h)});
[['tm0','¿Qué es?'],['mf0','Presión']].forEach(([l,h])=>{const c=fcl(l,h);if(c)delete c.d});
DG.reactE=()=><Svg h={150} label="Reactor y coordenada de reacción">
   {Bx(110,40,100,64,'Reactor')}{Ar('M14 72H108','bl')}{Tx(18,64,'N₂ + 3H₂',CL.bl,'start',12)}{Ar('M212 72H306','ok')}{Tx(306,64,'NH₃ + resto',CL.ok,'end',11)}
   {Tx(160,94,'coordenada ε',CL.yl,'middle',11)}{Tx(160,134,'nᵢ = nᵢ₀ + νᵢ·ε',CL.yl,'middle',13)}</Svg>;
{const c=fcl('tq5','Coordenada de reacción');if(c)c.d='reactE'}
