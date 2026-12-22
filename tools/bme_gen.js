const BMEG=[
 ()=>{const P=rnd(800,2000,100),xK=0.82,xN=0.13,w=pick([0.2,0.22,0.24,0.26,0.28]),s=pick([0.35,0.4,0.45,0.5,0.55]);const S=P*xN/w,ww=(1-w)/(1+s),water=S*ww,Ks=water*s,C=P*xK-Ks,rem=water-P*(1-xK-xN);
  return {st:`Una solución acuosa de KCl y NaCl entra a un cristalizador; ahí cristaliza solo el KCl y sale solución saturada (${nf(s*100,0)} kg de KCl por 100 kg de agua). Esa única salida va a una centrífuga: el líquido (con ${nf(w*100,0)} % de NaCl) se purga, y la torta (todos los cristales más solución retenida) pasa a un secador. El producto es ${P} kg/día con 82 % KCl, 13 % NaCl y el resto agua.`,steps:[
   SQ('¿Qué equipos y en qué orden?',['Cristalizador → centrífuga → secador','Centrífuga → cristalizador → secador','Secador → cristalizador → centrífuga','Cristalizador → secador → centrífuga'],'Sigue el texto: cada "va a" es una flecha.'),
   SQ('¿Qué composición tiene la solución retenida en la torta?',['La misma que el líquido purgado de la centrífuga','La de la alimentación','Agua pura','La del producto'],'La separación sólido-líquido no cambia la composición de la solución.'),
   SN('¿Cuánta solución retenida llega al secador?',S,[P*xN,S*w,P*xN*(1-w)],'kg/día',1,'Todo el NaCl del producto viene de la solución retenida: S = 0,13·P / x_NaCl.'),
   SN('¿Cuántos kg de cristales de KCl?',C,[P*xK,P*xK+Ks,Ks],'kg/día',1,'En la solución: agua = S·(1 − x_NaCl)/(1 + s) y KCl disuelto = s·agua. Cristales = KCl del producto − KCl disuelto.'),
   SN('¿Cuánta agua elimina el secador?',rem,[water,P*(1-xK-xN),rem+Ks],'kg/día',1,'Agua de la solución retenida menos el agua que queda en el producto.')]}},
 ()=>{const F=rnd(1000,5000,500),xF=pick([0.05,0.08,0.1,0.12]),xP=pick([0.3,0.4,0.5]),k=pick([1,2,3,4]);const P=F*xF/xP,W=F-P,R=k*P;
  return {st:`${F} kg/h de una solución con ${nf(xF*100,0)} % de soluto se mezclan con un reciclo y van a un evaporador. La solución concentrada (${nf(xP*100,0)} % de soluto) pasa a un divisor: una parte es el producto y la otra es el reciclo, ${k} kg de reciclo por cada kg de producto.`,steps:[
   SQ('¿Por dónde conviene partir?',['Por el sistema global, que no ve el reciclo','Por el divisor','Por el mezclador','Por el evaporador'],'El global tiene GL = 0: entra F, sale agua y producto.'),
   SN('¿Flujo de producto?',P,[F*xP/xF,F-P*2,P*k],'kg/h',1,'Balance global de soluto: F·x_F = P·x_P.'),
   SN('¿Agua evaporada?',W,[F,P,W/2],'kg/h',1,'Balance global total: W = F − P.'),
   SN('¿Flujo de reciclo?',R,[R/k/k,P+R,F*k],'kg/h',1,'R = k·P.'),
   SQ('¿Qué composición tiene el reciclo?',['La misma que el producto','La de la alimentación','Agua pura','Intermedia'],'Un divisor no cambia la composición.')]}},
 ()=>{const ra=pick([0.5,0.4,0.6]),rb=pick([1.5,1.2,2]),pf=pick([70,75,80,85]);
  return {st:`Una suspensión entra a un sedimentador: la torta va a una prensa y el líquido a un cristalizador. De la prensa sale otra solución, que también va al cristalizador, y una mezcla húmeda que va a un secador donde se elimina toda el agua, incluida la de hidratación. Del cristalizador salen ${nf(ra,1)} kg de cristales por cada ${nf(rb,1)} kg de solución, y van a un filtro donde el ${pf} % de la solución sale como filtrado; la torta del filtro se purga.`,steps:[
   SN('¿Cuántas corrientes entran al cristalizador?',2,[1,3,4],'',0,'El líquido del sedimentador y la solución de la prensa.'),
   SN('¿Razón solución/cristales a la salida del cristalizador?',rb/ra,[ra/rb,rb,ra+rb],'',2,'Por cada kg de cristales hay rb/ra kg de solución.'),
   SN('¿Qué fracción de la solución que entra al filtro termina en la purga?',(100-pf)/100,[pf/100,1,0],'',2,'La que no sale como filtrado queda retenida en la torta.'),
   SQ('¿Qué contiene el producto del secador?',['Las sales sin nada de agua (anhidras)','Las sales hidratadas','Una solución','Agua y aire'],'"Toda el agua, incluida la de hidratación".'),
   SQ('Si te dan la composición del producto seco, ¿qué equipo resuelves primero?',['El secador o el global','El filtro','El cristalizador','El sedimentador'],'Ahí el producto está completamente especificado.')]}}
];
GX.bme=(GX.bme||[]).concat(BMEG);
const CADT=[[32,0],[64,0.34],[96,0.68],[128,1.02],[160,1.36],[192,1.7],[224,2.04],[272,2.38],[320,2.72]],TSIMT=[[0.1,0],[0.3,35],[0.5,70],[0.7,105],[0.9,140],[1.2,175],[1.5,210],[1.8,245],[2.1,280],[2.4,315],[2.7,350]];
const r2=x=>Math.round(x*100+1e-9)/100;
GX.prev=(GX.prev||[]).concat([()=>{const W=[rnd(80,600,10),rnd(80,600,10),rnd(80,600,10)],D=[rnd(0,90,5),rnd(0,90,5),rnd(0,90,5)];const FV=[[0.25,0.5,1,1.5,2.5],[0.25,0.5,1,1.5,2.5],[0.25,0.5,1,1.5,2.5]].map(a=>R()<0.5?0:pick(a));
  const ts=D.map((d,i)=>r2(d*100/W[i])),tsp=Math.round((ts[0]+ts[1]+ts[2])/3+1e-9),fi=FV.map((f,i)=>r2(f*100/W[i])),fp=r2((fi[0]+fi[1]+fi[2])/3),tsim=(TSIMT.find(([m])=>fp<=m)||[0,385])[1],tst=tsp+tsim,cad=(CADT.find(([m])=>tst<=m)||[0,3.06])[1];
  const nm={0.25:'una invalidez de 20 %',0.5:'una invalidez de 30 %',1:'una invalidez de 50 %',1.5:'una invalidez de 75 %',2.5:'una muerte'};
  return {st:`Una empresa tuvo en sus tres últimos periodos anuales: ${W.map((w,i)=>`periodo ${i+1}: ${w} trabajadores promedio, ${D[i]} días perdidos${FV[i]?' y '+nm[FV[i]]:''}`).join('; ')}. Calcula su cotización adicional diferenciada.`,steps:[
   SN('¿Tasa promedio por incapacidad temporal (entera)?',tsp,[tsp+2,tsp+5,tsp+9],'',0,`Tasas por periodo: ${ts.map(x=>nf(x,2)).join('; ')}. Se promedian y se redondea a entero.`),
   SN('¿Factor promedio de invalideces y muertes?',fp,[r2(fp+0.1),r2(fp+0.25),r2(fp*2+0.4)],'',2,`Por periodo: factor × 100 / trabajadores = ${fi.map(x=>nf(x,2)).join('; ')}. Promedio de los tres.`),
   SN('¿Tasa por invalideces y muertes (tabla)?',tsim,[tsim+35,tsim+70,tsim+105],'',0,'Se lee en la tabla: 0,11–0,30 → 35; 0,31–0,50 → 70; 0,51–0,70 → 105…'),
   SN('¿Cotización adicional?',cad,[r2(cad+0.34),r2(cad+0.68),r2(cad+1.02)],'%',2,`Tasa total = ${tsp} + ${tsim} = ${tst}. Tramos: 0–32 → 0; 33–64 → 0,34; 65–96 → 0,68; 97–128 → 1,02…`),
   SN('¿Cotización total que paga la empresa?',r2(0.93+cad),[cad,r2(0.9+cad),r2(0.93+cad+0.34)],'%',2,'Básica 0,93 % más la adicional.')]}}]);
