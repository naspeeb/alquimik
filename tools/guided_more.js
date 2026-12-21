/* ---- problemas guiados adicionales: 3 por ramo, distintos del original ---- */
const GX={
bme:[
 ()=>{const F1=rnd(100,500,50),x1=rnd(5,20),F2=rnd(100,500,50),x2=rnd(30,50,5),P=F1+F2,xP=(F1*x1+F2*x2)/P,xt=Math.max(2,Math.floor(xP*0.6)),W=P*(xP/xt-1);
  return {st:`Un mezclador junta ${F1} kg/h de solución de NaOH al ${x1}% con ${F2} kg/h de solución al ${x2}%. Estado estacionario. Después se quiere diluir la mezcla al ${xt}% agregando agua pura.`,steps:[
  SQ('¿Cuántas incógnitas y balances independientes tiene el mezclador?',['2 incógnitas (P y x_P) y 2 balances (global y NaOH)','1 incógnita y 1 balance','3 incógnitas y 2 balances','No tiene solución única'],'Con 2 componentes hay 2 balances independientes: el global y el de NaOH.'),
  SN('¿Flujo de mezcla P?',P,[F1*F2/(F1+F2),Math.abs(F1-F2),2*P],'kg/h',0,'Balance global: P = F₁ + F₂.'),
  SN('¿Fracción de NaOH en la mezcla?',xP,[(x1+x2)/2,(F1*x2+F2*x1)/P,x1+x2],'%',1,'x_P = (F₁x₁ + F₂x₂)/P: promedio ponderado por los flujos.'),
  SN(`¿Cuánta agua hay que agregar para llegar al ${xt}%?`,W,[P*xt/xP,P*(1-xt/xP),P*xP/xt],'kg/h',0,'El NaOH se conserva: P·x_P = (P + W)·x_t, así que W = P·(x_P/x_t − 1).')]}},
 ()=>{const n=rnd(50,200,10),e=pick([10,20,25,30,50])/100,O2t=2*n,O2=O2t*(1+e),air=O2/0.21,N2=0.79*air,tot=n+2*n+O2t*e+N2;
  return {st:`Se queman ${n} mol/h de metano con ${Math.round(e*100)}% de aire en exceso (21% O₂, 79% N₂). Combustión completa: CH₄ + 2 O₂ → CO₂ + 2 H₂O.`,steps:[
  SQ('¿Sobre qué se calcula el exceso de aire?',['Sobre el O₂ teórico para combustión completa','Sobre el O₂ que realmente reacciona','Sobre el N₂ alimentado','Sobre los moles de producto'],'Exceso = (O₂ alimentado − O₂ teórico)/O₂ teórico, siempre con combustión completa.'),
  SN('¿Aire alimentado?',air,[O2t/0.21,O2,O2/0.79],'mol/h',0,`O₂ teórico = 2·${n}; O₂ alimentado = O₂ teórico·(1 + exceso); aire = O₂/0,21.`),
  SN('¿O₂ en los gases de salida?',O2t*e,[O2,O2t,n*e],'mol/h',0,'Sale el O₂ que sobra: O₂ alimentado − O₂ consumido = O₂ teórico·exceso.'),
  SN('¿Fracción molar de CO₂ en los gases húmedos?',n/tot*100,[n/(n+N2)*100,n/(tot-2*n)*100,n/(n+2*n)*100],'%',1,'Gases húmedos: CO₂ + H₂O + O₂ sobrante + N₂.')]}},
 ()=>{const F0=rnd(50,200,10),X=pick([0.2,0.25,0.3,0.4,0.5,0.6]),Fr=F0/X,R=F0*(1/X-1);
  return {st:`Un reactor convierte A → B con conversión por paso de ${Math.round(X*100)}%. Un separador ideal saca todo el B como producto y devuelve todo el A sin reaccionar al reactor. Alimentación fresca: ${F0} mol/h de A puro.`,steps:[
  SQ('¿Cuál es la conversión global de A del proceso?',['100%, porque el A que no reacciona vuelve y no sale del proceso',`${Math.round(X*100)}%, igual que la conversión por paso`,`${Math.round(X*50)}%`,'Depende del flujo de reciclo'],'Si el separador es ideal, todo A que entra termina reaccionando: la conversión global es 100%.'),
  SN('¿Flujo de A que entra al reactor?',Fr,[F0,F0*X,F0*(1+X)],'mol/h',0,'En el reactor reacciona F_r·X, y eso tiene que igualar a F₀: F_r = F₀/X.'),
  SN('¿Flujo de reciclo?',R,[F0*X,F0/X,F0*(1-X)],'mol/h',0,'Reciclo = A sin reaccionar = F_r·(1 − X) = F₀·(1/X − 1).'),
  SN('¿Razón de reciclo (reciclo/alimentación fresca)?',R/F0,[X,1/X,1-X],'',2,'R/F₀ = (1 − X)/X: mientras menor la conversión por paso, mayor el reciclo.')]}}
],
fq:[
 ()=>{const a=rnd(1,4,0.5),b=rnd(0.5,2,0.5),V=rnd(10,50,5),T=rnd(300,400,10),P=(a+b)*0.08206*T/V,y=b/(a+b);
  return {st:`Un recipiente de ${V} L contiene ${nf(a,1)} mol de N₂ y ${nf(b,1)} mol de O₂ a ${T} K. Gases ideales (R = 0,08206 L·atm/mol·K).`,steps:[
  SQ('¿Qué ley da la presión de cada gas?',['Ley de Dalton: p_i = y_i·P','Ley de Raoult','Ley de Henry','Ley de Graham'],'En una mezcla de gases ideales cada gas aporta su presión parcial, y la suma es la total.'),
  SN('¿Presión total?',P,[a*0.08206*T/V,(a+b)*8.314*T/V,(a+b)*0.08206*(T-273)/V],'atm',2,'P = n_total·R·T/V.'),
  SN('¿Fracción molar de O₂?',y,[b/a,a/(a+b),b/(a+b+1)],'',3,'y = n_O₂/n_total.'),
  SN('¿Presión parcial de O₂?',y*P,[P*a/(a+b),P/2,b*P],'atm',2,'p_O₂ = y_O₂·P.')]}},
 ()=>{const T=pick([[80,1.00,0.38],[90,1.34,0.53],[100,1.77,0.73]]),x=rnd(0.2,0.8,0.1),P=x*T[1]+(1-x)*T[2],y=x*T[1]/P;
  return {st:`Mezcla líquida ideal de benceno (B) y tolueno a ${T[0]} °C, con x_B = ${nf(x,1)}. Presiones de vapor: P°_B = ${nf(T[1],2)} atm, P°_T = ${nf(T[2],2)} atm.`,steps:[
  SQ('¿Qué ley describe el equilibrio líquido-vapor de esta mezcla?',['Ley de Raoult: p_i = x_i·P°_i','Ley de Henry para ambos componentes','Ley de Dalton sola','Ley de Fick'],'Mezcla ideal de líquidos parecidos: Raoult para ambos componentes.'),
  SN('¿Presión de burbuja de la mezcla?',P,[(T[1]+T[2])/2,x*T[1],T[1]*T[2]],'atm',3,'P = x_B·P°_B + x_T·P°_T.'),
  SN('¿Fracción de benceno en el primer vapor?',y,[x,x*T[2]/P,1-y],'',3,'y_B = x_B·P°_B/P.'),
  SQ('¿Qué se observa al comparar y_B con x_B?',['El vapor es más rico en benceno, el más volátil','El vapor tiene la misma composición','El vapor es más rico en tolueno','Depende solo de la temperatura ambiente'],'El componente con mayor P° se concentra en el vapor: esa es la base de la destilación.')]}},
 ()=>{const Tc=rnd(60,95,5),T2=Tc+273.15,T1=373.15,d=1/T2-1/T1,l=-40700/8.314*d,P2=Math.exp(l);
  return {st:`El agua hierve a 100 °C a 1 atm y su calor de vaporización es 40,7 kJ/mol (R = 8,314 J/mol·K). Estima su presión de vapor a ${Tc} °C.`,steps:[
  SQ('¿Qué ecuación usas?',['Clausius-Clapeyron: ln(P₂/P₁) = −ΔH_vap/R·(1/T₂ − 1/T₁)','Ley de Raoult','Gas ideal: PV = nRT','Ecuación de van der Waals'],'Clausius-Clapeyron relaciona la presión de vapor con T si ΔH_vap se toma constante.'),
  SN('¿Cuánto vale 1/T₂ − 1/T₁?',d*1e4,[(1/Tc-1/100)*1e4,-d*1e4,d*1e3],'×10⁻⁴ K⁻¹',3,'Las temperaturas van en kelvin.'),
  SN('¿ln(P₂/P₁)?',l,[-l,l/1000,l*2.303],'',3,'ln(P₂/P₁) = −ΔH/R·(1/T₂ − 1/T₁).'),
  SN(`¿Presión de vapor a ${Tc} °C?`,P2,[Math.exp(-l),Tc/100,P2*760/101.3],'atm',3,'P₂ = P₁·e^(ln P₂/P₁), con P₁ = 1 atm.')]}}
],
tg:[
 ()=>{const n=rnd(1,5),T=rnd(300,400,10),r=pick([2,3,4,5]),W=n*8.314*T*Math.log(r)/1000;
  return {st:`Se comprimen isotérmicamente ${n} mol de gas ideal a ${T} K hasta 1/${r} de su volumen inicial (R = 8,314 J/mol·K).`,steps:[
  SQ('¿Cuánto vale ΔU?',['Cero, porque la U de un gas ideal depende solo de T','Igual al trabajo','Igual al calor','No se puede saber sin cp'],'Gas ideal a T constante: ΔU = 0.'),
  SN('¿Trabajo hecho sobre el gas?',W,[W/Math.log(r),n*8.314*T/1000,W*2.303],'kJ',2,'W_sobre = n·R·T·ln(V₁/V₂).'),
  SN('¿Calor intercambiado por el gas?',-W,[W,0,-W/2],'kJ',2,'Con ΔU = 0: Q = −W_sobre. El signo negativo significa que el gas libera calor.'),
  SQ('¿Qué pasa con la entropía del gas?',['Disminuye, porque el gas cede calor a T constante','Aumenta','No cambia porque es isotérmico','Es cero por ser reversible'],`ΔS = Q/T = −n·R·ln(${r}) < 0. La del entorno sube en la misma cantidad si es reversible.`)]}},
 ()=>{const m=rnd(5,30,5),h1=rnd(3200,3500,50),dhs=rnd(800,1000,50),e=pick([0.75,0.8,0.85,0.9]),h2=h1-e*dhs,W=m*e*dhs/1000;
  return {st:`Una turbina adiabática recibe ${m} kg/s de vapor con h₁ = ${h1} kJ/kg. Si la expansión fuera isentrópica, saldría con h₂s = ${h1-dhs} kJ/kg. La eficiencia isentrópica es ${Math.round(e*100)}%. Desprecia energía cinética y potencial.`,steps:[
  SQ('¿Qué forma toma el balance de energía?',['Ẇ = ṁ·(h₁ − h₂)','Ẇ = ṁ·(u₁ − u₂)','Ẇ = Q̇ − ṁ·h','Ẇ = ṁ·cp·T'],'Estado estacionario, adiabático y sin ΔEc ni ΔEp: el trabajo sale de la caída de entalpía.'),
  SN('¿Entalpía real de salida h₂?',h2,[h1-dhs,h1-dhs/e,h1-e*h1],'kJ/kg',0,'η = (h₁ − h₂)/(h₁ − h₂s), así que h₂ = h₁ − η·(h₁ − h₂s).'),
  SN('¿Potencia real entregada?',W,[m*dhs/1000,m*dhs/e/1000,W*1000],'MW',2,'Ẇ = ṁ·(h₁ − h₂).'),
  SN('¿Potencia que se pierde por irreversibilidades?',m*dhs/1000-W,[W,m*dhs/1000,W*(1-e)],'MW',2,'Diferencia entre la potencia isentrópica y la real.')]}},
 ()=>{const Tc=rnd(500,900,50),Tf=rnd(280,320,10),Q=rnd(100,500,50),e=1-Tf/Tc;
  return {st:`Una máquina de Carnot opera entre un foco caliente a ${Tc} K y uno frío a ${Tf} K. Recibe ${Q} kJ del foco caliente por ciclo.`,steps:[
  SQ('¿De qué depende la eficiencia de Carnot?',['Solo de las temperaturas de los dos focos','Del fluido de trabajo','De la presión máxima','Del tamaño de la máquina'],'η = 1 − T_f/T_c, con temperaturas absolutas.'),
  SN('¿Eficiencia?',e*100,[Tf/Tc*100,(Tc-Tf)/Tf*100,(1-(Tf-273)/(Tc-273))*100],'%',1,'η = 1 − T_f/T_c.'),
  SN('¿Trabajo neto por ciclo?',e*Q,[Q*Tf/Tc,Q,Q/e],'kJ',1,'W = η·Q_c.'),
  SN('¿Calor cedido al foco frío?',Q*Tf/Tc,[e*Q,Q,Q*Tc/Tf],'kJ',1,'Q_f = Q_c − W. También: Q_f/Q_c = T_f/T_c.')]}}
],
tq:[
 ()=>{const G=pick([-12,-8,-6,-4,-2,2,4,6]),K=Math.exp(-G*1000/(8.314*298.15)),X=K/(1+K);
  return {st:`Para la isomerización en fase gas A ⇌ B a 298 K, ΔG°_r = ${G} kJ/mol. Se parte de A puro. Gases ideales (R = 8,314 J/mol·K).`,steps:[
  SQ(`¿Qué indica que ΔG° sea ${G<0?'negativo':'positivo'}?`,G<0?['K > 1: en el equilibrio predomina el producto','K < 1: predomina el reactivo','K = 0','La reacción no ocurre']:['K < 1: en el equilibrio predomina el reactivo','K > 1: predomina el producto','K = 0','La reacción no ocurre'],'K = exp(−ΔG°/RT): el signo de ΔG° dice si K es mayor o menor que 1.'),
  SN('¿Constante de equilibrio K?',K,[1/K,Math.exp(-G/(8.314*298.15)),-G*1000/(8.314*298.15)],'',3,'K = exp(−ΔG°/RT), con ΔG° en J/mol.'),
  SN('¿Conversión de equilibrio de A?',X*100,[K*100,(1-X)*100,K/(2+K)*100],'%',1,'K = y_B/y_A = X/(1 − X), así que X = K/(1 + K).'),
  SQ('¿Qué pasa si se duplica la presión?',['Nada: Δn = 0, la presión no mueve el equilibrio','Aumenta la conversión','Disminuye la conversión','Cambia K'],'Con igual número de moles a ambos lados, K_y no depende de P.')]}},
 ()=>{const H=pick([-90,-60,-40,40,60,90]),T1=rnd(300,400,25),T2=T1+rnd(50,150,25),K1=pick([0.5,1,2,5,10]),l=-H*1000/8.314*(1/T2-1/T1),K2=K1*Math.exp(l);
  return {st:`Una reacción tiene K = ${K1} a ${T1} K y ΔH°_r = ${H} kJ/mol (constante). Estima K a ${T2} K (R = 8,314 J/mol·K).`,steps:[
  SQ('Antes de calcular, ¿qué esperas?',H<0?['K baja, porque la reacción es exotérmica','K sube','K no cambia','Depende de la presión']:['K sube, porque la reacción es endotérmica','K baja','K no cambia','Depende de la presión'],'Le Chatelier: subir T favorece el sentido endotérmico.'),
  SN('¿ln(K₂/K₁)?',l,[-l,l*1000,l/2.303],'',3,"Van't Hoff: ln(K₂/K₁) = −ΔH°/R·(1/T₂ − 1/T₁)."),
  SN(`¿K a ${T2} K?`,K2,[K1*Math.exp(-l),K1+l,K1*T2/T1],'',3,'K₂ = K₁·e^(ln K₂/K₁).'),
  SQ('¿Cuándo deja de ser buena esta estimación?',['Cuando el rango de T es grande y ΔH° cambia con T','Nunca','Cuando la reacción es en fase gas','Cuando K es mayor que 1'],"Integrar Van't Hoff con ΔH° constante es una aproximación: sirve para rangos moderados.")]}},
 ()=>{const T=pick([[80,1.00,0.38],[90,1.34,0.53],[100,1.77,0.73]]),y=rnd(0.3,0.7,0.1),P=1/(y/T[1]+(1-y)/T[2]),x=y*P/T[1],Pb=y*T[1]+(1-y)*T[2];
  return {st:`Un vapor de benceno (B) y tolueno con y_B = ${nf(y,1)} está a ${T[0]} °C. P°_B = ${nf(T[1],2)} atm y P°_T = ${nf(T[2],2)} atm. Mezcla ideal.`,steps:[
  SQ('¿Qué es la presión de rocío?',['La presión a la que el vapor forma su primera gota de líquido','La presión a la que el líquido forma su primera burbuja','La presión de vapor del benceno','La presión crítica'],'Al comprimir el vapor a T constante, el rocío es la primera gota.'),
  SN('¿Presión de rocío?',P,[y*T[1]+(1-y)*T[2],(T[1]+T[2])/2,1/(y/T[2]+(1-y)/T[1])],'atm',3,'Σx_i = 1 con x_i = y_i·P/P°_i, así que P = 1/Σ(y_i/P°_i).'),
  SN('¿Fracción de benceno en la primera gota?',x,[y,y*T[1]/P,1-x],'',3,'x_B = y_B·P/P°_B.'),
  SN('Como comparación, ¿presión de burbuja de un líquido con x_B = y_B?',Pb,[P,T[1],T[2]],'atm',3,'P_burbuja = Σx_i·P°_i. Siempre queda sobre la de rocío para la misma composición.')]}}
],
mf:[
 ()=>{const r=pick([[800,'aceite'],[1000,'agua'],[1260,'glicerina']]),h=rnd(2,10,0.5),D=pick([1,1.5,2,3]),P=r[0]*9.81*h,A=Math.PI*D*D/4;
  return {st:`Un estanque abierto de ${nf(D,1)} m de diámetro tiene ${nf(h,1)} m de ${r[1]} (ρ = ${r[0]} kg/m³). P_atm = 101,3 kPa, g = 9,81 m/s².`,steps:[
  SQ('¿De qué depende la presión en el fondo?',['Solo de la altura y la densidad del líquido (y de P_atm)','Del diámetro del estanque','De la forma del estanque','Del volumen total'],'Paradoja hidrostática: la presión depende de la profundidad, no de la forma.'),
  SN('¿Presión manométrica en el fondo?',P/1000,[P,r[0]*h/1000,P/1000+101.3],'kPa',1,'P_man = ρ·g·h.'),
  SN('¿Presión absoluta en el fondo?',P/1000+101.3,[P/1000,P/1000-101.3,101.3],'kPa',1,'P_abs = P_atm + ρ·g·h.'),
  SN('¿Fuerza del líquido sobre el fondo (manométrica)?',P*A/1000,[P*D/1000,P*Math.PI*D*D/1000,r[0]*h*A/1000],'kN',1,'F = P_man·A, con A = π·D²/4.')]}},
 ()=>{const mu=pick([0.1,0.2,0.3]),D=pick([0.05,0.1]),v=rnd(0.5,2,0.5),L=rnd(50,200,50),Re=900*v*D/mu,f=64/Re,hf=f*L/D*v*v/(2*9.81);
  return {st:`Un aceite (ρ = 900 kg/m³, μ = ${nf(mu,1)} Pa·s) fluye a ${nf(v,1)} m/s por una tubería de ${D*100} cm de diámetro y ${L} m de largo.`,steps:[
  SN('¿Número de Reynolds?',Re,[v*D/mu,900*v*D/(mu*1000),900*v/(mu*D)],'',0,'Re = ρ·v·D/μ.'),
  SQ('¿Qué régimen es?',['Laminar, porque Re < 2100','Turbulento','De transición','No se puede saber sin la rugosidad'],'Bajo ~2100 el flujo en tubería es laminar.'),
  SN('¿Factor de fricción de Darcy?',f,[16/Re,0.02,64*Re/1e6],'',4,'En laminar f = 64/Re y no depende de la rugosidad.'),
  SN('¿Pérdida de carga?',hf,[f*L*v*v/(2*9.81),f*L/D*v/(2*9.81),hf*9.81],'m',2,'Darcy-Weisbach: h_f = f·(L/D)·v²/(2g).')]}},
 ()=>{const Q=rnd(5,30,5)/1000,D1=pick([0.1,0.15]),D2=D1/2,v1=Q/(Math.PI*D1*D1/4),v2=Q/(Math.PI*D2*D2/4),dP=1000/2*(v2*v2-v1*v1);
  return {st:`Por un venturi horizontal circulan ${Q*1000} L/s de agua (ρ = 1000 kg/m³). Diámetro de entrada ${D1*100} cm y de garganta ${D2*100} cm. Desprecia pérdidas.`,steps:[
  SQ('¿Qué ecuaciones combinas?',['Continuidad y Bernoulli','Solo Bernoulli','Darcy-Weisbach','Hagen-Poiseuille'],'Continuidad da las velocidades y Bernoulli, la diferencia de presión.'),
  SN('¿Velocidad en la entrada?',v1,[Q/D1,Q/(D1*D1),v2],'m/s',2,'v = Q/A, con A = π·D²/4.'),
  SN('¿Velocidad en la garganta?',v2,[2*v1,v1,v1/4],'m/s',2,'Si el diámetro baja a la mitad, el área baja a un cuarto y la velocidad sube cuatro veces.'),
  SN('¿Caída de presión entre entrada y garganta?',dP/1000,[1000*(v2-v1)/1000,1000*v2*v2/1000,dP/2000],'kPa',1,'Bernoulli: P₁ − P₂ = ρ/2·(v₂² − v₁²).')]}}
],
num:[
 ()=>{const hi=pick([3,4,5]),a=pick([2,3,5,6,7].filter(x=>x<hi*hi)),m1=(1+hi)/2,s1=m1*m1-a>0,lo2=s1?1:m1,hi2=s1?m1:hi,m2=(lo2+hi2)/2,n=pick([5,8,10]);
  return {st:`Usa bisección para hallar la raíz positiva de f(x) = x² − ${a} en el intervalo [1, ${hi}].`,steps:[
  SQ('¿Por qué sirve este intervalo?',[`f(1) < 0 y f(${hi}) > 0: cambia de signo, así que hay una raíz`,'Porque es simétrico','Porque f es par','Porque la derivada es positiva'],'La bisección exige un cambio de signo en los extremos.'),
  SN('¿Primer punto medio?',m1,[hi/2,(hi-1)/2,m1*m1],'',2,'m = (a + b)/2.'),
  SN('¿Segundo punto medio?',m2,[m1,(m1+hi)/2===m2?(1+m1)/2:(m1+hi)/2,m1/2],'',3,`f(${nf(m1,2)}) = ${nf(m1*m1-a,2)}: te quedas con la mitad donde f cambia de signo.`),
  SN(`¿Cota del error tras ${n} iteraciones?`,(hi-1)/Math.pow(2,n),[(hi-1)/n,(hi-1)/Math.pow(2,n-1),1/Math.pow(10,n)],'',5,'El intervalo se divide en dos en cada paso: error ≤ (b − a)/2ⁿ.')]}},
 ()=>{const k=rnd(1,5),b=pick([2,4,6]),h=b/2,T=h/2*(0+2*k*h*h+k*b*b),Sm=h/3*(0+4*k*h*h+k*b*b),ex=k*b*b*b/3;
  return {st:`Integra f(x) = ${k}·x² entre 0 y ${b} con dos subintervalos (h = ${h}).`,steps:[
  SN('¿Resultado con la regla del trapecio?',T,[ex,h*(k*b*b),T/2],'',3,'T = h/2·[f(x₀) + 2f(x₁) + f(x₂)].'),
  SN('¿Resultado con Simpson 1/3?',Sm,[T,h/3*(k*b*b),Sm*2],'',3,'S = h/3·[f(x₀) + 4f(x₁) + f(x₂)].'),
  SN('¿Valor exacto?',ex,[T,k*b*b/2,k*b*b],'',3,`∫k·x² dx = k·x³/3.`),
  SQ('¿Por qué Simpson da el valor exacto aquí?',['Es exacto para polinomios de hasta grado 3','Porque h es pequeño','Por casualidad','Porque usa más puntos que el trapecio'],'Simpson ajusta una parábola y además se cancela el error del término cúbico.')]}},
 ()=>{let a,b,c,d,det;do{a=rnd(1,6);b=rnd(-4,4);c=rnd(-4,4);d=rnd(1,6);det=a*d-b*c}while(det===0||b===0||c===0);const x0=pick([-3,-2,-1,1,2,3,4]),y0=pick([-3,-2,-1,1,2,3,4]),e=a*x0+b*y0,f=c*x0+d*y0;
  return {st:`Resuelve el sistema:\n${a}x ${b<0?'−':'+'} ${Math.abs(b)}y = ${e}\n${c}x ${d<0?'−':'+'} ${Math.abs(d)}y = ${f}`,steps:[
  SN('¿Determinante de la matriz de coeficientes?',det,[a*d+b*c,a*b-c*d,-det],'',0,'det = a₁₁·a₂₂ − a₁₂·a₂₁.'),
  SQ('¿Qué te dice ese determinante?',['Distinto de cero: hay solución única','Cero: infinitas soluciones','Negativo: no hay solución','Nada sobre la solución'],'Si det ≠ 0 la matriz es invertible.'),
  SN('¿Valor de x?',x0,[y0,x0+1,-x0,x0-1,x0+2],'',0,'Cramer: x = (e·a₂₂ − a₁₂·f)/det.'),
  SN('¿Valor de y?',y0,[x0,y0-1,-y0,y0+1,y0+2],'',0,'Cramer: y = (a₁₁·f − e·a₂₁)/det.')]}}
],
cp:[
 ()=>{const m1=rnd(1,5,0.5),T1=rnd(10,30,5),m2=rnd(1,5,0.5),T2=rnd(60,90,5),Tm=(m1*T1+m2*T2)/(m1+m2),Tt=Math.ceil(Tm/5)*5+10,Q=(m1+m2)*4.18*(Tt-Tm);
  return {st:`Se mezclan ${nf(m1,1)} kg/s de agua a ${T1} °C con ${nf(m2,1)} kg/s de agua a ${T2} °C en un estanque adiabático (cp = 4,18 kJ/kg·K). Luego la mezcla se calienta hasta ${Tt} °C.`,steps:[
  SQ('¿Qué balance da la temperatura de mezcla?',['Balance de energía: entalpía que entra = entalpía que sale','Balance de masa','Ley de Fourier','Balance de entropía'],'Mezclador adiabático sin trabajo: Σṁ·h entra = Σṁ·h sale.'),
  SN('¿Temperatura de la mezcla?',Tm,[(T1+T2)/2,(m1*T2+m2*T1)/(m1+m2),T2-T1],'°C',1,'Con igual cp: T = (ṁ₁T₁ + ṁ₂T₂)/(ṁ₁ + ṁ₂).'),
  SN(`¿Calor para llevar la mezcla a ${Tt} °C?`,Q,[(m1+m2)*(Tt-Tm),m1*4.18*(Tt-T1),Q/2],'kW',0,'Q̇ = ṁ·cp·ΔT.'),
  SN('¿Vapor saturado necesario si cede λ = 2257 kJ/kg?',Q/2257,[Q/4.18,2257/Q,Q/2257*3600],'kg/s',3,'ṁ_vapor = Q̇/λ.')]}},
 ()=>{const T=pick([[25,3.17],[30,4.25],[35,5.63]]),phi=pick([50,60,70,80]),pv=phi/100*T[1],w=0.622*pv/(101.3-pv),w2=0.622*1.23/(101.3-1.23),m=rnd(1,5);
  return {st:`Aire a ${T[0]} °C y ${phi}% de humedad relativa, a 101,3 kPa (P_sat a ${T[0]} °C = ${nf(T[1],2)} kPa). Se enfría a 10 °C (P_sat = 1,23 kPa) con ${m} kg/s de aire seco.`,steps:[
  SN('¿Presión parcial del vapor?',pv,[T[1],T[1]/phi,101.3*phi/100],'kPa',2,'p_v = φ·P_sat.'),
  SN('¿Humedad absoluta?',w,[pv/101.3,0.622*pv/101.3*1.1,0.622*T[1]/(101.3-T[1])],'kg agua/kg a.s.',4,'w = 0,622·p_v/(P − p_v).'),
  SQ('¿Por qué condensa agua al enfriar a 10 °C?',['Porque el punto de rocío del aire está sobre 10 °C','Porque baja la presión total','Porque sube la humedad absoluta','Porque el aire seco condensa'],'Si se enfría bajo su punto de rocío, el aire queda saturado y el exceso de vapor condensa.'),
  SN('¿Agua condensada?',m*(w-w2),[m*w,m*w2,w-w2],'kg/s',4,'A 10 °C saturado: w₂ = 0,622·1,23/(101,3 − 1,23). Agua = ṁ_as·(w₁ − w₂).')]}},
 ()=>{const V=rnd(2,10),Q=rnd(0.1,0.5,0.1),C0=rnd(20,100,10),t=rnd(10,40,5),tau=V/Q,C=C0*Math.exp(-t/tau);
  return {st:`Un estanque agitado de ${V} m³ tiene sal a ${C0} kg/m³. Desde t = 0 entra agua pura a ${nf(Q,1)} m³/min y sale el mismo caudal. Mezcla perfecta.`,steps:[
  SQ('¿Qué ecuación describe la sal en el estanque?',['V·dC/dt = −Q·C','dC/dt = Q·C₀','C = C₀ − Q·t','V·dC/dt = Q·C₀'],'Acumulación = entrada − salida, con entrada nula de sal y salida Q·C.'),
  SN('¿Tiempo de residencia τ?',tau,[Q/V,V*Q,tau*60],'min',1,'τ = V/Q.'),
  SN(`¿Concentración a los ${t} min?`,C,[C0*(1-t/tau),C0*Math.exp(-t*tau),C0*Math.exp(-t/tau/2)],'kg/m³',2,'C = C₀·e^(−t/τ).'),
  SN('¿Tiempo para que la concentración baje a la mitad?',tau*Math.log(2),[tau/2,tau,tau*Math.log(10)],'min',1,'t₁/₂ = τ·ln 2.')]}}
],
tc:[
 ()=>{const k=pick([0.04,0.05,0.07]),r1=pick([0.025,0.05]),e=pick([0.02,0.03,0.05]),r2=r1+e,Ti=rnd(150,300,25),To=rnd(30,50,5),L=rnd(10,50,10),q=2*Math.PI*k*L*(Ti-To)/Math.log(r2/r1);
  return {st:`Una tubería de ${r1*200} cm de diámetro externo se aísla con ${e*100} cm de aislante (k = ${k} W/m·K). La superficie interna del aislante está a ${Ti} °C y la externa a ${To} °C. Largo: ${L} m.`,steps:[
  SQ('¿Qué expresión de resistencia usas?',['R = ln(r₂/r₁)/(2πkL), de pared cilíndrica','R = e/(kA), de pared plana','R = 1/(hA)','R = r₂ − r₁'],'En un cilindro el área cambia con r, por eso aparece el logaritmo.'),
  SN('¿Resistencia térmica del aislante?',Math.log(r2/r1)/(2*Math.PI*k*L),[e/(k*2*Math.PI*r1*L),Math.log(r2/r1)/(k*L),Math.log(r1/r2)/(2*Math.PI*k*L)*-2],'K/W',4,'R = ln(r₂/r₁)/(2πkL).'),
  SN('¿Calor perdido?',q,[q*L,(Ti-To)*k*L,q/2],'W',0,'q = ΔT/R.'),
  SN('¿Pérdida por metro de tubería?',q/L,[q,q/L/2,q*L],'W/m',1,'Divide por el largo.')]}},
 ()=>{const Ts=rnd(80,200,20)+273,Ta=298,h=rnd(5,25,5),A=rnd(1,4,0.5),e=pick([0.6,0.8,0.9]),qc=h*A*(Ts-Ta),qr=e*5.67e-8*A*(Ts**4-Ta**4);
  return {st:`Una placa de ${nf(A,1)} m² está a ${Ts-273} °C en aire a 25 °C (h = ${h} W/m²·K). Su emisividad es ${e} y los alrededores están a 25 °C (σ = 5,67×10⁻⁸ W/m²·K⁴).`,steps:[
  SN('¿Calor por convección?',qc,[h*A*(Ts-273),h*(Ts-Ta),qc/A/2],'W',0,'q = h·A·(T_s − T_∞).'),
  SN('¿Calor por radiación?',qr,[e*5.67e-8*A*((Ts-273)**4-25**4),e*5.67e-8*A*(Ts-Ta)**4,qr*2],'W',0,'q = ε·σ·A·(T_s⁴ − T_alr⁴), con T en kelvin.'),
  SN('¿Pérdida total?',qc+qr,[qc,qr,Math.abs(qc-qr)],'W',0,'Los dos mecanismos actúan en paralelo y se suman.'),
  SQ('¿Por qué no puedes despreciar la radiación?',['Porque con convección natural en aire es del mismo orden que la convección','Porque siempre domina','Porque la placa es negra','Porque h es grande'],'Con h bajo, la radiación pesa mucho, sobre todo a temperaturas altas.')]}},
 ()=>{const mc=rnd(1,4,0.5),Tci=rnd(15,25,5),dTc=rnd(20,40,5),Tco=Tci+dTc,Thi=Tco+rnd(30,60,10),Tho=Tci+rnd(15,30,5),U=pick([300,500,800]),Q=mc*4.18*dTc,d1=Thi-Tco,d2=Tho-Tci,L=Math.abs(d1-d2)<1e-9?d1:(d1-d2)/Math.log(d1/d2);
  return {st:`Un intercambiador en contracorriente calienta ${nf(mc,1)} kg/s de agua de ${Tci} a ${Tco} °C (cp = 4,18 kJ/kg·K). El fluido caliente entra a ${Thi} °C y sale a ${Tho} °C. U = ${U} W/m²·K.`,steps:[
  SN('¿Calor transferido?',Q,[mc*dTc,mc*4.18*(Thi-Tho),Q*1000],'kW',1,'Q = ṁ·cp·ΔT del lado frío.'),
  SN('¿ΔT media logarítmica?',L,[(d1+d2)/2,((Thi-Tci)-(Tho-Tco))/Math.log((Thi-Tci)/(Tho-Tco)),d1-d2],'°C',1,`En contracorriente: ΔT₁ = ${Thi} − ${Tco}, ΔT₂ = ${Tho} − ${Tci}.`),
  SN('¿Área necesaria?',Q*1000/(U*L),[Q/(U*L),Q*1000/(U*(d1+d2)/2),Q*1000*U/L],'m²',2,'A = Q/(U·ΔT_ml), con Q en W.'),
  SQ('¿Por qué se prefiere contracorriente?',['Da mayor ΔT_ml y permite que el frío salga más caliente que la salida del caliente','Porque es más barato de fabricar','Porque tiene U más alto','No hay diferencia'],'Con la misma carga térmica, contracorriente necesita menos área.')]}}
],
prev:[
 ()=>{const N=rnd(50,400,10),h=pick([2000,2100,2250]),a=rnd(2,12),d=a*rnd(5,20),HH=N*h,IF=a*1e6/HH,IG=d*1e6/HH;
  return {st:`Una planta tuvo un promedio de ${N} trabajadores en el año, cada uno con ${h} horas trabajadas. Hubo ${a} accidentes con tiempo perdido y ${d} días perdidos en total.`,steps:[
  SN('¿Horas-hombre trabajadas?',HH,[N*h/12,N*8,HH*a],'HH',0,'HH = trabajadores·horas por trabajador.'),
  SN('¿Índice de frecuencia?',IF,[a*1e5/HH,a/HH,a*100/N],'',1,'IF = accidentes·10⁶/HH: accidentes por millón de horas trabajadas.'),
  SN('¿Índice de gravedad?',IG,[d/HH,d*1e3/HH,IF*d],'',0,'IG = días perdidos·10⁶/HH.'),
  SN('¿Tasa de accidentabilidad?',a/N*100,[a/N,IF/100,a*1e6/(N*h)/100],'%',2,'Tasa = accidentes/promedio de trabajadores·100: es la que usan los organismos administradores de la Ley 16.744.')]}},
 ()=>{const L1=pick([88,91,94]),t1=pick([1,2,3]),L2=pick([85,88]),t2=8-t1,T1=8/Math.pow(2,(L1-85)/3),T2=8/Math.pow(2,(L2-85)/3),D=t1/T1+t2/T2;
  return {st:`Un operador está expuesto ${t1} h a ${L1} dB(A) y ${t2} h a ${L2} dB(A) en su jornada de 8 h. El DS 594 fija 85 dB(A) para 8 h, con tasa de intercambio de 3 dB.`,steps:[
  SQ('¿Qué significa la tasa de intercambio de 3 dB?',['Cada 3 dB más, el tiempo permitido se reduce a la mitad','Cada 3 dB más, el tiempo se duplica','Se suman 3 dB por hora','El límite sube 3 dB por turno'],'3 dB más equivale al doble de energía sonora.'),
  SN(`¿Tiempo permitido a ${L1} dB(A)?`,T1,[8/((L1-85)/3),8*Math.pow(2,(L1-85)/3),8/Math.pow(2,(L1-85)/5)],'h',2,'T = 8/2^((L − 85)/3).'),
  SN('¿Dosis de ruido diaria?',D,[t1/T1,(t1+t2)/8,D/2],'',2,'D = Σ C_i/T_i (tiempo expuesto sobre tiempo permitido).'),
  SQ('¿Qué concluyes?',D>1?['Supera el límite (D > 1): hay que controlar el ruido','Cumple el límite','Cumple si usa protector solo media jornada','No se puede concluir']:['Cumple el límite (D ≤ 1), aunque conviene vigilarlo','Supera el límite','Supera el límite solo en la tarde','No se puede concluir'],'La dosis compara con 1 = 100% de lo permitido.')]}},
 ()=>{const P=rnd(1,4),C=rnd(1,4),V=P*C,cl=V<=2?'Tolerable':V<=4?'Moderado':V<=8?'Importante':'Intolerable',cls=['Tolerable','Moderado','Importante','Intolerable'];
  return {st:`En una matriz de riesgo, la probabilidad va de 1 a 4 y la consecuencia de 1 a 4. Nivel = P·C: 1–2 tolerable, 3–4 moderado, 6–8 importante, 9–16 intolerable. Para la tarea de limpiar un estanque con solvente se evaluó P = ${P} y C = ${C}.`,steps:[
  SN('¿Nivel de riesgo?',V,[P+C,Math.max(P,C),V*2],'',0,'Nivel = P·C.'),
  SQ('¿Cómo se clasifica?',[cl,...cls.filter(x=>x!==cl)],'Ubica el producto en la escala que da el enunciado.'),
  SQ('¿Qué medida va primero en la jerarquía de control?',['Eliminar el peligro, por ejemplo limpiando sin entrar al estanque','Entregar EPP','Poner letreros','Capacitar al trabajador'],'Jerarquía: eliminación, sustitución, controles de ingeniería, administrativos y, al final, EPP.'),
  SQ('¿Por qué el EPP va al final?',['Porque no reduce el peligro, solo protege si se usa bien','Porque es caro','Porque la ley lo prohíbe','Porque es lo más eficaz'],'Depende del comportamiento de cada persona y no actúa sobre la fuente.')]}}
],
reac:[
 ()=>{const k=pick([0.05,0.1,0.2,0.5]),X=pick([0.5,0.7,0.8,0.9,0.95]),v=rnd(1,10),tp=-Math.log(1-X)/k,tc=X/(k*(1-X));
  return {st:`La reacción A → B es de primer orden con k = ${k} min⁻¹. Se alimentan ${v} L/min y se quiere una conversión de ${Math.round(X*100)}%. Densidad constante.`,steps:[
  SN('¿Tiempo espacial en un PFR?',tp,[X/k,tc,-Math.log(X)/k],'min',2,'PFR de primer orden: τ = −ln(1 − X)/k.'),
  SN('¿Volumen del PFR?',tp*v,[tp/v,tc*v,tp*v*60],'L',1,'V = τ·v₀.'),
  SN('¿Volumen de un CSTR para la misma conversión?',tc*v,[tp*v,X/k*v,tc/v],'L',1,'CSTR de primer orden: τ = X/[k(1 − X)].'),
  SQ('¿Por qué el CSTR necesita más volumen?',['Opera a la concentración de salida, que es la más baja, y la velocidad es mínima','Porque tiene más pérdidas de calor','Porque mezcla peor','No necesita más'],'Con orden positivo, trabajar siempre a baja concentración es desventajoso.')]}},
 ()=>{const k=pick([0.01,0.02,0.05,0.1]),C0=pick([0.5,1,2]),X=pick([0.5,0.75,0.8,0.9]),t=X/(k*C0*(1-X));
  return {st:`En un reactor batch a volumen constante ocurre 2A → productos con −r_A = k·C_A², k = ${k} L/mol·min y C_A0 = ${C0} mol/L.`,steps:[
  SQ('¿Qué forma integrada usas?',['1/C_A − 1/C_A0 = k·t','ln(C_A0/C_A) = k·t','C_A0 − C_A = k·t','C_A = C_A0·e^(−kt)'],'Segundo orden: el inverso de la concentración crece lineal con t.'),
  SN(`¿Tiempo para ${Math.round(X*100)}% de conversión?`,t,[-Math.log(1-X)/k,X/(k*C0),t*C0*C0],'min',1,'t = X/[k·C_A0·(1 − X)].'),
  SN('¿Concentración de A en ese momento?',C0*(1-X),[C0*X,C0/(1+X),C0*Math.exp(-X)],'mol/L',3,'C_A = C_A0·(1 − X).'),
  SN('¿Vida media?',1/(k*C0),[Math.log(2)/k,1/k,0.5/(k*C0)],'min',1,'Con X = 0,5: t₁/₂ = 1/(k·C_A0). Depende de la concentración inicial.')]}},
 ()=>{const Ea=rnd(40,100,10),T1=rnd(300,340,10),T2=T1+pick([10,20,30]),k1=pick([0.01,0.05,0.1]),k2=k1*Math.exp(-Ea*1000/8.314*(1/T2-1/T1)),T3=T2+10,k3=k1*Math.exp(-Ea*1000/8.314*(1/T3-1/T1));
  return {st:`Una reacción tiene k = ${k1} s⁻¹ a ${T1} K y k = ${nf(k2,4)} s⁻¹ a ${T2} K (R = 8,314 J/mol·K).`,steps:[
  SQ('¿Cómo obtienes Ea con dos datos?',['ln(k₂/k₁) = −Ea/R·(1/T₂ − 1/T₁)','Ea = R·T·ln k','Ea = k₂ − k₁','Con la ley de velocidad'],'Arrhenius en dos temperaturas elimina el factor preexponencial.'),
  SN('¿Energía de activación?',Ea,[Ea/2.303,Ea*8.314/1000,Ea*2],'kJ/mol',1,'Ea = −R·ln(k₂/k₁)/(1/T₂ − 1/T₁).'),
  SN(`¿k a ${T3} K?`,k3,[k2*(T3/T2),k2+(k2-k1),k3*10],'s⁻¹',4,'Aplica Arrhenius desde cualquiera de los dos puntos.'),
  SQ('¿Qué indica una Ea alta?',['Que k es muy sensible a la temperatura','Que la reacción es rápida','Que la reacción es exotérmica','Que el orden es alto'],'La pendiente de ln k vs 1/T es −Ea/R.')]}}
],
elec:[
 ()=>{const I=rnd(5,50,5),t=rnd(1,8),e=pick([0.85,0.9,0.95]),Qc=I*t*3600,ne=Qc/96485,m=ne/2*58.69*e;
  return {st:`Se niquela una pieza con ${I} A durante ${t} h (Ni²⁺ + 2e⁻ → Ni, M = 58,69 g/mol, F = 96485 C/mol). Eficiencia de corriente: ${Math.round(e*100)}%.`,steps:[
  SN('¿Carga que circula?',Qc,[I*t,I*t*60,Qc/1000],'C',0,'Q = I·t, con t en segundos.'),
  SN('¿Moles de electrones?',ne,[Qc/96.485,ne/2,ne*2],'mol',3,'n_e = Q/F.'),
  SN('¿Masa de níquel depositada?',m,[ne*58.69*e,ne/2*58.69,m/e*1.1],'g',2,'m = (n_e/2)·M·η: cada Ni necesita 2 electrones y solo una fracción η de la corriente deposita metal.'),
  SQ('¿A qué se va la corriente que no deposita níquel?',['A reacciones paralelas, sobre todo desprendimiento de H₂','Se pierde como calor en el ánodo','Se acumula en la solución','A oxidar el níquel'],'En medio acuoso, la reducción de H⁺ compite con el metal en el cátodo.')]}},
 ()=>{const cZ=pick([0.01,0.1,1]),cC=pick([0.01,0.1,1]),Qr=cZ/cC,E=1.10-0.0592/2*Math.log10(Qr),G=-2*96485*E/1000;
  return {st:`Pila Zn | Zn²⁺ (${cZ} M) || Cu²⁺ (${cC} M) | Cu a 25 °C. E°(Cu²⁺/Cu) = +0,34 V y E°(Zn²⁺/Zn) = −0,76 V.`,steps:[
  SQ('¿Cuál electrodo es el ánodo?',['El de zinc, porque tiene el potencial más negativo y se oxida','El de cobre','Ambos','Depende de la concentración'],'El ánodo es donde ocurre la oxidación: el metal más activo.'),
  SN('¿Potencial estándar de la pila?',1.10,[0.42,-1.10,0.34],'V',2,'E° = E°cátodo − E°ánodo = 0,34 − (−0,76).'),
  SN('¿Potencial de la pila con estas concentraciones?',E,[1.10-0.0592*Math.log10(Qr),1.10+0.0592/2*Math.log10(Qr),1.10],'V',3,'Nernst: E = E° − (0,0592/2)·log([Zn²⁺]/[Cu²⁺]).'),
  SN('¿ΔG de la reacción?',G,[-G,-96485*E/1000,G*1000],'kJ/mol',1,'ΔG = −n·F·E, con n = 2.')]}},
 ()=>{const i=pick([5,10,20,50])*1e-6,cr=i*55.85/(2*96485*7.87),mm=cr*3.156e7*10,e=rnd(2,6);
  return {st:`Una tubería de acero (Fe → Fe²⁺ + 2e⁻; M = 55,85 g/mol; ρ = 7,87 g/cm³) se corroe con densidad de corriente de corrosión i = ${i*1e6} µA/cm². Espesor útil disponible: ${e} mm. F = 96485 C/mol.`,steps:[
  SQ('¿Qué representa i_corr?',['La velocidad de la disolución anódica del metal, expresada como corriente por área','La corriente que entrega una fuente externa','La resistencia del electrolito','El potencial de corrosión'],'En corrosión libre, la corriente anódica iguala a la catódica y mide cuánto metal se disuelve.'),
  SN('¿Pérdida de masa por área?',i*55.85/(2*96485)*3.156e7,[i*55.85/96485*3.156e7,i*55.85/(2*96485),i*3.156e7],'g/cm²·año',3,'ṁ/A = i·M/(n·F), multiplicado por 3,156×10⁷ s/año.'),
  SN('¿Velocidad de penetración?',mm,[mm/10,mm*7.87,mm*2],'mm/año',3,'Divide la pérdida de masa por la densidad y pasa de cm a mm.'),
  SN('¿Vida útil estimada?',e/mm,[e*mm,e/mm/10,mm/e],'años',0,'Vida = espesor disponible / velocidad de penetración.')]}}
],
tm:[
 ()=>{const D=pick([1,2,5])*1e-9,c1=rnd(1,5),c2=rnd(0,0.5,0.1),L=pick([1,2,5])*1e-3,A=rnd(1,5),N=D*(c1-c2)*1000/L;
  return {st:`Un soluto difunde en estado estacionario a través de una película de agua estancada de ${L*1000} mm. Las concentraciones a cada lado son ${c1} y ${nf(c2,1)} mol/L, y D = ${D*1e9}×10⁻⁹ m²/s. Área: ${A} m².`,steps:[
  SQ('¿Qué ley usas?',['Primera ley de Fick: N = D·Δc/L','Ley de Henry','Segunda ley de Fick','Ley de Raoult'],'Estado estacionario en una película: el perfil es lineal.'),
  SN('¿Diferencia de concentración en mol/m³?',(c1-c2)*1000,[c1-c2,(c1+c2)*1000,(c1-c2)/1000],'mol/m³',0,'1 mol/L = 1000 mol/m³.'),
  SN('¿Flux molar?',N,[N/1000,D*(c1-c2)/L,N*L],'mol/m²·s',6,'N = D·Δc/L.'),
  SN('¿Moles transferidos en una hora?',N*A*3600,[N*A,N*3600,N*A*60],'mol',3,'n = N·A·t.')]}},
 ()=>{const H=pick([30,40,60]),y=pick([0.02,0.05,0.1]),P=pick([1,2,5]),pA=y*P,x=pA/H;
  return {st:`Un gas con ${y*100}% molar de un soluto A está a ${P} atm en contacto con agua. Para A en agua, la constante de Henry es H = ${H} atm (p_A = H·x_A).`,steps:[
  SN('¿Presión parcial de A?',pA,[y,P,pA*H],'atm',3,'p_A = y_A·P.'),
  SN('¿Fracción molar de A en el agua en equilibrio?',x,[pA*H,y/H,x*10],'',5,'x_A = p_A/H.'),
  SN('¿Concentración de A en el agua?',x*55.5,[x,x*18,x*1000],'mol/L',4,'En solución diluida: c_A ≈ x_A·55,5 mol/L (moles de agua por litro).'),
  SQ('¿Qué haces para absorber más A?',['Subir la presión o bajar la temperatura','Subir la temperatura','Bajar la presión','Agregar un gas inerte a presión constante'],'Más p_A da más x_A, y en frío H suele ser menor (el gas es más soluble).')]}},
 ()=>{const a=pick([2,2.5,3,4]),xF=pick([0.3,0.4,0.5]),xD=pick([0.9,0.95]),ys=a*xF/(1+(a-1)*xF),Rm=(xD-ys)/(ys-xF),f=pick([1.2,1.5,2]);
  return {st:`Una columna separa una mezcla binaria con volatilidad relativa α = ${a}. Alimentación líquido saturado con x_F = ${xF}. Destilado con x_D = ${xD}.`,steps:[
  SQ('¿Dónde corta la línea q a la curva de equilibrio?',['En x = x_F, porque la alimentación es líquido saturado (línea vertical)','En y = x_F','En x = x_D','En el origen'],'Con q = 1 la línea q es vertical.'),
  SN('¿y en equilibrio con x_F?',ys,[a*xF,xF,xF/(1+(a-1)*xF)],'',3,'y* = α·x/[1 + (α − 1)·x].'),
  SN('¿Reflujo mínimo?',Rm,[(xD-xF)/(ys-xF),(xD-ys)/(xD-xF),Rm*f],'',2,'R_min = (x_D − y*)/(y* − x_F), del pinch en la alimentación.'),
  SN(`¿Reflujo de operación si R = ${f}·R_min?`,Rm*f,[Rm,Rm+f,Rm/f],'',2,'Valores típicos de operación: 1,2 a 1,5 veces el mínimo.')]}}
],
eco:[
 ()=>{const P=rnd(10,100,10)*1e6,i=pick([6,8,10,12])/100,n=pick([5,8,10]),F=P*Math.pow(1+i,n),A=P*i*Math.pow(1+i,n)/(Math.pow(1+i,n)-1);
  return {st:`Una empresa pide un crédito de $${nf(P/1e6,0)} millones al ${Math.round(i*100)}% anual compuesto a ${n} años.`,steps:[
  SN('¿Cuánto debería pagar si lo paga todo al final?',F/1e6,[P*(1+i*n)/1e6,P*i*n/1e6,P/1e6],'millones $',1,'F = P·(1 + i)ⁿ.'),
  SN('¿Cuota anual constante (al final de cada año)?',A/1e6,[P/n/1e6,F/n/1e6,P*i/1e6],'millones $',2,'A = P·i·(1 + i)ⁿ/[(1 + i)ⁿ − 1].'),
  SN('¿Total pagado con cuotas?',A*n/1e6,[F/1e6,P/1e6,A/1e6],'millones $',1,'n cuotas de A.'),
  SQ('¿Por qué con cuotas se paga menos total que con pago único al final?',['Porque se va amortizando capital y los intereses se calculan sobre un saldo menor','Porque la tasa es menor','Porque no se cobran intereses','Se paga lo mismo'],'Es el mismo valor presente: lo que cambia es cuándo se paga.')]}},
 ()=>{const I=rnd(100,500,50),F=Math.round(I*rnd(15,35,5)/100),i=pick([8,10,12])/100,n=pick([5,8,10]),pa=(1-Math.pow(1+i,-n))/i,V=-I+F*pa;
  return {st:`Un proyecto requiere invertir $${I} millones hoy y genera flujos de $${F} millones al año durante ${n} años. Tasa de descuento: ${Math.round(i*100)}%.`,steps:[
  SN('¿Período de recuperación simple?',I/F,[F/I,I/F/(1+i),n],'años',1,'Payback = inversión/flujo anual (sin descontar).'),
  SN('¿Factor de valor presente de la anualidad (P/A)?',pa,[n,n/(1+i),1/pa],'',3,'(P/A) = [1 − (1 + i)⁻ⁿ]/i.'),
  SN('¿VAN?',V,[-I+F*n,F*pa,-I+F*n/(1+i)],'millones $',1,'VAN = −I + F·(P/A).'),
  SQ('¿Qué decides?',V>0?['Aceptar: el VAN es positivo','Rechazar: el VAN es positivo','Aceptar solo si el payback es menor a 1 año','No se puede decidir sin la TIR']:['Rechazar: el VAN es negativo','Aceptar: el payback es aceptable','Aceptar: los flujos son positivos','No se puede decidir sin la TIR'],'El criterio de VAN: se acepta si VAN > 0 a la tasa de descuento.')]}},
 ()=>{const i=pick([8,10,12])/100,IA=rnd(50,100,10),CA=rnd(10,20,2),IB=IA+rnd(20,60,10),CB=CA-rnd(2,8,2),n=pick([5,8,10]),ap=i*Math.pow(1+i,n)/(Math.pow(1+i,n)-1),cA=IA*ap+CA,cB=IB*ap+CB;
  return {st:`Hay que elegir una bomba. A: inversión $${IA} millones y operación $${CA} millones/año. B: inversión $${IB} millones y operación $${CB} millones/año. Ambas duran ${n} años, sin valor residual. Tasa: ${Math.round(i*100)}%.`,steps:[
  SQ('¿Qué criterio usas si las dos hacen el mismo servicio?',['Menor costo anual equivalente (CAE)','Menor inversión','Mayor VAN de los ingresos','Menor costo de operación'],'Con el mismo servicio solo se comparan costos, llevados a una base anual común.'),
  SN('¿Factor de recuperación de capital (A/P)?',ap,[1/n,i,ap*n],'',4,'(A/P) = i·(1 + i)ⁿ/[(1 + i)ⁿ − 1].'),
  SN('¿CAE de la bomba B?',cB,[IB/n+CB,IB*ap,cA],'millones $/año',2,'CAE = I·(A/P) + costo anual de operación.'),
  SQ('¿Cuál conviene?',cA<cB?[`A (CAE ${nf(cA,2)} contra ${nf(cB,2)})`,'B','Da lo mismo','La de menor costo de operación']:[`B (CAE ${nf(cB,2)} contra ${nf(cA,2)})`,'A','Da lo mismo','La de menor inversión'],'Se elige el menor CAE.')]}}
],
rq2:[
 ()=>{const T0=rnd(300,350,10),dH=rnd(40,100,10),cp=pick([100,150,200]),X=pick([0.5,0.7,0.8,0.9]),dT=dH*1000/cp,Tmax=T0+rnd(40,120,20);
  return {st:`La reacción exotérmica A → B (ΔH_r = −${dH} kJ/mol) ocurre en un reactor adiabático. A entra puro a ${T0} K y Σθ·cp = ${cp} J/mol·K por mol de A alimentado.`,steps:[
  SQ('¿Cómo se relacionan T y X en un reactor adiabático?',['Linealmente: T = T₀ + (−ΔH_r)·X/Σθcp','Exponencialmente, por Arrhenius','No se relacionan','T baja al aumentar X'],'El balance de energía adiabático da una recta T vs X.'),
  SN('¿Aumento adiabático de temperatura para conversión total?',dT,[dH/cp,dT/2,dH*cp/1000],'K',0,'ΔT_ad = (−ΔH_r)/Σθcp, con ΔH en J/mol.'),
  SN(`¿Temperatura de salida con X = ${X}?`,T0+dT*X,[T0+dT,T0+dT*(1-X),T0*X],'K',0,'T = T₀ + ΔT_ad·X.'),
  SN(`Si el catalizador no tolera más de ${Tmax} K, ¿qué conversión máxima permite una sola etapa?`,Math.min(1,(Tmax-T0)/dT),[(Tmax-T0)/dH,Tmax/T0-1,1],'',2,'X_máx = (T_máx − T₀)/ΔT_ad. Para pasar de ahí se usan etapas con enfriamiento intermedio.')]}},
 ()=>{const L=pick([1,2,3,5])*1e-3,k=pick([1,5,10,20]),De=pick([1,2,5])*1e-8,phi=L*Math.sqrt(k/De),eta=Math.tanh(phi)/phi;
  return {st:`Una pastilla de catalizador tipo placa tiene semiespesor L = ${L*1000} mm. Reacción de primer orden con k = ${k} s⁻¹ (por volumen de pastilla) y difusividad efectiva D_e = ${De*1e8}×10⁻⁸ m²/s.`,steps:[
  SN('¿Módulo de Thiele?',phi,[L*Math.sqrt(De/k),L*k/De,phi*phi],'',2,'φ = L·√(k/D_e).'),
  SN('¿Factor de efectividad?',eta,[1/phi,Math.tanh(phi),eta*phi],'',3,'Placa, primer orden: η = tanh(φ)/φ.'),
  SQ('¿Qué controla la velocidad?',phi>3?['La difusión interna: el centro de la pastilla casi no trabaja','La reacción química','La transferencia externa','Nada, η = 1']:phi<0.4?['La reacción química: la difusión interna casi no limita','La difusión interna','La transferencia externa','Ambas por igual']:['Las dos: reacción y difusión interna pesan parecido','Solo la reacción','Solo la difusión','La transferencia externa'],'φ grande → η ≈ 1/φ; φ chico → η ≈ 1.'),
  SQ('¿Cómo subirías η?',['Usar pastillas más pequeñas','Usar pastillas más grandes','Subir k','Bajar D_e'],'Bajar L baja φ y aumenta η.')]}},
 ()=>{const kc=pick([0.01,0.02,0.05]),kr=pick([0.005,0.02,0.1]),Cb=pick([1,2,5]),ko=1/(1/kc+1/kr),r=ko*Cb,Cs=r/kr;
  return {st:`Una reacción de primer orden ocurre en la superficie de un catalizador (k_r = ${kr} m/s). El coeficiente de transferencia de masa externa es k_c = ${kc} m/s y la concentración en el seno del fluido es ${Cb} mol/m³.`,steps:[
  SQ('¿Cómo se combinan las dos etapas en serie?',['Como resistencias en serie: 1/k_o = 1/k_c + 1/k_r','Se suman: k_o = k_c + k_r','Domina siempre k_r','Se multiplican'],'En estado estacionario el flux que llega por difusión es el que reacciona.'),
  SN('¿Constante global k_o?',ko,[kc+kr,kc*kr,Math.min(kc,kr)*2],'m/s',4,'k_o = 1/(1/k_c + 1/k_r).'),
  SN('¿Velocidad por área de catalizador?',r,[kr*Cb,kc*Cb,r*2],'mol/m²·s',4,'r = k_o·C_b.'),
  SN('¿Concentración en la superficie?',Cs,[Cb,0,Cb-Cs],'mol/m³',3,'C_s = r/k_r. Si C_s ≪ C_b, controla la transferencia externa.')]}}
],
opu:[
 ()=>{const qm=rnd(50,200,10),K=pick([0.05,0.1,0.2]),C0=rnd(50,200,10),Ce=Math.round(C0*pick([0.1,0.2,0.3])),V=rnd(1,10),q=qm*K*Ce/(1+K*Ce),m=V*(C0-Ce)/q;
  return {st:`Se tratan ${V} m³ de agua con ${C0} mg/L de un colorante usando carbón activado en un estanque agitado hasta el equilibrio. Isoterma de Langmuir: q = q_máx·K·C/(1 + K·C), con q_máx = ${qm} mg/g y K = ${K} L/mg. Se quiere dejar ${Ce} mg/L.`,steps:[
  SN('¿Capacidad del carbón en equilibrio con la salida?',q,[qm,qm*K*C0/(1+K*C0),qm*K*Ce],'mg/g',1,'El carbón queda en equilibrio con la concentración final, no con la inicial.'),
  SN('¿Masa de colorante removida?',V*(C0-Ce)/1000,[V*C0/1000,V*(C0-Ce),V*Ce/1000],'kg',3,'m = V·(C₀ − C_e). 1 m³ = 1000 L.'),
  SN('¿Carbón necesario?',m,[V*(C0-Ce)/qm,V*C0/q,m/1000],'kg',2,'m_carbón = masa removida/q_e. Ojo con las unidades: pasa todo a mg y g.'),
  SQ('¿Por qué una columna rinde más que un estanque agitado?',['El carbón de la entrada se equilibra con la concentración alta y carga más','Porque tiene más área','Porque no necesita isoterma','No rinde más'],'En lecho fijo el adsorbente se satura con C₀, no con la concentración baja de salida.')]}},
 ()=>{const Ss=rnd(100,500,50),X1=rnd(0.3,0.6,0.05),X2=rnd(0.05,0.15,0.05),A=rnd(5,20,5),Rc=rnd(0.5,2,0.5),W=Ss*(X1-X2);
  return {st:`Se secan ${Ss} kg de sólido seco desde X₁ = ${nf(X1,2)} hasta X₂ = ${nf(X2,2)} kg agua/kg sólido seco. Toda la operación ocurre en el período de velocidad constante, con R_c = ${nf(Rc,1)} kg/m²·h y área de secado ${A} m².`,steps:[
  SQ('¿Por qué se usa base seca?',['Porque el sólido seco no cambia durante el secado','Porque es más exacto','Porque el agua no se evapora','Por costumbre'],'La masa de sólido seco es constante: sirve de base.'),
  SN('¿Agua evaporada?',W,[Ss*X1,Ss*(X1-X2)/(1+X1),W*A],'kg',1,'W = S_s·(X₁ − X₂).'),
  SN('¿Tiempo de secado?',W/(A*Rc),[W/Rc,W*A/Rc,W/(A*Rc)*60],'h',2,'t = S_s·(X₁ − X₂)/(A·R_c).'),
  SQ('¿Qué pasaría bajo la humedad crítica?',['La velocidad cae y el tiempo real sería mayor','La velocidad sube','Nada cambia','El sólido absorbe agua'],'Bajo X_c el agua debe migrar desde el interior: velocidad decreciente.')]}},
 ()=>{const K=pick([2,3,4,5]),F=rnd(50,200,50),S=F*pick([0.5,1,2]),f1=1/(1+K*S/F),f2=Math.pow(1/(1+K*S/(2*F)),2);
  return {st:`Se extrae un soluto de ${F} kg de solución acuosa con ${S} kg de solvente inmiscible. Coeficiente de distribución K = ${K} (concentración en solvente/concentración en agua, en base másica).`,steps:[
  SQ('¿Qué supones en cada etapa?',['Equilibrio: y = K·x a la salida de la etapa','Que todo el soluto pasa al solvente','Que el solvente se mezcla con el agua','Nada'],'Etapa ideal: las dos fases salen en equilibrio.'),
  SN('¿Fracción de soluto que queda en el agua con una etapa?',f1*100,[(1-f1)*100,1/K*100,f2*100],'%',1,'Balance: x₁/x₀ = 1/(1 + K·S/F).'),
  SN('¿Y si divides el solvente en dos etapas iguales?',f2*100,[f1*100,f1*f1*100,(1-f2)*100],'%',1,'(1/(1 + K·S/2F))², porque cada etapa usa la mitad del solvente.'),
  SQ('¿Qué conclusión sacas?',['Con el mismo solvente total, varias etapas extraen más que una','Una etapa siempre es mejor','Da igual','Depende solo de K'],'Es la idea detrás de la extracción multietapa y en contracorriente.')]}}
],
sim:[
 ()=>{const F0=rnd(50,200,10),X=pick([0.4,0.5,0.6]),R1=F0*(1-X),R2=(F0+R1)*(1-X),Rinf=F0*(1-X)/X;
  return {st:`En un simulador, un reactor (conversión por paso ${Math.round(X*100)}%) y un separador ideal que recicla todo el A sin reaccionar forman un lazo. Alimentación fresca: ${F0} mol/h de A. Se corta la corriente de reciclo y se parte con R₀ = 0.`,steps:[
  SQ('¿Para qué se corta (tear) la corriente de reciclo?',['Para poder calcular el lazo en secuencia y luego iterar hasta converger','Para eliminar el reciclo','Porque el simulador no acepta reciclos','Para ahorrar equipos'],'Es la base del método secuencial modular.'),
  SN('¿Reciclo calculado en la primera iteración?',R1,[F0,F0*X,0],'mol/h',1,'R₁ = (F₀ + R₀)·(1 − X).'),
  SN('¿Reciclo en la segunda iteración?',R2,[R1,F0*(1-X)*2,R1*X],'mol/h',1,'R₂ = (F₀ + R₁)·(1 − X).'),
  SN('¿Valor convergido del reciclo?',Rinf,[R2,F0/X,F0*(1-X)],'mol/h',1,'En la solución R = (F₀ + R)·(1 − X), así que R = F₀·(1 − X)/X.')]}},
 ()=>{let z,K1,K2;do{z=pick([0.3,0.4,0.5,0.6]);K1=pick([2,2.5,3]);K2=pick([0.3,0.4,0.5])}while(!(z*(K1-1)+(1-z)*(K2-1)>0.02&&z*(K1-1)/K1+(1-z)*(K2-1)/K2<-0.02));const f=V=>z*(K1-1)/(1+V*(K1-1))+(1-z)*(K2-1)/(1+V*(K2-1));let a=0,b=1;for(let i=0;i<60;i++){const m=(a+b)/2;if(f(m)>0)a=m;else b=m}const V=(a+b)/2,x1=z/(1+V*(K1-1)),y1=K1*x1;
  return {st:`Un flash recibe una mezcla binaria con z₁ = ${z}. A la T y P del separador, K₁ = ${K1} y K₂ = ${K2}.`,steps:[
  SQ('¿Qué ecuación resuelve el simulador?',['Rachford-Rice: Σ z_i(K_i − 1)/[1 + V(K_i − 1)] = 0','Raoult para cada componente por separado','La ecuación de Antoine','Un balance de energía solo'],'Combina balances por componente, equilibrio y Σx = Σy.'),
  SN('¿Fracción vaporizada V/F?',V,[z,1-V,(K1-1)/(K1-K2)],'',3,'Resuelve Rachford-Rice (bisección o Newton) entre 0 y 1.'),
  SN('¿Fracción de 1 en el líquido?',x1,[z,y1,z/K1],'',3,'x₁ = z₁/[1 + V(K₁ − 1)].'),
  SN('¿Fracción de 1 en el vapor?',y1,[x1,z,1-x1],'',3,'y₁ = K₁·x₁.')]}},
 ()=>{const k=pick([0.1,0.2,0.3,0.5]),h=pick([0.5,1,2]),y0=pick([1,2,5,10]),kh=k*h,ye=y0*(1-kh),yh=y0*(1-kh+kh*kh/2),yx=y0*Math.exp(-kh);
  return {st:`Resuelve dy/dt = −${k}·y con y(0) = ${y0} y un paso h = ${h}. Compara Euler y Heun (RK2).`,steps:[
  SN('¿y(h) con Euler?',ye,[y0*(1+kh),yx,yh],'',4,'y₁ = y₀ + h·f(y₀).'),
  SN('¿y(h) con Heun?',yh,[ye,y0*(1-kh/2),yx],'',4,'Predice con Euler, evalúa la pendiente al final y promedia: y₁ = y₀ + h/2·[f(y₀) + f(y₁*)].'),
  SN('¿Valor exacto?',yx,[ye,yh,y0*Math.exp(kh)],'',4,'y = y₀·e^(−k·t).'),
  SQ('¿Qué se concluye?',['Heun queda más cerca del exacto: su error local es de orden h³ y el de Euler de orden h²','Euler es más exacto','Son iguales','El exacto no se puede calcular'],'RK2 es de segundo orden global; Euler, de primero.')]}}
],
amb:[
 ()=>{const k=pick([0.1,0.15,0.2,0.23]),B5=rnd(100,300,20),L0=B5/(1-Math.exp(-5*k)),t=pick([3,10,20]);
  return {st:`Un agua residual tiene DBO₅ = ${B5} mg/L y constante de desoxigenación k = ${k} d⁻¹ (base e).`,steps:[
  SQ('¿Qué modelo describe la DBO ejercida?',['DBO_t = L₀·(1 − e^(−kt)), de primer orden','DBO_t = L₀·k·t','DBO_t = L₀·e^(−kt)','DBO_t = constante'],'La materia orgánica remanente decae con primer orden; la DBO ejercida es lo consumido.'),
  SN('¿DBO última L₀?',L0,[B5*(1-Math.exp(-5*k)),B5/Math.exp(-5*k),B5*5*k],'mg/L',0,'L₀ = DBO₅/(1 − e^(−5k)).'),
  SN(`¿DBO a ${t} días?`,L0*(1-Math.exp(-k*t)),[L0*Math.exp(-k*t),B5*t/5,L0],'mg/L',0,'DBO_t = L₀·(1 − e^(−kt)).'),
  SN('¿Qué fracción de L₀ representa la DBO₅?',(1-Math.exp(-5*k))*100,[Math.exp(-5*k)*100,5*k*100,50],'%',1,'DBO₅/L₀ = 1 − e^(−5k).')]}},
 ()=>{const g=pick([['SO₂',64.06],['NO₂',46.01],['CO',28.01]]),ppm=rnd(100,800,50),Q=rnd(5,30,5)*1000,lim=pick([500,800,1000]),C=ppm*g[1]/24.45;
  return {st:`Una chimenea emite ${Q} m³/h de gases (a 25 °C y 1 atm) con ${ppm} ppm (vol) de ${g[0]} (M = ${g[1]} g/mol). La norma de emisión es ${lim} mg/m³.`,steps:[
  SQ('¿Qué significa ppm en volumen para un gas?',['Moles (o volúmenes) de contaminante por millón de moles de gas','Miligramos por kilogramo','Miligramos por litro','Partes por mil'],'Para gases ideales, fracción en volumen = fracción molar.'),
  SN('¿Concentración en mg/m³?',C,[ppm*24.45/g[1],ppm*g[1]/22.4,ppm],'mg/m³',0,'C = ppm·M/24,45 a 25 °C y 1 atm.'),
  SN('¿Emisión másica?',C*Q/1e6,[C*Q/1e3,ppm*Q/1e6,C*Q],'kg/h',2,'Ṁ = C·Q, pasando de mg a kg.'),
  SQ('¿Cumple la norma?',C<=lim?['Sí, está bajo el límite','No, lo supera','Solo de noche','No se puede saber']:['No, supera el límite','Sí, cumple','Cumple si se diluye con aire','No se puede saber'],'Compara mg/m³ con mg/m³, en las mismas condiciones de referencia.')]}},
 ()=>{const Q=rnd(2000,10000,1000),SOR=pick([30,40,50]),h=pick([3,3.5,4]),A=Q/SOR,td=A*h/Q*24;
  return {st:`Un sedimentador primario recibe ${Q} m³/d. Se diseña con una carga superficial de ${SOR} m³/m²·d y ${nf(h,1)} m de profundidad.`,steps:[
  SQ('¿Qué representa la carga superficial?',['La velocidad de sedimentación mínima de las partículas que se remueven por completo','El caudal total','La concentración de sólidos','La velocidad del agua en la tubería'],'En un sedimentador ideal, se remueve toda partícula con v_s ≥ Q/A.'),
  SN('¿Área superficial necesaria?',A,[Q*SOR,Q/SOR/h,A*h],'m²',0,'A = Q/carga superficial.'),
  SN('¿Diámetro si es circular?',Math.sqrt(4*A/Math.PI),[Math.sqrt(A),A/Math.PI,Math.sqrt(A/Math.PI)],'m',1,'A = π·D²/4.'),
  SN('¿Tiempo de retención hidráulico?',td,[A*h/Q,h/SOR,td*60],'h',2,'TRH = V/Q = A·h/Q, pasado a horas.')]}}
],
ctrl:[
 ()=>{const K=pick([0.5,1.5,2,4]),tau=pick([2,5,10]),du=pick([1,2,5]),t=pick([1,2,3])*tau/2,y=K*du*(1-Math.exp(-t/tau));
  return {st:`Un proceso de primer orden tiene G(s) = ${K}/(${tau}s + 1), con tiempo en minutos. Se aplica un escalón de ${du} unidades en la entrada.`,steps:[
  SN('¿Cambio final de la salida?',K*du,[K,du/K,K*du*0.632],'',2,'Valor final = K·Δu.'),
  SN(`¿Cambio de la salida a los ${nf(t,1)} min?`,y,[K*du*t/tau,K*du*Math.exp(-t/tau),K*du],'',3,'y(t) = K·Δu·(1 − e^(−t/τ)).'),
  SN('¿Tiempo para llegar al 95% del cambio?',3*tau,[tau,5*tau,0.95*tau],'min',1,'1 − e^(−3) ≈ 0,95: unas 3 constantes de tiempo.'),
  SQ('¿Qué pasa a t = τ?',['La salida lleva el 63,2% del cambio final','La salida llega al valor final','La salida lleva el 50%','La pendiente es cero'],'1 − e^(−1) = 0,632.')]}},
 ()=>{const Kp=pick([0.5,1,2]),Kc=pick([1,2,4,8]),KK=Kc*Kp,off=1/(1+KK),tgt=pick([0.05,0.1]),Kn=(1/tgt-1)/Kp;
  return {st:`Un proceso de primer orden con ganancia K_p = ${Kp} se controla con un controlador proporcional K_c = ${Kc}. Se aplica un escalón unitario en el set point.`,steps:[
  SN('¿Ganancia de lazo K_c·K_p?',KK,[Kc+Kp,Kc/Kp,1+KK],'',2,'Producto de las ganancias del lazo.'),
  SN('¿Valor final de la salida?',KK/(1+KK),[1,1/(1+KK),KK],'',3,'Lazo cerrado: y(∞) = K_cK_p/(1 + K_cK_p).'),
  SN('¿Offset?',off,[0,KK/(1+KK),1/KK],'',3,'Offset = 1 − y(∞) = 1/(1 + K_cK_p).'),
  SN(`¿K_c necesario para un offset de ${tgt}?`,Kn,[1/(tgt*Kp),Kn*Kp,(1-tgt)/Kp],'',1,'1/(1 + K_cK_p) = offset → K_c = (1/offset − 1)/K_p. Sin acción integral nunca llega a cero.')]}},
 ()=>{const tau=pick([1,2,3]),z=pick([0.3,0.5,0.7,1.5]),a=tau*tau,b=2*z*tau,os=z<1?Math.exp(-Math.PI*z/Math.sqrt(1-z*z))*100:0;
  return {st:`Un proceso tiene G(s) = 1/(${nf(a,1)}s² + ${nf(b,1)}s + 1).`,steps:[
  SQ('¿Con qué forma estándar comparas?',['K/(τ²s² + 2ζτs + 1)','K/(τs + 1)','K·e^(−θs)','K/s'],'Forma estándar de segundo orden.'),
  SN('¿Factor de amortiguamiento ζ?',z,[b,b/a,z*2],'',2,`τ = √${nf(a,1)} = ${tau}; ζ = ${nf(b,1)}/(2τ).`),
  SQ('¿Cómo responde a un escalón?',z<1?['Subamortiguado: oscila y sobrepasa el valor final','Sobreamortiguado','Críticamente amortiguado','Inestable']:['Sobreamortiguado: sin oscilación, lento','Subamortiguado','Críticamente amortiguado','Inestable'],'ζ < 1 oscila, ζ = 1 crítico, ζ > 1 sobreamortiguado.'),
  SN('¿Sobrepaso?',os,z<1?[z*100,Math.exp(-Math.PI*z)*100,100-os]:[10,5,100],'%',1,'OS = exp(−πζ/√(1 − ζ²)). Si ζ ≥ 1, no hay sobrepaso.')]}}
],
dpp:[
 ()=>{const C1=rnd(50,300,10),I1=pick([397,500,567]),I2=pick([700,750,800]),f=pick([[3.10,'sólidos'],[3.63,'sólidos y fluidos'],[4.74,'fluidos']]),C2=C1*I2/I1;
  return {st:`Un equipo costó US$${C1} mil cuando el índice CEPCI era ${I1}. Hoy el índice es ${I2}. La planta procesa ${f[1]} (factor de Lang ${nf(f[0],2)}).`,steps:[
  SQ('¿Para qué sirve el CEPCI?',['Para llevar costos de equipos de una fecha a otra por la inflación','Para escalar por capacidad','Para calcular impuestos','Para estimar mano de obra'],'Es un índice de costos de plantas químicas en el tiempo.'),
  SN('¿Costo actualizado del equipo?',C2,[C1*I1/I2,C1+I2-I1,C1],'mil US$',0,'C₂ = C₁·(I₂/I₁).'),
  SN('¿Inversión fija estimada con Lang?',C2*f[0],[C2,C1*f[0],C2/f[0]],'mil US$',0,'Capital fijo ≈ factor de Lang·costo de equipos.'),
  SQ('¿Qué precisión tiene esta estimación?',['Baja, de orden de magnitud o estudio (±30% o más)','Exacta','±1%','Igual que una cotización definitiva'],'Los factores globales sirven para etapas tempranas.')]}},
 ()=>{const P=rnd(10,100,10)*1000,h=8000,y=pick([0.8,0.85,0.9,0.95]),r=pick([0.6,0.8,1.2]),pr=rnd(200,800,50);
  return {st:`Una planta debe producir ${nf(P,0)} t/año de producto. Opera ${h} h/año. El rendimiento es ${y} kg de producto por kg de materia prima y la materia prima cuesta US$${pr}/t.`,steps:[
  SQ('¿Por qué se usa 8000 h/año y no 8760?',['Para dejar tiempo a mantenciones y detenciones','Porque los años tienen 8000 h','Por normativa','Porque la planta funciona solo de día'],'Un factor de servicio de ~91% es típico.'),
  SN('¿Producción horaria?',P*1000/h,[P/h,P*1000/8760,P*1000/h/24],'kg/h',0,'kg/h = t/año·1000/h de operación.'),
  SN('¿Materia prima necesaria?',P/y,[P*y,P,P/y/1000],'t/año',0,'MP = producto/rendimiento.'),
  SN('¿Costo anual de materia prima?',P/y*pr/1e6,[P*pr/1e6,P*y*pr/1e6,P/y*pr/1e3],'millones US$',2,'Costo = t/año·precio.')]}},
 ()=>{const FCI=rnd(20,100,10),COL=rnd(1,4,0.5),CUT=rnd(2,10,1),CWT=rnd(0.5,2,0.5),CRM=rnd(10,40,5),P=rnd(20,80,10),COM=0.18*FCI+2.73*COL+1.23*(CUT+CWT+CRM);
  return {st:`Estimación de costo de manufactura (Turton): COM = 0,18·FCI + 2,73·C_OL + 1,23·(C_UT + C_WT + C_RM). Datos en millones US$/año: FCI = ${FCI} (millones US$), mano de obra ${nf(COL,1)}, servicios ${CUT}, tratamiento de residuos ${nf(CWT,1)} y materias primas ${CRM}. Producción: ${P} mil t/año.`,steps:[
  SQ('¿Qué agrupa el término 0,18·FCI?',['Costos que dependen de la inversión: depreciación, mantención, seguros e impuestos locales','La materia prima','Solo la mano de obra','Los servicios'],'Turton agrupa los costos proporcionales al capital fijo.'),
  SN('¿Costo de manufactura anual?',COM,[0.18*FCI+COL+CUT+CWT+CRM,COM-0.18*FCI,COM*1.23],'millones US$/año',1,'Reemplaza en la ecuación.'),
  SN('¿Costo por tonelada?',COM*1e6/(P*1000),[COM/P,COM*1e3/P*10,COM*1e6/P],'US$/t',0,'COM/producción.'),
  SQ('¿Qué término suele pesar más en procesos químicos?',['Las materias primas','La mano de obra','El tratamiento de residuos','Los seguros'],'En la mayoría de los procesos químicos, la materia prima domina el costo.')]}}
]
};
