/* ---- contenido autosuficiente: sin citar material, apuntes, clases ni profesores ---- */
const CL_NAMES=/\b(Dr\. |profesora? )?(Javier Silva|Ricardo Segura|Segura|Eduardo Meyer|Meyer|Rodrigo Ortiz|Ortiz|Tomás Poblete|Poblete|Carlos Carlesi|Carlesi|Ernesto Pino Cortés|Ernesto Pino|Pino|Samuel Carrasco Hidalgo|Samuel Carrasco|Samuel|Suleivys Nuñez|Suleivys|M\. León|León|Luis Vega Alarcón|Luis Vega|Vega|Briones|Torres|Andrés Barra Marín|Jacqueline Henríquez)\b/;
const CL_TRIG=new RegExp(CL_NAMES.source+'|material|apunte|cuaderno|[Cc]lases?\\b|ayudant|[Ss]esión|[Ss]egún','');
const CL_EXACT=[
 ['Es la pregunta del ejemplo del material: la recta se aleja del equilibrio.','La recta de operación se aleja del equilibrio.'],
 ['Es el primer efecto que lista el material, junto a floculación y compresión.','Es el primer efecto, junto a floculación y compresión.'],
 ['El material lista alta eficiencia y bajo costo como ventajas; la alta ΔP es su contra.','Sus ventajas son alta eficiencia y bajo costo; la alta ΔP es su contra.'],
 ['El material trata la adsorción y el intercambio iónico como:','La adsorción y el intercambio iónico se tratan como:'],
 ['Con la segunda derivada en diferencias finitas, los apuntes convierten la ecuación de Laplace de una placa en:','Con la segunda derivada en diferencias finitas, la ecuación de Laplace de una placa se convierte en:'],
 ['Para sistemas más complejos, Segura presenta:','Para sistemas más complejos se usan:'],
 ['Para derivar una tabla con espaciamientos distintos, Segura usa:','Para derivar una tabla con espaciamientos distintos se usa:'],
 ['Samuel: NPSH_A = 1,10·NPSH_R.','Regla práctica: NPSH_A = 1,10·NPSH_R.'],
 ['Los apuntes destacan que una serie de Taylor programada en un ciclo sirve en VBA porque:','Una serie de Taylor programada en un ciclo sirve en VBA porque:'],
];
const CL_RE=[
 [/En los apuntes de Torres el límite laminar se toma en Re = 2100\. Al resolver ejercicios, usa el criterio del profesor de tu curso\./g,'Algunos textos toman el límite laminar en Re = 2100. Al resolver ejercicios, usa el criterio de tu curso.'],
 [/Segura presenta el método de Richmond, que usa también la segunda derivada para acelerar la convergencia\. Los apuntes incluyen Newton-Raphson modificado\./g,'El método de Richmond usa también la segunda derivada para acelerar la convergencia. También existe Newton-Raphson modificado.'],
 [/Richmond usa también la segunda derivada y por eso es más exacto que Newton-Raphson\. Así está en tu cuaderno\./g,'Richmond usa también la segunda derivada y por eso es más exacto que Newton-Raphson.'],
 [/Así lo resume tu cuaderno: /g,'La estrategia: '],
 [/Segura separa los métodos/g,'Se separan los métodos'],
 [/Segura lo compara para/g,'Conviene compararlo para'],
 [/Segura lo aplica al/g,'Se aplica, por ejemplo, al'],
 [/Samuel recomienda/g,'Se recomienda'],
 [/Suleivys usa Dittus-Boelter, que se prefiere a la de Colburn,/g,'Se usa Dittus-Boelter, preferida a la de Colburn,'],
 [/Poblete usa Gnielinski/g,'se usa Gnielinski'],
 [/Según (Meyer|Tomás Poblete|Samuel y Tomás Poblete|el material|el cuaderno|los apuntes|la clase), /g,''],
 [/, según (el material|el cuaderno|los apuntes),/g,''],[/: según (el material|el cuaderno|los apuntes), /g,': '],[/,? según (el material|el cuaderno|los apuntes)(?=[,:?. ])/g,''],
 [/ \(cuaderno\)/g,''],[/Del cuaderno: /g,''],[/Ejemplo del cuaderno: /g,'Ejemplo: '],
 [/En el programa del cuaderno que/g,'En un programa que'],
 [/(e|E)n el reactor flujo pistón del apunte con RK4/g,'$1n un reactor flujo pistón resuelto con RK4'],
 [/(e|E)n el reactor flujo pistón del apunte/g,'$1n un reactor flujo pistón'],
 [/\(ejemplo del material\)/g,'(ejemplo típico)'],
 [/(e|E)n el ejemplo (del material|de Segura)/g,'$1n un ejemplo típico'],
 [/del ejemplo del material/g,'de un ejemplo típico'],
 [/(ejemplo[^.,:]*?) del material/g,'$1'],
 [/El material lo indica así: /g,''],[/El material lo plantea como una pregunta a revisar/g,'Conviene revisarlo'],
 [/El material resume la operación de un ciclón así:/g,'En un ciclón:'],
 [/El material repite el ejemplo/g,'Conviene repetir el ejemplo'],
 [/El material advierte que/g,'Ojo:'],[/El material recomienda/g,'Se recomienda'],
 [/El material indica considerar/g,'Se recomienda considerar'],[/El material separa/g,'Se distinguen'],
 [/El material usa/g,'Se usa'],[/el material usa/g,'se usa'],[/el material menciona/g,'se usa'],
 [/el material da/g,'se obtiene'],[/el material insiste en revisarlas/g,'hay que revisarlas'],
 [/Suposiciones del material:/g,'Suposiciones:'],[/Ejemplos del material:/g,'Ejemplos:'],[/Dato del material: /g,''],
 [/ (aire-agua|múltiple efecto) (del|en el) material/g,' $1'],[/procesos aire-agua son/g,'procesos aire-agua típicos son'],
 [/análisis de operación del material/g,'análisis de operación'],
 [/el tanque del material/g,'el tanque'],
 [/(En|Con) la convención de los apuntes,/g,'Con la convención usada aquí,'],[/con la convención de los apuntes/g,'con la convención usada aquí'],
 [/En los apuntes, /g,'Aquí, '],[/(C|c)on ella los apuntes convierten/g,'$1on ella se convierte'],
 [/Los apuntes destacan que /g,''],[/Los apuntes muestran también/g,'También existen'],
 [/Los apuntes resuelven todo en Excel:/g,'Todo se puede resolver en Excel:'],
 [/En clase se usa para/g,'Se usa, por ejemplo, para'],[/el ejemplo de clase/g,'el ejemplo típico'],
 [/La entalpía de referencia en los balances de Meyer/g,'La entalpía de referencia en los balances'],
  [/,? según los ejemplos de clase,?/g,''],[/Ejemplos de clase:/g,'Ejemplos:'],[/Aplicaciones de clase:/g,'Aplicaciones:'],
 [/en el experimento de clase/g,'en un experimento típico'],[/^Ejemplo de clase$/g,'Ejemplo típico'],[/El material lo trata como/g,'Se tratan como'],
];
const CL_DROP=/^(Así (lo|se) (define|indica|resume|plantea|describe)\b.*|Lo indica el material|Criterio (del material|de los apuntes)|Definición (del material|de \w+)|Relación de los apuntes|Limitación indicada en los apuntes|Según los apuntes|Las seis propiedades del apunte|Material del curso|Material único del curso.*|Es la aplicación del material|Son los tres tipos de limpieza del material|Es una de las (limitaciones|variaciones) que (lista|propone) el material|Es la variable independiente adicional del material|Es la pregunta que usa el material.*|Es el ejercicio .*(ayudantías|de Segura)|Estrategia de Carlesi|(Procedimiento|Clasificación|Tabla|Sesión \d+) de .*|Clase \d+( de \w+)?|Apuntes? MN\d+|.*, (clase|sesión|tema|ejercicio) \d+|Segura, .*)\.?$/;
const clCap=s=>s.replace(/^([a-záéíóú])(?=[a-záéíóúñ]+[ ,])/,c=>c.toUpperCase());
const CLLOG=[];
function CLN(s){const r=CLN0(s);if(r!==s&&CLLOG.length<2000)CLLOG.push([s,r]);return r}
function CLN0(s){
  if(typeof s!=='string'||!CL_TRIG.test(s))return s;
  for(const [a,b] of CL_EXACT)if(s===a)return b;
  let t=s;for(const [a,b] of CL_RE)t=t.replace(a,b);
  const parts=t.split(/(?<=[.!?])\s+/);const keep=parts.filter(x=>!CL_DROP.test(x.trim()));
  t=keep.join(' ').replace(/\s{2,}/g,' ').replace(/\s+([,.:;])/g,'$1').trim();
  return clCap(t);
}
/* etiquetas de enfoque: sin nombres, solo la herramienta o el texto base */
const CL_KEYS=['Python','VBA','Excel','Seader','Treybal','Kern','Cengel','Seinfeld'];
const clEn=e=>{if(!e||e==='Común a todos')return e;const ks=CL_KEYS.filter(k=>e.includes(k));return ks.length?ks.join(' · '):null};
const clIsCite=(e,s)=>typeof e==='string'&&e.length<90&&(CL_NAMES.test(e)||/^(Clase|Apuntes?|Material|Fuente|Sesión)\b/.test(e)||(s!==e&&!s));
const CL_LOW=/^(El|La|Los|Las|Un|Una|Unos|Unas|Se|Es|Son|Está|Están|Cerca|Mayor|Menor|Muy|Solo|Sus|Su|De|Del|En|Con|Por|Para|Al|Lo|No|Más|Menos|Igual|Siempre|Nunca|Ninguno|Ninguna|Cada|Que|Cuando|Si|Sube|Baja|Aumenta|Disminuye|Cambia|Cambian|Mide|Depende|Proporcional|Mayor|Hasta|Entre|Sin|Sobre|Bajo|Tóxico|Neutra|Acelerado|Conceptual|Adherida|Exoenzimas|Anulando|Controlar|Sustituir|Ingresos|Sus)\b/;
const clLow=a=>CL_LOW.test(a)?a.charAt(0).toLowerCase()+a.slice(1):a;
function clQ(q){
  if(!q||typeof q!=='object')return q;
  for(const k of ['q','scenario','st'])if(typeof q[k]==='string')q[k]=CLN(q[k]);
  if(Array.isArray(q.choices))q.choices=q.choices.map(CLN);
  if(typeof q.exp==='string'){const e0=q.exp,e1=CLN(e0);
    if(clIsCite(e0,e1)||!e1){const a=q.choices&&q.choices[0];const st=String(q.q||'').trim();q.exp=a?(/:$/.test(st)?st+' '+clLow(a)+(/[.!?)]$/.test(a)?'':'.'):'Respuesta: '+a+(/[.!?)]$/.test(a)?'':'.')):e1}
    else q.exp=e1}
  if(Array.isArray(q.steps))q.steps.forEach(clQ);
  return q;
}
const clWalk=(x,seen)=>{if(!x||typeof x!=='object'||seen.has(x))return;seen.add(x);
  if(Array.isArray(x)){for(let i=0;i<x.length;i++){if(typeof x[i]==='string')x[i]=CLN(x[i]);else clWalk(x[i],seen)}return}
  for(const k of Object.keys(x)){const v=x[k];if(k==='en'){const e=clEn(v);if(e)x[k]=e;else delete x[k];continue}
    if(typeof v==='string')x[k]=CLN(v);else clWalk(v,seen)}};