const fSJ=(e,D,Re)=>0.25/Math.pow(Math.log10(e/(3.7*D)+5.74/Math.pow(Re,0.9)),2);
GX.mf=(GX.mf||[]).concat([
 ()=>{const Dn=pick([['1"',0.0266],['1½"',0.0409],['2"',0.0525]]),D=Dn[1],mat=pick([['acero comercial',0.045e-3],['hierro galvanizado',0.15e-3],['hierro fundido',0.26e-3]]),Ql=rnd(120,240,10),L=rnd(80,160,10)+50,rho=997,mu=0.891e-3;
  const Q=Ql/60000,V=Q/(Math.PI*D*D/4),Re=rho*V*D/mu,f=fSJ(mat[1],D,Re),H=f*L/D*V*V/19.62;const A=Math.round(H*1.2+20+Ql*Ql*0.0008),B=Math.round(H*0.6);
  return {st:`Un circuito cerrado de enfriamiento con agua a 25 °C (ρ = 997 kg/m³, μ = 0,891·10⁻³ Pa·s) tiene ${L} m de longitud total, contando las longitudes equivalentes del intercambiador y del chiller. Se eligió cañería de ${Dn[0]} (D = ${nf(D,4)} m) de ${mat[0]} (ε = ${nf(mat[1]*1000,3)} mm) y se requieren ${Ql} L/min.`,steps:[
   SQ('¿Qué términos quedan en el balance de energía del circuito?',['Solo la pérdida por fricción','Δz y la fricción','ΔP y Δz','La energía cinética'],'Al volver al mismo punto, ΔP = ΔV = Δz = 0.'),
   SN('¿Velocidad en la cañería?',V,[V*2,V/2,Q/D],'m/s',2,'V = Q/(πD²/4).'),
   SN('¿Número de Reynolds?',Re,[Re/10,Re*2,rho*V/mu],'',0,'Re = ρVD/μ.'),
   SN('¿Factor de fricción (Swamee-Jain)?',f,[f*2,64/Re,f/2],'',4,'f = 0,25/[log(ε/3,7D + 5,74/Re^0,9)]².'),
   SN('¿Altura que debe entregar la bomba?',H,[H/2,H*2,f*L/D*V],'m',1,'H = f·(L/D)·V²/(2g).'),
   SQ(`Una bomba con curva H = ${A} − 0,0008·Q² (Q en L/min), ¿sirve?`,A-0.0008*Ql*Ql>=H?['Sí: en ese caudal entrega más que lo requerido','No: entrega menos','Solo si se duplica el diámetro','No se puede saber']:['No: entrega menos que lo requerido','Sí: entrega más','Siempre sirve','No se puede saber'],`En ${Ql} L/min entrega ${nf(A-0.0008*Ql*Ql,1)} m y se requieren ${nf(H,1)} m.`)]}},
 ()=>{const T=pick([[30,4.25,995.6],[40,7.38,992.2],[50,12.35,988.0],[60,19.94,983.2]]),Pa=rnd(720,760,10),z=pick([-1.5,-1,0.5,1,2]),k=pick([0.0001,0.00015,0.0002]);const P=Pa*133.322,g=9.81,rho=T[2];
  const A0=P/(rho*g)+z-T[1]*1000/(rho*g),a=0.0002,c=2;const Qm=Math.sqrt((A0-c)/(a+k));
  return {st:`Una bomba succiona agua a ${T[0]} °C (ρ = ${nf(rho,1)} kg/m³, P_sat = ${nf(T[1],2)} kPa) desde un estanque abierto cuyo nivel está ${z>=0?nf(z,1)+' m sobre':nf(-z,1)+' m bajo'} la bomba. La presión atmosférica es ${Pa} mmHg. La pérdida en la succión es h_L = ${k}·Q² (m, con Q en L/min) y el NPSH requerido es 0,0002·Q² + 2.`,steps:[
   SN('¿Presión atmosférica en metros de agua?',P/(rho*g),[Pa/1000,P/(1000),Pa*13.6/rho],'m',2,'Patm/(ρg), con Patm en Pa.'),
   SN('¿NPSH disponible con caudal casi cero?',A0,[A0+T[1]*1000/(rho*g)*2,P/(rho*g),A0-z*2],'m',2,'NPSH_D = Patm/ρg + z − Psat/ρg (sin pérdidas).'),
   SN('¿Caudal máximo sin cavitación?',Qm,[Qm*1.4,Qm*0.6,Math.sqrt(A0/a)],'L/min',0,'Iguala: A₀ − k·Q² = 0,0002·Q² + 2 → Q = √[(A₀ − 2)/(k + 0,0002)].'),
   SQ('Si el agua se calienta 10 °C más, el caudal máximo:',['Baja','Sube','No cambia','Se duplica'],'Sube la presión de vapor y baja el NPSH disponible.')]}}
]);
GX.amb=(GX.amb||[]).concat([()=>{const Q=pick([0.01,0.02,0.05,0.1]),C0=rnd(500,2000,100),C=pick([50,80,100,150,200]),k=pick([0.05,0.08,0.1,0.15,0.2]);const V=Q*(C0-C)/(k*C),t=V/Q,e=(1-C/C0)*100;
  return {st:`Una planta de tratamiento quiere controlar olores con un biofiltro. Entran ${Q} m³/s de aire con ${C0} mg/m³ de compuestos olorosos y la salida debe tener ${C} mg/m³. La constante de biodegradación (primer orden) es ${nf(k,2)} s⁻¹. Considera el lecho como de mezcla completa.`,steps:[
   SQ('¿Qué balance se plantea?',['Q·C₀ = Q·C + k·C·V','Q·C₀ = k·C₀·V','C = C₀·e^(−kt)','V = Q·k'],'Entra = sale + lo que se degrada en el lecho.'),
   SN('¿Volumen del biofiltro?',V,[Q*(C0-C)/(k*C0),V*2,Q*C0/(k*C)],'m³',2,'V = Q(C₀ − C)/(kC).'),
   SN('¿Tiempo de retención?',t,[t/60,t*2,V*Q],'s',1,'TRH = V/Q.'),
   SN('¿Eficiencia de remoción?',e,[C/C0*100,100-e/2,e/10],'%',1,'η = (1 − C/C₀)·100.')]}}]);
