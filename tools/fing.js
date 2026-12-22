/* ==== Ramo nuevo: Fundamentos de Ingeniería (EIQ 120, 2° semestre) ==== */
Object.assign(TOP,{fing:{n:'Fundamentos de Ingeniería',c:'#90be6d'}});
ORDER.unshift('fing');
Object.assign(SEM,{fing:2});
Object.assign(CODE,{fing:'EIQ 120'});
Object.assign(UIDEA,{fing:'Todo cálculo de ingeniería es una cadena: unidades consistentes, geometría del equipo, caudales y concentraciones, y un balance que diga que nada aparece ni desaparece.'});

Object.assign(DG,{
 fiTanque:()=><Svg h={190} label="Estanque cilíndrico con entrada y salida">
   {Ln('M110 40V160H210V40',CL.ink,3)}<rect x="112" y="90" width="96" height="68" fill="color-mix(in srgb, #4f8cff 30%, transparent)"/>
   {Ln('M110 90H210',CL.bl,2,'5 4')}{Tx(160,124,'V = π·D²/4 · h',CL.ink,'middle',11)}
   {Ar('M40 55H120','bl')}{Tx(60,48,'Q entra',CL.bl,'middle',11)}{Ar('M200 150H285','hot')}{Tx(262,143,'Q sale',CL.hot,'middle',11)}
   {Ln('M222 90V158',CL.mu,1.5)}{Tx(236,128,'h',CL.mu,'middle',12)}{Ln('M110 172H210',CL.mu,1.5)}{Tx(160,186,'D',CL.mu,'middle',12)}
   {Tx(160,22,'acumulación = entra − sale',CL.ok,'middle',12)}</Svg>,
 fiMezcla:()=><Svg h={170} label="Balance en un mezclador o separador">
   {Bx(120,55,80,60,'Proceso',CL.ink,CL.f,12)}
   {Ar('M20 85H118','bl')}{Tx(62,76,'F, x_F',CL.bl,'middle',12)}
   {Ar('M202 70H300','ok')}{Tx(255,61,'D, x_D',CL.ok,'middle',12)}{Ar('M202 100H300','hot')}{Tx(255,118,'B, x_B',CL.hot,'middle',12)}
   {Tx(160,20,'Total: F = D + B',CL.ink,'middle',12)}{Tx(160,150,'Componente: F·x_F = D·x_D + B·x_B',CL.ink,'middle',12)}</Svg>,
 fiPiston:()=><Svg h={190} label="Pistón sobre un gas">
   {Ln('M100 30V170H220V30',CL.ink,3)}<rect x="102" y="70" width="116" height="16" fill={CL.mu}/>
   {Ar('M160 34V66','hot')}{Tx(190,48,'m·g',CL.hot,'start',12)}{Ar('M70 50V68','bl')}{Tx(70,42,'P_atm',CL.bl,'middle',11)}
   <rect x="102" y="88" width="116" height="80" fill="color-mix(in srgb, #ffc93c 22%, transparent)"/>{Tx(160,130,'gas: P·V = n·R·T',CL.ink,'middle',12)}
   {Tx(160,186,'P_gas = P_atm + m·g/A',CL.ok,'middle',12)}</Svg>
});

