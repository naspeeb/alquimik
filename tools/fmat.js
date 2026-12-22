/* ---- fórmulas alineadas con la notación del material de cada ramo ---- */
const FM_NOTES=[];
const fmCard=(lid,h,ch)=>{const c=fcl(lid,h);if(!c){VIS_MISS.push('fm '+lid+' '+h);return}Object.assign(c,ch)};
/* Control de Procesos */
fmCard('ctrl4','Cv y Kv',{b:'Kv es el caudal de agua en m³/h a 20 °C que pasa por la válvula con 1 bar de pérdida de carga. Cv es lo mismo en unidades inglesas: galones por minuto de agua a 60 °F con 1 psi. En la fórmula, q es el caudal, Δp la caída de presión en la válvula y ρ_r la densidad relativa del fluido (agua = 1). El caudal crece con la raíz de la caída de presión.',f:'Kv = q·√(ρ_r/Δp)'});
fmCard('ctrl5','Offset',{b:'Con control solo proporcional (Gc = Kc) queda un error permanente. Si el proceso tiene ganancia estática K_proc y el set point cambia en SP, la salida llega a y(∞) = SP·Kc·K_proc/(1 + Kc·K_proc) y el offset es la diferencia SP − y(∞). Ejemplo: K_proc = 1/15 y SP = 6. Con Kc = 1,5 el offset es 91% del set point; con 15, 50%; con 50, 23%. Baja con Kc, pero no desaparece.',f:'offset = SP − y(∞) = SP/(1 + Kc·K_proc)'});
DG.sensid=()=>{const th=0.8,X=t=>60+42*t,Y=v=>150-105*v,r=t=>t<th?0:1-Math.exp(-(t-th));
 return <Svg label="Identificación de un sensor: K, τ y tiempo muerto">{Ax('t','salida')}
  {Ln(`M40 ${Y(0)}H60V${Y(1)}H300`,CL.mu,2,'5 4')}{Tx(298,Y(1)-6,'valor final (K·M)',CL.mu,'end',11)}
  {Pl(fp(r,0,5.6,X,Y),CL.bl,3)}
  {Ln(`M${X(0)} 150V${Y(0)+18}M${X(th)} 150V${Y(0)+18}`,CL.red,1.5,'3 3')}{Tx((X(0)+X(th))/2,Y(0)+30,'θ',CL.red,'middle',13)}
  {Ln(`M${X(th+1)} 150V${Y(0.632)}H40`,CL.yl,1.5,'3 3')}{Tx(X(th+1)+6,Y(0.632)+14,'63,2%',CL.yl,'start',11)}
  {Tx((X(th)+X(th+1))/2,164,'τ',CL.yl,'middle',13)}{Ln(`M${X(th)} 158H${X(th+1)}`,CL.yl,1.5)}
  {Ln(`M${X(th+5)} 150V${Y(0.993)}`,CL.ok,1.5,'3 3')}{Tx(X(th+5),164,'≈5τ',CL.ok,'middle',11)}</Svg>};
fmCard('ctrl3','Dinámica del sensor',{d:'sensid',b:'Un sensor no lee al instante: se comporta como un sistema de primer orden, a veces con tiempo muerto. Para una termocupla el balance de energía da τ = m·cp/(Uc·A). Si la variable oscila, un sensor lento además muestra una amplitud menor y atrasada (AR = 1/√(1 + τ²ω²), con ω = 2π/periodo). Sus parámetros se obtienen de la respuesta a un escalón de magnitud M en la entrada: 1) K, la ganancia: cambio final de la salida dividido por el cambio de la entrada; con varios datos, la pendiente de la regresión salida vs. entrada (por ejemplo mV/bar). 2) Se calcula el 63,2% del cambio total de la salida y se interpola en la tabla el tiempo en que se alcanza. 3) θ, el tiempo muerto: lo que tarda la salida en empezar a moverse tras el escalón; si reacciona de inmediato, θ = 0. 4) τ = tiempo al 63,2% − θ. Se usa 63,2% porque y(τ) = K·M·(1 − e^(−1)) = 0,632·K·M, y tras unos 5τ ya es estacionario. τ y θ van en la misma unidad de tiempo que el resto del lazo.',f:'G_sensor(s) = K·e^(−θs)/(τs + 1)'});