GX.opu=(GX.opu||[]).concat([
 ()=>{const F=rnd(800,2400,50),Y=rnd(20,40,2),rec=pick([0.85,0.9,0.95]),X0=pick([0,1,2,3]),Xe=rnd(50,80,2),fac=pick([1.2,1.25,1.33,1.5]);const Ys=Y*(1-rec),rmin=(Y-Ys)/(Xe-X0),r=rmin*fac,Xs=(Y-Ys)/r+X0,S=r*F/1000*60;
  return {st:`Una torre de adsorción en contracorriente recibe ${F} L/min (≈ kg/min) de agua con ${Y} mg/kg de colorante. Se quiere remover el ${nf(rec*100,0)} %. El carbón entra con ${X0} mg/g y, en equilibrio con la alimentación, quedaría con ${Xe} mg/g. Se usa un flujo de carbón ${nf((fac-1)*100,0)} % mayor que el mínimo.`,steps:[
   SN('¿Concentración de salida del agua?',Ys,[Y*rec,Y-Ys/2,Y/rec],'mg/kg',2,'Queda la fracción no removida: Y·(1 − recuperación).'),
   SN('¿Razón mínima carbón/agua (g/kg)?',rmin,[(Y-Ys)/Xe,rmin*fac,Y/(Xe-X0)],'g/kg',4,'(S/F)mín = (Y_ent − Y_sal)/(X_eq − X_ent).'),
   SN('¿Razón de operación?',r,[rmin,rmin/fac,r*2],'g/kg',4,`Multiplica la mínima por ${fac}.`),
   SN('¿Carga del carbón a la salida?',Xs,[Xe,Xs*fac,(Y-Ys)/r],'mg/g',1,'X_sal = (Y_ent − Y_sal)/(S/F) + X_ent.'),
   SN('¿Flujo de carbón?',S,[S/60,S*fac,rmin*F/1000*60],'kg/h',1,'S = (S/F)·F, en g/min → kg/h.')]}},
 ()=>{const L=rnd(2000,6000,500),D=pick([4,5,6]),ka=pick([0.2,0.25,0.3]),a=pick([150,200,250,300]),dT=10,f=[pick([0.18,0.2,0.22]),pick([0.09,0.1,0.12]),pick([0.05,0.06]),pick([0.03,0.035,0.04]),pick([0.02,0.025])];const NTU=dT/2*(f[0]+2*(f[1]+f[2]+f[3])+f[4]),S=Math.PI*D*D/4,HTU=L/(ka*a*S),Z=NTU*HTU;
  return {st:`Una torre de enfriamiento trata ${L} lb/min de agua (cp = 1 BTU/lb·°F) que baja 40 °F. Con 5 líneas de reparto cada 10 °F se obtuvo 1/(h_i − h) = ${f.map(x=>nf(x,3)).join('; ')} lb/BTU. El relleno aporta ${a} pie²/pie³, k′ = ${ka} lb/pie²·min y la torre mide ${D} pie de diámetro.`,steps:[
   SN('¿NTU por trapecio?',NTU,[NTU/2,dT*(f[0]+f[1]+f[2]+f[3]+f[4]),NTU*2],'',3,'NTU = (ΔT/2)·[f₁ + 2(f₂ + f₃ + f₄) + f₅], con cp = 1.'),
   SN('¿Área transversal?',S,[Math.PI*D,S*2,D*D],'pie²',2,'S = πD²/4.'),
   SN('¿HTU?',HTU,[L/(ka*S),HTU*a/100,L/(a*S)],'pie',3,'HTU = L/(k′·a·S).'),
   SN('¿Altura de relleno?',Z,[NTU+HTU,Z/2,Z*2],'pie',2,'Z = NTU × HTU.')]}}
]);
GX.tg=(GX.tg||[]).concat([
 ()=>{const r=pick([7,8,9,10]),T1=rnd(280,310,5),P1=pick([0.95,1,1.01]),q=rnd(1200,2000,100),g=1.4,cv=0.718;const T2=T1*Math.pow(r,g-1),P2=P1*Math.pow(r,g),T3=T2+q/cv,T4=T3/Math.pow(r,g-1),eta=1-1/Math.pow(r,g-1);
  return {st:`Un ciclo Otto ideal funciona con aire (γ = 1,4; cv = 0,718 kJ/kg·K). Al inicio de la compresión está a ${P1} bar y ${T1} K. La razón de compresión es ${r} y se agregan ${q} kJ/kg a volumen constante.`,steps:[
   SN('¿Temperatura al final de la compresión?',T2,[T1*r,T1*Math.pow(r,g),T2*0.8],'K',0,'T₂ = T₁·r^(γ−1).'),
   SN('¿Presión al final de la compresión?',P2,[P1*r,P2*1.5,P1*Math.pow(r,g-1)],'bar',1,'P₂ = P₁·r^γ.'),
   SN('¿Temperatura máxima del ciclo?',T3,[T2+q/1.005,T3*1.2,q/cv],'K',0,'T₃ = T₂ + q/cv (calor a volumen constante).'),
   SN('¿Temperatura al final de la expansión?',T4,[T3/r,T4*0.8,T1+q/cv],'K',0,'T₄ = T₃/r^(γ−1).'),
   SN('¿Eficiencia térmica?',eta*100,[(1-1/r)*100,eta*80,(1-T1/T3)*100],'%',1,'η = 1 − 1/r^(γ−1). También 1 − (T₄ − T₁)/(T₃ − T₂).')]}},
 ()=>{const V=rnd(400,1500,100),Q=rnd(100,800,50),y0=pick([5e-5,1e-4,2e-4,5e-4]),yl=1e-6;const tau=V/Q,t=tau*Math.log(y0/yl);
  return {st:`Una fuga libera un gas tóxico que queda uniformemente distribuido en un laboratorio de ${V} m³, con fracción molar ${nf(y0*1e6,0)}·10⁻⁶. Un ventilador extrae ${Q} m³/min y entra aire limpio por una válvula de retención. El límite seguro es 1,0·10⁻⁶. Considera mezcla perfecta y P y T constantes.`,steps:[
   SQ('¿Qué modelo describe la fracción en la sala?',['Tanque agitado: y = y₀·e^(−Qt/V)','Lineal: y = y₀ − Qt','Constante: no cambia','Crece con el tiempo'],'Balance del contaminante: V·dy/dt = −Q·y.'),
   SN('¿Tiempo característico V/Q?',tau,[Q/V,tau*2,V*Q/1000],'min',2,'τ = V/Q.'),
   SN('¿Tiempo para llegar al límite seguro?',t,[tau*(y0/yl)/1000,t/2,tau],'min',1,'t = (V/Q)·ln(y₀/y_lím).'),
   SQ('Si se duplicara el caudal del ventilador, ese tiempo:',['Se reduce a la mitad','Se duplica','No cambia','Se reduce a un cuarto'],'t ∝ V/Q.')]}}
]);
GX.reac=(GX.reac||[]).concat([()=>{const ctl=pick(['ceniza','reacción']),tau=rnd(20,90,5),X=pick([0.5,0.6,0.7,0.8,0.9]);const f=ctl==='ceniza'?1-3*Math.pow(1-X,2/3)+2*(1-X):1-Math.pow(1-X,1/3),t=f*tau,k=pick([2,3]),tau2=ctl==='ceniza'?tau/(k*k):tau/k;
  return {st:`Partículas esféricas de un mineral reaccionan con un gas según el modelo de núcleo sin reaccionar. Experimentos mostraron que ${ctl==='ceniza'?'el tiempo de conversión completa crece con el cuadrado del tamaño y casi no depende de la temperatura':'el tiempo de conversión completa es proporcional al tamaño y muy sensible a la temperatura'}. Con el tamaño actual, la conversión completa toma ${tau} min.`,steps:[
   SQ('¿Qué etapa controla?',ctl==='ceniza'?['La difusión en la capa de ceniza','La reacción química','La película de gas','Ninguna']:['La reacción química en el núcleo','La difusión en la ceniza','La película de gas','Ninguna'],'Tamaño y temperatura son las pistas.'),
   SN(`¿Qué fracción t/τ corresponde a X = ${nf(X,1)}?`,f,[X,1-Math.pow(1-X,1/3)===f?1-3*Math.pow(1-X,2/3)+2*(1-X):1-Math.pow(1-X,1/3),X*X],'',3,ctl==='ceniza'?'t/τ = 1 − 3(1 − X)^(2/3) + 2(1 − X).':'t/τ = 1 − (1 − X)^(1/3).'),
   SN(`¿Tiempo para llegar a X = ${nf(X,1)}?`,t,[X*tau,t*2,tau-t],'min',1,'t = (t/τ)·τ.'),
   SN(`Si se muelen las partículas a 1/${k} del tamaño, ¿nuevo tiempo de conversión completa?`,tau2,[tau/k===tau2?tau/(k*k):tau/k,tau,tau*k],'min',1,ctl==='ceniza'?'τ ∝ R².':'τ ∝ R.')]}}]);
