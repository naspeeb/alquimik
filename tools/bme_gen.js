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
   SN('¿Tasa promedio por incapacidad temporal (entera)?',tsp,[tsp+3,Math.max(0,tsp-2),Math.round(ts[0])],'',0,`Tasas por periodo: ${ts.map(x=>nf(x,2)).join('; ')}. Se promedian y se redondea a entero.`),
   SN('¿Factor promedio de invalideces y muertes?',fp,[r2(fp+0.1),r2(fp+0.25),r2(fp*2+0.4)],'',2,`Por periodo: factor × 100 / trabajadores = ${fi.map(x=>nf(x,2)).join('; ')}. Promedio de los tres.`),
   SN('¿Tasa por invalideces y muertes (tabla)?',tsim,[tsim+35,tsim+70,tsim+105],'',0,'Se lee en la tabla: 0,11–0,30 → 35; 0,31–0,50 → 70; 0,51–0,70 → 105…'),
   SN('¿Cotización adicional?',cad,[r2(cad+0.34),r2(cad+0.68),r2(cad+1.02)],'%',2,`Tasa total = ${tsp} + ${tsim} = ${tst}. Tramos: 0–32 → 0; 33–64 → 0,34; 65–96 → 0,68; 97–128 → 1,02…`),
   SN('¿Cotización total que paga la empresa?',r2(0.93+cad),[cad,r2(0.9+cad),r2(0.93+cad+0.34)],'%',2,'Básica 0,93 % más la adicional.')]}}]);
