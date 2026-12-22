/* ==== Termodinámica de Procesos: balances transientes y ciclos de gas ideal ==== */
addLessons('tg',[
 {id:'tg7',n:'Balances en estado no estacionario',idea:'Cuando lo que entra no es igual a lo que sale, algo se acumula: el balance se vuelve una ecuación diferencial en el tiempo.',teach:[
  {h:'Cómo reconocerlo',b:'El problema pide algo "en función del tiempo" o "cuánto demora"; la masa que entra no es igual a la que sale; o un componente entra y sale distinto sin que haya reacción. Ahí el término de acumulación no es cero.',f:'ṁ_e − ṁ_s = dm/dt'},
  {h:'Llenado de un estanque',b:'Si entran 5 kg/min y salen 4,5 kg/min, la masa crece 0,5 kg/min: m = m₀ + 0,5·t. El tiempo para llenar es (m_final − m₀)/0,5. Con densidad constante se puede trabajar en volumen.',f:'m(t) = m₀ + (ṁ_e − ṁ_s)·t'},
  {h:'Balance de un componente',b:'Con mezcla perfecta, la concentración de salida es la del estanque: d(m·x)/dt = ṁ_e·x_e − ṁ_s·x. Se expande como m·dx/dt + x·dm/dt y se integra. Con flujos iguales (masa constante) queda una exponencial que tiende a x_e.',f:'m dx/dt = ṁ_e (x_e − x)  (si m constante)'},
  {h:'Dilución de un contaminante en una sala',b:'Un ventilador saca Q de aire y entra aire limpio: la fracción del contaminante cae como y = y₀·e^(−Q·t/V). El tiempo para bajar a un límite es t = (V/Q)·ln(y₀/y_lím). Es el mismo modelo que un tanque agitado.',f:'t = (V/Q)·ln(y₀ / y)'},
  {h:'Energía en estado transiente',b:'Para llenar un recipiente rígido desde una línea a h_línea, sin calor ni trabajo: m₂u₂ − m₁u₁ = (m₂ − m₁)·h_línea. Si parte vacío, u₂ = h_línea: para un gas ideal, T₂ = γ·T_línea, más caliente que la línea.',tr:'Usar h del estanque en vez de la entalpía de la corriente que entra.'},
  {h:'Cómo predecir: transientes',b:'En un tanque agitado, después de un tiempo igual a 3 veces V/Q se completa el 95 % del cambio. Más caudal o menos volumen aceleran todo. Un recipiente que se llena desde una línea se calienta; uno que se vacía, se enfría.',wi:1}]},
 {id:'tg8',n:'Ciclos de gas ideal: Otto, Diesel y Brayton',idea:'Motores a pistón y turbinas a gas se modelan con aire como gas ideal: la eficiencia depende de cuánto se comprime.',teach:[
  {h:'Supuestos de aire estándar',b:'El fluido es aire (gas ideal con γ = 1,4), la combustión se reemplaza por calor que entra y el escape por calor que sale, y las compresiones y expansiones son isentrópicas salvo que te den eficiencias.',f:'T₂/T₁ = (V₁/V₂)^(γ−1) = (P₂/P₁)^((γ−1)/γ)'},
  {h:'Ciclo Otto',b:'Compresión isentrópica, calor a volumen constante (la chispa), expansión isentrópica y rechazo a volumen constante. Con razón de compresión r = V₁/V₂: η = 1 − 1/r^(γ−1). Con r = 8, η ≈ 56 %.',f:'η_Otto = 1 − r^(1−γ)'},
  {h:'Ciclo Diesel',b:'El calor entra a presión constante (el combustible se inyecta y se enciende por compresión). Con razón de corte r_c = V₃/V₂: η = 1 − [1/r^(γ−1)]·(r_c^γ − 1)/[γ(r_c − 1)]. Para la misma r es menos eficiente que el Otto, pero trabaja con r mucho mayores (15–22).'},
  {h:'Ciclo Brayton',b:'Turbinas a gas: compresor, cámara de combustión a presión constante, turbina y rechazo a presión constante. Ideal: η = 1 − 1/r_p^((γ−1)/γ), con r_p la razón de presiones. Con eficiencias reales, el trabajo del compresor sube (W_s/η_c) y el de la turbina baja (W_s·η_t).',f:'η_Brayton = 1 − r_p^(−(γ−1)/γ)'},
  {h:'Trabajo neto máximo',b:'Con T₁ y T₃ fijas, subir r_p sube la eficiencia pero no siempre el trabajo neto. El máximo trabajo se logra con T₂ = √(T₁·T₃), es decir r_p = (T₃/T₁)^(γ/[2(γ−1)]).'},
  {h:'Entropía con cambio de fase',b:'Si un vapor se condensa a T constante, ΔS = Q/T del sistema (negativo al ceder calor). Los alrededores ganan Q/T_alr. Como T_alr < T del sistema, la entropía total crece: es la marca de una transferencia irreversible.',f:'S_gen = −Q/T_sis + Q/T_alr > 0'},
  {h:'Cómo predecir: ciclos',b:'Más razón de compresión, más eficiencia, hasta que el combustible detona (Otto) o los materiales no aguantan T₃ (Brayton). Eficiencias reales de compresor y turbina bajan mucho el trabajo neto, porque es una resta de dos números grandes.',wi:1}]}
],[
 ['tg7','Un estanque recibe 5 L/min y descarga 4,5 L/min. Si parte con 200 L y su capacidad es 400 L, se llena en:','400 min',['40 min','80 min','200 min'],'Acumula 0,5 L/min: (400 − 200)/0,5.'],
 ['tg7','En un tanque agitado, la concentración de salida es:','La misma que hay dentro del tanque',['La de la entrada','Cero','El promedio de entrada y salida'],'Es el supuesto de mezcla perfecta.'],
 ['tg7','Una sala de 1100 m³ con un ventilador de 700 m³/min. Tiempo característico V/Q:','≈ 1,6 min',['≈ 0,6 min','≈ 16 min','≈ 770 min'],'1100/700.'],
 ['tg7','Para bajar un contaminante de y₀ a y₀/e en una sala ventilada se necesita:','Un tiempo V/Q',['2V/Q','V·Q','Nunca baja'],'y = y₀·e^(−Qt/V).'],
 ['tg7','Al llenar un recipiente vacío desde una línea de gas ideal, el gas dentro queda:','Más caliente que la línea',['Más frío','A la misma temperatura','A 0 K'],'u₂ = h_línea → T₂ = γ·T_línea.'],
 ['tg7','¿Qué pasaría con el tiempo para limpiar la sala si duplicas el caudal del ventilador?','Se reduce a la mitad',['Se duplica','No cambia','Se reduce a un cuarto'],'t es proporcional a V/Q.','W'],
 ['tg8','Eficiencia de un ciclo Otto con r = 8 y γ = 1,4:','≈ 56 %',['≈ 87 %','≈ 30 %','≈ 100 %'],'1 − 8^(−0,4).'],
 ['tg8','En el ciclo Diesel, el calor entra:','A presión constante',['A volumen constante','A temperatura constante','Sin calor'],'Por eso aparece la razón de corte.'],
 ['tg8','Eficiencia ideal de un Brayton con r_p = 6:','≈ 40 %',['≈ 60 %','≈ 17 %','≈ 83 %'],'1 − 6^(−0,286).'],
 ['tg8','Con eficiencia de compresor 0,82, el trabajo real del compresor es:','Mayor que el isentrópico (W_s/0,82)',['Menor','Igual','Cero'],'Las irreversibilidades exigen más trabajo.'],
 ['tg8','Agua que se condensa a 100 °C cediendo 600 kJ: ΔS del agua es:','−1,61 kJ/K',['+1,61 kJ/K','−6 kJ/K','0'],'−600/373,15.'],
 ['tg8','En esa condensación, si los alrededores están a 25 °C, la entropía generada es:','≈ +0,40 kJ/K',['0','≈ −0,40 kJ/K','≈ +2,01 kJ/K'],'600/298,15 − 600/373,15.'],
 ['tg8','¿Qué pasaría con la eficiencia del Otto si subes r de 8 a 10?','Sube (de ~56 % a ~60 %)',['Baja','No cambia','Llega a 100 %'],'η = 1 − r^(−0,4).','W']
],'tgn');