GX.num=(GX.num||[]).concat([()=>{const x0=pick([0.5,0.8,1,1.2]),v0=pick([0.2,0.4,0.5,-0.3]),h=pick([0.1,0.2,0.25]),c=pick([0.02,0.03,0.05]),y0=1;const g=(y,u,v)=>c+u/y;
  const u1=x0+h*v0,v1=v0+h*g(y0,x0,v0),u2=u1+h*v1,v2=v1+h*g(y0+h,u1,v1);
  return {st:`Resuelve x″ = ${nf(c,2)} + x/y con Euler y paso h = ${h}, partiendo de y = 1 con x(1) = ${x0} y x′(1) = ${v0}.`,steps:[
   SQ('¿Cómo se transforma la EDO?',['u = x, v = x′: u′ = v y v′ = '+nf(c,2)+' + u/y','u′ = '+nf(c,2)+' + u/y y v′ = u','Se integra dos veces directamente','x′ = '+nf(c,2)+' + x/y'],'Una EDO de 2° orden pasa a dos de 1° orden.'),
   SN('¿u en y = 1 + h?',u1,[x0+h*g(y0,x0,v0),x0+v0,u1+h],'',4,'u₁ = u₀ + h·v₀.'),
   SN('¿v en y = 1 + h?',v1,[v0+g(y0,x0,v0),v0+h*c,v1+h],'',4,'v₁ = v₀ + h·(c + u₀/y₀), con los valores viejos.'),
   SN('¿x en y = 1 + 2h?',u2,[u1+h*v0,u2+h*h,u1+v1],'',4,'u₂ = u₁ + h·v₁.')]}}]);
