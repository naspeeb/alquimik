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