const clWrap=f=>typeof f==='function'&&!f.__cl?Object.assign((...a)=>clQ(f(...a)),{__cl:1}):f;
try{
  const seen=new WeakSet();
  [...BANK,...CAZA].forEach(clQ);
  clWalk(UNITS,seen);clWalk(LESSONS,seen);
  if(typeof ANALOG!=='undefined')clWalk(ANALOG,seen);
  if(typeof UIDEA!=='undefined')clWalk(UIDEA,seen);if(typeof IDEA!=='undefined')clWalk(IDEA,seen);if(typeof GUIDE!=='undefined')clWalk(GUIDE,seen);
  /* enfoques del ramo: nota genérica y enfoques sin nombres */
  const enfFix=E=>{if(!E)return;const n=(E.por||[]).length;
    E.por=(E.por||[]).map(([p,ts],i)=>{const ks=CL_KEYS.filter(k=>p.includes(k));return [ks.length?ks.join(' y '):String.fromCharCode(65+i),ts.map(CLN)]});
    const seenL={};E.por=E.por.map(([p,ts])=>{seenL[p]=(seenL[p]||0)+1;return [seenL[p]>1?p+' '+seenL[p]:p,ts]});
    E.nota=n>1?'Este ramo se puede enseñar con enfoques distintos. Primero está lo que tienen en común y después lo propio de cada enfoque.':'Estos son los contenidos centrales del ramo.';
    if(Array.isArray(E.comun))E.comun=E.comun.map(CLN)};
  Object.values(ENF).forEach(enfFix);Object.values(REDO).forEach(R=>R&&R.enf&&enfFix(R.enf));
  GALL.forEach(g=>{g.f=clWrap(g.f)});
  [...UNITS.flatMap(u=>u.ls),...LESSONS].forEach(l=>{if(l.guided)l.guided=clWrap(l.guided)});
  Object.keys(GX).forEach(k=>{GX[k]=GX[k].map(clWrap)});
  INTEG.forEach(I=>{I.f=clWrap(I.f)});
}catch(e){console.error('clean',e)}