GX.dpp=(GX.dpp||[]).concat([()=>{const C1=rnd(40,200,10)*1000,S1=pick([1,2,5,10]),k=pick([1.5,2,3,4]),n=pick([0.6,0.6,0.5,0.7]),I1=rnd(500,600,10),I2=rnd(780,820,10),f=pick([[3.9,'sólidos'],[4.1,'sólidos y fluidos'],[4.8,'fluidos']]),neq=pick([4,5,6]);const S2=S1*k,C2=C1*Math.pow(k,n),C3=C2*I2/I1,E=C3*neq,FC=E*f[0];
  return {st:`Se cotizó un equipo de ${S1} m³ en ${nf(C1,0)} USD cuando el índice de costos era ${I1}. La planta (de ${f[1]}) necesita equipos de ${nf(S2,1)} m³ y hoy el índice es ${I2}. Exponente del equipo: ${n}. Supón que la planta tiene ${neq} equipos principales de costo similar.`,steps:[
   SN('¿Costo del equipo escalado (al índice antiguo)?',C2,[C1*k,C1*Math.pow(k,1-n),C1],'USD',0,'C₂ = C₁·(S₂/S₁)ⁿ.'),
   SN('¿Costo actualizado a hoy?',C3,[C2*I1/I2,C2,C3*1.5],'USD',0,'C_hoy = C₂·(I_hoy/I_antes).'),
   SN('¿Costo total de equipos principales?',E,[C3,E/2,E*f[0]],'USD',0,`${neq} equipos × costo unitario.`),
   SN('¿Capital fijo estimado con Lang?',FC,[E,E*3,FC*1.2],'USD',0,`Factor de Lang ≈ ${f[0]} para plantas de ${f[1]}.`)]}}]);
GX.eco=(GX.eco||[]).concat([()=>{const I0=rnd(4000,10000,500),pd=pick([0.7,0.8,0.9]),n=pick([5,6,8,10]),Ing=rnd(4000,9000,500),Cos=rnd(1500,4000,250),t=0.27,i=pick([0.1,0.12,0.15,0.2]);const D=pd*I0/n,Ing2=Math.max(Ing,Math.round((Cos+D*1.5+300)/100)*100),RG=Ing2-Cos-D,T=t*RG,UN=RG-T,F=UN+D,fa=(Math.pow(1+i,n)-1)/(i*Math.pow(1+i,n)),VAN=-I0+F*fa;
  return {st:`Una planta requiere una inversión de ${nf(I0,0)} mUS$, de la cual el ${nf(pd*100,0)} % es depreciable en línea recta a ${n} años sin valor de desecho. Los ingresos anuales son ${nf(Ing2,0)} mUS$ y los costos de operación ${nf(Cos,0)} mUS$. Impuesto: 27 %. Tasa mínima atractiva: ${nf(i*100,0)} %. Financiamiento con recursos propios.`,steps:[
   SN('¿Depreciación anual?',D,[I0/n,pd*I0,D*2],'mUS$',1,'D = (valor depreciable − desecho)/n.'),
   SN('¿Impuesto anual?',T,[t*(Ing2-Cos),T*2,t*Ing2],'mUS$',1,'27 % de (ingresos − costos − depreciación).'),
   SN('¿Flujo de caja neto anual (años 1 a n)?',F,[UN,Ing2-Cos,F+D],'mUS$',1,'Utilidad neta + depreciación.'),
   SN('¿VAN del proyecto?',VAN,[F*n-I0,VAN*1.5,-I0+F*fa*1.2],'mUS$',0,'VAN = −I₀ + FCN·[(1 + i)ⁿ − 1]/[i(1 + i)ⁿ].'),
   SQ('¿Conviene el proyecto a esa tasa?',VAN>0?['Sí, el VAN es positivo','No, el VAN es negativo','Solo si la TIR es cero','No se puede saber']:['No, el VAN es negativo','Sí, el VAN es positivo','Siempre conviene','No se puede saber'],'VAN > 0 significa rentar más que la tasa mínima.')]}}]);