const FI={t:'fing',d:'Matemática de base, unidades, homogeneidad, geometría de equipos, caudales, concentraciones, mezclas y gases ideales',ls:[
 {id:'fing0',n:'Herramientas matemáticas',idea:'Potencias, logaritmos y sistemas de ecuaciones son el idioma con que se despeja cualquier problema de proceso.',teach:[
  {h:'Potencias y raíces',b:'aᵐ·aⁿ = aᵐ⁺ⁿ, aᵐ/aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐ·ⁿ, a⁻ⁿ = 1/aⁿ y a^(m/n) = ⁿ√(aᵐ). Una raíz es una potencia fraccionaria: √x = x^(1/2). Esto se usa a cada rato al elevar unidades: (3,28 ft)³ = 35,3 ft³.',f:'aᵐ·aⁿ = aᵐ⁺ⁿ   (a·b)ⁿ = aⁿ·bⁿ',tr:'Elevar solo el número y no la unidad: 1 m³ no es 3,28 ft³ sino 3,28³ = 35,3 ft³.'},
  {h:'Logaritmos',b:'log_b(x) es el exponente al que hay que elevar b para obtener x: log₃(81) = 4. Propiedades: log(A·B) = log A + log B, log(A/B) = log A − log B, log(Aⁿ) = n·log A. El logaritmo natural ln usa la base e ≈ 2,718 y deshace la exponencial: ln(eˣ) = x.',f:'log(Aⁿ) = n·log A',an:'Un logaritmo cuenta "cuántas veces multiplicaste": pasar de 1 a 1000 es multiplicar 3 veces por 10.'},
  {h:'Despejar sin perderse',b:'Lo que suma pasa restando, lo que multiplica pasa dividiendo, una potencia pasa como raíz y una exponencial pasa como logaritmo. Si x está en un exponente, por ejemplo 2 = e^(0,5x), se aplica ln a ambos lados: x = ln(2)/0,5 = 1,386.',tr:'Aplicar ln solo a un término de una suma: ln(a + b) no es ln a + ln b.'},
  {h:'Sistemas de ecuaciones',b:'Con dos incógnitas hacen falta dos ecuaciones independientes. Se resuelve por sustitución (despejar una y reemplazar), igualación (despejar la misma en ambas e igualar) o reducción (sumar múltiplos para eliminar una). Por ejemplo, 3E + 2J = 7400 y 2E + 4J = 8000 dan E = 1700 y J = 1150.',f:'n incógnitas → n ecuaciones independientes'},
  {h:'¿La solución tiene sentido?',b:'En ingeniería una solución matemática puede ser imposible físicamente. Si un horno debe procesar 1200 t de dos concentrados con costos de 25 y 45 US$/t y presupuesto de 24 000 US$, el sistema da 1500 t de A y −300 t de B: no hay masa negativa, así que la operación no es factible con ese presupuesto.',tr:'Entregar −300 t como respuesta sin comentar que es imposible.'}
 ]},
 {id:'fing1',n:'Unidades y conversiones',idea:'Una magnitud es un número con su unidad; para cambiar de unidad se multiplica por factores que valen 1.',teach:[
  {h:'Dimensiones y unidades',b:'Una dimensión es lo que se mide (longitud L, masa M, tiempo T, temperatura Θ, cantidad de sustancia N) y una unidad es el patrón con que se mide (m, kg, s, K, mol en el SI). Las unidades derivadas se arman con las básicas: N = kg·m/s², Pa = N/m², J = N·m, W = J/s.',f:'1 N = 1 kg·m/s²   1 Pa = 1 N/m²'},
  {h:'El tren de unidades',b:'Cada factor de conversión es una fracción igual a 1 (453,6 g / 1 lb). Se encadenan de modo que la unidad que sobra quede una vez arriba y otra abajo y se cancele. Una fuga de 3200 lb/semana: 3200 lb/sem × 453,6 g/lb × 1 sem/7 d × 1 d/24 h × 1 h/3600 s = 2,4 g/s.',f:'3200 · 453,6 / (7·24·3600) = 2,4 g/s',an:'Como cambiar plata en una casa de cambio: el valor no cambia, solo cómo lo escribes.',tr:'Poner el factor al revés (1 lb/453,6 g): las unidades no se cancelan y el número queda absurdo.'},
  {h:'Unidades al cuadrado y al cubo',b:'Si la unidad está elevada, el factor también se eleva: 1 m² = (100 cm)² = 10⁴ cm² y 1 m³ = 10⁶ cm³ = 1000 L. Con unidades inventadas pasa igual: si 1 sw = 0,75 m, entonces 1 sw³ = 0,4219 m³.',f:'1 m³ = 1000 L = 10⁶ cm³',tr:'Convertir 1 m³ a 100 cm³: el factor 100 debe ir al cubo.'},
  {h:'Prefijos del SI',b:'k = 10³, M = 10⁶, G = 10⁹, c = 10⁻², m = 10⁻³, µ = 10⁻⁶, n = 10⁻⁹. El prefijo es parte de la unidad: 1 km² = 10⁶ m², no 10³ m².'},
  {h:'Temperatura: valores y diferencias',b:'Valores: K = °C + 273,15 y °F = 1,8·°C + 32; R = °F + 459,67. Diferencias: ΔK = Δ°C y Δ°F = ΔR = 1,8·Δ°C. Por eso una propiedad "por °C" se pasa a "por °F" dividiendo por 1,8, sin sumar 32.',f:'K = °C + 273,15   °F = 1,8·°C + 32',tr:'Sumar 32 al convertir una diferencia de temperatura.'},
  {h:'Presión absoluta y manométrica',b:'Un manómetro mide respecto de la atmósfera: P_abs = P_man + P_atm. Con 1 atm = 101,325 kPa = 14,696 psi. "psig" es manométrica y "psia" absoluta. Las leyes de los gases usan siempre presión absoluta.',f:'P_abs = P_man + P_atm'},
  {h:'Masa y fuerza en el sistema inglés',b:'1 lbm es una masa (0,4536 kg) y 1 lbf es la fuerza que la gravedad estándar ejerce sobre ella (4,448 N). Para usarlas juntas se usa g_c = 32,174 lbm·ft/(lbf·s²).',tr:'Tratar lbm y lbf como lo mismo en una ecuación con aceleración.'}
 ]},
 {id:'fing2',n:'Homogeneidad dimensional',idea:'Solo se suman, restan o igualan cosas que miden lo mismo; eso permite descubrir las unidades de cualquier constante.',teach:[
  {h:'La regla',b:'En una ecuación físicamente correcta todos los términos separados por +, − o = tienen las mismas dimensiones. 5 m + 10 m = 15 m tiene sentido; 5 m + 10 s no.',f:'[término 1] = [término 2] = … = [lado izquierdo]',an:'No se suman peras con manzanas, ni metros con segundos.'},
  {h:'Exponentes y funciones',b:'El argumento de una exponencial, un logaritmo o una función trigonométrica debe ser adimensional, y el resultado también. En ΔP = … · e^(γ·v) con v en m/s, γ debe estar en s/m para que γ·v no tenga unidades.',tr:'Dejar unidades dentro de un exponente.'},
  {h:'Hallar las unidades de una constante',b:'Se escriben las unidades de cada variable y se exige que el término completo tenga las del lado izquierdo. Si ΔP [Pa = kg/(m·s²)] = α·μ·v/d², con μ en kg/(m·s), v en m/s y d en m: μ·v/d² tiene kg/(m²·s²), así que α debe tener m.',f:'[α] = [ΔP] / [μ·v/d²]'},
  {h:'Ecuaciones empíricas',b:'Muchas correlaciones son empíricas: sus coeficientes tienen unidades escondidas y solo valen con las unidades indicadas. Si ρ [g/cm³] = 1,05·e^(−0,0013·T) con T en °C, el 1,05 está en g/cm³ y el 0,0013 en 1/°C.',tr:'Usar la fórmula con T en K o en °F sin cambiar los coeficientes.'},
  {h:'Cambiar las unidades de una fórmula',b:'Para que la misma fórmula entregue otra unidad se convierte el coeficiente que lleva la unidad. Si ρ se quiere en lb/ft³, como 1 g/cm³ = 62,43 lb/ft³, el 1,05 pasa a 1,05·62,43 = 65,55. Si T se quiere en °F, el coeficiente del exponente se ajusta para que el producto siga siendo adimensional.',f:'1 g/cm³ = 62,43 lb/ft³ = 1000 kg/m³'},
  {h:'Sistemas de unidades inventados',b:'Si te dan equivalencias "raras" (una civilización mide el día en 10 000 bim, o 1 caletón = 20 lb), se tratan como cualquier factor de conversión. Con una relación que involucre varias unidades (la densidad del agua es 30 bum/bam³) se despeja la equivalencia que falta.'}
 ]},
 {id:'fing3',n:'Geometría de equipos',idea:'Tuberías, estanques y esferas son cilindros, prismas y esferas: con su volumen y su área se dimensiona casi todo.',teach:[
  {h:'Cilindro',b:'V = π·r²·h y área total A = 2π·r·h + 2π·r². Con radio 4 cm y altura 6 cm: V = 301,6 cm³ y A = 251,3 cm². Un estanque vertical lleno hasta una altura h tiene V = (π·D²/4)·h: el volumen crece lineal con la altura.',f:'V = π·D²·h/4',d:'fiTanque'},
  {h:'Sección de una tubería',b:'Se trabaja con el diámetro porque es lo que especifican normas y catálogos: A = π·D²/4. Para despejar D desde un área: D = √(4A/π). Con A = 0,025 m², D = 0,178 m.',f:'A = π·D²/4  ⇔  D = √(4A/π)',tr:'Usar el diámetro en π·r²: el área sale 4 veces más grande.'},
  {h:'Esfera, cubo y prisma',b:'Esfera: V = (4/3)·π·r³ y A = 4π·r². Cubo: V = a³ y A = 6a². Prisma recto: V = área de la base × altura. Un estanque esférico de 5 cm de radio tiene 523,6 cm³.',f:'V_esfera = 4πr³/3'},
  {h:'Escalar una forma',b:'Si todas las medidas se multiplican por k, el área se multiplica por k² y el volumen por k³. Duplicar el diámetro de un estanque, con la misma altura, cuadruplica su volumen.',tr:'Pensar que duplicar el diámetro duplica el volumen.'},
  {h:'Fondos inclinados y Thales',b:'En una piscina con fondo inclinado, la sección lateral es un trapecio: V = (h₁ + h₂)/2 · largo · ancho. Si el nivel baja de la parte baja, la superficie mojada se acorta en proporción (triángulos semejantes, Thales) y el volumen de líquido es un prisma de base triangular.',f:'V_trapecio = (h₁ + h₂)/2 · L · a'},
  {h:'Cono y tronco de cono',b:'Cono: V = π·r²·h/3. Las tolvas y fondos de sedimentadores suelen ser troncos de cono: V = π·h·(R² + R·r + r²)/3.'}
 ]},
 {id:'fing4',n:'Flujos y caudales',idea:'Un caudal es cuánto pasa por unidad de tiempo; con él se calcula cuánto tarda en llenarse o vaciarse un equipo y a qué velocidad va el fluido.',teach:[
  {h:'Caudal volumétrico y másico',b:'Q = V/t (m³/s, L/min) y ṁ = m/t (kg/s). Se relacionan con la densidad: ṁ = ρ·Q. El flujo molar es ṅ = ṁ/PM.',f:'ṁ = ρ·Q   ṅ = ṁ/PM'},
  {h:'Velocidad en una tubería',b:'La velocidad media es el caudal dividido por el área de la sección: v = Q/A = 4Q/(π·D²). Con 20 L/min en una cañería de 5 cm: Q = 3,33×10⁻⁴ m³/s, A = 1,963×10⁻³ m² y v = 0,17 m/s. Si el diámetro se reduce a la mitad, la velocidad se cuadruplica (continuidad: v₁·A₁ = v₂·A₂).',f:'v = 4Q/(π·D²)',tr:'Mezclar L/min con m²: primero lleva Q a m³/s.'},
  {h:'Acumulación = entra − sale',b:'En un estanque: dV/dt = ΣQ_entra − ΣQ_sale. Con caudales constantes, el cambio de volumen en un tiempo t es (Q_e − Q_s)·t. El tiempo para llenar o vaciar un volumen V es t = V/|Q_e − Q_s|.',f:'ΔV = (Q_e − Q_s)·t',d:'fiTanque',an:'Como una cuenta bancaria: el saldo cambia según lo que depositas menos lo que gastas.'},
  {h:'¿Cuándo se suman caudales?',b:'Los caudales másicos siempre se suman (la masa se conserva). Los volumétricos solo se suman si el volumen se conserva: líquidos incompresibles que no se contraen al mezclarse, como soluciones acuosas diluidas. En gases o en mezclas no ideales (agua con alcohol) el volumen no se conserva.',tr:'Sumar los m³/h de dos gases a distinta presión o temperatura.'},
  {h:'Problemas por etapas',b:'Cuando se abren y cierran llaves en distintos momentos, se divide el proceso en etapas con caudales constantes, se calcula el volumen al final de cada una y ese volumen es el inicial de la siguiente. Es la forma más segura de no perder el hilo.'}
 ]},
 {id:'fing5',n:'Unidades de concentración',idea:'Una concentración dice cuánto soluto hay por cantidad de mezcla; cambiar de una forma a otra pide densidad o masa molar.',teach:[
  {h:'Porcentajes',b:'% m/m = masa de soluto / masa de solución × 100. % v/v = volumen de soluto / volumen de solución × 100. % m/v = gramos de soluto / mL de solución × 100. 10 g de NaCl en 90 g de agua dan 10 % m/m, porque la solución pesa 100 g.',f:'% m/m = m_soluto / m_solución × 100',tr:'Dividir por la masa de solvente en vez de la de solución.'},
  {h:'Molaridad y molalidad',b:'Molaridad M = moles de soluto / litros de solución. Molalidad m = moles de soluto / kg de solvente. La molalidad no cambia con la temperatura porque usa masas; la molaridad sí, porque el volumen se dilata.',f:'M = n/V_sol   m = n/kg_solvente'},
  {h:'Fracción molar',b:'x_i = n_i / Σn. Es adimensional y las fracciones suman 1. Con 1 mol de NaCl y 9 de agua: x_NaCl = 0,1. En gases ideales la fracción molar es igual a la fracción en volumen.',f:'Σx_i = 1'},
  {h:'ppm',b:'Partes por millón: masa de soluto / masa de solución × 10⁶. En agua diluida, con densidad ≈ 1 g/mL, 1 ppm ≈ 1 mg/L. 0,005 g de NaF en 1 L de agua son 5 ppm. En gases, ppm suele ser en volumen (moles).',f:'1 ppm ≈ 1 mg/L en agua',tr:'Usar 1 mg/L = 1 ppm en soluciones concentradas o densas.'},
  {h:'Pasar de una a otra',b:'Para ir de % m/m a molaridad: toma 1 L de solución, su masa es ρ·1000 mL, el soluto es esa masa × %/100, sus moles son masa/PM. Por ejemplo, H₂SO₄ al 98 % con ρ = 1,84 g/mL: 1840 g × 0,98 = 1803 g, /98 = 18,4 M.',f:'M = 10·ρ·% / PM  (ρ en g/mL)'},
  {h:'Dilución',b:'Al agregar solvente los moles de soluto no cambian: C₁·V₁ = C₂·V₂. Para preparar 500 mL de 0,1 M desde una de 2 M se toman 25 mL y se completa con agua.',f:'C₁·V₁ = C₂·V₂'}
 ]},
 {id:'fing6',n:'Mezclas y balances simples',idea:'Lo que entra a un proceso sale o se acumula: un balance total y uno por componente bastan para la mayoría de los problemas de mezcla y separación.',teach:[
  {h:'Balance total y por componente',b:'En estado estacionario, sin reacción: Σ entradas = Σ salidas, tanto para la masa total como para cada componente. Con dos salidas desconocidas, un balance total y uno de componente forman un sistema de dos ecuaciones.',f:'F = D + B   F·x_F = D·x_D + B·x_B',d:'fiMezcla'},
  {h:'Separación por destilación',b:'Si a una columna entran 1000 kg/min con 40 % de hexano y por el fondo salen 400 kg/min con 10 % de hexano, por el tope salen 600 kg/min. Hexano: 400 = 600·x_D + 400·0,10, así que x_D = 0,60.',tr:'Olvidar que el balance de componente usa el flujo de cada corriente, no solo su porcentaje.'},
  {h:'Mezclar corrientes',b:'Al juntar dos corrientes, la concentración final es el promedio ponderado por sus caudales: C = (Q₁·C₁ + Q₂·C₂)/(Q₁ + Q₂). Si uno de los conductos estuvo abierto más tiempo, se pondera por el volumen que aportó cada uno.',f:'C = ΣQ_i·C_i / ΣQ_i'},
  {h:'Ley y recuperación',b:'En minería la ley es el % del metal en el sólido y la recuperación es la fracción del metal de la alimentación que llega al concentrado. Con 2,5 t de mineral al 1,8 % Cu, recuperación 90 % y concentrado al 25 %: Cu en concentrado = 2500·0,018·0,9 = 40,5 kg, concentrado = 162 kg y la cola, 2338 kg con 4,5 kg de Cu (0,19 %).',f:'Recuperación = m_metal,conc / m_metal,alim'},
  {h:'Base de cálculo',b:'Si el problema no da un flujo, se elige una base cómoda (100 kg, 1 h, 100 mol). Las fracciones no dependen de la base, y al final se escala si hace falta.',an:'Como una receta para 4 personas: si son 8, se duplica todo y las proporciones no cambian.'}
 ]},
 {id:'fing7',n:'Gases ideales',idea:'Con P·V = n·R·T, en temperatura y presión absolutas, se resuelven tanques, globos, pistones y mezclas de gases.',teach:[
  {h:'Las leyes clásicas',b:'Boyle (T constante): P₁V₁ = P₂V₂. Charles (P constante): V₁/T₁ = V₂/T₂. Gay-Lussac (V constante): P₁/T₁ = P₂/T₂. Todas salen de P·V = n·R·T con n fijo: P·V/T = constante.',f:'P₁V₁/T₁ = P₂V₂/T₂'},
  {h:'Siempre absolutas',b:'T en K (o R) y P absoluta. Un neumático a 190 kPa (absolutos) y 25 °C que se calienta a 85 °C a volumen constante llega a 190·358/298 = 228 kPa. Hacerlo con °C daría 646 kPa: un error enorme.',tr:'Usar °C o presión manométrica en PV = nRT.'},
  {h:'Valores de R',b:'R = 8,314 J/(mol·K) = 8,314 Pa·m³/(mol·K) = 0,08206 L·atm/(mol·K) = 10,73 psia·ft³/(lbmol·R). Elige el valor que coincida con tus unidades y no habrá que convertir nada más.',f:'R = 0,08206 L·atm/(mol·K)'},
  {h:'Densidad y masa molar media',b:'ρ = P·PM/(R·T). Para una mezcla, PM medio = Σ y_i·PM_i. Aire con 15 % de SO₂: PM = 0,15·64 + 0,85·29 = 34,25 g/mol. Dos mezclas a igual P, V y T tienen los mismos moles, pero pesan distinto si cambia su PM medio.',f:'ρ = P·PM/(R·T)'},
  {h:'Pistones',b:'Un pistón libre está en equilibrio cuando la presión del gas iguala la de la atmósfera más el peso del pistón sobre su área: P = P_atm + m·g/A. Si el gas se calienta, el pistón sube a presión constante (Charles); si está trabado, sube la presión (Gay-Lussac).',f:'P_gas = P_atm + m·g/A',d:'fiPiston'},
  {h:'Volumen de gas en un caudal',b:'Un caudal de gas en m³/h depende de P y T. Si se enfría a presión constante, el caudal volumétrico baja en proporción a T absoluta, aunque los moles por hora no cambian. Por eso los gases se informan muchas veces en condiciones normales (0 °C y 1 atm, 22,4 L/mol).',tr:'Sumar o comparar m³/h de gases a distintas condiciones.'}
 ]}
]};

