/* ---- Ilustraciones rehechas ---- */
Object.assign(DG,{
 mccabe:()=>{const a=2.5,xD=0.92,xB=0.06,zF=0.45,eq=x=>a*x/(1+(a-1)*x),xe=y=>y/(a-(a-1)*y);
  const yF=eq(zF),Rmin=(xD-yF)/(yF-zF),R=1.6*Rmin,rec=x=>R/(R+1)*x+xD/(R+1),yI=rec(zF),str=x=>xB+(yI-xB)/(zF-xB)*(x-xB),op=x=>x>=zF?rec(x):str(x);
  const X=x=>44+236*x,Y=y=>196-176*y;const st=[];let x=xD,y=xD,n=0,feed=0;st.push([X(x),Y(y)]);
  while(x>xB&&n<20){const x2=xe(y);st.push([X(x2),Y(y)]);n++;if(!feed&&x2<=zF)feed=n;if(x2<=xB){x=x2;break}const y2=op(x2);st.push([X(x2),Y(y2)]);x=x2;y=y2}
  return <Svg h={232} label={`McCabe-Thiele: ${n} etapas teóricas, alimentación en la etapa ${feed}`}>
   {Ln(`M${X(0)} ${Y(1)}V${Y(0)}H${X(1)}`,CL.mu,2)}{Tx(X(1)+4,Y(0)+4,'x',CL.mu,'start',12)}{Tx(X(0),Y(1)-6,'y',CL.mu,'middle',12)}
   {Ln(`M${X(0)} ${Y(0)}L${X(1)} ${Y(1)}`,CL.mu,1.3,'5 4')}
   {Pl(fp(eq,0,1,X,Y),CL.hot,3)}{Tx(X(0.2),Y(eq(0.2))-8,'equilibrio',CL.hot,'end',11)}
   {Ln(`M${X(zF)} ${Y(zF)}L${X(zF)} ${Y(yI)}`,CL.pk,2,'4 3')}{Tx(X(zF)+4,Y(zF)+14,'línea q (q = 1)',CL.pk,'start',10)}
   {Ln(`M${X(zF)} ${Y(yI)}L${X(xD)} ${Y(xD)}`,CL.bl,2.6)}{Ln(`M${X(xB)} ${Y(xB)}L${X(zF)} ${Y(yI)}`,CL.ok,2.6)}
   {Pl(st,CL.yl,1.8)}
   {st.filter((p,i)=>i%2===1).map((p,i)=><text key={i} x={p[0]-3} y={p[1]-4} textAnchor="end" fill={CL.yl} fontSize="9" fontWeight="800" className="dt">{i+1}</text>)}
   {[[xB,'x_B',CL.ok],[zF,'z_F',CL.pk],[xD,'x_D',CL.bl]].map(([v,t,c])=><g key={t}>{Ln(`M${X(v)} ${Y(v)}V${Y(0)}`,c,1,'2 3')}{Dot(X(v),Y(v),c,3.5)}{Tx(X(v),Y(0)+14,t,c,'middle',10)}</g>)}
   {Tx(X(0.97),Y(0.66),'rectificación',CL.bl,'end',10)}{Tx(X(0.2),Y(str(0.2))+16,'agotamiento',CL.ok,'start',10)}
   {Tx(X(0.86),Y(0.2),`${n} etapas teóricas`,CL.yl,'end',11)}{Tx(X(0.86),Y(0.2)+15,`alimentación en la etapa ${feed}`,CL.yl,'end',10)}
  </Svg>},
 mano:()=>{const yL=128,yR=78,top=34,bot=176;
  return <Svg h={250} label="Manómetro en U: la rama con más presión empuja el líquido hacia abajo">
   <path d={`M110 ${top}V${yL}M210 ${top}V${yR}`} stroke={CL.cold} strokeWidth="20" opacity=".55" fill="none"/>
   <path d={`M110 ${yL}V${bot-14}Q110 ${bot} 124 ${bot}H196Q210 ${bot} 210 ${bot-14}V${yR}`} fill="none" stroke={CL.yl} strokeWidth="20" opacity=".85"/>
   <path d={`M99 ${top}V${bot-14}Q99 ${bot+11} 124 ${bot+11}H196Q221 ${bot+11} 221 ${bot-14}V${top}M121 ${top}V${bot-14}Q121 ${bot-11} 124 ${bot-11}H196Q199 ${bot-11} 199 ${bot-14}V${top}`} fill="none" stroke={CL.ink} strokeWidth="2.5"/>
   {Ar(`M110 6V${top-4}`,'hot',3)}{Tx(104,16,'P₁ (mayor)',CL.hot,'end',12)}{Ar(`M210 6V${top-4}`,'bl',3)}{Tx(216,16,'P₂',CL.bl,'start',12)}
   {Ln(`M88 ${yL}H232`,CL.ink,1.2,'4 3')}{Dot(110,yL,CL.hot,4)}{Dot(210,yL,CL.bl,4)}
   {Tx(84,yL+4,'①',CL.hot,'end',13)}{Tx(236,yL+4,'②',CL.bl,'start',13)}
   {Ln(`M258 ${yR}H266M262 ${yR}V${yL}M258 ${yL}H266`,CL.yl,2)}{Tx(270,(yR+yL)/2+4,'h',CL.yl,'start',15)}
   {Tx(92,70,'fluido',CL.cold,'end',10)}{Tx(92,82,'(ρ)',CL.cold,'end',10)}{Tx(160,bot+28,'líquido manométrico (ρ_m)',CL.yl,'middle',10)}
   {Tx(160,224,'① y ② están a la misma altura en el mismo líquido: P① = P②',CL.mu,'middle',10)}
   {Tx(160,243,'P₁ − P₂ = (ρ_m − ρ)·g·h',CL.ink,'middle',13,800)}
  </Svg>}
});
Object.assign(DG,{
 txy:()=>{const X=x=>40+250*x,Td=x=>40+100*x-34*x*(1-x),Tb=x=>40+100*x+34*x*(1-x);
  return <Svg label="Diagrama T-x-y: la curva de rocío va sobre la de burbuja">{Ax('x, y del más volátil','T')}
   {Pl(fp(Td,0,1,X,y=>y),CL.hot,3)}{Pl(fp(Tb,0,1,X,y=>y),CL.cold,3)}
   {Tx(X(0.8),62,'vapor',CL.mu)}{Tx(X(0.25),136,'líquido',CL.mu)}{Tx(X(0.5),(Td(0.5)+Tb(0.5))/2+4,'L + V',CL.ink,'middle',11)}
   {Tx(X(0.3),Td(0.3)-8,'rocío',CL.hot,'middle',11)}{Tx(X(0.55),Tb(0.55)+16,'burbuja',CL.cold,'middle',11)}
   {Dot(X(0),40,CL.ink,3)}{Tx(X(0)+6,36,'T de ebullición del pesado (x = 0) y del liviano (x = 1)',CL.mu,'start',9)}{Dot(X(1),140,CL.ink,3)}</Svg>}
});
const Y0=y=>y;
Object.assign(DG,{
 dryrate:()=><Svg label="Curva de velocidad de secado">{Ax('tiempo de secado →','velocidad de secado')}
   {Ln('M40 140Q55 70 80 70H180Q240 80 290 140',CL.bl,3)}{Ln('M180 70V150',CL.yl,1.5,'4 3')}{Tx(130,60,'período constante',CL.ok,'middle',11)}{Tx(240,84,'decreciente',CL.red,'middle',11)}{Tx(186,110,'humedad',CL.yl,'start',10)}{Tx(186,122,'crítica X_c',CL.yl,'start',10)}{Tx(56,130,'calentamiento',CL.mu,'start',9)}</Svg>
});