/* Transferencia de Masa: esfera que sublima, Fenske-Underwood-altura, Rayleigh */
GX.tm=(GX.tm||[]).concat([
 ()=>{const d0=pick([1.5,2,2.5,3]),df=pick([0.5,0.8,1]),T=pick([300,320,347]),Pv=pick([200,400,666]),D=pick([6,7,8.2])*1e-6,rho=1145,PM=128;
  const c=101325/(8.314*T)/1000,y=Pv/101325,L=Math.log(1/(1-y)),r0=d0/200,r=df/200,t=rho*(r0*r0-r*r)/(2*PM*c*D*L)/3600;
  return {st:`Una esfera de naftaleno (PM 128, ρ = 1145 kg/m³) de ${nf(d0,1)} cm de diámetro sublima en aire estancado a ${T} K y 1 atm. Su presión de vapor es ${Pv} Pa y D = ${nf(D*1e6,1)}×10⁻⁶ m²/s. ¿Cuánto tarda en llegar a ${nf(df,1)} cm?`,steps:[
   SQ('¿En qué medio ocurre la difusión?',['En el aire, porque el naftaleno sublima','En el sólido','En ambos por igual','No hay difusión'],'El vapor difunde radialmente en el gas estancado.'),
   SN('¿Concentración molar del gas?',c,[c*1000,1/22.4,c/2],'kmol/m³',4,'c = P/(R·T) = 101 325/(8,314·T)/1000.'),
   SN('¿Fracción molar en la superficie?',y,[Pv/1e5*10,1-y,Pv/760],'',5,'y = P_v/P.'),
   SN('¿Tiempo?',t,[t*2,t/2,t*(r0-r)/(r0+r)],'h',1,'t = ρ·(r₀² − r²)/[2·PM·c·D·ln(1/(1 − y))], con radios en m.'),
   SQ('Si la esfera inicial tuviera el doble de diámetro, el tiempo hasta casi desaparecer:',['Se multiplicaría por 4','Se duplicaría','Sería igual','Se multiplicaría por 8'],'t ∝ r₀².')]}},
 ()=>{const a=pick([2,2.5,3,4]),xF=pick([0.4,0.5,0.6]),xD=pick([0.9,0.95,0.98]),xW=pick([0.02,0.05,0.1]),f=pick([1.2,1.3,1.5]),Eo=pick([0.5,0.6,0.7]);
  const Nm=Math.log(xD/(1-xD)*(1-xW)/xW)/Math.log(a),Rm=(xD/xF-a*(1-xD)/(1-xF))/(a-1);if(Rm<=0.2)return GX.tm[GX.tm.length-2]();const R=f*Rm;
  const N=Math.ceil(2*Nm),Pr=Math.ceil((N-1)/Eo),H=Pr*0.6;
  return {st:`Una columna separa un binario con α = ${nf(a,1)}. La alimentación es líquido saturado con x_F = ${nf(xF,2)}; se quiere x_D = ${nf(xD,2)} y x_W = ${nf(xW,2)}. Se opera a R = ${nf(f,1)}·R_mín y se supone que hacen falta unas 2·N_mín etapas ideales (redondeadas hacia arriba).`,steps:[
   SN('¿Etapas mínimas (Fenske)?',Nm,[Nm*2,Nm/2,Math.log(xD/xW)/Math.log(a)],'',2,'N_mín = ln{[x_D/(1 − x_D)]·[(1 − x_W)/x_W]}/ln α.'),
   SN('¿Reflujo mínimo (Underwood)?',Rm,[Rm*2,Rm/2+0.1,xD/xF/(a-1)],'',3,'R_mín = [x_D/x_F − α(1 − x_D)/(1 − x_F)]/(α − 1).'),
   SN('¿Reflujo de operación?',R,[Rm,R*2,R+1],'',3,`R = ${nf(f,1)}·R_mín.`),
   SN(`¿Platos reales con eficiencia ${nf(Eo,1)}? (N = ${N} etapas, una es el rehervidor)`,Pr,[Math.ceil(N/Eo)+1,N,Math.ceil(N*Eo)],'platos',0,'(N − 1)/E_o, redondeado hacia arriba.'),
   SN('¿Altura de la zona de platos con 0,6 m entre platos?',H,[H/2,N*0.6,H+6],'m',1,'Platos reales × espaciamiento.')]}},
 ()=>{const L1=pick([100,150,200]),x1=pick([0.4,0.5,0.6]),x2=pick([0.1,0.15,0.2]),a=pick([2,2.5,3]);
  const ln=(Math.log(x1/x2)+a*Math.log((1-x2)/(1-x1)))/(a-1),L2=L1/Math.exp(ln),Dd=L1-L2,yb=(L1*x1-L2*x2)/Dd,y0=a*x1/(1+(a-1)*x1);
  return {st:`Se cargan ${L1} mol de una mezcla binaria con x₁ = ${nf(x1,2)} del componente liviano en un rehervidor y se destila por lotes hasta que el líquido baja a x₂ = ${nf(x2,2)}. La volatilidad relativa es ${nf(a,1)}.`,steps:[
   SN('¿Composición del primer vapor que sale?',y0,[x1,y0*1.2>0.99?0.5:y0*1.2,a*x1>0.99?0.33:a*x1],'',3,'y = αx/[1 + (α − 1)x].'),
   SN('¿ln(L₁/L₂) por Rayleigh?',ln,[ln/2,Math.log(x1/x2),ln*2],'',3,'ln(L₁/L₂) = [ln(x₁/x₂) + α·ln((1 − x₂)/(1 − x₁))]/(α − 1).'),
   SN('¿Moles que quedan en el rehervidor?',L2,[L1-L2,L1*x2/x1,L2*2],'mol',1,'L₂ = L₁/e^(…).'),
   SN('¿Composición media del destilado?',yb,[y0,x1,(x1+x2)/2],'',3,'ȳ = (L₁x₁ − L₂x₂)/(L₁ − L₂).'),
   SQ('¿Por qué ȳ es menor que la del primer vapor?',['Porque el vapor se va empobreciendo a medida que el líquido pierde liviano','Por un error de redondeo','Porque el condensador pierde calor','Porque α cambia'],'El destilado acumulado es un promedio de vapores cada vez más pobres.')]}}
]);
/* Transferencia de Calor: estanque encamisado y evaporador de un efecto */
GX.tc=(GX.tc||[]).concat([
 ()=>{const m=pick([1000,2000,3000,5000]),cp=pick([3.8,4.0,4.18]),T0=pick([15,20,25]),T=pick([70,80,90]),Ts=pick([120,133,144]),U=pick([400,600,800,1000]),A=pick([4,6,8,10]);
  const t=m*cp*1000/(U*A)*Math.log((Ts-T0)/(Ts-T))/60,Q0=U*A*(Ts-T0)/1000;
  return {st:`Un estanque agitado con ${m} kg de solución (c_p = ${nf(cp,2)} kJ/(kg·K)) a ${T0} °C se calienta con vapor que condensa a ${Ts} °C en la chaqueta. U = ${U} W/(m²·K) y A = ${A} m². Se quiere llegar a ${T} °C.`,steps:[
   SQ('¿Qué supuesto permite usar una sola temperatura para el contenido?',['Que está bien mezclado por el agitador','Que Bi > 10','Que el vapor no condensa','Que la chaqueta es adiabática'],'Mezcla perfecta: la temperatura es uniforme en el estanque.'),
   SN('¿Calor transferido al inicio?',Q0,[U*A*(T-T0)/1000,Q0*2,U*(Ts-T0)/1000],'kW',1,'q = U·A·(T_s − T₀).'),
   SN('¿Tiempo de calentamiento?',t,[m*cp*1000*(T-T0)/(U*A*(Ts-T0))/60*0.5,t*2,t/2],'min',1,'t = (m·c_p/UA)·ln[(T_s − T₀)/(T_s − T)].'),
   SQ('Si el contenido fuera muy viscoso, ¿qué cambiarías?',['Un impulsor tipo ancla que barra la pared','Más deflectores','Una turbina de disco más rápida','Nada'],'En régimen laminar el ancla renueva la capa junto a la pared.')]}},
 ()=>{const F=pick([2000,3000,5000]),xF=pick([0.05,0.08,0.1]),xL=pick([0.3,0.4,0.5]),TF=pick([20,30,40]),T1=pick([60,70,80]),lam=pick([2300,2330,2350]),lS=pick([2150,2200]),TS=pick([110,120,130]),U=pick([1500,2000,2500]),cp=pick([3.9,4.0]);
  const L=F*xF/xL,V=F-L,q=(F*cp*(T1-TF)+V*lam)/3600,S=q*3600/lS,A=q*1000/(U*(TS-T1)),e=V/S;
  return {st:`Un evaporador de un efecto concentra ${F} kg/h de una solución desde ${Math.round(xF*100)} % hasta ${Math.round(xL*100)} % de sólidos. La alimentación entra a ${TF} °C (c_p = ${nf(cp,1)} kJ/(kg·K)) y hierve a ${T1} °C (λ = ${lam} kJ/kg). Se calienta con vapor a ${TS} °C (λ_S = ${lS} kJ/kg) y U = ${U} W/(m²·K).`,steps:[
   SN('¿Flujo de concentrado?',L,[F*xL/xF/10,F-L,F*xF],'kg/h',0,'Balance de sólidos: L = F·x_F/x_L.'),
   SN('¿Agua evaporada?',V,[L,F,V/2],'kg/h',0,'V = F − L.'),
   SN('¿Calor necesario?',q,[V*lam/3600,q*3.6,F*cp*(T1-TF)/3600],'kW',1,'q = F·c_p·(T₁ − T_F) + V·λ, en kJ/h ÷ 3600.'),
   SN('¿Vapor de calefacción?',S,[V,S*2,q*3600/lam],'kg/h',0,'S = q/λ_S.'),
   SN('¿Área de transferencia?',A,[A*2,q*1000/(U*(TS-TF)),A/2],'m²',1,'A = q/(U·(T_S − T₁)).'),
   SN('¿Economía?',e,[S/V,1,e*2],'',2,'Economía = V/S.')]}}
]);
/* Equilibrio (Raoult modificada), Reactores 2 (enzimático continuo), Control (Bode), Físico-Química (gas-vapor), Electroquímica (corriente límite) */
GX.tq=(GX.tq||[]).concat([()=>{const A=pick([0.6,0.9,1.2,1.5]),P1=pick([80,100,120]),P2=pick([30,40,50]),x1=pick([0.2,0.3,0.4,0.6]);const x2=1-x1,g1=Math.exp(A*x2*x2),g2=Math.exp(A*x1*x1),P=x1*g1*P1+x2*g2*P2,y1=x1*g1*P1/P,Pid=x1*P1+x2*P2;
 return {st:`Una mezcla líquida binaria con x₁ = ${nf(x1,2)} está a una temperatura donde P₁^sat = ${P1} kPa y P₂^sat = ${P2} kPa. Su G^E sigue Margules de un parámetro con A = ${nf(A,1)}.`,steps:[
  SN('¿γ₁?',g1,[Math.exp(A*x1*x1),1,Math.exp(A*x2)],'',3,'ln γ₁ = A·x₂².'),
  SN('¿γ₂?',g2,[g1,1,Math.exp(A*x1)],'',3,'ln γ₂ = A·x₁².'),
  SN('¿Presión de burbuja?',P,[Pid,P*1.2,x1*P1+x2*P2*g2],'kPa',1,'P = x₁γ₁P₁^sat + x₂γ₂P₂^sat.'),
  SN('¿y₁ del primer vapor?',y1,[x1*P1/Pid,x1,1-y1],'',3,'y₁ = x₁γ₁P₁^sat/P.'),
  SQ('Con A > 0 la presión de burbuja, comparada con la de Raoult:',['Es mayor: desviación positiva','Es menor','Es igual','No se puede saber'],'γ > 1 aumenta la tendencia a escapar.')]}}]);