const FIB=[
 ['fing0','2³·2⁴ es igual a:','2⁷',['2¹²','4⁷','2¹'],'Producto de potencias de igual base: se suman los exponentes.'],
 ['fing0','x^(1/2) es lo mismo que:','√x',['x/2','1/x²','2x'],'Un exponente fraccionario m/n es una raíz de índice n.'],
 ['fing0','log₁₀(1000) vale:','3',['100','30','0,001'],'10³ = 1000.'],
 ['fing0','ln(A·B) es igual a:','ln A + ln B',['ln A · ln B','ln(A + B)','A·ln B'],'El logaritmo de un producto es la suma de los logaritmos.'],
 ['fing0','Si 2 = e^(0,5x), x vale:','≈ 1,386',['4','≈ 0,693','≈ 0,25'],'x = ln(2)/0,5 = 0,693/0,5.'],
 ['fing0','Para resolver un sistema con 3 incógnitas necesitas:','3 ecuaciones independientes',['2 ecuaciones','1 ecuación con 3 términos','4 ecuaciones iguales'],'Cada ecuación independiente fija una incógnita.'],
 ['fing0','Un sistema de mezcla da −300 t para una materia prima. Eso significa que:','La operación no es factible con esas condiciones',['Hay que devolver 300 t al proveedor','Es la respuesta correcta y basta','Hay un error de redondeo'],'No existen masas negativas: las restricciones no se pueden cumplir a la vez.'],
 ['fing0','5x − 3y = 11 y 4x + y = 2. La solución es:','x = 1, y = −2',['x = 2, y = −1','x = −1, y = 2','x = 1, y = 2'],'De la segunda, y = 2 − 4x; reemplazando: 5x − 6 + 12x = 11 → x = 1.'],
 ['fing0','log(A³) es igual a:','3·log A',['log(3A)','(log A)³','log A + 3'],'Logaritmo de una potencia.'],
 ['fing0','Si duplicas el radio, r³ se multiplica por:','8',['2','4','6'],'2³ = 8.'],
 ['fing1','Un factor de conversión correcto:','Es una fracción que vale 1',['Siempre es mayor que 1','Cambia el valor físico','Solo sirve en el SI'],'453,6 g / 1 lb es "1" escrito de otra forma.'],
 ['fing1','1 m³ equivale a:','1000 L',['100 L','10 L','10⁶ L'],'1 m³ = (10 dm)³ = 1000 dm³.'],
 ['fing1','1 m² en cm² es:','10⁴ cm²',['100 cm²','10³ cm²','10⁶ cm²'],'(100 cm)² = 10⁴ cm².'],
 ['fing1','Si 1 sw = 0,75 m, 1 sw³ equivale a:','0,4219 m³',['0,75 m³','2,25 m³','0,5625 m³'],'0,75³ = 0,4219.'],
 ['fing1','Una fuga de 3200 lb/semana (1 lb = 453,6 g) equivale a:','2,4 g/s',['24 g/s','0,24 g/s','207 g/s'],'3200·453,6/(7·24·3600).'],
 ['fing1','Una diferencia de 10 °C equivale a:','18 °F',['50 °F','10 °F','283 °F'],'Las diferencias se multiplican por 1,8, sin sumar 32.'],
 ['fing1','25 °C en kelvin es:','298,15 K',['248,15 K','77 K','25 K'],'K = °C + 273,15.'],
 ['fing1','Un manómetro marca 2 atm en un lugar a 1 atm. La presión absoluta es:','3 atm',['2 atm','1 atm','−1 atm'],'P_abs = P_man + P_atm.'],
 ['fing1','1 N equivale a:','1 kg·m/s²',['1 kg·m²/s','1 kg/(m·s²)','1 J/s'],'Fuerza = masa × aceleración.'],
 ['fing1','1 lbm y 1 lbf:','Son una masa y una fuerza, distintas',['Son lo mismo','Son dos masas','Son dos fuerzas'],'Se relacionan con g_c = 32,174 lbm·ft/(lbf·s²).'],
 ['fing1','Si en un tren de unidades una unidad no se cancela, lo más probable es que:','Un factor esté invertido',['El resultado igual sea correcto','Falte un decimal','Haya que redondear'],'Cada unidad sobrante debe aparecer una vez arriba y una abajo.'],
 ['fing1','¿Qué pasaría con un dato en psig si lo usas como absoluto en una ley de gases?','Subestimas la presión real en 14,7 psi',['No cambia nada','Sobrestimas la temperatura','Da el mismo resultado si T está en K'],'psig es relativa a la atmósfera.','W'],
 ['fing2','En una ecuación correcta, los términos que se suman deben:','Tener las mismas dimensiones',['Tener el mismo valor','Ser adimensionales','Estar en el SI'],'Homogeneidad dimensional.'],
 ['fing2','El argumento de una exponencial debe ser:','Adimensional',['En segundos','En metros','Del mismo tipo que el resultado'],'e elevado a "metros" no tiene sentido físico.'],
 ['fing2','En e^(γ·v) con v en m/s, γ tiene unidades de:','s/m',['m/s','m²/s','adimensional'],'γ·v debe quedar sin unidades.'],
 ['fing2','Si ΔP [Pa] = α·μ·v/d², con μ en kg/(m·s), v en m/s y d en m, α tiene unidades de:','m',['m²','1/m','adimensional'],'μ·v/d² tiene kg/(m²·s²) y el Pa es kg/(m·s²).'],
 ['fing2','En ρ [g/cm³] = 1,05·e^(−0,0013·T) con T en °C, el 0,0013 está en:','1/°C',['°C','g/cm³','adimensional'],'Para que el exponente sea adimensional.'],
 ['fing2','Para que la misma fórmula dé ρ en kg/m³ en vez de g/cm³, el 1,05 se multiplica por:','1000',['0,001','62,43','100'],'1 g/cm³ = 1000 kg/m³.'],
 ['fing2','1 g/cm³ en lb/ft³ es:','62,43',['1000','8,34','0,0624'],'Densidad del agua en el sistema inglés.'],
 ['fing2','Una correlación empírica:','Solo vale con las unidades en que se ajustó',['Vale con cualquier unidad','Siempre es adimensional','No tiene constantes con unidades'],'Sus coeficientes esconden unidades.'],
 ['fing2','La ecuación d = v·t es dimensionalmente:','Consistente: L = (L/T)·T',['Inconsistente','Consistente solo en el SI','Adimensional'],'Las T se cancelan.'],
 ['fing2','¿Qué pasaría si sumas 5 m y 10 s?','No tiene sentido físico: no son la misma dimensión',['Da 15 m·s','Da 15 m','Da 15 s'],'Solo se suman magnitudes de la misma dimensión.','W'],
 ['fing3','El área de la sección de una tubería de diámetro D es:','π·D²/4',['π·D²','2π·D','π·D/4'],'π·r² con r = D/2.'],
 ['fing3','El volumen de un cilindro de radio 4 cm y altura 6 cm es:','301,6 cm³',['150,8 cm³','75,4 cm³','603,2 cm³'],'π·16·6.'],
 ['fing3','El volumen de una esfera de radio 5 cm es:','523,6 cm³',['314,2 cm³','392,7 cm³','1047 cm³'],'(4/3)·π·125.'],
 ['fing3','Si duplicas el diámetro de un estanque manteniendo su altura, el volumen:','Se cuadruplica',['Se duplica','Se multiplica por 8','No cambia'],'V ∝ D².'],
 ['fing3','Si todas las medidas de un estanque se duplican, el volumen:','Se multiplica por 8',['Se duplica','Se cuadruplica','Se multiplica por 6'],'V ∝ k³.'],
 ['fing3','Una tubería necesita 0,025 m² de sección. Su diámetro es:','0,178 m',['0,089 m','0,025 m','0,0318 m'],'D = √(4·0,025/π).'],
 ['fing3','El área total de un cilindro cerrado es:','2π·r·h + 2π·r²',['π·r²·h','2π·r·h','4π·r²'],'Manto más dos tapas.'],
 ['fing3','Una piscina de 8 m de largo y 4 m de ancho tiene 2 m de profundidad en un extremo y 4 m en el otro. Su volumen es:','96 m³',['128 m³','64 m³','192 m³'],'(2 + 4)/2 · 8 · 4.'],
 ['fing3','El volumen de un cono es:','π·r²·h/3',['π·r²·h','π·r²·h/2','4π·r³/3'],'Un tercio del cilindro que lo contiene.'],
 ['fing3','Un estanque cilíndrico vertical de 2 m de diámetro tiene 1,5 m de agua. El volumen de agua es:','4,71 m³',['18,85 m³','9,42 m³','3,14 m³'],'π·1²·1,5.'],
 ['fing4','El caudal másico se obtiene del volumétrico con:','ṁ = ρ·Q',['ṁ = Q/ρ','ṁ = Q·A','ṁ = ρ/Q'],'kg/m³ × m³/s = kg/s.'],
 ['fing4','La velocidad media en una tubería es:','v = Q/A',['v = Q·A','v = A/Q','v = ṁ·A'],'m³/s ÷ m² = m/s.'],
 ['fing4','Si el diámetro de una tubería se reduce a la mitad con el mismo caudal, la velocidad:','Se cuadruplica',['Se duplica','Baja a la mitad','No cambia'],'v ∝ 1/D².'],
 ['fing4','Un estanque recibe 30 L/min y descarga 20 L/min. En 1 h su volumen:','Sube 600 L',['Sube 3000 L','Baja 600 L','Sube 1800 L'],'(30 − 20)·60.'],
 ['fing4','Los caudales que siempre se pueden sumar son los:','Másicos',['Volumétricos de gases','Volumétricos de cualquier mezcla','Medidos en m/s'],'La masa se conserva; el volumen no siempre.'],
 ['fing4','Mezclar 1 L de agua con 1 L de etanol da:','Algo menos de 2 L',['Exactamente 2 L','Más de 2 L','1 L'],'Es una mezcla no ideal: el volumen no se conserva.'],
 ['fing4','Una bomba de 250 L/min llena un estanque de 9,42 m³ en:','≈ 37,7 min',['≈ 2,65 min','≈ 377 min','≈ 23,6 min'],'9420 L / 250 L/min.'],
 ['fing4','20 L/min por una cañería de 5 cm de diámetro van a:','≈ 0,17 m/s',['≈ 1,7 m/s','≈ 0,017 m/s','≈ 4 m/s'],'Q = 3,33×10⁻⁴ m³/s, A = 1,963×10⁻³ m².'],
 ['fing4','En un problema donde se abren y cierran llaves en distintos momentos, conviene:','Dividirlo en etapas con caudales constantes',['Promediar todos los caudales','Sumar todos los tiempos','Ignorar la etapa más corta'],'El volumen final de una etapa es el inicial de la siguiente.'],
 ['fing4','¿Qué pasaría con el tiempo de llenado si se abre un desagüe a la mitad del llenado?','Aumenta, porque el caudal neto baja',['Disminuye','No cambia','El estanque nunca se llena siempre'],'t = V/(Q_e − Q_s) en la etapa con desagüe.','W'],
 ['fing5','10 g de NaCl disueltos en 90 g de agua dan una concentración de:','10 % m/m',['11,1 % m/m','9 % m/m','10 % m/v'],'La masa de solución es 100 g.'],
 ['fing5','La molaridad se define como:','Moles de soluto por litro de solución',['Moles de soluto por kg de solvente','Gramos por litro','Moles de soluto por litro de solvente'],'M = n/V_solución.'],
 ['fing5','La molalidad no cambia con la temperatura porque:','Usa masas, no volúmenes',['El soluto no se disuelve','Se mide en litros','Solo vale a 25 °C'],'La masa no se dilata.'],
 ['fing5','En agua diluida, 1 ppm equivale aproximadamente a:','1 mg/L',['1 g/L','1 µg/L','1 mg/mL'],'Porque 1 L de agua pesa ≈ 10⁶ mg.'],
 ['fing5','0,005 g de NaF en 1 L de agua son:','5 ppm',['0,005 ppm','50 ppm','5000 ppm'],'5 mg en ≈ 1 kg.'],
 ['fing5','Con 1 mol de NaCl y 9 mol de agua, la fracción molar de NaCl es:','0,1',['0,11','0,9','1/9'],'1/(1 + 9).'],
 ['fing5','Para preparar 500 mL de 0,1 M desde una solución de 2 M se toman:','25 mL',['50 mL','10 mL','250 mL'],'V₁ = 0,1·500/2.'],
 ['fing5','H₂SO₄ al 98 % m/m con ρ = 1,84 g/mL (PM 98) tiene una molaridad de:','≈ 18,4 M',['≈ 1,84 M','≈ 9,8 M','≈ 36,8 M'],'1840 g/L × 0,98 / 98.'],
 ['fing5','0,2 mol de NaCl en 0,5 kg de agua dan una molalidad de:','0,4 mol/kg',['0,1 mol/kg','0,2 mol/kg','2,5 mol/kg'],'0,2/0,5.'],
 ['fing5','En gases ideales, la fracción molar es igual a:','La fracción en volumen',['La fracción en masa','La presión total','La densidad relativa'],'A igual P y T, el volumen es proporcional a los moles.'],
 ['fing5','¿Qué pasaría con la molaridad de una solución si se calienta y se dilata?','Baja levemente',['Sube','No cambia','Se hace cero'],'Mismos moles en más volumen.','W'],
 ['fing6','En estado estacionario y sin reacción, para cada componente:','Lo que entra es igual a lo que sale',['Lo que entra es mayor','Solo se conserva el total','Se conserva el volumen'],'Conservación de la materia.'],
 ['fing6','A una columna entran 1000 kg/min con 40 % de hexano; por el fondo salen 400 kg/min con 10 % de hexano. El tope tiene:','600 kg/min con 60 % de hexano',['600 kg/min con 40 % de hexano','400 kg/min con 70 % de hexano','600 kg/min con 30 % de hexano'],'Total: 600; hexano: 400 − 40 = 360; 360/600.'],
 ['fing6','Al mezclar 5 L/min de 10 g/L con 3 L/min de 7 g/L, la concentración resultante es:','8,875 g/L',['8,5 g/L','17 g/L','9,25 g/L'],'(5·10 + 3·7)/8.'],
 ['fing6','La recuperación en una flotación es:','La fracción del metal alimentado que llega al concentrado',['La ley del concentrado','La masa de cola','El % de agua de la pulpa'],'Recuperación = metal en concentrado / metal alimentado.'],
 ['fing6','2,5 t de mineral al 1,8 % Cu con 90 % de recuperación y concentrado al 25 % dan:','162 kg de concentrado',['180 kg','40,5 kg','450 kg'],'2500·0,018·0,9 = 40,5 kg Cu; 40,5/0,25.'],
 ['fing6','Si el problema no da ningún flujo, conviene:','Elegir una base de cálculo, como 100 kg',['Suponer que todo es 1 kg/s siempre','Dejar las respuestas en función de x','No se puede resolver'],'Las fracciones no dependen de la base.'],
 ['fing6','Con dos corrientes de salida desconocidas, para resolver necesitas:','Un balance total y uno de componente',['Solo el balance total','Tres balances de componente','La densidad de cada corriente'],'Dos incógnitas, dos ecuaciones.'],
 ['fing6','¿Qué pasaría con la ley de la cola si la recuperación de la flotación baja?','Sube: queda más metal sin flotar',['Baja','No cambia','Se iguala a la del concentrado'],'El metal no recuperado se va a la cola.','W'],
 ['fing7','En la ley de los gases ideales la temperatura debe estar en:','K o R',['°C','°F','Cualquier escala'],'Escala absoluta.'],
 ['fing7','A temperatura constante, si el volumen de un gas se reduce a la mitad, la presión:','Se duplica',['Baja a la mitad','No cambia','Se cuadruplica'],'Boyle: P₁V₁ = P₂V₂.'],
 ['fing7','Un neumático a 190 kPa absolutos y 25 °C se calienta a 85 °C sin cambiar de volumen. Su presión es:','≈ 228 kPa',['≈ 646 kPa','≈ 158 kPa','190 kPa'],'190·358,15/298,15.'],
 ['fing7','R en L·atm/(mol·K) vale:','0,08206',['8,314','1,987','62,36'],'8,314 es en J/(mol·K).'],
 ['fing7','La densidad de un gas ideal es:','ρ = P·PM/(R·T)',['ρ = R·T/(P·PM)','ρ = P/(R·T)','ρ = n·R·T'],'De P·V = (m/PM)·R·T.'],
 ['fing7','El PM medio de aire (29) con 15 % molar de SO₂ (64) es:','34,25 g/mol',['46,5 g/mol','29 g/mol','93 g/mol'],'0,15·64 + 0,85·29.'],
 ['fing7','Un pistón de masa m sobre un gas, libre y en reposo, impone una presión:','P_atm + m·g/A',['m·g/A','P_atm − m·g/A','P_atm'],'Equilibrio de fuerzas sobre el pistón.'],
 ['fing7','Dos balones iguales, a la misma P y T, tienen dos mezclas distintas. Tienen:','Los mismos moles, pero pueden pesar distinto',['La misma masa','Distintos moles','La misma densidad siempre'],'n = PV/RT no depende de qué gas sea; la masa depende del PM medio.'],
 ['fing7','A presión constante, si un gas se enfría de 60 °C a 25 °C, su volumen:','Baja a ≈ 89,5 % del inicial',['Baja a ≈ 42 %','Sube','No cambia'],'298,15/333,15.'],
 ['fing7','En condiciones normales (0 °C y 1 atm), 1 mol de gas ideal ocupa:','22,4 L',['24,5 L','1 L','8,314 L'],'V = RT/P = 0,08206·273,15.'],
 ['fing7','¿Qué pasaría con la presión de un recipiente cerrado con gas si se enfría?','Baja, en proporción a la T absoluta',['Sube','No cambia','Baja a cero a 0 °C'],'Gay-Lussac: P/T constante.','W']
];
FIB.forEach((r,i)=>BANK.push({id:'fi'+i,l:r[0],topic:'fing',q:r[1],choices:[r[2],...r[3]],exp:r[4],...(r[5]==='W'?{kind:'whatif'}:{})}));

