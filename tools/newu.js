/* ==== Ramos nuevos: Dibujo de Ingeniería, Ciencia de los Materiales, Diseño Mecánico ==== */
Object.assign(TOP,{
  dib:{n:'Dibujo de Ingeniería',c:'#8ecae6'},
  cmat:{n:'Ciencia de los Materiales',c:'#e9c46a'},
  dmec:{n:'Diseño Mecánico',c:'#f4a261'}
});
ORDER.splice(ORDER.indexOf('bme')+1,0,'dib');
ORDER.splice(ORDER.indexOf('fq')+1,0,'cmat');
ORDER.splice(ORDER.indexOf('prev')+1,0,'dmec');
Object.assign(SEM,{dib:2,cmat:5,dmec:7});
Object.assign(CODE,{dib:'EIQ 250',cmat:'EIQ 261',dmec:'Diseño de Equipos'});
Object.assign(UIDEA,{
 dib:'Un plano es un idioma: con vistas, cortes, cotas y símbolos normalizados cualquiera puede fabricar o montar lo que dibujaste sin preguntarte nada.',
 cmat:'Las propiedades de un material salen de su estructura (enlaces, cristal, defectos, fases) y los procesos cambian esa estructura: por eso el mismo acero puede ser blando o durísimo.',
 dmec:'Todo equipo debe resistir sus cargas con el mínimo material: equilibrio para hallar las fuerzas, esfuerzos para compararlas con lo que aguanta el material y un factor de seguridad para dormir tranquilo.'
});

/* ---- diagramas ---- */
Object.assign(DG,{
 diedros:()=><Svg h={196} label="Primer y tercer diedro: dónde va cada vista">
   {Tx(80,16,'1er diedro (ISO-E)',CL.hot,'middle',12)}{Tx(240,16,'3er diedro (ANSI)',CL.bl,'middle',12)}
   {Bx(55,32,50,40,'Frontal',CL.ink,CL.f,10)}{Bx(55,82,50,40,'Superior',CL.hot,CL.f,10)}{Bx(5,32,46,40,'Der.',CL.hot,CL.f,10)}
   {Bx(215,82,50,40,'Frontal',CL.ink,CL.f,10)}{Bx(215,32,50,40,'Superior',CL.bl,CL.f,10)}{Bx(269,82,46,40,'Der.',CL.bl,CL.f,10)}
   {Tx(80,142,'la vista superior va ABAJO',CL.mu,'middle',10)}{Tx(80,156,'y la derecha a la IZQUIERDA',CL.mu,'middle',10)}
   {Tx(240,142,'la vista superior va ARRIBA',CL.mu,'middle',10)}{Tx(240,156,'y la derecha a la DERECHA',CL.mu,'middle',10)}
   {Tx(80,176,'objeto entre ojo y plano',CL.mu,'middle',9)}{Tx(240,176,'plano entre ojo y objeto',CL.mu,'middle',9)}</Svg>,
 isoejes:()=>{const o=[160,120],L=80,p=a=>[o[0]+L*Math.cos(a*Math.PI/180),o[1]-L*Math.sin(a*Math.PI/180)];const A=p(30),B=p(150),C=[o[0],o[1]-L];
  return <Svg h={180} label="Ejes isométricos a 120° entre sí">{Ln(`M${o[0]} ${o[1]}L${A[0]} ${A[1]}`,CL.bl,3)}{Ln(`M${o[0]} ${o[1]}L${B[0]} ${B[1]}`,CL.hot,3)}{Ln(`M${o[0]} ${o[1]}L${C[0]} ${C[1]}`,CL.ok,3)}
   {Ln(`M40 ${o[1]}H280`,CL.mu,1,'4 4')}{Tx(A[0]+4,A[1]-4,'ancho',CL.bl,'start',11)}{Tx(B[0]-4,B[1]-4,'profundidad',CL.hot,'end',11)}{Tx(C[0],C[1]-6,'alto',CL.ok,'middle',11)}
   {Tx(232,o[1]-6,'30°',CL.yl,'middle',11)}{Tx(88,o[1]-6,'30°',CL.yl,'middle',11)}{Tx(160,148,'los tres ejes forman 120° entre sí',CL.mu,'middle',10)}{Tx(160,164,'las aristas paralelas a ellos se miden directo',CL.mu,'middle',10)}</Svg>},
 lineas:()=><Svg h={176} label="Tipos de línea en un plano">
   {[['M20 24H140',CL.ink,3,undefined,'visible: continua gruesa'],['M20 54H140',CL.ink,1.6,'8 5','oculta: segmentada'],['M20 84H140',CL.ok,1.4,'18 4 3 4','de centro o eje: trazo y punto'],['M20 114H140',CL.bl,1.2,undefined,'de cota: continua fina'],['M20 144H140',CL.red,3,'20 5 4 5','plano de corte: trazo grueso']].map(([d,c,w,da,t],i)=><g key={i}>{Ln(d,c,w,da)}{Tx(152,28+i*30,t,c,'start',11)}</g>)}
   {Ar('M20 144V130','red',2)}{Ar('M140 144V130','red',2)}</Svg>,
 celdas:()=>{const s=58,o=22;const P=(x,y,a,b,c)=>[x+a*s+c*o,y+s-b*s-c*o];
  const corners=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]];
  const types=[[16,'CS','1 átomo · NC 6','FEA 0,52',[]],[124,'BCC','2 átomos · NC 8','FEA 0,68',[[.5,.5,.5]]],[232,'FCC','4 átomos · NC 12','FEA 0,74',[[.5,.5,0],[.5,.5,1],[.5,0,.5],[.5,1,.5],[0,.5,.5],[1,.5,.5]]]];
  const edges=[[0,1],[0,2],[1,3],[2,3],[4,5],[4,6],[5,7],[6,7],[0,4],[1,5],[2,6],[3,7]];
  return <Svg h={184} label="Celdas cúbicas simple, centrada en el cuerpo y centrada en las caras">{types.map(([x,n,t1,t2,ex])=>{const y=34;const pt=c=>P(x,y,...c);
   return <g key={n}>{edges.map(([a,b],i)=>{const A=pt(corners[a]),B=pt(corners[b]);return <path key={i} d={`M${A[0]} ${A[1]}L${B[0]} ${B[1]}`} stroke={CL.ink} strokeWidth="1.6" opacity=".8"/>})}
   {[...corners.map(c=>[c,CL.bl,5.5]),...ex.map(c=>[c,CL.hot,6.5])].sort((a,b)=>b[0][2]-a[0][2]).map(([c,col,r],i)=>{const p=pt(c);return <circle key={i} cx={p[0]} cy={p[1]} r={r} fill={col} stroke="#0006" strokeWidth="1"/>})}
   {Tx(x+40,132,n,CL.yl,'middle',13)}{Tx(x+40,150,t1,CL.mu,'middle',9)}{Tx(x+40,163,t2,CL.mu,'middle',9)}</g>})}
   {Tx(160,180,'azul: esquinas · naranjo: centro del cubo (BCC) o centros de las caras (FCC)',CL.mu,'middle',8)}</Svg>},
 sscurve:()=>{const X=e=>40+e*1150,Y=s=>150-s*0.24;const pts=[[0,0],[.0035,350],[.006,380],[.03,430],[.08,480],[.15,500],[.2,480],[.23,440]];
  return <Svg h={182} label="Curva esfuerzo-deformación de un metal dúctil">{Ax('deformación ε','esfuerzo σ')}
   {Pl(pts.map(([e,s])=>[X(e),Y(s)]),CL.bl,3)}{Ln(`M${X(.002)} ${Y(0)}L${X(.0055)} ${Y(370)}`,CL.yl,1.5,'4 3')}
   {Dot(X(.006),Y(380),CL.yl,4)}{Tx(X(.006)+6,Y(380)+14,'σ_y (0,2 %)',CL.yl,'start',10)}{Dot(X(.15),Y(500),CL.hot,4)}{Tx(X(.15),Y(500)-8,'resistencia máxima',CL.hot,'middle',10)}
   {Tx(X(.23)-4,Y(440)+14,'fractura',CL.red,'end',10)}{Tx(X(.001)+4,Y(200),'elástica: E',CL.ok,'start',10)}{Tx(X(.1),Y(300),'plástica',CL.mu,'middle',10)}{Tx(X(.17),Y(160),'el área bajo la curva es la tenacidad',CL.mu,'middle',9)}</Svg>},
 fec:()=>{const X=c=>40+c*100,Y=T=>176-(T-600)*0.23;
  return <Svg h={196} label="Diagrama hierro-carbono, zona de los aceros">{Ax('% C en peso','T (°C)',40,176,262,150)}
   {Ln(`M${X(0)} ${Y(912)}L${X(.76)} ${Y(727)}L${X(2.14)} ${Y(1147)}H${X(2.55)}`,CL.bl,2.5)}{Ln(`M${X(.022)} ${Y(727)}H${X(2.55)}`,CL.hot,2.5)}{Ln(`M${X(.022)} ${Y(727)}Q${X(.01)} ${Y(660)} ${X(0)} ${Y(610)}`,CL.bl,1.6)}
   {Dot(X(.76),Y(727),CL.yl,4.5)}{Tx(X(.84),Y(727)-6,'eutectoide: 0,76 % C · 727 °C',CL.yl,'start',9)}{Dot(X(2.14),Y(1147),CL.bl,3.5)}{Tx(X(2.14)-4,Y(1147)-6,'2,14 %',CL.bl,'end',9)}
   {Tx(X(1),Y(1010),'austenita γ',CL.bl,'middle',12)}{Tx(X(.28),Y(800),'α + γ',CL.mu,'middle',10)}{Tx(X(1.95),Y(860),'γ + Fe₃C',CL.mu,'middle',10)}
   {Tx(X(1.45),Y(650),'α + Fe₃C (perlita + proeutectoide)',CL.hot,'middle',9)}{Tx(X(0)+3,Y(912)-5,'912 °C',CL.mu,'start',8)}
   {Tx(X(2.55),Y(1147)+14,'→ eutéctico 4,3 %',CL.mu,'end',8)}</Svg>},
 ttt:()=>{const X=t=>40+t*45,Y=T=>160-T*0.17;const nose=(o)=>fp(T=>3.2-2.7*Math.exp(-Math.pow((T-540)/150,2))+o,250,720,X=>X,()=>0);
  const curve=o=>Array.from({length:28},(_,i)=>{const T=260+i*17;const t=0.6+o+2.4*Math.pow((T-540)/240,2);return [X(t),Y(T)]});
  return <Svg h={190} label="Curva TTT de un acero eutectoide">{Ax('log tiempo','T (°C)',40,160,262,140)}
   {Ln(`M40 ${Y(727)}H300`,CL.mu,1.2,'5 4')}{Tx(298,Y(727)-4,'727 °C',CL.mu,'end',9)}
   {Pl(curve(0),CL.ok,2.5)}{Pl(curve(1.3),CL.hot,2.5)}
   {Ln(`M40 ${Y(220)}H300`,CL.red,2)}{Tx(298,Y(220)-4,'M_s',CL.red,'end',9)}{Ln(`M40 ${Y(110)}H300`,CL.red,1.5,'3 3')}{Tx(298,Y(110)-4,'M_f',CL.red,'end',9)}{Tx(200,Y(160),'martensita',CL.red,'middle',10)}
   {Tx(X(4.2),Y(640),'perlita',CL.hot,'middle',11)}{Tx(X(4.2),Y(380),'bainita',CL.hot,'middle',11)}{Tx(X(.7),Y(560)-2,'nariz',CL.ok,'start',9)}
   {Ar(`M${X(.12)} ${Y(720)}L${X(.3)} ${Y(60)}`,'cold',2)}{Tx(X(.36),Y(300),'temple',CL.cold,'start',10)}</Svg>},
 viga:()=><Svg h={196} label="Viga simplemente apoyada con carga al centro: corte y momento">
   {Ln('M40 40H280',CL.ink,6)}<polygon points="40,44 30,60 50,60" fill={CL.mu}/><circle cx="280" cy="52" r="7" fill="none" stroke={CL.mu} strokeWidth="2"/>{Ar('M160 6V36','hot',3)}{Tx(166,16,'P',CL.hot,'start',12)}
   {Tx(40,76,'P/2',CL.ok,'middle',10)}{Tx(280,76,'P/2',CL.ok,'middle',10)}
   {Ln('M40 110H280',CL.mu,1)}{Ln('M40 110V96H160V124H280V110',CL.bl,2.5)}{Tx(24,104,'V',CL.bl,'middle',12)}
   {Ln('M40 176H280',CL.mu,1)}{Ln('M40 176L160 140L280 176',CL.hot,2.5)}{Tx(24,160,'M',CL.hot,'middle',12)}{Tx(166,138,'M_máx = PL/4',CL.hot,'start',10)}
   {Tx(160,192,'el momento es máximo donde el corte cambia de signo (V = 0)',CL.mu,'middle',9)}</Svg>,
 recip:()=><Svg h={176} label="Recipiente cilíndrico de pared delgada: esfuerzo de aro y longitudinal">
   <rect x="60" y="50" width="200" height="70" rx="35" fill={CL.f} stroke={CL.ink} strokeWidth="2.5"/>
   {Ar('M160 40V14','hot',3)}{Ar('M160 130V156','hot',3)}{Tx(168,24,'σ₁ = p·r/t (aro)',CL.hot,'start',11)}
   {Ar('M268 85H306','bl',3)}{Ar('M52 85H14','bl',3)}{Tx(308,126,'σ₂ = p·r/(2t)',CL.bl,'end',11)}
   {Tx(160,90,'p',CL.yl,'middle',14)}{Tx(160,172,'el aro aguanta el doble: la grieta típica corre a lo largo',CL.mu,'middle',9)}</Svg>
});

