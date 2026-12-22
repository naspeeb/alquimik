/* ---- diagramas de Control: dos estanques, linealización, respuesta en frecuencia, Bode ---- */
DG.twotank=()=>{const t1=7.5,t2=25,X=t=>40+t*260/150,Y=v=>150-v*110/0.005,c3=t=>0.005*(1-Math.exp(-t/t1)),c4=t=>0.005*(1-(t1*Math.exp(-t/t1)-t2*Math.exp(-t/t2))/(t1-t2));
 return <Svg label="Dos estanques en serie: C₃ y C₄ en el tiempo">{Ax('t (min)','C (g/L)')}
  {Ln(`M40 ${Y(0.005)}H300`,CL.mu,1.5,'5 4')}{Tx(298,Y(0.005)-6,'0,005 g/L',CL.mu,'end',11)}
  {Pl(fp(c3,0,150,X,Y,60),CL.bl,3)}{Pl(fp(c4,0,150,X,Y,60),CL.yl,3)}
  {Tx(X(9),Y(0.0010),'C₃ (τ₁ = 7,5 min)',CL.bl,'start',11)}{Tx(X(60),Y(0.0030),'C₄ (pulmón, τ₂ = 25 min)',CL.yl,'start',11)}
  {Ln(`M${X(37.5)} 150V${Y(0.005)}`,CL.bl,1.2,'3 3')}{Tx(X(37.5),164,'37,5',CL.bl,'middle',10)}
  {Ln(`M${X(125)} 150V${Y(0.005)}`,CL.yl,1.2,'3 3')}{Tx(X(125)-2,164,'125',CL.yl,'end',10)}</Svg>};
DG.linz=()=>{const x0=1,X=x=>40+x*260/2.2,Y=v=>150-v*120/1.5,f=x=>Math.sqrt(x),tg=x=>1+0.5*(x-x0);
 return <Svg label="Linealización: la curva se reemplaza por su tangente">{Ax('x','f(x)')}
  {Pl(fp(f,0,2.2,X,Y,50),CL.bl,3)}{Pl(fp(tg,0,2.2,X,Y,4),CL.red,2,'6 4')}
  <circle cx={X(x0)} cy={Y(1)} r="5" fill={CL.yl}/>{Tx(X(x0)+4,Y(1)+18,'x₀ (punto de cercanía)',CL.yl,'start',11)}
  {Tx(X(2.15),Y(f(2.15))+22,'f(x) real',CL.bl,'end',11)}{Tx(X(2.15),Y(tg(2.15))-8,'tangente',CL.red,'end',11)}
  {Tx(X(0.25),Y(1.25),'buena cerca de x₀,',CL.mu,'start',10,500)}{Tx(X(0.25),Y(1.25)+13,'mala lejos',CL.mu,'start',10,500)}</Svg>};
DG.freqr=()=>{const w=2*Math.PI/4,ar=0.6,ph=-0.9,X=t=>40+t*260/9,Y=v=>88-v*50,u=t=>Math.sin(w*t),y=t=>ar*Math.sin(w*t+ph);
 return <Svg label="Respuesta a una sinusoide: menor amplitud y atraso">{Ln('M40 30V150M40 88H300',CL.mu,1.5)}{Tx(300,102,'t',CL.mu,'end',11)}
  {Pl(fp(u,0,9,X,Y,90),CL.mu,2.5)}{Pl(fp(y,0,9,X,Y,90),CL.bl,3)}
  {Tx(X(1.4),34,'entrada A',CL.mu,'start',11)}{Tx(44,150,'salida A·|G(jω)|',CL.bl,'start',11)}
  {Ln(`M${X(5)} ${Y(1)}V${Y(-0.05)}M${X(5-ph/w)} ${Y(ar)}V${Y(-0.05)}`,CL.red,1.3,'3 3')}
  {Ln(`M${X(5)} 140H${X(5-ph/w)}`,CL.red,2)}{Tx((X(5)+X(5-ph/w))/2,156,'atraso = |φ|/ω',CL.red,'middle',11)}</Svg>};
DG.bode=()=>{const K=30,lw=w=>Math.log10(w),X=w=>40+(lw(w)+1)*260/2,mag=w=>20*Math.log10(K/Math.sqrt((1+w*w)*(4+w*w)*(9+w*w))),ph=w=>-(Math.atan(w)+Math.atan(w/2)+Math.atan(w/3))*180/Math.PI;
 const Ym=v=>40-Math.max(v,-30)*1.0,Yp=v=>104-v*72/270,pts=(f,Y)=>Array.from({length:61},(_,i)=>{const w=Math.pow(10,-1+2*i/60);return [X(w),Y(f(w))]}),wco=Math.sqrt(11),wg=2.35;
 return <Svg h={190} label="Bode de 30/((s+1)(s+2)(s+3)) con sus márgenes">
  {Ln(`M40 14V70H300`,CL.mu,1.5)}{Ln(`M40 ${Ym(0)}H300`,CL.mu,1,'4 3')}{Tx(44,20,'módulo (dB)',CL.mu,'start',10)}{Tx(44,Ym(0)+12,'0 dB',CL.mu,'start',10)}
  {Pl(pts(mag,Ym),CL.bl,3)}
  {Ln(`M40 100V176H300`,CL.mu,1.5)}{Ln(`M40 ${Yp(-180)}H300`,CL.mu,1,'4 3')}{Tx(44,108,'fase (°)',CL.mu,'start',10)}{Tx(298,Yp(-180)-4,'−180°',CL.mu,'end',10)}
  {Pl(pts(ph,Yp),CL.yl,3)}
  {Ln(`M${X(wco)} ${Yp(-180)}V${Ym(mag(wco))}`,CL.red,1.3,'3 3')}{Ln(`M${X(wco)+5} ${Ym(0)}V${Ym(mag(wco))}`,CL.red,2.5)}{Tx(X(wco)+8,Ym(-14),'GM = 6 dB',CL.red,'start',10)}
  {Ln(`M${X(wg)} ${Ym(0)}V${Yp(ph(wg))}`,CL.ok,1.3,'3 3')}{Ln(`M${X(wg)-5} ${Yp(-180)}V${Yp(ph(wg))}`,CL.ok,2.5)}{Tx(X(wg)-9,Yp(-165),'PM = 25°',CL.ok,'end',10)}
  {Tx(300,188,'ω (escala log)',CL.mu,'end',10)}{Tx(X(0.1),188,'0,1',CL.mu,'middle',9)}{Tx(X(1),188,'1',CL.mu,'middle',9)}</Svg>};