const FIG=[
 ()=>{const D=pick([1.2,1.5,2,2.5]),H=pick([3,4,5]),Qa=pick([20,30,40]),Qb=pick([5,10,15]),t1=pick([20,25,30]),Qs=pick([15,20,25]),t2=pick([10,15,20]);
  const A=Math.PI*D*D/4,Vt=A*H*1000,Vf=rnd(600,1200,50);const V1=Vf+Qs*t2,V0=V1-(Qa+Qb)*t1;
  if(V0<=50||V1>Vt)return FIG[0]();const h0=V0/1000/A,tv=V1/Qs;
  return {st:`Un estanque cilíndrico de ${nf(D,1)} m de diámetro y ${H} m de alto tiene agua hasta una altura desconocida h₀. Durante ${t1} min entran ${Qa} L/min de agua y ${Qb} L/min de solución. Luego se cierran ambas y se descargan ${Qs} L/min; ${t2} min después quedan ${Vf} L.`,steps:[
   SN('¿Área de la base?',A,[Math.PI*D*D,Math.PI*D,A*2],'m²',4,'A = π·D²/4.'),
   SN('¿Volumen total del estanque?',Vt,[Vt/4,Math.PI*D*D*H*1000,Vt*2],'L',0,'V = A·H, y 1 m³ = 1000 L.'),
   SN('¿Volumen al terminar la primera etapa?',V1,[Vf,Vf-Qs*t2,V1+(Qa+Qb)*t1],'L',0,'Se devuelve la descarga: V₁ = V_final + Q_s·t₂.'),
   SN('¿Volumen inicial?',V0,[V1,V0+2*(Qa+Qb)*t1,(Qa+Qb)*t1],'L',0,'V₀ = V₁ − (Q_a + Q_b)·t₁.'),
   SN('¿Altura inicial h₀?',h0,[h0*4,V0/A,h0/2],'m',3,'h₀ = V₀/A con V₀ en m³.'),
   SN('¿Cuánto dura la descarga hasta vaciarlo?',tv,[Vf/Qs,tv*2,V0/Qs],'min',1,'t = V₁/Q_s.')]}},
 ()=>{const a=pick([0.6,0.75,0.8,1.2]),b=pick([10,20,25,40]),rho=pick([2.5,4.5,6,8]),leak=pick([1200,2500,3200,4000]);
  const vol=a*a*a,mas=b*0.4536,rs=rho*mas/vol,gs=leak*453.6/(7*24*3600);
  return {st:`Un informe antiguo usa unidades propias: 1 vara = ${nf(a,2)} m y 1 saco = ${b} lb (1 lb = 453,6 g). Indica una densidad máxima de pulpa de ${nf(rho,1)} sacos/vara³ y una fuga de ${leak} lb/semana.`,steps:[
   SN('¿Cuántos m³ es 1 vara³?',vol,[a,a*a,3*a],'m³',4,'Se eleva el factor al cubo.'),
   SN('¿Cuántos kg es 1 saco?',mas,[b*0.4536*2,b/0.4536,b],'kg',3,'20 lb × 0,4536 kg/lb.'),
   SN('¿Densidad máxima en kg/m³?',rs,[rho*mas/a,rho*mas*vol,rho*b/vol],'kg/m³',2,'ρ = ρ_informe × (kg por saco) / (m³ por vara³).'),
   SN('¿Fuga en g/s?',gs,[gs*7,gs*60,leak*453.6/(24*3600)],'g/s',3,'lb/sem × 453,6 g/lb ÷ (7·24·3600 s/sem).'),
   SQ('¿Cómo verificas que el tren de unidades está bien armado?',['Cada unidad que no pedías aparece una vez arriba y otra abajo y se cancela','El número final es grande','Todos los factores son mayores que 1','Se usan solo unidades del SI'],'Si sobra una unidad, un factor está invertido.')]}},
 ()=>{const F=pick([800,1000,1200,1500]),xF=pick([0.3,0.4,0.5]),B=Math.round(F*pick([0.35,0.4,0.45])/10)*10,xB=pick([0.05,0.08,0.1]);
  const D=F-B,xD=(F*xF-B*xB)/D;
  return {st:`A una columna de destilación entran ${F} kg/min de una mezcla con ${Math.round(xF*100)} % en masa de hexano y el resto benceno. Por el fondo salen ${B} kg/min con ${Math.round(xB*100)} % de hexano.`,steps:[
   SQ('¿Qué balances usas?',['Uno total y uno de hexano','Solo el de hexano','Uno de energía','Uno de volumen'],'Dos incógnitas (D y x_D), dos ecuaciones.'),
   SN('¿Flujo del tope?',D,[B,F,F+B],'kg/min',0,'D = F − B.'),
   SN('¿Hexano que sale por el tope?',F*xF-B*xB,[F*xF,B*xB,D*xF],'kg/min',1,'Hexano que entra menos el que sale por el fondo.'),
   SN('¿Fracción de hexano en el tope?',xD,[xF,1-xD,xD/2],'',3,'x_D = hexano del tope / D.'),
   SQ('¿Cómo compruebas el resultado?',['Haciendo el balance de benceno, que debe cerrar','Sumando las fracciones de entrada','Multiplicando F por x_D','No hace falta'],'Un tercer balance independiente verifica los dos anteriores.')]}},
 ()=>{const M=pick([2,2.5,3,4]),ley=pick([1.2,1.5,1.8,2.2]),R=pick([85,88,90,92]),lc=pick([22,25,28,30]);
  const cuF=M*1000*ley/100,cuC=cuF*R/100,C=cuC/(lc/100),T=M*1000-C,lt=(cuF-cuC)/T*100;
  return {st:`Se tratan ${nf(M,1)} t de mineral con ${nf(ley,1)} % de cobre. La flotación entrega un concentrado con ${lc} % de cobre y recupera el ${R} % del cobre alimentado.`,steps:[
   SN('¿Cobre que entra?',cuF,[cuF*10,M*ley,cuC],'kg',1,'Masa × ley.'),
   SN('¿Cobre en el concentrado?',cuC,[cuF,cuF-cuC,cuC*lc/100],'kg',1,'Cobre alimentado × recuperación.'),
   SN('¿Masa de concentrado?',C,[cuC*lc/100,C*R/100,M*1000*lc/100],'kg',1,'Cobre en concentrado / ley del concentrado.'),
   SN('¿Ley de la cola?',lt,[ley,lt*10,ley*(1-R/100)*2],'%',3,'Cobre no recuperado / masa de cola.'),
   SQ('Si la recuperación bajara, la ley de la cola:',['Subiría','Bajaría','No cambiaría','Sería igual a la del concentrado'],'Más cobre se va con la cola.')]}},
 ()=>{const Pg=pick([30,44,60]),T=pick([40,60,80]),Q=pick([1000,1500,2000]),y=pick([0.1,0.15,0.2]),T2=pick([20,25]);
  const P=(Pg+14.696)/14.696,PM=y*64+(1-y)*29,rho=P*PM/(0.08206*(T+273.15)),Q2=Q*(T2+273.15)/(T+273.15),Pm2=P*(T2+273.15)/(T+273.15)-1;
  return {st:`Un gas residual a ${T} °C y ${Pg} psig (1 atm = 14,696 psi) fluye a ${Q} m³/h. Contiene ${Math.round(y*100)} % molar de SO₂ (PM 64) y el resto aire (PM 29). Supón gas ideal.`,steps:[
   SN('¿Presión absoluta?',P,[Pg/14.696,P+1,Pg],'atm',3,'P_abs = (P_man + 14,696)/14,696.'),
   SN('¿Masa molar media?',PM,[(64+29)/2,29,y*64],'g/mol',2,'Promedio ponderado por fracción molar.'),
   SN('¿Densidad del gas?',rho,[rho*(T+273.15)/T,PM/22.4,rho/P],'kg/m³',3,'ρ = P·PM/(R·T), con R = 0,08206 L·atm/(mol·K); g/L = kg/m³.'),
   SN(`¿Caudal si se enfría a ${T2} °C a presión constante?`,Q2,[Q*T2/T,Q,Q*(T+273.15)/(T2+273.15)],'m³/h',0,'Charles: Q₂ = Q₁·T₂/T₁, en kelvin.'),
   SN(`Una muestra cerrada se enfría a ${T2} °C. ¿Presión manométrica final?`,Pm2,[Pm2+1,Pg/14.696,Pg/14.696*T2/T],'atm',3,'Gay-Lussac con absolutas y al final se resta 1 atm.')]}}
];
FI.ls.forEach(l=>{l.g=l.g||[]});
FI.ls.push({id:'fing9',n:'Ejercicio guiado',g:[],guided:FIG[0],idea:'Resolviste problemas completos paso a paso, como en una prueba.',teach:[{h:'Plan de ataque',b:'1) Dibuja el equipo y anota cada dato con su unidad. 2) Lleva todo a unidades consistentes. 3) Plantea el balance o la ley que corresponde y divide en etapas si los caudales cambian. 4) Revisa que la respuesta tenga sentido físico.',d:'fiTanque'},{h:'Cómo funciona este nivel',b:'Vas a resolver dos ejercicios con datos nuevos, paso a paso. El enunciado queda arriba y cada paso usa lo que calculaste antes.'}]});
FI.ls.push({id:'fingX',n:'Desafío del ramo',boss:true,g:[],teach:[],ids:FI.ls.map(l=>l.id),idea:UIDEA.fing});
NUGX.fing=FIG.slice(1);
UNITS.push(FI);
UNITS.sort((a,b)=>ORDER.indexOf(a.t)-ORDER.indexOf(b.t));
ALL.splice(0,ALL.length,...ORDER);
