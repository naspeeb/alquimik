/* ---- autosuficiencia: ninguna pregunta ni tarjeta depende de un "ejemplo" que el usuario no ve ---- */
const SS_EST='Un estanque con 750 kg de metanol recibe 90 kg/h y su descarga sube en forma lineal de 50 kg/h (t = 0) a 74 kg/h (t = 48 h). ';
const SS_Q={
 v3b90:{exp:'Integra balances, termodinámica, equipos, control, seguridad, ambiente y economía.'},
 fz50:{exp:'Las clases de estabilidad de Pasquill van de A (fuertemente inestable) a G (fuertemente estable); D es neutra.'},
 fz51:{exp:'En la escala de Pasquill, D es la atmósfera neutra (cielo cubierto o viento fuerte).'},
 fz90:{q:'Un ácido para baterías se prepara mezclando ácido concentrado con agua pura, y con los datos dados el balance queda con 1 grado de libertad. ¿Qué pasa si además te dan el flujo de agua pura?'},
 fz138:{q:SS_EST+'La expresión ṁ₂ = 50 + 0,5·t sale de:'},
 fz140:{q:SS_EST+'La masa en el estanque es máxima a las:',exp:'dM/dt = 90 − (50 + 0,5·t) = 40 − 0,5·t = 0 → t = 80 h.'},
 mq45:{q:SS_EST+'A la semana (168 h) el estanque tiene:'},
 mq46:{q:SS_EST+'El estanque se vacía a las:'},
 fz156:{q:'En un sistema de primer orden con constante de tiempo τ, se suele considerar alcanzado el estado estacionario a:',exp:'Después de 5τ se completa el 99,3% del cambio.'},
 fz492:{exp:'Z_u = Z₀·C₀/C_u = 36·236/700 ≈ 12,1 cm.'},
 fz513:{q:'En una columna de adsorción, la altura se calcula integrando dY/(Y − Y_s). El integrando es mayor cerca de la salida limpia porque:'},
 fz708:{q:'Al resolver con Euler un reactor batch de 2° orden (C₀ = 4 M, k = 0,05 L/(mol·min), Δt = 1 min), comparado con la solución exacta Euler:',exp:'Usa la pendiente del inicio de cada paso, que es la más empinada, y baja la concentración de más (3,2 M contra 3,333 M en el primer paso).'},
 fz720:{q:'En un cultivo por lotes con X₀ = 0,05 g/L, rendimiento Y = 0,43 g de biomasa por g de sustrato y S₀ = 40 g/L, la biomasa máxima es:',exp:'X_máx = X₀ + Y·S₀ = 0,05 + 0,43·40 = 17,25 g/L.'},
 fz743:{exp:'El calor es energía en tránsito causada solo por una diferencia de temperatura.'},
 fz925:{q:'Si la primera ley se escribe dU = dQ − dW, W es positivo cuando:',exp:'Con ese signo, W > 0 es trabajo que el sistema entrega a los alrededores.'},
 fz963:{exp:'Fuera de la región de dos fases la mezcla es homogénea y no hay nada que decantar.'},
 fz969:{q:'Tomando como referencia el compuesto puro a la T y P del sistema, para una reacción en fase gas ideal con Σν > 0, subir la presión:'},
 dpn4:{exp:'La planilla HAZOP registra, para cada desviación, sus causas, consecuencias, salvaguardas y acciones.'},
 ecn2:{q:'Un proyecto tiene ingresos de 6000, costos de 3000, depreciación de 933 e impuesto del 27 %. El flujo de caja neto anual es:',exp:'Impuesto 0,27·2067 ≈ 558; utilidad neta 2067 − 558 = 1509; flujo = 1509 + 933 ≈ 2442.'},
 mq178:{q:'Al integrar con la regla del trapecio una función cuya integral exacta es 1,640533, un solo trapecio da 0,1728. Al subir el número de tramos n:'},
 mq200:{q:'En extracción o absorción en contracorriente, el solvente que se usa en la práctica es:',choices:['Algo más que el mínimo (por ejemplo 10 a 50 % más)','Exactamente el mínimo','Menos que el mínimo','10 veces el mínimo'],exp:'Con el mínimo harían falta infinitas etapas; con algo más el número de etapas es finito y razonable.'},
 mq203:{q:'Al dimensionar una torre de adsorción, el integrando de la altura pasa de ≈148 a ≈1079 cuando Y baja de 0,010 a 0,001. Esto muestra que:'},
 mq258:{q:'La lactasa de levadura tiene un pH óptimo de:'},
 mq281:{q:'En un reactor batch de 2° orden (C₀ = 4 M, k = 0,05 L/(mol·min), Δt = 1 min), el primer paso de Euler da:'},
 mq311:{q:'Un tubo delgado se cubre con aislante de k = 0,1 W/(m·°C) y afuera hay h = 3 W/(m²·°C). Al ir agregando aislante desde un radio de 1,5 cm, la pérdida de calor:',choices:['Primero sube, llega a un máximo en r = k/h ≈ 3,3 cm y después baja','Baja siempre','Sube siempre','No cambia'],exp:'Bajo el radio crítico k/h, el área exterior crece más rápido que la resistencia y la pérdida aumenta.'},
 mq356:{q:'Si Q es positivo cuando entra calor y W es positivo cuando el sistema hace trabajo, la primera ley se escribe:'},
 mq367:{q:'Con el modelo simétrico G^E/RT = A·x₁·x₂, A = 2,6 y z₁ = 0,5, las dos fases tienen x₁:'},
 mq369:{choices:['Las unidades en que viene la constante de Henry','La presión de vapor del gas','El factor acéntrico','La temperatura crítica de solución'],exp:'H se tabula en unidades distintas (atm, atm·m³/mol, adimensional) y hay que convertirlas antes de usarla.'}
};
const SS_RE=[
 [/En el ejemplo del tanque de salmuera, el modelo/g,'En un tanque de salmuera, el modelo'],
 [/En un ejemplo típico, con 65% de conversión del combustible se obtiene la composición de los gases de salida\./g,'Por ejemplo, si se sabe que se quema el 65% del combustible, con eso se calcula la composición de los gases de salida.'],
 [/En el curso se supone/g,'Aquí se supone'],
 [/Es el ejemplo típico de/g,'Es el caso clásico de'],[/Es el ejemplo típico del/g,'Es el caso clásico del'],
 [/Con la convención del curso \(referencia/g,'Con la referencia'],[/con la convención del curso, también con P/g,'si la referencia es el compuesto puro a la T y P del sistema, también con P'],
 [/En un ejemplo típico, con A = 2,6 y z₁ = 0,5, las fases son/g,'Por ejemplo, con A = 2,6 y z₁ = 0,5 las fases son'],
 [/En un ejemplo típico, con un solo trapecio se obtiene 0,1728 frente al valor real 1,640533/g,'Por ejemplo, en una integral cuyo valor exacto es 1,640533, un solo trapecio da 0,1728'],
 [/en el ejemplo típico, el arrastre del agua sobre una placa da h ≈ 3170 W\/\(m²·°C\)/g,'para agua sobre una placa resulta un h del orden de 3000 W/(m²·°C)'],
 [/En el ejemplo típico \(k = 0,1 y h = 3\) la pérdida sube de 14,4 W con 1,5 cm a 17,0 W con 3 cm y luego baja\./g,'Ese radio crítico es r = k/h: con k = 0,1 W/(m·°C) y h = 3 W/(m²·°C) vale 3,3 cm, así que aislar un tubo de 1,5 cm con poco espesor aumenta la pérdida.'],
 [/en un experimento típico el alambre de níquel-cromo se funde/g,'un alambre de níquel-cromo calentado con corriente dentro de agua llega a fundirse'],
 [/En casi todo el curso el dimensionamiento/g,'En casi todas estas operaciones el dimensionamiento'],[/El método del curso convierte/g,'El método convierte'],
 [/\(en un ejemplo típico, 11% más\)/g,'(típicamente de 10 a 50 % más)'],
 [/En un ejemplo típico, el integrando crece de ≈148 cuando Y = 0,010 a ≈1079 cuando Y = 0,001\./g,'Por ejemplo, el integrando puede crecer de ≈148 con Y = 0,010 a ≈1079 con Y = 0,001.'],
 [/Conviene repetir el ejemplo cambiando/g,'Conviene repetir el cálculo cambiando'],
 [/La clase también la resuelve con/g,'También se puede resolver con'],
 [/Integra todo lo visto en la carrera:/g,'Integra los ramos anteriores:'],
 [/se usa en todo el resto del curso/g,'se usa en todo el resto del ramo'],[/del curso parten de/g,'de este ramo parten de'],
 [/Para el mismo ejemplo da R =/g,'Para el ciclobutano (A + A ⇄ A* + A, A* → 2B) da R ='],
 [/Es el ejemplo completo del ramo:/g,'Es un problema completo:'],
 [/\s*\(ejemplo típico\)/g,''],[/^Ejemplo típico$/,'Ejemplo resuelto'],
 [/[Ee]n (el|un) ejemplo típico,?\s*/g,'Por ejemplo, '],[/[Ss]egún el criterio del curso,?\s*/g,''],[/[Cc]on la convención del curso,?\s*/g,''],[/[Ee]n la convención del curso,?\s*/g,''],
 [/\b(del|el) curso\b/g,'$1 ramo']
];
const ssStr=s=>{if(typeof s!=='string'||!/ejemplo|experimento típico|curso|clase también|lo visto/i.test(s))return s;let t=s;for(const [a,b] of SS_RE)t=t.replace(a,b);return t};
const ssWalk=(x,seen)=>{if(!x||typeof x!=='object'||seen.has(x))return;seen.add(x);
  if(Array.isArray(x)){for(let i=0;i<x.length;i++){if(typeof x[i]==='string')x[i]=ssStr(x[i]);else ssWalk(x[i],seen)}return}
  for(const k of Object.keys(x)){const v=x[k];if(typeof v==='string')x[k]=ssStr(v);else if(typeof v!=='function')ssWalk(v,seen)}};
try{
  BANK.forEach(q=>{const f=SS_Q[q.id];if(f){Object.assign(q,f)}});
  const seen=new WeakSet();BANK.forEach(q=>ssWalk(q,seen));ssWalk(UNITS,seen);ssWalk(LESSONS,seen);
  const ssF=f=>typeof f==='function'&&!f.__ss?Object.assign((...a)=>{const r=f(...a);ssWalk(r,new WeakSet());return r},{__ss:1,__cl:f.__cl}):f;
  Object.keys(GX).forEach(k=>{GX[k]=GX[k].map(ssF)});GALL.forEach(g=>{g.f=ssF(g.f)});
  [...UNITS.flatMap(u=>u.ls),...LESSONS].forEach(l=>{if(l.guided)l.guided=ssF(l.guided)});
}catch(e){console.error('selfsuf',e)}