/* ---- lecciones ---- */
const NU=[];
NU.push({t:'dib',d:'Lenguaje gráfico: proyecciones, isométricos, cortes, cotas, uniones y cañerías',ls:[
 {id:'dib0',n:'Fundamentos',idea:'Un plano tiene que poder fabricarse sin que el dibujante esté presente: todo lo que importa va en líneas, vistas y cotas normalizadas.',teach:[
  {h:'Para qué sirve un plano',b:'Un plano comunica forma, tamaño, material y terminaciones de una pieza o de una instalación. Lo lee alguien que no estuvo en el diseño: el taller, el montajista o el inspector. Por eso se dibuja según normas (ISO, ANSI, NCh) y no "a gusto" de cada uno.',an:'Como una receta: si dice "un poco de sal", cada cocinero hace algo distinto; si dice "5 g", sale igual en todas partes.'},
  {h:'Tipos de línea',b:'Cada línea tiene un significado. Continua gruesa: aristas visibles. Segmentada: aristas ocultas. Trazo y punto fina: ejes y centros de simetría. Continua fina: cotas, líneas auxiliares y achurado. Trazo y punto gruesa con flechas: plano de corte.',d:'lineas',tr:'Dibujar ejes con línea continua: el lector cree que es una arista y fabrica un escalón que no existe.'},
  {h:'Precedencia de líneas',b:'Si dos líneas caen en el mismo lugar se dibuja la más importante: visible sobre oculta, y oculta sobre línea de centro. La línea de centro se prolonga un poco fuera de la figura para que se note.'},
  {h:'Formatos, escala y rotulado',b:'Las láminas siguen la serie A (A4 = 210 × 297 mm, A3 el doble). La escala dice cuánto mide el dibujo respecto de la pieza: 1:2 es la mitad, 2:1 el doble. Las cotas siempre llevan la medida REAL, aunque el dibujo esté a escala. El rótulo (cuadro de títulos) indica pieza, material, escala, autor y fecha.',f:'escala = medida en el dibujo / medida real',tr:'Acotar con lo que mide el dibujo a escala: la cota siempre es la medida real de la pieza.'},
  {h:'Croquis y dibujo a escala',b:'El croquis se hace a mano alzada y en proporción, para pensar y comunicar rápido. El dibujo definitivo se hace a escala, con instrumentos o en CAD. Ambos usan las mismas reglas de líneas y vistas.'},
  {h:'Cómo predecir: qué línea usar',b:'Pregúntate si la arista se ve desde donde miras (continua gruesa), si existe pero está detrás (segmentada) o si no es una arista sino un eje de simetría (trazo y punto). Si estás marcando por dónde se corta, es plano de corte.',wi:1}]},
 {id:'dib1',n:'Proyecciones e isométricos',idea:'Tres vistas ortogonales bien alineadas definen la pieza; el isométrico la muestra en 3D para entenderla de un vistazo.',teach:[
  {h:'Proyección ortogonal',b:'Se proyecta la pieza sobre planos perpendiculares con rayos paralelos. Las vistas principales son frontal (elevación), superior (planta) y lateral (perfil). Se elige como frontal la vista que mejor muestra la forma y con menos líneas ocultas.'},
  {h:'Primer y tercer diedro',b:'En el primer diedro (sistema europeo, ISO-E) el objeto está entre el observador y el plano: la vista superior se dibuja debajo de la frontal y la vista derecha a la izquierda. En el tercer diedro (sistema americano, ANSI) el plano está entre observador y objeto: la superior va arriba y la derecha a la derecha. El símbolo del cono truncado en el rótulo indica cuál se usó.',d:'diedros',tr:'Mezclar sistemas: con la vista superior arriba de la frontal, el plano está en tercer diedro.'},
  {h:'Correspondencia entre vistas',b:'Las vistas comparten medidas: frontal y superior tienen el mismo ancho; frontal y lateral, el mismo alto; superior y lateral, la misma profundidad. Por eso se alinean y se trasladan medidas con líneas de proyección (o con una recta a 45° entre superior y lateral).',f:'ancho: F–S · alto: F–L · profundidad: S–L'},
  {h:'Superficies normales, inclinadas y oblicuas',b:'Una superficie normal es paralela a un plano de proyección: se ve en verdadera magnitud en una vista y como línea en las otras dos. Una inclinada es perpendicular a un plano y se ve como línea en esa vista y deformada (acortada) en las otras. Una oblicua no es perpendicular a ninguno: se ve deformada en las tres.',tr:'Medir una superficie inclinada en la vista donde se ve acortada.'},
  {h:'Vista faltante',b:'Para dibujar la tercera vista a partir de dos: numera vértices, proyecta cada uno desde las dos vistas dadas y únelos respetando visibilidad. Toda arista debe aparecer en todas las vistas, como línea, punto o línea oculta.'},
  {h:'Isométrico',b:'Los tres ejes forman 120° entre sí (dos a 30° de la horizontal y uno vertical). Las aristas paralelas a los ejes se dibujan con su medida real (dibujo isométrico) o reducidas a 0,816 (proyección isométrica). Las aristas no paralelas a los ejes se ubican por sus extremos, nunca midiendo su largo.',d:'isoejes',f:'escala isométrica ≈ 0,816 × medida real',tr:'Medir directamente una arista inclinada en el isométrico: solo las paralelas a los ejes conservan su medida.'},
  {h:'Círculos en isométrico',b:'Un círculo en una cara isométrica se ve como elipse. Se aproxima con el método de los cuatro centros: se inscribe en un rombo de lado igual al diámetro y se trazan cuatro arcos.'},
  {h:'Cómo predecir: qué cambia de una vista a otra',b:'Si una superficie se ve como línea en una vista, es perpendicular a ese plano. Si la ves en verdadera magnitud en una vista, en las otras dos es línea. Si en ninguna vista se ve como línea, es oblicua y necesitarás una vista auxiliar para su forma real.',wi:1}]},
 {id:'dib2',n:'Vistas auxiliares, cortes y acotado',idea:'Lo que no se ve bien en las vistas principales se muestra con vistas auxiliares o cortes, y luego se acota sin repetir ni olvidar medidas.',teach:[
  {h:'Vista auxiliar',b:'Sirve para ver en verdadera magnitud una superficie inclinada. Se proyecta sobre un plano paralelo a esa superficie: las líneas de proyección salen perpendiculares a la arista donde la superficie se ve como línea, y las profundidades se trasladan desde otra vista.',tr:'Dibujar la vista auxiliar completa de toda la pieza: basta con la parte inclinada (vista auxiliar parcial).'},
  {h:'Cortes: para qué',b:'Cuando el interior tiene muchas líneas ocultas, se corta la pieza con un plano imaginario y se dibuja lo que queda. Lo macizo cortado se achura con líneas finas a 45°. Las aristas ocultas detrás del corte normalmente se omiten.'},
  {h:'Tipos de corte',b:'Total: el plano atraviesa toda la pieza. Medio corte: en piezas simétricas, se corta un cuarto y se ve medio exterior y medio interior. Quebrado: el plano cambia de dirección para pasar por varios detalles. Parcial: un pequeño corte local con línea de rotura. Abatido y desplazado: muestran la sección de un brazo o nervio girada o fuera de la vista.'},
  {h:'Qué no se corta',b:'Ejes macizos, pernos, tuercas, chavetas, remaches y bolas no se achuran aunque el plano pase por ellos a lo largo. Los nervios y rayos cortados longitudinalmente tampoco se achuran, para no dar la impresión de una pieza maciza.',tr:'Achurar un perno cortado a lo largo: se dibuja entero, sin achurado.'},
  {h:'Acotado',b:'Las cotas dan tamaño (largo, diámetro, radio) y ubicación (posición de agujeros y caras). Cada medida aparece una sola vez, en la vista donde la forma se ve mejor, sin acotar sobre líneas ocultas. Ø indica diámetro y R radio.',f:'cota de tamaño + cota de ubicación = pieza definida'},
  {h:'En cadena o desde una base',b:'Acotar en cadena suma los errores de cada tramo. Acotar desde una línea de referencia (base) hace que cada cota sea independiente. Una cadena cerrada (todas las parciales más la total) sobredefine la pieza: una de ellas se deja fuera o como referencia.'},
  {h:'Tolerancias',b:'Ninguna pieza sale exacta. La tolerancia indica cuánto puede variar una medida (por ejemplo, 25 ± 0,1). Mientras más estrecha, más cara la fabricación: se pide solo donde la pieza encaja con otra.'},
  {h:'Cómo predecir: corte o vista auxiliar',b:'Si el problema es el interior (agujeros, cavidades, muchas líneas ocultas), usa un corte. Si el problema es una cara inclinada que se ve deformada, usa una vista auxiliar. Si la pieza es simétrica, un medio corte muestra las dos cosas en una sola vista.',wi:1}]},
 {id:'dib3',n:'Uniones, conjuntos y cañerías',idea:'Las piezas se unen con elementos normalizados y las plantas se conectan con cañerías: dibujarlos bien es saber pedirlos.',teach:[
  {h:'Roscas: nomenclatura',b:'Una rosca es un filete en hélice sobre un cilindro. El paso P es la distancia entre dos crestas consecutivas. El avance es lo que avanza el tornillo en una vuelta: en una rosca de una entrada coincide con el paso; con n entradas, avance = n·P. En roscas en pulgadas se usa hilos por pulgada = 1/P.',f:'avance = n·P ;  hilos/pulgada = 1/P',tr:'Confundir paso con avance en una rosca de varias entradas.'},
  {h:'Formas de hilo',b:'El hilo en V de 60° (métrico y unificado) es el de fijación: su roce ayuda a que no se suelte. El cuadrado y el Acme (29°) son para transmitir fuerza y movimiento, como en tornillos de prensa o husillos. La designación M10 × 1,5 indica rosca métrica de 10 mm con paso 1,5 mm; 1/2-13 UNC indica 1/2", 13 hilos por pulgada, serie gruesa.'},
  {h:'Pernos, espárragos y prisioneros',b:'El perno tiene cabeza y atraviesa las piezas para cerrar con tuerca. El espárrago tiene rosca en ambos extremos: uno queda atornillado en la pieza y el otro recibe la tuerca. El prisionero (opresor) es pequeño, a menudo sin cabeza y con hexágono interior (llave Allen), y fija una pieza sobre otra, como una polea a un eje. Con vibración se usan golilla de presión y contratuerca.'},
  {h:'Chavetas y resortes',b:'La chaveta impide que una polea o engranaje gire respecto de su eje: va en un chavetero del eje y en la cajera del cubo. Las hay cuadradas, con talón (para sacarlas fácil) y de media luna (Woodruff). Los resortes helicoidales trabajan a compresión, a extensión o a torsión y guardan energía elástica.'},
  {h:'Dibujo de conjunto',b:'Muestra cómo se arman las piezas, no cada medida. Cada pieza lleva un número en un globo y una lista de materiales indica nombre, cantidad, material y norma. Las medidas para fabricar van en los dibujos de detalle de cada pieza.'},
  {h:'Accesorios de cañería',b:'Codos de 90° y 45° cambian la dirección; la te y la cruz hacen derivaciones; la Y lateral une a 45°; la reducción cambia diámetro (concéntrica o excéntrica, esta última para no acumular aire o líquido); el cople une dos tramos; la unión americana permite desarmar sin girar la cañería; la tapa y el tapón cierran; el niple es un tramo corto roscado.',tr:'Armar un circuito roscado cerrado sin unión americana: después no se puede desarmar sin cortar.'},
  {h:'Tipos de unión de cañerías',b:'Roscadas: diámetros pequeños y presiones bajas. Soldadas a tope o con enchufe: permanentes y estancas, para diámetros mayores. Bridadas: se pueden desmontar, por eso van en válvulas, bombas y equipos que se mantienen. El diámetro se pide por tamaño nominal y el espesor por cédula (schedule).'},
  {h:'Válvulas en planos',b:'Compuerta: abre o cierra del todo con poca pérdida de carga. Globo: regula caudal. Retención (check): deja pasar en un solo sentido. Bola: apertura rápida de un cuarto de vuelta. En los isométricos de cañerías se dibujan con símbolos sobre una línea única (unifilar) que representa el eje del tubo.'},
  {h:'Isométrico de cañerías',b:'Cada tramo se dibuja paralelo a uno de los tres ejes isométricos. Los cambios de dirección muestran el accesorio (codo, te) y las válvulas se dibujan con su símbolo en el tramo. Se acotan las distancias entre ejes y se indica el sentido de flujo.'},
  {h:'Cómo predecir: qué unión o accesorio elegir',b:'Si hay que desmontar a menudo, brida o unión americana. Si solo hay que cortar o abrir, compuerta o bola; si hay que regular, globo; si no debe devolverse el flujo, retención. Si la línea es pequeña y de baja presión, rosca; si es grande o peligrosa, soldada.',wi:1}]}
]});
NU.push({t:'cmat',d:'Estructura, defectos, propiedades mecánicas, fases, tratamientos y fabricación',ls:[
 {id:'cmat0',n:'Enlaces y estructura cristalina',idea:'La forma en que los átomos se enlazan y se ordenan fija la densidad, la rigidez y hasta la transparencia de un material.',teach:[
  {h:'Estructura, propiedades y procesos',b:'Las propiedades de un material dependen de su estructura, desde los enlaces hasta los granos que se ven al microscopio, y los procesos (enfriar, deformar, calentar) cambian esa estructura. Por ejemplo, la alúmina monocristalina es transparente, la policristalina densa es traslúcida y la porosa es opaca.',an:'Como el pan: con la misma harina, el amasado y el horneado deciden si queda esponjoso o duro.'},
  {h:'Tipos de enlace',b:'Iónico (cerámicos como NaCl, MgO): fuerte, no direccional, materiales duros y frágiles. Covalente (diamante, Si, SiO₂): fuerte y direccional. Metálico (metales): electrones compartidos en una nube, buenos conductores y dúctiles. Secundarios (van der Waals, puente de hidrógeno): débiles, entre cadenas de polímeros.',tr:'Creer que el enlace más fuerte da el material más tenaz: el iónico es fuerte pero frágil.'},
  {h:'Energía de enlace',b:'Al acercar dos átomos, la atracción y la repulsión se equilibran a una distancia r₀ donde la energía neta es mínima. Un pozo de energía profundo significa alta temperatura de fusión; un pozo estrecho, alto módulo de elasticidad; un pozo asimétrico, mayor dilatación térmica.',f:'F = dE/dr = 0 en r = r₀'},
  {h:'Cristalino o amorfo',b:'En un sólido cristalino los átomos se repiten en un patrón periódico de largo alcance; en uno amorfo (vidrio) no. La unidad que se repite es la celda unitaria. Un enfriamiento muy rápido o una estructura compleja favorecen el estado amorfo.'},
  {h:'Celdas cúbicas',b:'Cúbica simple: 1 átomo por celda, número de coordinación 6, factor de empaquetamiento 0,52. BCC (centrada en el cuerpo, Fe α, Cr, W): 2 átomos, NC 8, FEA 0,68, con a = 4R/√3. FCC (centrada en las caras, Cu, Al, Ni, Fe γ): 4 átomos, NC 12, FEA 0,74, con a = 2R√2. HCP (Mg, Zn, Ti) también llega a 0,74.',d:'celdas',f:'BCC: a = 4R/√3 ;  FCC: a = 2R·√2'},
  {h:'Densidad teórica',b:'Con la estructura y el radio atómico se calcula la densidad: n átomos por celda por su masa atómica, dividido por el volumen de la celda y el número de Avogadro. Ejemplo: Cu, FCC, R = 0,128 nm, A = 63,5 g/mol da a = 0,362 nm y ρ ≈ 8,9 g/cm³.',f:'ρ = n·A / (V_c·N_A) ;  V_c = a³'},
  {h:'Índices de Miller',b:'Dirección: resta las coordenadas del punto final menos el inicial y lleva a enteros: [uvw]. Plano: toma las intersecciones con los ejes en unidades de a, invierte y lleva a enteros: (hkl). Un plano paralelo a un eje tiene intersección infinita y su índice es 0. Familias: ⟨⟩ para direcciones y {} para planos.',f:'plano: (1/x, 1/y, 1/z) → enteros'},
  {h:'Cerámicos: relación de radios',b:'En un cerámico iónico el catión se acomoda en los huecos que dejan los aniones. El cociente r_catión/r_anión fija el número de coordinación: 0,225–0,414 tetraédrico (4), 0,414–0,732 octaédrico (6, tipo NaCl), 0,732–1 cúbico (8, tipo CsCl).',f:'0,414 < r_c/r_a < 0,732 → NC = 6'},
  {h:'Isotropía y anisotropía',b:'En un monocristal muchas propiedades cambian con la dirección (anisotropía). Un policristal con granos orientados al azar se comporta, en promedio, igual en todas direcciones (isotropía).'},
  {h:'Cómo predecir: densidad y empaquetamiento',b:'Más átomos por celda en el mismo volumen sube la densidad. Al pasar de BCC a FCC (como el hierro a 912 °C) el empaquetamiento sube de 0,68 a 0,74 y el material se contrae. Un catión más grande respecto del anión admite más vecinos.',wi:1}]},
 {id:'cmat1',n:'Defectos y difusión',idea:'Los cristales reales tienen defectos, y justamente los defectos permiten endurecer metales, dopar semiconductores y que los átomos se muevan.',teach:[
  {h:'Defectos puntuales',b:'Vacancia: un sitio vacío. Intersticial: un átomo extra entre sitios. Sustitucional: un átomo distinto ocupa un sitio (Ni en Cu). En cerámicos: Frenkel (un catión deja su sitio y pasa a un intersticio) y Schottky (par de vacancias de catión y anión, que mantiene la neutralidad).',tr:'Pensar que Schottky deja al cristal con carga: las vacancias van de a pares para mantenerlo neutro.'},
  {h:'Vacancias en equilibrio',b:'Siempre hay vacancias, y su número crece exponencialmente con la temperatura. Cerca del punto de fusión puede haber una vacancia cada 10 000 sitios.',f:'N_v = N·exp(−Q_v/(k·T))'},
  {h:'Soluciones sólidas',b:'Un soluto se disuelve en el cristal sustituyendo átomos o en los intersticios. La sustitución completa (como Cu-Ni) exige radios parecidos (menos de 15 % de diferencia), la misma estructura cristalina, electronegatividades y valencias similares. Los intersticiales deben ser pequeños, como C, N o H en el hierro.'},
  {h:'Dislocaciones',b:'Son defectos lineales: de borde (cuña), donde termina un semiplano extra de átomos, y de tornillo (helicoidal). La deformación plástica de un metal ocurre porque las dislocaciones se deslizan; sin ellas, deformar requeriría romper planos enteros de enlaces.',an:'Como mover una alfombra grande: en vez de arrastrarla entera, empujas una arruga de un extremo al otro.'},
  {h:'Bordes de grano y cómo endurecer',b:'El borde entre granos de distinta orientación frena las dislocaciones. Por eso un grano más fino da un metal más resistente. Otras formas de endurecer: deformar en frío (más dislocaciones que se traban) y agregar átomos de soluto que distorsionan la red.',f:'σ_y = σ₀ + k_y·d^(−1/2)'},
  {h:'Mecanismos de difusión',b:'Por vacancias: un átomo salta a una vacancia vecina, y la vacancia se mueve al revés. Intersticial: un átomo pequeño salta entre intersticios; es mucho más rápida porque hay muchos intersticios libres. Por eso el carbono difunde en el acero mucho más rápido que el níquel.'},
  {h:'Primera ley de Fick',b:'En estado estacionario el flujo es proporcional al gradiente de concentración y va de mayor a menor concentración. Se usa, por ejemplo, para purificar hidrógeno a través de una lámina de paladio.',f:'J = −D·dC/dx'},
  {h:'D crece con la temperatura',b:'El coeficiente de difusión sigue una ley de Arrhenius: subir la temperatura aumenta D de forma exponencial. Con dos datos de D a distinta T se obtiene la energía de activación.',f:'D = D₀·exp(−Q_d/(R·T))'},
  {h:'Segunda ley de Fick: cementación',b:'Si la concentración cambia con el tiempo, en un sólido semiinfinito con superficie a concentración constante C_s la solución es una función error. Para alcanzar una misma concentración a una profundidad x se necesita que x²/(D·t) se mantenga: duplicar la profundidad exige cuatro veces el tiempo.',f:'(C − C₀)/(C_s − C₀) = 1 − erf( x / (2√(D·t)) )',tr:'Pensar que la profundidad crece proporcional al tiempo: crece con √t.'},
  {h:'Cómo predecir: difusión',b:'Más temperatura, D mucho mayor. Átomo pequeño (intersticial), difusión más rápida. Doble profundidad, cuatro veces el tiempo. Más defectos o bordes de grano, caminos más rápidos.',wi:1}]},
 {id:'cmat2',n:'Propiedades mecánicas',idea:'El ensayo de tracción entrega casi todo lo que necesitas para diseñar: rigidez, fluencia, resistencia, ductilidad y tenacidad.',teach:[
  {h:'Esfuerzo y deformación ingenieriles',b:'El esfuerzo es la fuerza dividida por el área ORIGINAL y la deformación es el alargamiento dividido por el largo original. En corte, τ = F/A₀. Las unidades del esfuerzo son MPa (N/mm²).',f:'σ = F/A₀ ;  ε = Δl/l₀'},
  {h:'Zona elástica',b:'Al principio la deformación es reversible y proporcional al esfuerzo (ley de Hooke). E mide la rigidez: el acero tiene unos 200 GPa, el aluminio 70 GPa. El coeficiente de Poisson (~0,3 en metales) relaciona la contracción lateral con el alargamiento.',f:'σ = E·ε ;  ν = −ε_lat/ε_long ;  G = E/(2(1 + ν))'},
  {h:'Curva esfuerzo-deformación',b:'El límite de fluencia σ_y marca el inicio de la deformación permanente (se toma con una paralela a la zona elástica desplazada 0,2 %). La resistencia a la tracción es el máximo de la curva: ahí empieza el cuello. Después viene la fractura.',d:'sscurve',tr:'Diseñar con la resistencia máxima: los equipos se diseñan para no fluir, con σ_y.'},
  {h:'Ductilidad, resiliencia y tenacidad',b:'Ductilidad: cuánto se deforma antes de romper (% de alargamiento o % de reducción de área). Resiliencia: energía que absorbe en la zona elástica. Tenacidad: energía total hasta la fractura, el área bajo toda la curva. Un material frágil casi no se deforma antes de romper.',f:'U_r = σ_y²/(2E) ;  %EL = (l_f − l₀)/l₀ × 100'},
  {h:'Esfuerzo y deformación reales',b:'Durante el ensayo el área se reduce, así que el esfuerzo real (fuerza sobre área instantánea) es mayor que el ingenieril. Hasta el cuello se relacionan así:',f:'σ_T = σ·(1 + ε) ;  ε_T = ln(1 + ε)'},
  {h:'Dureza',b:'Es la resistencia a ser penetrado o rayado. Se mide con un indentador (Brinell, Rockwell, Vickers) por el tamaño o la profundidad de la huella; la escala de Mohs compara qué raya a qué. En aceros, la dureza Brinell da una estimación rápida de la resistencia a la tracción.',f:'TS (MPa) ≈ 3,45 × HB'},
  {h:'Impacto y transición dúctil-frágil',b:'Los ensayos Charpy e Izod miden la energía que absorbe una probeta entallada al recibir un golpe. Los aceros BCC pasan de dúctiles a frágiles al bajar la temperatura, por eso un equipo puede romperse "como vidrio" en invierno. Los FCC (aluminio, cobre, inoxidables austeníticos) no tienen esa transición.',tr:'Elegir un acero al carbono para servicio criogénico porque a temperatura ambiente es tenaz.'},
  {h:'Fatiga y fluencia lenta',b:'Fatiga: cargas cíclicas rompen piezas por debajo de σ_y; la curva S-N muestra los ciclos hasta la falla y algunos aceros tienen límite de fatiga. Fluencia lenta (creep): a alta temperatura un material se deforma con el tiempo bajo carga constante; es crítica en calderas, hornos y reformadores.'},
  {h:'Ensayos no destructivos',b:'Revisan equipos sin dañarlos: inspección visual, líquidos penetrantes (grietas superficiales), partículas magnéticas (grietas cerca de la superficie en materiales ferromagnéticos), ultrasonido (espesores y defectos internos) y radiografía (soldaduras).'},
  {h:'Cómo predecir: elegir por propiedades',b:'Si debe deformarse poco, busca E alto. Si no debe quedar deformado, σ_y alto. Si recibe golpes o trabaja en frío, tenacidad alta y sin transición frágil. Si trabaja caliente por años, resistencia al creep. Si la carga va y viene, revisa fatiga.',wi:1}]},
 {id:'cmat3',n:'Diagramas de fases y tratamientos térmicos',idea:'El diagrama de fases dice qué hay en equilibrio; la curva TTT dice qué aparece cuando no das tiempo para llegar al equilibrio.',teach:[
  {h:'Fases y límite de solubilidad',b:'Una fase es una región homogénea en estructura y composición. El límite de solubilidad es la máxima cantidad de soluto que admite una fase; si se supera, aparece otra fase (como el azúcar que no se disuelve en el agua fría).'},
  {h:'Regla de las fases',b:'Relaciona grados de libertad, componentes y fases. A presión constante (diagramas binarios) se usa la forma condensada: en un punto eutéctico de un binario coexisten 3 fases y F = 0, por eso ocurre a una T y composición fijas.',f:'F = C − P + 1 (P constante)'},
  {h:'Sistema isomorfo',b:'Como Cu-Ni: solubilidad total en líquido y sólido. Sobre la línea liquidus todo es líquido, bajo la solidus todo es sólido α, y entre ambas coexisten L + α. A diferencia de un metal puro, la aleación solidifica en un intervalo de temperaturas.'},
  {h:'Composición y regla de la palanca',b:'En una zona de dos fases, traza la isoterma (línea de reparto): sus extremos dan la composición de cada fase. La fracción de cada fase sale de la regla de la palanca: el brazo OPUESTO a la fase dividido por el largo total.',f:'W_L = (C_α − C₀)/(C_α − C_L) ;  W_α = (C₀ − C_L)/(C_α − C_L)',tr:'Usar el brazo del mismo lado de la fase: se usa el brazo opuesto.'},
  {h:'Eutéctico y eutectoide',b:'Eutéctico: un líquido se transforma en dos sólidos a T constante (L → α + β). Eutectoide: un sólido se transforma en otros dos (γ → α + Fe₃C). Las aleaciones eutécticas funden a la menor temperatura del sistema, por eso se usan en soldaduras blandas.'},
  {h:'El diagrama hierro-carbono',b:'Ferrita α (BCC): disuelve como máximo 0,022 % C, blanda y magnética. Austenita γ (FCC): hasta 2,14 % C a 1147 °C. Cementita Fe₃C (6,7 % C): dura y frágil. El eutectoide está en 0,76 % C y 727 °C y produce perlita, láminas alternadas de ferrita y cementita. Aceros hasta 2,14 % C; fundiciones por sobre eso.',d:'fec'},
  {h:'Hipo e hipereutectoides',b:'Un acero con menos de 0,76 % C (hipoeutectoide) forma primero ferrita proeutectoide y luego perlita; con más carbono (hipereutectoide), primero cementita y luego perlita. Ejemplo con 0,40 % C: ferrita proeutectoide ≈ (0,76 − 0,40)/(0,76 − 0,022) ≈ 49 %.'},
  {h:'Curvas TTT',b:'Muestran cuánto tarda la austenita en transformarse a cada temperatura (enfriamiento isotérmico). Por encima de la nariz se forma perlita (gruesa a mayor T, fina a menor T); bajo la nariz, bainita. Si se enfría tan rápido que no se toca la curva, la austenita pasa a martensita bajo M_s, sin difusión: es muy dura y frágil.',d:'ttt',tr:'Pensar que la martensita aparece en el diagrama de fases: es una fase fuera de equilibrio.'},
  {h:'Tratamientos térmicos',b:'Recocido: calentar y enfriar lento en el horno, ablanda y homogeniza. Normalizado: enfriar al aire, grano más fino. Temple: enfriar rápido en agua o aceite para obtener martensita. Revenido: recalentar la martensita para bajar la fragilidad a cambio de algo de dureza. La templabilidad (ensayo Jominy) dice qué tan profundo se logra la martensita.'},
  {h:'Designación SAE-AISI',b:'Cuatro dígitos: los dos primeros indican la familia y los dos últimos el carbono en centésimas de %. 1045: acero al carbono con 0,45 % C. 4340: acero al molibdeno (con Ni-Cr) con 0,40 % C. 52100: acero al cromo con 1,00 % C.',f:'10XX → acero al carbono con 0,XX % C'},
  {h:'Cómo predecir: tratamiento y microestructura',b:'Más rápido el enfriamiento: estructura más fina y dura, hasta martensita. Más carbono: más cementita y más dureza, menos ductilidad. Revenido a mayor temperatura: más tenacidad y menos dureza.',wi:1}]},
 {id:'cmat4',n:'Fabricación y selección de materiales',idea:'Cómo se fabrica una pieza deja huella en su microestructura, y por lo tanto en sus propiedades y su costo.',teach:[
  {h:'Del mineral al acero',b:'En el alto horno se cargan mineral de hierro, coque y caliza. El aire caliente quema el coque, el CO reduce el óxido de hierro y el hierro fundido se sangra por abajo; la caliza forma escoria con las impurezas, que flota y se retira. Luego el arrabio se afina en acería para bajar el carbono.'},
  {h:'Moldeo (fundición)',b:'Se vierte metal líquido en un molde. En arena: molde desechable, piezas grandes y complejas (bloques de motor). En coquilla: molde metálico reutilizable, solidificación rápida y buen acabado, para metales de bajo punto de fusión. Centrífugo: tubos. Continuo: barras y planchones. A la cera perdida: precisión. Un defecto típico es el rechupe, la cavidad por contracción al solidificar.'},
  {h:'Conformado por deformación',b:'Forja (golpes o presión), laminación (entre rodillos), extrusión (empujar a través de una matriz) y trefilado (tirar a través de ella). En caliente, sobre la temperatura de recristalización, el metal se deforma fácil y no se endurece. En frío se endurece por deformación, gana resistencia y pierde ductilidad; un recocido de recristalización lo recupera.',tr:'Pensar que el trabajo en frío solo cambia la forma: también sube la resistencia y baja la ductilidad.'},
  {h:'Mecanizado, soldadura y pulvimetalurgia',b:'Mecanizado: quitar material (torno, fresa) para lograr precisión. Soldadura: une piezas fundiendo localmente; deja una zona afectada por el calor con otra microestructura, donde suelen iniciarse grietas. Pulvimetalurgia: compactar polvo y sinterizar, útil para piezas pequeñas, porosas (bujes autolubricados) o de metales difíciles de fundir.'},
  {h:'Fabricación de cerámicos',b:'Los cerámicos casi no se funden ni se deforman, así que se conforman en frío desde polvo y luego se cuecen. Prensado uniaxial o isostático (presión por un fluido en todas direcciones), colado de barbotina en moldes porosos de yeso, extrusión y moldeo por inyección. Después se seca y se sinteriza: las partículas se unen por difusión, los poros se cierran y la pieza se contrae.'},
  {h:'Vidrio',b:'El vidrio se trabaja viscoso: prensado, soplado, estirado y fibras. Bajo la temperatura de transición vítrea se comporta como sólido. El vidrio templado se enfría rápido en la superficie para dejarla en compresión: las grietas superficiales no avanzan y el vidrio resiste más.'},
  {h:'Polímeros y compuestos',b:'Termoplásticos (PE, PP, PVC): se ablandan al calentar y se reciclan; se moldean por inyección y extrusión. Termoestables (epóxicos): reticulan y no se vuelven a fundir. Los compuestos combinan una matriz con fibras (vidrio, carbono): alta resistencia con poco peso, como el FRP de estanques químicos.'},
  {h:'Seleccionar un material',b:'Se cruzan exigencias mecánicas (resistencia, rigidez, tenacidad), de servicio (temperatura, corrosión, abrasión), de fabricación (¿se puede soldar, moldear, mecanizar?) y de costo. En plantas químicas pesa mucho la corrosión: acero al carbono para servicios suaves, inoxidables para ácidos oxidantes y cloruros moderados, aleaciones de níquel o titanio para lo más agresivo, y polímeros o revestimientos donde convenga.'},
  {h:'Cómo predecir: proceso y propiedad',b:'Enfriar más rápido al moldear, grano más fino y más resistencia. Laminar en frío, más resistencia y menos ductilidad. Sinterizar más tiempo o a mayor T, menos porosidad y más contracción. Soldar sin cuidado, zona afectada frágil.',wi:1}]}
]});
NU.push({t:'dmec',d:'Estática, esfuerzos, carga axial, torsión, flexión, deflexión y recipientes a presión',ls:[
 {id:'dmec0',n:'Estática y cargas internas',idea:'Antes de calcular esfuerzos hay que saber qué fuerzas actúan: diagrama de cuerpo libre, equilibrio y cortes imaginarios.',teach:[
  {h:'Por qué un ingeniero químico diseña',b:'Rara vez diseñarás la estructura de un equipo de principio a fin, pero tendrás que evaluar diseños, hablar el mismo idioma que los ingenieros mecánicos y civiles, y detectar un equipo inseguro. Un buen diseño es el que, con el mínimo costo, permite operar seguro según el uso previsto.'},
  {h:'Masa, peso y unidades',b:'La masa es cantidad de materia (kg); el peso es la fuerza con que la gravedad la atrae: W = m·g. En el sistema inglés, 1 lbf es el peso de 1 lbm con g estándar. Un newton es 1 kg·m/s²; un pascal es 1 N/m² y 1 MPa = 1 N/mm².',f:'W = m·g ;  1 MPa = 1 N/mm²'},
  {h:'Diagrama de cuerpo libre',b:'Aísla el cuerpo y dibuja TODAS las fuerzas externas: cargas, pesos y reacciones de los apoyos. Un error en el diagrama arrastra todo el cálculo.'},
  {h:'Apoyos y reacciones',b:'Rodillo o apoyo simple: una reacción perpendicular a la superficie. Pasador o articulación: dos componentes de fuerza. Empotramiento: dos fuerzas y un momento. Si hay más reacciones que ecuaciones de equilibrio, la estructura es estáticamente indeterminada.',tr:'Olvidar el momento de reacción en un empotramiento.'},
  {h:'Equilibrio',b:'Un cuerpo en reposo cumple que la suma de fuerzas y la suma de momentos son cero. En el plano son tres ecuaciones, así que alcanzan para tres incógnitas. Conviene tomar momentos en el punto donde concurren más incógnitas.',f:'ΣFx = 0 ;  ΣFy = 0 ;  ΣM = 0'},
  {h:'Momento de una fuerza',b:'Es la tendencia a girar: la fuerza por la distancia perpendicular al punto. El signo indica el sentido de giro.',f:'M = F·d'},
  {h:'Cargas distribuidas',b:'Una carga repartida (peso de una losa, presión de un líquido) se reemplaza por una resultante igual a su área, aplicada en el centroide. Uniforme w sobre L: resultante w·L en L/2. Triangular de 0 a w: resultante w·L/2 a L/3 del extremo mayor.',f:'R = área bajo w(x) ;  en el centroide',tr:'Poner la resultante triangular en la mitad del tramo.'},
  {h:'Cargas internas',b:'Si cortas imaginariamente una viga y aplicas equilibrio a un lado, aparecen tres cargas internas en la sección: fuerza normal N, fuerza cortante V y momento flector M. Ellas son las que después generan esfuerzos.'},
  {h:'Cómo predecir: reacciones',b:'Si una carga se acerca a un apoyo, ese apoyo toma más reacción y el otro menos. Un voladizo (empotrado en un solo extremo) siempre tiene momento de reacción. Una carga distribuida equivale a una puntual en su centroide.',wi:1}]},
 {id:'dmec1',n:'Esfuerzo, deformación y carga axial',idea:'El esfuerzo compara la carga con el área que la resiste; la deformación dice cuánto cede. Con ambos verificas que nada falle ni se deforme de más.',teach:[
  {h:'Esfuerzo normal y cortante',b:'El esfuerzo es la intensidad de la fuerza interna por unidad de área. Normal (σ): perpendicular al área, de tracción si tira y de compresión si empuja. Cortante (τ): paralelo al área. En una barra con carga axial lejos de los extremos, σ es uniforme.',f:'σ = P/A ;  τ_prom = V/A'},
  {h:'Corte simple y doble',b:'Un pasador que une dos placas trabaja en corte simple: un plano resiste toda la fuerza. Si une una pieza entre dos placas (horquilla), trabaja en corte doble: dos planos se reparten la carga y el esfuerzo es la mitad.',f:'corte doble: τ = P/(2A)',tr:'Calcular un pasador en horquilla con corte simple: el esfuerzo sale el doble y el diseño queda sobredimensionado.'},
  {h:'Esfuerzo admisible y factor de seguridad',b:'Se diseña para que el esfuerzo real no supere un admisible, menor que el de falla: así se cubren incertezas de cargas, material y fabricación. El factor de seguridad es el cociente entre ambos.',f:'FS = σ_falla / σ_adm ;  A_req = P / σ_adm'},
  {h:'Deformación unitaria y Hooke',b:'La deformación normal es el cambio de largo por largo inicial; la angular γ mide cuánto se tuerce un ángulo recto. En la zona elástica el esfuerzo es proporcional a la deformación. El coeficiente de Poisson relaciona el adelgazamiento lateral con el alargamiento.',f:'ε = δ/L ;  σ = E·ε ;  τ = G·γ ;  G = E/(2(1 + ν))'},
  {h:'Alargamiento de una barra',b:'Combinando σ = P/A, ε = δ/L y Hooke se obtiene el alargamiento de una barra con carga axial. Si la barra tiene tramos con distinta carga, área o material, se suman los alargamientos de cada tramo.',f:'δ = P·L/(A·E) ;  δ_total = Σ PᵢLᵢ/(AᵢEᵢ)'},
  {h:'Saint-Venant y superposición',b:'Lejos del punto donde se aplica la carga, el esfuerzo se reparte uniforme sin importar cómo se aplicó: por eso funciona σ = P/A. Y en la zona elástica los efectos de varias cargas se pueden sumar (superposición).'},
  {h:'Barras estáticamente indeterminadas',b:'Si la barra está fija en ambos extremos, el equilibrio no alcanza: se agrega una ecuación de compatibilidad, por ejemplo que el alargamiento total sea cero.'},
  {h:'Esfuerzo térmico',b:'Un cambio de temperatura alarga una barra libre δ = α·ΔT·L. Si está impedida de dilatarse, aparece un esfuerzo aunque no haya carga. Por eso las cañerías calientes llevan liras o juntas de expansión.',f:'σ_térmico = E·α·ΔT',tr:'Olvidar la dilatación al montar una cañería de vapor entre dos apoyos fijos.'},
  {h:'Cómo predecir: carga axial',b:'Doble de carga, doble de esfuerzo y de alargamiento. Doble de diámetro, cuatro veces el área: esfuerzo y alargamiento a la cuarta parte. Un material más rígido (E mayor) se alarga menos con el mismo esfuerzo.',wi:1}]},
 {id:'dmec2',n:'Torsión y flexión',idea:'Los ejes trabajan a torsión y las vigas a flexión: en ambos casos el esfuerzo máximo está en la fibra más alejada del centro.',teach:[
  {h:'Torsión en ejes circulares',b:'Un par T tuerce el eje y genera esfuerzo cortante que crece lineal desde el centro (cero) hasta la superficie (máximo). J es el momento polar de inercia: πc⁴/2 en un eje macizo y π(c_e⁴ − c_i⁴)/2 en uno hueco.',f:'τ = T·ρ/J ;  τ_máx = T·c/J'},
  {h:'Ángulo de giro',b:'El ángulo que se tuerce un tramo de eje depende del par, del largo, del momento polar y del módulo de corte.',f:'φ = T·L/(J·G)'},
  {h:'Transmisión de potencia',b:'Un eje que gira transmite potencia: con la potencia y la velocidad se calcula el par, y con el par se dimensiona el eje. Más velocidad con la misma potencia significa menos par y un eje más delgado.',f:'P = T·ω = 2π·f·T',tr:'Usar rpm directamente en P = T·ω: ω va en rad/s.'},
  {h:'Por qué los ejes huecos',b:'Cerca del centro el esfuerzo es pequeño, así que ese material aporta poco. Un eje hueco con el mismo peso tiene más J y resiste más par.'},
  {h:'Diagramas de corte y momento',b:'Se cortan secciones a lo largo de la viga para obtener V(x) y M(x). Relaciones útiles: la pendiente del corte es menos la carga distribuida y la pendiente del momento es el corte. Por eso el momento es máximo donde el corte vale cero o cambia de signo.',d:'viga',f:'dV/dx = −w ;  dM/dx = V'},
  {h:'Casos que conviene recordar',b:'Simplemente apoyada con carga P al centro: M_máx = P·L/4. Con carga uniforme w: M_máx = w·L²/8. Voladizo con carga P en la punta: M_máx = P·L en el empotramiento.',f:'PL/4 ;  wL²/8 ;  PL (voladizo)'},
  {h:'Fórmula de la flexión',b:'El momento flector comprime un lado de la viga y tracciona el otro. El esfuerzo varía lineal desde el eje neutro (en el centroide, donde vale cero) hasta las fibras extremas. I es el momento de inercia de la sección: b·h³/12 en un rectángulo y π·r⁴/4 en un círculo.',f:'σ = −M·y/I ;  σ_máx = M·c/I = M/S'},
  {h:'Forma de la sección',b:'Como h va al cubo en I, una tabla de canto resiste mucho más que de plano. Las vigas I ponen el material lejos del eje neutro, donde trabaja más, y usan poco material cerca del centro.',tr:'Poner una viga rectangular "acostada": con la misma área resiste varias veces menos.'},
  {h:'Corte transversal en vigas',b:'El corte V también produce esfuerzo cortante en la sección, máximo en el eje neutro. En una sección rectangular el máximo es 1,5 veces el promedio V/A.',f:'τ = V·Q/(I·t) ;  rectángulo: τ_máx = 1,5·V/A'},
  {h:'Cómo predecir: torsión y flexión',b:'Doble diámetro de eje: resiste 8 veces más par (τ ∝ T/d³). Doble alto de viga rectangular: 4 veces menos esfuerzo y 8 veces menos deflexión. Doble largo de viga simplemente apoyada con carga central: doble momento.',wi:1}]},
 {id:'dmec3',n:'Deflexión y recipientes a presión',idea:'Una pieza puede resistir pero deformarse de más; y en los recipientes a presión el aro es el que manda.',teach:[
  {h:'La curva elástica',b:'Bajo flexión el eje de la viga se curva. La curvatura es proporcional al momento e inversamente proporcional a la rigidez a flexión EI. Integrando dos veces y usando las condiciones de apoyo se obtiene la deflexión.',f:'E·I·d²v/dx² = M(x)'},
  {h:'Deflexiones típicas',b:'Voladizo con carga P en la punta: P·L³/(3EI). Simplemente apoyada con P al centro: P·L³/(48EI). Simplemente apoyada con carga uniforme: 5wL⁴/(384EI). La deflexión crece con el cubo (o la cuarta potencia) del largo.',f:'PL³/(3EI) ;  PL³/(48EI) ;  5wL⁴/(384EI)',tr:'Pensar que doblar el largo dobla la deflexión: con carga puntual la multiplica por 8.'},
  {h:'Límite por deflexión',b:'Muchas veces lo que manda no es la resistencia sino la deflexión: soportes de cañerías, bandejas o plataformas que vibran o desalinean equipos. Se fija un máximo, como L/360, y se elige una sección con suficiente I.'},
  {h:'Recipientes de pared delgada',b:'Si el radio es al menos 10 veces el espesor, el esfuerzo se considera uniforme en el espesor. En un cilindro, el esfuerzo de aro (circunferencial) es el doble del longitudinal. En una esfera, el esfuerzo es igual en todas direcciones y vale lo mismo que el longitudinal del cilindro.',d:'recip',f:'cilindro: σ₁ = p·r/t ;  σ₂ = p·r/(2t) ;  esfera: σ = p·r/(2t)'},
  {h:'Por qué revientan a lo largo',b:'Como el esfuerzo de aro es el mayor, la grieta crece perpendicular a él: a lo largo del cilindro, como una salchicha que se parte al hervir. Las soldaduras longitudinales son las más exigidas.',an:'La salchicha que revienta en la olla siempre se abre a lo largo, nunca dando la vuelta.'},
  {h:'Espesor requerido',b:'Despejando del esfuerzo de aro, el espesor mínimo es t = p·r/σ_adm (más la tolerancia de corrosión que se agrega aparte). Una esfera necesita la mitad del espesor que un cilindro del mismo radio, pero es más cara de fabricar.',f:'t = p·r / σ_adm (+ corrosión)'},
  {h:'Esfuerzos combinados',b:'Un eje puede tener flexión y torsión a la vez, o un recipiente presión y peso. Se combinan los esfuerzos en un punto y se comparan con el material usando un criterio de falla, como Tresca o von Mises para materiales dúctiles.'},
  {h:'Cómo predecir: recipientes',b:'Doble presión o doble radio: doble esfuerzo, o doble espesor para el mismo esfuerzo. Doble espesor: mitad del esfuerzo. Pasar de cilindro a esfera del mismo radio: la mitad del esfuerzo máximo.',wi:1}]}
]});

