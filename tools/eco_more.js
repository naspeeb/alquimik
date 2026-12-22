/* ==== Ingeniería Económica: flujo de caja completo ==== */
addLessons('eco',[
 {id:'eco5',n:'Armar el flujo de caja de un proyecto',idea:'Toda evaluación termina en una tabla año a año: ingresos menos costos, menos impuestos, más lo que no es salida de dinero, menos inversiones. De ella salen el VAN y la TIR.',teach:[
  {h:'La estructura',b:'Ingresos por venta − costos de operación = utilidad operacional. − depreciación (y − intereses si hay deuda) = renta gravable. − impuesto = utilidad neta. + depreciación (no es salida de dinero) − inversión − amortización de deuda + préstamo recibido = flujo de caja neto.',f:'FCN = (I − C − D)(1 − t) + D − inversión'},
  {h:'Por qué la depreciación se resta y se suma',b:'Se resta antes del impuesto porque la ley permite descontar el desgaste de los activos (baja el impuesto), y se suma después porque no es dinero que salga de la caja. Su efecto neto es un ahorro de impuesto igual a t·D.',f:'ahorro tributario = t · D'},
  {h:'Qué se deprecia',b:'Solo el capital fijo depreciable (equipos, edificios); el terreno y el capital de trabajo no se deprecian. Depreciación lineal: D = (B − VS)/n, con B el valor depreciable, VS el valor de desecho y n los años.',f:'D = (B − VS)/n'},
  {h:'Financiamiento con deuda',b:'El préstamo entra como ingreso en el año 0; los intereses se descuentan antes de impuestos (también generan ahorro tributario) y la amortización del capital se resta después, como salida de caja. Con amortizaciones iguales: amortización = préstamo/n e interés sobre el saldo.'},
  {h:'Recuperaciones al final',b:'En el último año se recupera el capital de trabajo (vuelve completo) y se vende lo que tenga valor residual. Si se vende un activo sobre su valor libro, la ganancia paga impuesto.'},
  {h:'VAN y TIR',b:'VAN = Σ FCN_t/(1 + i)^t con la tasa mínima atractiva. Si VAN > 0 el proyecto rinde más que esa tasa. La TIR es la tasa que hace VAN = 0. Con flujos iguales se usa el factor de anualidad: VAN = −I₀ + FCN·[(1 + i)ⁿ − 1]/[i(1 + i)ⁿ].',f:'VAN = −I₀ + Σ FCN/(1 + i)^t'},
  {h:'Inflación: real y nominal',b:'Si los flujos están en moneda corriente (con inflación) se descuentan con la tasa nominal; si están en moneda constante, con la real. Relación de Fisher: (1 + i_nom) = (1 + i_real)(1 + f).',f:'1 + i_n = (1 + i_r)(1 + f)'},
  {h:'Cómo predecir: flujos de caja',b:'Más depreciación (acelerada) no cambia la ganancia total, pero adelanta el ahorro de impuesto y sube el VAN. La deuda con interés menor que la rentabilidad del proyecto aumenta la rentabilidad del capital propio. Subir la tasa de descuento baja el VAN.',wi:1}]}
],[
 ['eco5','Inversión 7000, 80 % depreciable, lineal a 6 años sin valor de desecho. Depreciación anual:','≈ 933',['≈ 1167','700','5600'],'0,8·7000/6.'],
 ['eco5','Ingresos 6000, costos 3000, depreciación 933, impuesto 27 %. Impuesto anual:','≈ 558',['810','≈ 252','0'],'0,27·(6000 − 3000 − 933).'],
 ['eco5','En el ejemplo anterior, el flujo de caja neto anual es:','≈ 2442',['≈ 1509','3000','≈ 2067'],'Utilidad neta 1509 + depreciación 933.'],
 ['eco5','La depreciación se vuelve a sumar después de impuestos porque:','No es una salida real de dinero',['Es un ingreso','Lo exige el banco','Es parte de la inversión'],'Solo sirve para pagar menos impuesto.'],
 ['eco5','Los intereses de un préstamo se registran:','Antes de impuestos, como gasto',['Después de impuestos','No se registran','Como inversión'],'Por eso también generan ahorro tributario.'],
 ['eco5','El capital de trabajo, al final del proyecto:','Se recupera completo',['Se deprecia','Se pierde','Paga impuesto completo'],'Vuelve como ingreso el último año.'],
 ['eco5','Con inflación de 4 % y tasa real de 10 %, la tasa nominal es:','≈ 14,4 %',['14 %','6 %','≈ 10,4 %'],'1,10·1,04 − 1.'],
 ['eco5','¿Qué pasaría con el VAN si se usa depreciación acelerada en vez de lineal?','Sube, porque el ahorro de impuesto llega antes',['Baja','No cambia nada','Se vuelve negativo'],'El valor del dinero en el tiempo favorece los ahorros tempranos.','W']
],'ecn');