GX.rq2=(GX.rq2||[]).concat([()=>{const Vm=pick([2,5,8,10]),Km=pick([1,2,5,10]),S0=pick([10,20,50,100]),X=pick([0.8,0.9,0.95]),F=pick([0.5,1,2]);
 const tc=(S0*X+Km*X/(1-X))/Vm,tp=(S0*X+Km*Math.log(1/(1-X)))/Vm;
 return {st:`Una enzima soluble sigue Michaelis-Menten con V_máx = ${Vm} mM/min y K_M = ${Km} mM. Se alimentan ${F} L/min con S₀ = ${S0} mM y se quiere X = ${nf(X,2)}, sin inhibición ni inactivación.`,steps:[
  SN('¿Sustrato a la salida?',S0*(1-X),[S0*X,S0,Km],'mM',2,'S = S₀(1 − X).'),
  SN('¿Tiempo de residencia en un tanque agitado continuo?',tc,[tp,tc*2,S0*X/Vm],'min',1,'τ = [S₀X + K_M·X/(1 − X)]/V_máx.'),
  SN('¿Tiempo de residencia en flujo pistón?',tp,[tc,tp/2,S0*X/Vm],'min',1,'τ = [S₀X + K_M·ln(1/(1 − X))]/V_máx.'),
  SN('¿Volumen del reactor de flujo pistón?',tp*F,[tc*F,tp/F,tp],'L',1,'V = τ·F.'),
  SQ(`¿Por qué el pistón necesita menos volumen?`,['Porque la mayoría del sustrato reacciona a concentraciones altas, donde la velocidad es mayor','Porque usa más enzima','Porque no hay mezcla de reactantes','No es cierto'],'El tanque agitado opera todo a la concentración de salida, la más baja.')]}}]);
GX.ctrl=(GX.ctrl||[]).concat([()=>{const K=pick([1,2,3,5]),tau=pick([2,5,10]),w=pick([0.1,0.2,0.5,1]),Ai=pick([1,2,5]);const AR=K/Math.sqrt(1+w*w*tau*tau),ph=-Math.atan(w*tau)*180/Math.PI;
 return {st:`Un proceso G(s) = ${K}/(${tau}s + 1) recibe una entrada sinusoidal de amplitud ${Ai} y frecuencia ω = ${nf(w,1)} rad/min. Se espera a que pase el transiente.`,steps:[
  SN('¿ωτ?',w*tau,[w/tau,tau/w,w*tau*2],'',2,'Producto adimensional.'),
  SN('¿Razón de amplitudes?',AR,[K,K/(1+w*tau),AR/K],'',3,'AR = K/√(1 + ω²τ²).'),
  SN('¿Amplitud de la salida?',AR*Ai,[K*Ai,Ai,AR],'',3,'Amplitud de salida = AR·amplitud de entrada.'),
  SN('¿Desfase?',ph,[-ph,ph/2,-90],'°',1,'φ = −arctan(ωτ).'),
  SQ('Si la frecuencia sube mucho, la salida:',['Se atenúa y el desfase tiende a −90°','Se amplifica','No cambia','Se adelanta 90°'],'Un primer orden filtra las oscilaciones rápidas.')]}}]);