/* ---- preguntas ---- */
const NUB=[
 ['dib0','¿Qué tipo de línea representa una arista que existe pero no se ve desde donde miras?','Segmentada (oculta)',['Continua gruesa','Trazo y punto fina','Continua fina'],'Las aristas ocultas se dibujan con línea segmentada.'],
 ['dib0','El eje de un agujero cilíndrico se dibuja con:','Línea fina de trazo y punto',['Línea segmentada','Línea continua gruesa','No se dibuja'],'Ejes y centros de simetría van en trazo y punto fina.'],
 ['dib0','Una pieza de 80 mm se dibuja a escala 1:2. ¿Qué número va en la cota?','80 mm',['40 mm','160 mm','80/2'],'La cota siempre indica la medida real de la pieza.'],
 ['dib0','Si una arista visible y una oculta coinciden en la misma posición, se dibuja:','La visible',['La oculta','Ambas superpuestas','Ninguna'],'La línea visible tiene precedencia sobre la oculta.'],
 ['dib0','A escala 2:1, una pieza de 15 mm mide en el dibujo:','30 mm',['7,5 mm','15 mm','17 mm'],'2:1 significa dibujo al doble del tamaño real.'],
 ['dib0','El plano de corte se indica con:','Línea gruesa de trazo y punto con flechas',['Línea segmentada fina','Línea continua fina','Achurado a 45°'],'Las flechas muestran hacia dónde se mira la sección.'],
 ['dib0','¿Qué información NO va en el rótulo del plano?','Las cotas de cada agujero',['La escala','El material','El nombre de la pieza'],'El rótulo identifica el plano; las cotas van sobre el dibujo.'],
 ['dib0','El croquis se diferencia del dibujo definitivo en que:','Se hace a mano alzada, en proporción y sin instrumentos',['No usa tipos de línea','Siempre es isométrico','No lleva vistas'],'Ambos siguen las mismas reglas de líneas y vistas.'],
 ['dib0','¿Para qué sirve dibujar según una norma (ISO, ANSI, NCh)?','Para que cualquiera lea el plano igual sin preguntarle al autor',['Para que el dibujo sea más bonito','Para ahorrar papel','Solo para trámites legales'],'La norma es el idioma común del plano.'],
 ['dib0','¿Qué pasaría si dibujas los ejes de simetría con línea continua gruesa?','El taller los interpretaría como aristas reales',['Nada, es solo estético','El plano quedaría a escala distinta','Las cotas cambiarían'],'Cada tipo de línea tiene un significado normalizado.','W'],
 ['dib1','En el primer diedro (ISO-E), la vista superior se ubica:','Debajo de la vista frontal',['Sobre la vista frontal','A la derecha de la frontal','Al lado izquierdo de la lateral'],'En el primer diedro el objeto está entre el observador y el plano.'],
 ['dib1','En el tercer diedro (ANSI), la vista lateral derecha se ubica:','A la derecha de la vista frontal',['A la izquierda de la frontal','Debajo de la frontal','Sobre la superior'],'En el tercer diedro cada vista va del lado desde donde se mira.'],
 ['dib1','¿Qué medida comparten la vista frontal y la superior?','El ancho',['El alto','La profundidad','Ninguna'],'Frontal-superior: ancho; frontal-lateral: alto; superior-lateral: profundidad.'],
 ['dib1','En un isométrico, los ejes forman entre sí:','120°',['90°','45°','60°'],'Dos ejes a 30° de la horizontal y uno vertical: 120° entre cada par.'],
 ['dib1','Una superficie inclinada se ve en verdadera magnitud en:','Una vista auxiliar paralela a ella',['La vista frontal','La vista superior','Cualquier vista principal'],'En las vistas principales una inclinada aparece como línea o acortada.'],
 ['dib1','Un círculo en una cara de un isométrico se dibuja como:','Una elipse',['Un círculo','Un rombo','Un óvalo de dos arcos'],'Se aproxima con el método de los cuatro centros.'],
 ['dib1','En un dibujo isométrico, ¿qué aristas se pueden medir directamente?','Solo las paralelas a los ejes isométricos',['Todas','Solo las verticales','Solo las inclinadas'],'Las no isométricas se ubican por sus extremos.'],
 ['dib1','La proyección isométrica reduce las medidas a aproximadamente:','0,816 veces',['0,5 veces','0,707 veces','No las reduce'],'El dibujo isométrico usa escala completa; la proyección isométrica, 0,816.'],
 ['dib1','Una superficie que se ve como línea en la vista frontal es:','Perpendicular al plano frontal',['Paralela al plano frontal','Oblicua','Curva'],'Si es perpendicular a un plano, en esa vista se ve de canto.'],
 ['dib1','¿Qué pasaría si dibujas la vista superior arriba de la frontal y dices que es primer diedro?','El plano sería ambiguo y se fabricaría la pieza espejada',['Nada, ambos sistemas son iguales','Solo cambia la escala','Las cotas lo corrigen'],'La posición de las vistas define el sistema; mezclarlos invierte la lectura.','W'],
 ['dib2','Se usa un corte cuando:','El interior tiene muchas líneas ocultas',['La pieza tiene una cara inclinada','La pieza es muy grande','Falta una cota'],'El corte muestra el interior como superficies visibles.'],
 ['dib2','En un medio corte de una pieza simétrica se muestra:','La mitad exterior y la mitad interior en una vista',['Solo el interior','Solo el exterior','Dos vistas completas'],'Se corta un cuarto de la pieza.'],
 ['dib2','Un perno cortado a lo largo por el plano de corte:','Se dibuja entero, sin achurar',['Se achura a 45°','Se achura cruzado','Se omite'],'Ejes, pernos, chavetas y remaches no se seccionan longitudinalmente.'],
 ['dib2','Un nervio de refuerzo cortado longitudinalmente:','No se achura',['Se achura igual que el resto','Se pinta negro','Se dibuja segmentado'],'Así no parece que la pieza es maciza.'],
 ['dib2','¿Qué problema tiene acotar en cadena muchos tramos?','Se acumulan los errores de cada tramo',['No se puede leer','Duplica las vistas','Obliga a usar tercer diedro'],'Acotar desde una base evita la acumulación.'],
 ['dib2','Acotar todos los tramos parciales y además el total:','Sobredefine la pieza',['Es obligatorio','Mejora la precisión','Es lo mismo que acotar desde una base'],'Una de las cotas queda de referencia o se omite.'],
 ['dib2','El símbolo Ø antes de una cota indica:','Diámetro',['Radio','Profundidad','Tolerancia'],'R indica radio.'],
 ['dib2','La vista auxiliar se proyecta:','Perpendicular a la arista donde la superficie inclinada se ve como línea',['Paralela a la vista frontal','A 45° siempre','Desde la vista isométrica'],'Así el plano auxiliar queda paralelo a la superficie.'],
 ['dib2','Una cota 25 ± 0,05 frente a 25 ± 0,5:','Es más cara de fabricar',['Es más barata','Da igual','Indica otro material'],'Tolerancias estrechas exigen procesos más precisos.'],
 ['dib2','¿Qué pasaría si acotas sobre líneas ocultas?','La medida sería difícil de leer y propensa a errores',['Sería lo correcto','El plano quedaría sin escala','Se transformaría en corte'],'Se acota donde la forma se ve mejor; si es interior, primero se corta.','W'],
 ['dib3','En una rosca de tres entradas con paso 2 mm, el avance es:','6 mm',['2 mm','0,67 mm','3 mm'],'Avance = n·P.'],
 ['dib3','Una rosca con 13 hilos por pulgada tiene un paso de:','1/13 de pulgada',['13 pulgadas','0,13 pulgadas','1,3 mm'],'Paso = 1 / hilos por pulgada.'],
 ['dib3','La designación M10 × 1,5 indica:','Rosca métrica de 10 mm de diámetro y 1,5 mm de paso',['10 hilos de 1,5 mm','Perno de 10 mm de largo','Rosca de 1,5 pulgadas'],'M = métrica, luego diámetro nominal × paso.'],
 ['dib3','Para transmitir fuerza en un tornillo de prensa conviene un hilo:','Cuadrado o Acme',['En V de 60°','Cualquier hilo de fijación','Whitworth fino'],'Los hilos en V son de fijación por su roce.'],
 ['dib3','El elemento que impide que una polea gire sobre su eje es:','La chaveta',['El espárrago','La golilla','El niple'],'Va en el chavetero del eje y en la cajera del cubo.'],
 ['dib3','Un elemento con rosca en ambos extremos, uno atornillado en la pieza, es:','Un espárrago',['Un perno','Un prisionero','Un remache'],'El otro extremo recibe una tuerca.'],
 ['dib3','En un equipo con vibración, para que la tuerca no se suelte se usa:','Golilla de presión y contratuerca',['Una chaveta','Un niple','Un cople'],'Evitan que la tuerca se afloje.'],
 ['dib3','¿Qué accesorio permite desarmar un tramo roscado sin girar toda la cañería?','La unión americana',['El cople','El niple','La te'],'Tiene una tuerca que une dos mitades.'],
 ['dib3','Para derivar un flujo a 90° desde una línea se usa:','Una te',['Un codo de 45°','Una reducción','Una tapa'],'La cruz deriva en dos direcciones.'],
 ['dib3','La válvula para REGULAR caudal es:','De globo',['De compuerta','De retención','De bola en servicio on-off'],'La compuerta es para abrir o cerrar del todo.'],
 ['dib3','La válvula que deja pasar el flujo en un solo sentido es:','De retención (check)',['De globo','De compuerta','De aguja'],'Se cierra sola si el flujo se invierte.'],
 ['dib3','¿Por qué las bombas suelen conectarse con bridas?','Porque se desmontan para mantención',['Porque son más baratas que la rosca','Porque no admiten soldadura','Por estética'],'La brida se desarma sin cortar la cañería.'],
 ['dib3','En un dibujo de conjunto, cada pieza se identifica con:','Un número en un globo y la lista de materiales',['Su cota principal','Un color distinto','Un corte'],'Las medidas para fabricar van en los dibujos de detalle.'],
 ['dib3','¿Qué pasaría si usas una reducción concéntrica horizontal en la succión de una bomba?','Se puede acumular aire en la parte alta',['Nada, es lo recomendado','Se acumula sólido abajo siempre','La bomba gira al revés'],'Se usa excéntrica con el lado plano arriba.','W'],
 ['cmat0','¿Cuántos átomos tiene una celda FCC?','4',['2','1','6'],'8 esquinas × 1/8 + 6 caras × 1/2 = 4.'],
 ['cmat0','¿Cuántos átomos tiene una celda BCC?','2',['4','1','8'],'8 esquinas × 1/8 + 1 al centro = 2.'],
 ['cmat0','El factor de empaquetamiento de una FCC es:','0,74',['0,68','0,52','1,00'],'FCC y HCP son las más compactas.'],
 ['cmat0','En una BCC el parámetro de red se relaciona con el radio como:','a = 4R/√3',['a = 2R√2','a = 2R','a = 4R'],'Los átomos se tocan a lo largo de la diagonal del cubo.'],
 ['cmat0','En una FCC los átomos se tocan a lo largo de:','La diagonal de las caras',['La arista','La diagonal del cubo','El eje z'],'Por eso a = 2R√2.'],
 ['cmat0','Un plano que corta el eje x en 1 y es paralelo a y y z tiene índices:','(100)',['(111)','(010)','(110)'],'Inversos de (1, ∞, ∞) = (1, 0, 0).'],
 ['cmat0','Un cerámico con r_c/r_a = 0,55 tiene número de coordinación:','6 (octaédrico)',['4','8','12'],'0,414 < 0,55 < 0,732.'],
 ['cmat0','¿Qué enlace explica que los metales sean dúctiles y conductores?','Metálico',['Iónico','Covalente','Van der Waals'],'Los electrones compartidos permiten que los planos deslicen sin romper el enlace.'],
 ['cmat0','Un pozo de energía de enlace profundo indica:','Alta temperatura de fusión',['Alta dilatación térmica','Baja rigidez','Material amorfo'],'Se necesita más energía para separar los átomos.'],
 ['cmat0','El vidrio de ventana es:','Amorfo',['Cristalino FCC','Monocristal','BCC'],'No tiene orden de largo alcance.'],
 ['cmat0','¿Qué pasaría con el volumen del hierro al pasar de BCC a FCC a 912 °C?','Se contrae, porque la FCC es más compacta',['Se expande','No cambia','Se funde'],'El factor de empaquetamiento sube de 0,68 a 0,74.','W'],
 ['cmat1','El defecto Schottky en un cerámico es:','Un par de vacancias de catión y anión',['Un catión que pasa a un intersticio','Un átomo sustitucional','Una dislocación'],'Mantiene la neutralidad eléctrica.'],
 ['cmat1','El defecto Frenkel es:','Una vacancia de catión más ese catión en un intersticio',['Dos vacancias','Un borde de grano','Un átomo de impureza'],'El catión se desplaza dentro del cristal.'],
 ['cmat1','¿Por qué un grano más fino da un metal más resistente?','Los bordes de grano frenan las dislocaciones',['Tiene menos átomos','Aumenta las vacancias','Disminuye E'],'Relación de Hall-Petch: σ_y crece con d^(−1/2).'],
 ['cmat1','La deformación plástica de los metales ocurre principalmente por:','Deslizamiento de dislocaciones',['Movimiento de vacancias','Rotura de enlaces de planos completos','Difusión intersticial'],'Mover una dislocación requiere mucho menos esfuerzo que romper un plano.'],
 ['cmat1','¿Por qué el carbono difunde más rápido que el níquel en el hierro?','Es intersticial y hay muchos intersticios libres',['Es más pesado','Tiene más electrones','Porque no es metal'],'La difusión por vacancias depende de que haya una vacancia al lado.'],
 ['cmat1','En la primera ley de Fick, el flujo va:','De mayor a menor concentración',['De menor a mayor concentración','Siempre hacia la superficie','En contra de la temperatura'],'Por eso el signo negativo: J = −D·dC/dx.'],
 ['cmat1','Al subir la temperatura, el coeficiente de difusión:','Aumenta exponencialmente',['Disminuye','No cambia','Aumenta linealmente'],'D = D₀·exp(−Q/RT).'],
 ['cmat1','Para cementar el doble de profundidad con la misma concentración se necesita:','Cuatro veces el tiempo',['El doble de tiempo','La mitad del tiempo','El mismo tiempo'],'x/(2√(Dt)) constante: x² ∝ t.'],
 ['cmat1','Para disolver completamente Ni en Cu se necesita, entre otras cosas:','Radios atómicos parecidos y la misma estructura cristalina',['Que uno sea BCC y otro FCC','Electronegatividades muy distintas','Que el soluto sea intersticial'],'Reglas de Hume-Rothery.'],
 ['cmat1','El número de vacancias en equilibrio al subir la temperatura:','Aumenta exponencialmente',['Disminuye','Se mantiene','Llega a cero'],'N_v = N·exp(−Q_v/kT).'],
 ['cmat1','¿Qué pasaría con el tiempo de cementación si subes la temperatura del horno?','Baja mucho, porque D aumenta exponencialmente',['Sube','No cambia','Se vuelve infinito'],'A igual profundidad, t ∝ 1/D.','W'],
 ['cmat2','Una barra de 100 mm² soporta 20 kN. ¿Esfuerzo?','200 MPa',['20 MPa','2000 MPa','0,2 MPa'],'σ = 20 000 N / 100 mm² = 200 N/mm².'],
 ['cmat2','El límite de fluencia se determina normalmente con:','Una paralela a la zona elástica desplazada 0,2 %',['El máximo de la curva','El punto de fractura','La pendiente inicial'],'Método del desplazamiento (offset).'],
 ['cmat2','La tenacidad es:','El área bajo toda la curva hasta la fractura',['La pendiente elástica','El máximo esfuerzo','La dureza superficial'],'Energía absorbida hasta romper.'],
 ['cmat2','La resiliencia de un material es:','La energía absorbida en la zona elástica',['La energía hasta la fractura','La resistencia al rayado','La deformación permanente'],'U_r = σ_y²/(2E).'],
 ['cmat2','Un acero tiene E = 200 GPa y soporta 200 MPa. ¿Deformación?','0,001',['0,01','1','0,1'],'ε = σ/E = 200/200 000.'],
 ['cmat2','Con ν = 0,3 y E = 200 GPa, el módulo de corte G es aproximadamente:','77 GPa',['260 GPa','154 GPa','60 GPa'],'G = E/(2(1 + ν)) = 200/2,6.'],
 ['cmat2','Un acero con dureza 200 HB tiene una resistencia a la tracción aproximada de:','690 MPa',['200 MPa','58 MPa','1000 MPa'],'TS ≈ 3,45 × HB.'],
 ['cmat2','¿Cuál de estos materiales presenta transición dúctil-frágil?','Acero al carbono (BCC)',['Aluminio (FCC)','Cobre (FCC)','Inoxidable austenítico'],'Los BCC se vuelven frágiles a baja temperatura.'],
 ['cmat2','El esfuerzo real comparado con el ingenieril, antes del cuello, es:','Mayor',['Menor','Igual','Cero'],'σ_T = σ(1 + ε), porque el área real disminuye.'],
 ['cmat2','La falla por cargas cíclicas por debajo de σ_y se llama:','Fatiga',['Fluencia lenta','Impacto','Dureza'],'Se estudia con la curva S-N.'],
 ['cmat2','¿Qué ensayo no destructivo sirve para medir espesores de pared de un estanque?','Ultrasonido',['Líquidos penetrantes','Charpy','Brinell'],'Mide el tiempo de ida y vuelta de una onda.'],
 ['cmat2','Los equipos se diseñan para que el esfuerzo no supere:','El límite de fluencia dividido por un factor de seguridad',['La resistencia a la tracción','El esfuerzo de fractura','El módulo de elasticidad'],'Así no quedan deformados permanentemente.'],
 ['cmat2','¿Qué pasaría con un estanque de acero al carbono si opera a −50 °C?','Podría romperse frágil ante un golpe',['Se volvería más dúctil','No cambia nada','Se fundiría'],'Bajo la transición dúctil-frágil la tenacidad cae.','W'],
 ['cmat3','En una zona bifásica, la fracción de una fase se calcula con:','La regla de la palanca, usando el brazo opuesto',['El brazo del mismo lado','La línea liquidus','La regla de las fases'],'W_L = (C_α − C₀)/(C_α − C_L).'],
 ['cmat3','A 1250 °C una aleación Cu-Ni con C₀ = 35 % Ni tiene C_L = 32 % y C_α = 43 %. ¿Fracción de líquido?','0,73',['0,27','0,35','0,50'],'W_L = (43 − 35)/(43 − 32) = 8/11.'],
 ['cmat3','En el punto eutéctico de un binario a presión constante, los grados de libertad son:','0',['1','2','3'],'F = C − P + 1 = 2 − 3 + 1.'],
 ['cmat3','La reacción eutectoide del acero es:','γ → α + Fe₃C a 727 °C',['L → γ + Fe₃C a 1147 °C','α → γ a 912 °C','L → δ'],'A 0,76 % C se forma perlita.'],
 ['cmat3','La perlita es:','Láminas alternadas de ferrita y cementita',['Austenita pura','Martensita revenida','Un carburo'],'Se forma en la transformación eutectoide.'],
 ['cmat3','La máxima solubilidad del carbono en la austenita es:','2,14 % a 1147 °C',['0,022 %','0,76 %','6,7 %'],'La FCC tiene intersticios más grandes que la BCC.'],
 ['cmat3','Un acero 1045 contiene:','0,45 % de carbono',['10,45 % de carbono','4,5 % de carbono','0,045 % de carbono'],'Los dos últimos dígitos son el carbono en centésimas de %.'],
 ['cmat3','La martensita se forma:','Por enfriamiento rápido de la austenita, sin difusión',['Por enfriamiento lento','En el recocido','Al calentar la ferrita'],'Es una fase fuera de equilibrio.'],
 ['cmat3','El revenido sirve para:','Bajar la fragilidad de la martensita',['Endurecer más el acero','Formar austenita','Eliminar el carbono'],'Se gana tenacidad a cambio de algo de dureza.'],
 ['cmat3','Un acero con 0,4 % C enfriado lento queda formado por:','Ferrita proeutectoide y perlita',['Cementita proeutectoide y perlita','Solo perlita','Martensita'],'Es hipoeutectoide (< 0,76 % C).'],
 ['cmat3','Enfriar en el horno (recocido) frente a enfriar al aire (normalizado):','El recocido deja el acero más blando',['El recocido lo deja más duro','Son iguales','El normalizado forma martensita'],'Más lento, estructura más gruesa y blanda.'],
 ['cmat3','¿Qué pasaría si enfrías el acero rápido pero cortas la nariz de la curva TTT?','Se forma algo de perlita fina o bainita además de martensita',['Solo martensita','Solo austenita','Nada'],'Para martensita completa hay que pasar a la izquierda de la nariz.','W'],
 ['cmat4','¿Para qué se agrega caliza al alto horno?','Para formar escoria con las impurezas',['Como combustible','Para aportar hierro','Para enfriar'],'La escoria flota y se retira.'],
 ['cmat4','El rechupe es:','Una cavidad por contracción al solidificar',['Una grieta de fatiga','Un tipo de molde','Una inclusión de arena'],'Aparece donde solidifica al final.'],
 ['cmat4','El trabajo en frío de un metal:','Aumenta su resistencia y baja su ductilidad',['Lo ablanda','No cambia sus propiedades','Aumenta la ductilidad'],'Endurecimiento por deformación.'],
 ['cmat4','Para recuperar la ductilidad de un metal trabajado en frío se hace:','Un recocido de recristalización',['Un temple','Otro trabajo en frío','Un mecanizado'],'Se forman granos nuevos sin deformación.'],
 ['cmat4','El moldeo en coquilla frente al de arena:','Da mejor acabado y solidificación más rápida',['Sirve para cualquier metal','Destruye el molde','Es más barato para una sola pieza'],'El molde metálico se reutiliza.'],
 ['cmat4','En la soldadura, la zona más propensa a grietas suele ser:','La zona afectada por el calor',['El metal base lejano','La superficie pintada','La rosca'],'El calor cambia su microestructura.'],
 ['cmat4','El colado de barbotina usa:','Un molde poroso de yeso que absorbe el agua',['Metal fundido','Presión isostática en caliente','Un láser'],'Se forma una capa sólida en las paredes del molde.'],
 ['cmat4','Durante el sinterizado de un cerámico:','Las partículas se unen por difusión y la pieza se contrae',['La pieza se funde','La pieza se expande','Se agregan poros'],'Disminuye la porosidad.'],
 ['cmat4','El vidrio templado resiste más porque:','Su superficie queda en compresión',['Es más grueso','Es cristalino','Tiene más sílice'],'Las grietas superficiales no pueden abrirse.'],
 ['cmat4','Un termoplástico frente a un termoestable:','Se puede volver a fundir y moldear',['No se puede reciclar','Reticula al calentar','Es siempre más resistente'],'Los termoestables forman una red irreversible.'],
 ['cmat4','Para un servicio con ácido muy agresivo y cloruros, lo más probable es elegir:','Una aleación de níquel o titanio, o un revestimiento polimérico',['Acero al carbono','Fundición gris','Aluminio sin protección'],'La corrosión manda la selección en plantas químicas.'],
 ['cmat4','¿Qué pasaría con la resistencia de una pieza moldeada si se enfría más rápido?','Aumenta, porque el grano queda más fino',['Disminuye','No cambia','Se vuelve amorfa siempre'],'Más núcleos de solidificación, granos más pequeños.','W'],
 ['dmec0','Un empotramiento en el plano aporta:','Dos fuerzas y un momento',['Una fuerza','Dos fuerzas','Solo un momento'],'Impide desplazarse y girar.'],
 ['dmec0','Un apoyo de rodillo aporta:','Una fuerza perpendicular a la superficie',['Dos fuerzas','Una fuerza y un momento','Nada'],'Permite deslizar y girar.'],
 ['dmec0','Una carga uniforme de 2 kN/m sobre 6 m equivale a:','12 kN en el centro del tramo',['12 kN en un extremo','3 kN en el centro','2 kN en el centro'],'Resultante = w·L en L/2.'],
 ['dmec0','Una carga triangular de 0 a w en un largo L equivale a:','w·L/2 a L/3 del extremo mayor',['w·L en el centro','w·L/2 en el centro','w·L/3 en el extremo menor'],'Área del triángulo en su centroide.'],
 ['dmec0','Viga de 4 m simplemente apoyada con 10 kN a 1 m del apoyo A. ¿Reacción en A?','7,5 kN',['2,5 kN','5 kN','10 kN'],'Momentos en B: R_A·4 = 10·3.'],
 ['dmec0','¿Cuántas ecuaciones de equilibrio independientes hay en el plano?','3',['2','6','1'],'ΣFx, ΣFy y ΣM.'],
 ['dmec0','Las cargas internas en una sección de viga en el plano son:','Normal, cortante y momento flector',['Solo el momento','Solo la cortante','Presión y temperatura'],'Se obtienen cortando y aplicando equilibrio.'],
 ['dmec0','Una masa de 100 kg pesa aproximadamente:','981 N',['100 N','10 N','9810 N'],'W = m·g = 100 · 9,81.'],
 ['dmec0','¿Qué pasaría con la reacción de un apoyo si la carga se acerca a él?','Aumenta',['Disminuye','No cambia','Se vuelve momento'],'El apoyo más cercano toma más carga.','W'],
 ['dmec1','Una barra de 50 mm² con 10 kN. ¿Esfuerzo normal?','200 MPa',['500 MPa','20 MPa','5 MPa'],'σ = 10 000 N / 50 mm².'],
 ['dmec1','Un pasador en una horquilla (corte doble) con P = 20 kN y A = 100 mm². ¿τ?','100 MPa',['200 MPa','50 MPa','20 MPa'],'τ = P/(2A).'],
 ['dmec1','Con σ_falla = 250 MPa y FS = 2,5, el esfuerzo admisible es:','100 MPa',['625 MPa','250 MPa','2,5 MPa'],'σ_adm = σ_falla/FS.'],
 ['dmec1','Una barra de acero (E = 200 GPa) de 2 m, 100 mm², con 20 kN. ¿Alargamiento?','2 mm',['0,2 mm','20 mm','0,02 mm'],'δ = PL/(AE) = 20 000·2000/(100·200 000).'],
 ['dmec1','Si duplicas el diámetro de una barra con la misma carga, el esfuerzo:','Baja a la cuarta parte',['Baja a la mitad','Se duplica','No cambia'],'El área crece con d².'],
 ['dmec1','Una barra de acero fija en ambos extremos se calienta 50 °C (α = 12×10⁻⁶ /°C, E = 200 GPa). ¿Esfuerzo?','120 MPa de compresión',['120 MPa de tracción','0 MPa','12 MPa'],'σ = E·α·ΔT = 200 000·12e-6·50.'],
 ['dmec1','El principio de Saint-Venant dice que:','Lejos de la carga, el esfuerzo es uniforme sin importar cómo se aplicó',['El esfuerzo es máximo lejos de la carga','Las cargas no se pueden sumar','La deformación es siempre plástica'],'Por eso funciona σ = P/A.'],
 ['dmec1','Una barra con ambos extremos fijos es estáticamente indeterminada porque:','Hay más reacciones que ecuaciones de equilibrio',['No tiene cargas','Es muy larga','Es de acero'],'Se necesita una ecuación de compatibilidad.'],
 ['dmec1','¿Qué pasaría con una cañería de vapor montada rígida entre dos apoyos fijos al calentarse?','Aparecen grandes esfuerzos de compresión',['Nada','Se alarga libremente','Se enfría'],'Por eso se ponen liras o juntas de expansión.','W'],
 ['dmec2','El esfuerzo cortante por torsión en un eje macizo es máximo:','En la superficie',['En el centro','Igual en toda la sección','En el eje neutro'],'τ = T·ρ/J crece con el radio.'],
 ['dmec2','Si duplicas el diámetro de un eje macizo, el par que resiste con el mismo τ_adm:','Se multiplica por 8',['Se duplica','Se cuadruplica','No cambia'],'τ_máx = 16T/(πd³).'],
 ['dmec2','Un motor de 10 kW gira a 100 rad/s. ¿Par en el eje?','100 N·m',['1000 N·m','10 N·m','0,1 N·m'],'T = P/ω.'],
 ['dmec2','Viga simplemente apoyada de 4 m con 10 kN al centro. ¿Momento máximo?','10 kN·m',['40 kN·m','20 kN·m','2,5 kN·m'],'M_máx = P·L/4.'],
 ['dmec2','Viga simplemente apoyada de 4 m con 2 kN/m uniforme. ¿Momento máximo?','4 kN·m',['8 kN·m','2 kN·m','16 kN·m'],'M_máx = w·L²/8.'],
 ['dmec2','El momento flector es máximo donde:','La fuerza cortante vale cero o cambia de signo',['La cortante es máxima','Están los apoyos','La carga es nula'],'dM/dx = V.'],
 ['dmec2','El momento de inercia de un rectángulo respecto de su eje centroidal es:','b·h³/12',['b·h²/6','b³·h/12','π·h⁴/64'],'h es la dimensión perpendicular al eje de flexión.'],
 ['dmec2','En flexión, el esfuerzo normal en el eje neutro vale:','Cero',['El máximo','M/A','V/A'],'Crece lineal hacia las fibras extremas.'],
 ['dmec2','El esfuerzo cortante máximo en una viga rectangular es:','1,5 veces V/A',['V/A','2 veces V/A','Cero'],'Ocurre en el eje neutro.'],
 ['dmec2','¿Qué pasaría con el esfuerzo de una viga rectangular si la pones de canto (doble alto, mitad de ancho)?','Baja a la mitad',['Se duplica','No cambia','Baja a la cuarta parte'],'S = b·h²/6: (b/2)(2h)² = 2·b·h².','W'],
 ['dmec3','Deflexión de un voladizo con carga P en la punta:','P·L³/(3EI)',['P·L³/(48EI)','5wL⁴/(384EI)','P·L/(AE)'],'Integrando EI·v″ = M dos veces.'],
 ['dmec3','Si duplicas el largo de un voladizo con la misma carga en la punta, la deflexión:','Se multiplica por 8',['Se duplica','Se cuadruplica','No cambia'],'δ ∝ L³.'],
 ['dmec3','En un cilindro de pared delgada, el esfuerzo de aro respecto al longitudinal es:','El doble',['La mitad','Igual','Cuatro veces'],'σ₁ = pr/t ; σ₂ = pr/(2t).'],
 ['dmec3','Un cilindro con p = 2 MPa, r = 500 mm y t = 10 mm. ¿Esfuerzo de aro?','100 MPa',['50 MPa','200 MPa','10 MPa'],'σ₁ = p·r/t = 2·500/10.'],
 ['dmec3','Una esfera y un cilindro del mismo radio, presión y espesor: el esfuerzo máximo en la esfera es:','La mitad',['El doble','Igual','Cuatro veces'],'Esfera: pr/(2t), igual al longitudinal del cilindro.'],
 ['dmec3','¿Cuándo vale la teoría de pared delgada?','Cuando r/t ≥ 10',['Siempre','Cuando t > r','Solo en esferas'],'Así el esfuerzo es casi uniforme en el espesor.'],
 ['dmec3','La grieta típica de un cilindro a presión corre:','A lo largo del cilindro',['Alrededor del cilindro','En las tapas siempre','En diagonal'],'Crece perpendicular al esfuerzo mayor, el de aro.'],
 ['dmec3','Espesor mínimo de un cilindro con p = 1 MPa, r = 1000 mm, σ_adm = 100 MPa (sin corrosión):','10 mm',['5 mm','100 mm','1 mm'],'t = p·r/σ_adm.'],
 ['dmec3','La rigidez a flexión de una viga es:','E·I',['E·A','G·J','σ_y·S'],'Aparece en todas las fórmulas de deflexión.'],
 ['dmec3','¿Qué pasaría con el espesor requerido si duplicas el diámetro del estanque a la misma presión?','Se duplica',['Se cuadruplica','Se reduce a la mitad','No cambia'],'t ∝ p·r.','W']
];
NUB.forEach((r,i)=>BANK.push({id:'nu'+i,l:r[0],topic:r[0].replace(/\d+$/,''),q:r[1],choices:[r[2],...r[3]],exp:r[4],...(r[5]==='W'?{kind:'whatif'}:{})}));

/* ---- ejercicios guiados ---- */
const NUGX={};
const NUG={
 dib:[
  ()=>{const n=pick([1,2,3,4]),P=pick([1,1.25,1.5,2]),v=pick([5,8,10,12]);const L=n*P;
   return {st:`Un husillo tiene rosca métrica de ${n} ${n===1?'entrada':'entradas'} con paso ${nf(P,2)} mm. Se necesita que la tuerca avance ${v*L} mm.`,steps:[
    SQ('¿Qué es el avance de una rosca?',['Lo que avanza el tornillo en una vuelta','La distancia entre dos crestas','El diámetro de la raíz','El ángulo del filete'],'En una rosca de varias entradas, el avance es mayor que el paso.'),
    SN('¿Avance por vuelta?',L,[P,P/n,L*2],'mm',2,'Avance = n·P.'),
    SN('¿Cuántas vueltas hacen falta?',v,[v*n,v/n,v*2],'vueltas',0,'Vueltas = desplazamiento / avance.'),
    SQ('Si quisieras más fuerza de apriete y no velocidad, ¿qué cambiarías?',['Menos entradas o paso más fino','Más entradas','Un hilo en V más grueso','Una rosca izquierda'],'Menos avance por vuelta: más vueltas pero más fuerza por la misma torsión.')]}},
  ()=>{const E=pick(['1er','3er']);const sup=E==='1er'?'debajo':'encima',der=E==='1er'?'a la izquierda':'a la derecha';
   return {st:`Debes dibujar las vistas frontal, superior y lateral derecha de un soporte en el sistema del ${E} diedro, y acotarlo.`,steps:[
    SQ('¿Dónde va la vista superior?',[`${sup[0].toUpperCase()+sup.slice(1)} de la frontal`,E==='1er'?'Encima de la frontal':'Debajo de la frontal','A la derecha de la frontal','No se dibuja'],E==='1er'?'En el primer diedro el objeto está entre el observador y el plano.':'En el tercer diedro el plano está entre el observador y el objeto.'),
    SQ('¿Dónde va la vista lateral derecha?',[`${der[0].toUpperCase()+der.slice(1)} de la frontal`,E==='1er'?'A la derecha de la frontal':'A la izquierda de la frontal','Debajo de la superior','Encima de la frontal'],'La posición define el sistema.'),
    SQ('¿Qué medida comparten la superior y la lateral?',['La profundidad','El alto','El ancho','Ninguna'],'Se traslada con una recta a 45°.'),
    SQ('El soporte tiene un agujero pasante. ¿Cómo se acota mejor?',['Con Ø en la vista donde se ve circular, y su ubicación desde una base','Acotando la línea oculta en otra vista','Con R en la vista frontal','No se acota'],'Se acota donde la forma se ve mejor y nunca sobre líneas ocultas.')]}},
  ()=>{const D=pick([2,3,4,6]),need=pick(['regular','aislar','retener']);
   return {st:`Una línea de ${D}" lleva agua desde una bomba hasta un estanque. Hay que dibujar su isométrico con la válvula que permita ${need==='regular'?'regular el caudal':need==='aislar'?'aislar la bomba para mantención':'evitar que el agua se devuelva al detenerse la bomba'}.`,steps:[
    SQ('¿Qué válvula corresponde?',need==='regular'?['De globo','De compuerta','De retención','Ninguna']:need==='aislar'?['De compuerta (o bola)','De globo','De retención','Una reducción']:['De retención (check)','De compuerta','De globo','Una te'],'Compuerta o bola para aislar, globo para regular, retención para un solo sentido.'),
    SQ('¿Cómo se une la cañería a la bomba?',['Con bridas, para poder desmontarla','Soldada directamente','Con un niple roscado largo','Con adhesivo'],'Lo que se mantiene, se embrida.'),
    SQ('En el isométrico, cada tramo recto se dibuja:',['Paralelo a uno de los ejes isométricos','En cualquier ángulo','Solo horizontal','En verdadera magnitud inclinada'],'Los cambios de dirección se muestran con codos y tes.'),
    SQ('Si la succión pasa de 4" a 3", ¿qué reducción se usa?',['Excéntrica, con el lado plano arriba','Concéntrica','Ninguna','Un cople'],'Evita bolsas de aire en la succión.')]}}
 ],
 cmat:[
  ()=>{const m=pick([['Cu',0.128,63.55,'FCC'],['Al',0.143,26.98,'FCC'],['Fe α',0.124,55.85,'BCC'],['Cr',0.125,52.0,'BCC'],['Ni',0.125,58.69,'FCC'],['W',0.137,183.84,'BCC']]);const [el,R,A,s]=m;
   const a=s==='FCC'?2*R*Math.SQRT2:4*R/Math.sqrt(3),n=s==='FCC'?4:2,Vc=Math.pow(a*1e-7,3),rho=n*A/(Vc*6.022e23);
   return {st:`El ${el} tiene estructura ${s}, radio atómico ${nf(R,3)} nm y masa atómica ${nf(A,2)} g/mol (N_A = 6,022×10²³).`,steps:[
    SN('¿Cuántos átomos hay por celda?',n,[s==='FCC'?2:4,1,8],'',0,s==='FCC'?'8 × 1/8 + 6 × 1/2 = 4.':'8 × 1/8 + 1 = 2.'),
    SN('¿Parámetro de red a?',a,[s==='FCC'?4*R/Math.sqrt(3):2*R*Math.SQRT2,2*R,4*R],'nm',4,s==='FCC'?'Se tocan en la diagonal de la cara: a = 2R√2.':'Se tocan en la diagonal del cubo: a = 4R/√3.'),
    SN('¿Densidad teórica?',rho,[rho/2,rho*2,A/(Vc*6.022e23)],'g/cm³',2,'ρ = n·A/(a³·N_A), con a en cm.'),
    SQ('¿Cuál es su factor de empaquetamiento?',s==='FCC'?['0,74','0,68','0,52','1,00']:['0,68','0,74','0,52','1,00'],'FCC 0,74; BCC 0,68.')]}},
  ()=>{const C0=pick([0.2,0.3,0.4,0.5,0.6]),Ca=0.022,Ce=0.76,Wa=(Ce-C0)/(Ce-Ca),Wfa=(6.7-C0)/(6.7-Ca);
   return {st:`Un acero con ${nf(C0,2)} % C se enfría lentamente desde la austenita hasta justo bajo 727 °C. Usa ferrita 0,022 % C, eutectoide 0,76 % C y cementita 6,7 % C.`,steps:[
    SQ('¿Qué tipo de acero es?',['Hipoeutectoide','Hipereutectoide','Eutectoide','Fundición'],'Tiene menos de 0,76 % C.'),
    SQ('¿Qué se forma primero al cruzar la línea A₃?',['Ferrita proeutectoide','Cementita proeutectoide','Martensita','Perlita'],'En los hipoeutectoides aparece primero ferrita.'),
    SN('¿Fracción de ferrita proeutectoide?',Wa,[1-Wa,C0/Ce,Wfa],'',3,'Regla de la palanca justo sobre 727 °C: (0,76 − C₀)/(0,76 − 0,022).'),
    SN('¿Fracción total de ferrita (proeutectoide + de la perlita)?',Wfa,[Wa,1-Wfa,C0/6.7],'',3,'Palanca entre ferrita y cementita: (6,7 − C₀)/(6,7 − 0,022).'),
    SQ('Si este acero se templa en agua desde la austenita, ¿qué se obtiene?',['Martensita','Perlita gruesa','Ferrita pura','Austenita estable'],'Enfriamiento rápido sin tocar la nariz de la TTT.')]}},
  ()=>{const T1=pick([900,950,1000]),x=pick([0.5,0.75,1,1.5]),t1=pick([4,6,8,10]),k=pick([2,3]);const D1=1,t2=t1*k*k;
   return {st:`En una cementación a ${T1} °C se logra 0,8 % C a ${x} mm de profundidad en ${t1} h. Se quiere la misma concentración a ${nf(x*k,2)} mm, a la misma temperatura.`,steps:[
    SQ('¿Qué se mantiene constante para una misma concentración?',['x²/(D·t)','x/t','x·D·t','D/t'],'De la solución con función error: x/(2√(Dt)) constante.'),
    SN('¿Cuánto tiempo se necesita?',t2,[t1*k,t1*k*k*k,t1/k],'h',1,'t₂ = t₁·(x₂/x₁)².'),
    SQ('Si en cambio se sube la temperatura, el tiempo:',['Baja, porque D crece exponencialmente','Sube','No cambia','Depende del color del acero'],'D = D₀·exp(−Q/RT).'),
    SQ('¿Por qué el carbono difunde rápido en el hierro?',['Es intersticial','Es sustitucional','Es más pesado','Forma vacancias'],'Salta entre intersticios libres.')]}}
 ],
 dmec:[
  ()=>{const P=rnd(10,60,5),L=pick([2,3,4,5,6]),b=pick([50,60,80,100]),h=pick([100,120,150,200]);const M=P*L/4,I=b*h*h*h/12,s=M*1e6*(h/2)/I;
   return {st:`Una viga simplemente apoyada de ${L} m recibe ${P} kN al centro. Su sección es rectangular de ${b} mm de ancho y ${h} mm de alto (desprecia su peso).`,steps:[
    SN('¿Reacción en cada apoyo?',P/2,[P,P/4,P*L/2],'kN',1,'Por simetría, cada apoyo toma la mitad.'),
    SN('¿Momento flector máximo?',M,[P*L/2,P*L/8,P*L],'kN·m',2,'M_máx = P·L/4, al centro.'),
    SN('¿Momento de inercia de la sección?',I/1e6,[b*b*b*h/12/1e6,b*h*h/6/1e6,I/1e6*4],'×10⁶ mm⁴',2,'I = b·h³/12.'),
    SN('¿Esfuerzo máximo de flexión?',s,[s/2,s*2,s*(b/h)],'MPa',1,'σ = M·c/I con c = h/2 (M en N·mm).'),
    SQ('Si el acero admite 165 MPa, ¿qué harías para bajar el esfuerzo con menos material extra?',['Aumentar el alto de la sección','Aumentar el ancho','Usar un acero más rígido (más E)','Acortar el ancho'],'σ ∝ 1/(b·h²): el alto rinde más.')]}},
  ()=>{const p=pick([0.5,1,1.5,2,3]),D=pick([1,1.5,2,2.5,3]),sa=pick([100,120,138]),c=pick([1.5,2,3]);const r=D*1000/2,t=p*r/sa,s2=p*r/(2*t);
   return {st:`Un estanque cilíndrico de ${nf(D,1)} m de diámetro opera a ${nf(p,1)} MPa manométricos. El acero admite ${sa} MPa y se agregan ${c} mm por corrosión.`,steps:[
    SQ('¿Qué esfuerzo controla el diseño?',['El de aro (circunferencial)','El longitudinal','El radial','El de la tapa siempre'],'Es el doble del longitudinal.'),
    SN('¿Espesor mínimo por presión?',t,[t/2,t*2,p*D*1000/sa*2],'mm',2,'t = p·r/σ_adm, con r en mm.'),
    SN('¿Espesor con corrosión?',t+c,[t,t+2*c,t*c],'mm',2,'Se suma la tolerancia de corrosión.'),
    SN('¿Esfuerzo longitudinal con el espesor mínimo?',s2,[sa,2*sa,sa/4],'MPa',1,'σ₂ = p·r/(2t) = σ₁/2.'),
    SQ('¿Revisaste que vale pared delgada?',['Sí: r/t es mucho mayor que 10','No: r/t es menor que 1','Solo vale en esferas','No importa'],`r/t ≈ ${Math.round(r/t)}.`)]}},
  ()=>{const Pk=pick([5,10,15,20,30]),rpm=pick([600,900,1200,1450,1800]),ta=pick([40,50,60]);const w=rpm*2*Math.PI/60,T=Pk*1000/w,d=Math.cbrt(16*T*1000/(Math.PI*ta));
   return {st:`Un agitador necesita ${Pk} kW a ${rpm} rpm. Su eje macizo de acero admite ${ta} MPa en corte.`,steps:[
    SN('¿Velocidad angular?',w,[rpm,rpm/60,rpm*2*Math.PI],'rad/s',1,'ω = 2π·n/60.'),
    SN('¿Par en el eje?',T,[Pk*1000/rpm,T*60,T/2],'N·m',1,'T = P/ω.'),
    SN('¿Diámetro mínimo del eje?',d,[d/2,d*Math.cbrt(2),Math.sqrt(16*T*1000/(Math.PI*ta))],'mm',1,'τ_máx = 16T/(πd³) → d = ∛(16T/(π·τ_adm)), con T en N·mm.'),
    SQ('Si el agitador girara al doble de rpm con la misma potencia, el eje podría ser:',['Más delgado, porque el par baja a la mitad','Más grueso','Igual','Hueco obligatoriamente'],'T = P/ω.')]}}
 ]
};
NU.forEach(u=>{
  const G=NUG[u.t];
  u.ls.forEach(l=>{l.g=l.g||[]});
  u.ls.push({id:u.t+'9',n:'Ejercicio guiado',g:[],guided:G[0],idea:'Resolviste problemas completos paso a paso, como en una prueba.',teach:[{h:'Plan de ataque',b:u.t==='dib'?'1) Identifica qué pide el plano o el elemento. 2) Aplica la regla normalizada que corresponde. 3) Calcula o ubica lo necesario. 4) Revisa que otro pueda fabricarlo sin preguntarte.':u.t==='cmat'?'1) Identifica estructura o fase. 2) Elige la relación (geometría de la celda, regla de la palanca, difusión). 3) Calcula con unidades consistentes. 4) Interpreta qué significa para las propiedades.':'1) Diagrama de cuerpo libre y equilibrio. 2) Cargas internas máximas. 3) Esfuerzo con la fórmula que corresponde. 4) Compara con el admisible y ajusta la geometría.',d:u.t==='dib'?'diedros':u.t==='cmat'?'fec':'viga'},{h:'Cómo funciona este nivel',b:'Vas a resolver dos ejercicios con datos nuevos, paso a paso. El enunciado queda arriba y cada paso usa lo que calculaste antes.'}]});
  u.ls.push({id:u.t+'X',n:'Desafío del ramo',boss:true,g:[],teach:[],ids:u.ls.map(l=>l.id),idea:UIDEA[u.t]});
  NUGX[u.t]=G.slice(1).concat(G.slice(0,1));
  UNITS.push(u);
});
UNITS.sort((a,b)=>ORDER.indexOf(a.t)-ORDER.indexOf(b.t));
ALL.splice(0,ALL.length,...ORDER);