GX.fq=(GX.fq||[]).concat([()=>{const T=pick([25,30,35]),HR=pick([50,60,70,80]),T2=pick([5,10,15]),P=101.325;const ps=T=>Math.pow(10,8.07131-1730.63/(233.426+T))*0.133322;
 const pv=HR/100*ps(T),Y=0.622*pv/(P-pv),Tr=1730.63/(8.07131-Math.log10(pv/0.133322))-233.426,p2=ps(T2),Y2=0.622*p2/(P-p2),cond=Math.max(0,Y-Y2)*1000;
 if(cond<=0.5)return GX.fq[GX.fq.length-1]();
 return {st:`Aire a ${T} °C, 1 atm y ${HR} % de humedad relativa se enfría a presión constante hasta ${T2} °C. Usa Antoine para el agua: log₁₀P(mmHg) = 8,07131 − 1730,63/(233,426 + T).`,steps:[
  SN('¿Presión de saturación del agua a la temperatura inicial?',ps(T),[ps(T)*HR/100,ps(T)*10,ps(T2)],'kPa',3,'Antoine y 1 mmHg = 0,133322 kPa.'),
  SN('¿Presión parcial del vapor?',pv,[ps(T),pv*2,HR/100*P/10],'kPa',3,'p_v = HR·P^sat.'),
  SN('¿Humedad absoluta?',Y*1000,[0.622*pv/P*1000*1.5,Y*622,pv/P*1000],'g agua/kg aire seco',2,'Y = 0,622·p_v/(P − p_v).'),
  SN('¿Punto de rocío?',Tr,[T2,T-HR/10,Tr+8],'°C',1,'Temperatura donde P^sat = p_v.'),
  SN('¿Agua condensada por kg de aire seco?',cond,[Y*1000,Y2*1000,cond*2],'g',2,'Y − Y_sat a la temperatura final.')]}}]);
GX.elec=(GX.elec||[]).concat([()=>{const n=pick([1,2]),km=pick([1,2,5])*1e-5,C0=pick([5,10,20]),A=pick([0.5,1,2]),V=pick([10,20,50]),f=pick([0.5,0.2,0.1]);
 const iL=n*96485*km*C0,I=iL*A,t=V/1000/(km*A)*Math.log(1/f)/3600;
 return {st:`Un reactor batch electroquímico de ${V} L remueve un ion metálico (${n} electrón${n>1?'es':''}) de ${C0} mol/m³ sobre un cátodo de ${nf(A,1)} m² con k_m = ${nf(km*1e5,0)}×10⁻⁵ m/s, operando a corriente límite. Se quiere bajar la concentración al ${Math.round(f*100)} % de la inicial.`,steps:[
  SN('¿Densidad de corriente límite inicial?',iL,[iL/n*(n===1?2:1),km*C0,iL*10],'A/m²',2,'i_L = n·F·k_m·C₀.'),
  SN('¿Corriente inicial?',I,[iL,I*2,iL/A],'A',2,'I = i_L·A.'),
  SN('¿Tiempo necesario?',t,[t*2,V/1000/(km*A)*(1-f)/3600,t/2],'h',2,'C = C₀·exp(−k_m·A·t/V) → t = (V/(k_m·A))·ln(C₀/C).'),
  SQ('Para acortar ese tiempo, lo más efectivo es:',['Aumentar k_m (más agitación) o el área del cátodo','Subir el voltaje sobre el límite','Bajar la temperatura','Usar menos electrolito'],'A corriente límite manda el transporte de masa.')]}}]);
/* Cálculo de Procesos: combustión con exceso y reciclo con purga */
GX.cp=(GX.cp||[]).concat([
 ()=>{const F=100,ex=pick([10,20,25,30,50]),X=pick([0.8,0.9,0.95,1]);const O2t=2*F,O2=O2t*(1+ex/100),N2=O2*3.76,xi=X*F,CH4=F-xi,CO2=xi,H2O=2*xi,O2s=O2-2*xi,tot=CH4+CO2+H2O+O2s+N2,dry=tot-H2O;
  return {st:`Se queman 100 mol/h de metano (CH₄ + 2O₂ → CO₂ + 2H₂O) con ${ex} % de aire en exceso (21 % O₂, 79 % N₂). La conversión del metano es ${Math.round(X*100)} %.`,steps:[
   SN('¿O₂ teórico?',O2t,[F,O2,O2t*1.5],'mol/h',0,'2 mol de O₂ por mol de CH₄, hasta CO₂.'),
   SN('¿O₂ alimentado?',O2,[O2t,O2/0.21,O2t*ex/100],'mol/h',0,'Teórico × (1 + exceso).'),
   SN('¿N₂ alimentado?',N2,[O2*0.79,O2/0.21,N2/2],'mol/h',0,'3,76 mol de N₂ por mol de O₂.'),
   SN('¿O₂ en los gases de salida?',O2s,[O2-xi,O2,O2s+xi],'mol/h',1,'O₂ alimentado − 2ξ, con ξ = X·100.'),
   SN('¿Fracción de CO₂ en base seca?',CO2/dry,[CO2/tot,CO2/(dry+N2),CO2/(CO2+H2O)],'',4,'Sin el agua: CO₂/(CH₄ + CO₂ + O₂ + N₂).')]}},
 ()=>{const F=100,yI=pick([0.005,0.01,0.02]),Xp=pick([0.15,0.2,0.25]),yIr=pick([0.05,0.08,0.1]);
  const P=F*yI/yIr,A=F*(1-yI),Ap=P*(1-yIr),Prod=A-Ap,R_in=Prod/Xp,Rr=R_in-A,R=Rr/(1-yIr)-0;
  return {st:`Una síntesis recibe 100 mol/h de alimentación fresca con ${nf(yI*100,1)} % de inerte y el resto reactivo (A → P). El producto se separa por completo y el resto se recicla; se purga una parte para que el reciclo tenga ${Math.round(yIr*100)} % de inerte. La conversión por paso es ${Math.round(Xp*100)} %. Supón que el reciclo y la purga solo llevan A e inerte.`,steps:[
   SQ('¿Por dónde empiezas?',['Por el proceso completo: el inerte que entra sale todo por la purga','Por el reactor','Por el separador','Suponiendo purga cero'],'En el sistema global el reciclo no aparece.'),
   SN('¿Flujo de purga?',P,[F*yI,P*2,F*yIr],'mol/h',2,'Balance de inerte: 100·y_I = P·y_I,reciclo.'),
   SN('¿A que se pierde por la purga?',Ap,[P,Ap*2,A-Ap],'mol/h',2,'P·(1 − y_I,reciclo).'),
   SN('¿Conversión global de A?',Prod/A,[Xp,1,Ap/A],'',3,'(A fresco − A purgado)/A fresco.'),
   SN('¿A que entra al reactor por paso?',R_in,[A,Prod,R_in*Xp],'mol/h',1,'Lo que reacciona por paso = X_p·(A al reactor).')]}}
]);
