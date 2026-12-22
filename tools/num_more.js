/* ==== Métodos Numéricos: Python científico y EDO de orden superior ==== */
addLessons('num',[
 {id:'num7',n:'Métodos numéricos en Python',idea:'Lo que haces a mano en una prueba, en Python lo resuelven unas pocas funciones de NumPy y SciPy; entender qué hace cada una te deja revisar si el resultado tiene sentido.',teach:[
  {h:'Ciclos y condicionales',b:'Un ciclo for recorre una secuencia conocida (for i in range(n)); un while repite mientras se cumpla una condición, ideal para iterar hasta una tolerancia (while abs(error) > tol). El if decide qué rama ejecutar. La indentación define qué está dentro de cada bloque.',f:'while abs(x1 - x0) > tol: ...',tr:'Olvidar actualizar la variable dentro del while: el ciclo nunca termina.'},
  {h:'Funciones',b:'def f(x): return x**3 - 2*x - 5 define una función reutilizable. Los métodos numéricos reciben funciones como argumento: bisección, Newton o un integrador llaman a f muchas veces. En Python la potencia es **, no ^.',f:'def f(x): return x**2 - 4'},
  {h:'NumPy: vectores y matrices',b:'np.array crea vectores y matrices; las operaciones son elemento a elemento (a*b) y el producto matricial es a @ b. np.linalg.solve(A, b) resuelve Ax = b (mejor que invertir A). np.linspace(a, b, n) genera n puntos equiespaciados.',f:'x = np.linalg.solve(A, b)'},
  {h:'Raíces y sistemas no lineales',b:'scipy.optimize.fsolve(f, x0) busca dónde f = 0 partiendo de x0, también para sistemas (f devuelve una lista). Necesita un buen punto de partida, igual que Newton-Raphson.',f:'raiz = fsolve(f, x0)'},
  {h:'Ajuste de curvas',b:'np.polyfit(x, y, n) ajusta un polinomio de grado n por mínimos cuadrados; scipy.optimize.curve_fit(modelo, x, y) ajusta cualquier función con parámetros. El R² se calcula con la suma de residuos y la suma total de cuadrados.'},
  {h:'Integrales y EDO',b:'np.trapz(y, x) integra datos por trapecio (acepta espaciamiento desigual). scipy.integrate.quad(f, a, b) integra una función. scipy.integrate.solve_ivp(f, [t0, tf], y0) resuelve EDO; f(t, y) devuelve las derivadas.',f:'sol = solve_ivp(f, [0, 10], [1.0])'},
  {h:'Cómo predecir: errores típicos',b:'Si un resultado sale "nan", probablemente dividiste por cero o tomaste el logaritmo de un negativo. Si fsolve no converge, cambia el punto de partida. Si una integral sale negativa sin razón, revisa el orden de los límites o de los datos.',wi:1}]},
 {id:'num8',n:'EDO de orden superior y datos tabulados',idea:'Las preguntas de prueba mezclan todo: derivar con datos, transformar una EDO de segundo orden en un sistema y avanzar con Euler o Runge-Kutta.',teach:[
  {h:'De segundo orden a sistema',b:'Una EDO de orden n se transforma en n EDO de primer orden. Para x″ = g(y, x, x′): define u = x y v = x′. Queda u′ = v y v′ = g(y, u, v), con condiciones iniciales u(y₀) = x₀ y v(y₀) = x′₀.',f:'u′ = v ; v′ = g(y, u, v)'},
  {h:'Euler para el sistema',b:'Se avanzan las dos variables a la vez con los valores del paso anterior: u_{i+1} = u_i + h·v_i y v_{i+1} = v_i + h·g(y_i, u_i, v_i). Usa siempre los valores viejos para ambas, no mezcles el u nuevo en el cálculo de v.',f:'u₁ = u₀ + h v₀ ; v₁ = v₀ + h g₀',tr:'Actualizar u y usar ese u nuevo para calcular v en el mismo paso.'},
  {h:'Términos con datos de tabla',b:'Si la EDO tiene un término como dx/dt que solo se conoce en una tabla, calcúlalo con diferencias: la centrada (x_{i+1} − x_{i−1})/(t_{i+1} − t_{i−1}) tiene menor error que la hacia adelante o atrás.'},
  {h:'Integrar datos desordenados o desiguales',b:'Ordena los datos por x y usa solo los que están dentro de los límites. Con espaciamiento desigual aplica el trapecio tramo a tramo: Σ (x_{i+1} − x_i)·(y_i + y_{i+1})/2. Si los límites van de mayor a menor, la integral cambia de signo.',f:'∫ ≈ Σ Δxᵢ (yᵢ + yᵢ₊₁)/2'},
  {h:'Elegir el método',b:'Euler es simple pero su error crece con h (orden 1). Runge-Kutta 4 es mucho más preciso con el mismo paso (orden 4). Si te dan un paso fijo y piden "a mano", Euler o RK2 suelen bastar; en Python, solve_ivp ajusta el paso solo.'},
  {h:'Cómo predecir: pasos y errores',b:'Dividir el paso por 2 reduce el error de Euler a la mitad y el de RK4 unas 16 veces. Una EDO de tercer orden necesita 3 condiciones iniciales y 3 variables. Datos ruidosos amplifican el error de las derivadas numéricas.',wi:1}]}
],[
 ['num7','En Python, x elevado al cubo se escribe:','x**3',['x^3','pow3(x)','x³'],'^ es otra operación (XOR bit a bit).'],
 ['num7','Para iterar hasta que el error sea menor que una tolerancia conviene:','Un ciclo while',['Un for de 3 vueltas','Un if','Una lista'],'No sabes de antemano cuántas iteraciones.'],
 ['num7','Para resolver Ax = b con NumPy se recomienda:','np.linalg.solve(A, b)',['np.linalg.inv(A) * b','A / b','np.polyfit(A, b)'],'Es más preciso y rápido que invertir.'],
 ['num7','En NumPy, A @ B es:','El producto matricial',['El producto elemento a elemento','Una suma','Una división'],'A * B multiplica elemento a elemento.'],
 ['num7','fsolve(f, x0) devuelve:','Un valor donde f se anula, partiendo de x0',['El mínimo de f','La derivada de f','La integral de f'],'Es un buscador de raíces.'],
 ['num7','np.polyfit(x, y, 1) entrega:','La pendiente y el intercepto de la recta de mínimos cuadrados',['El R²','La interpolación de Lagrange','Las raíces'],'Grado 1 es una recta.'],
 ['num7','solve_ivp(f, [0, 10], [1]) necesita que f:','Reciba (t, y) y devuelva las derivadas',['Devuelva la solución exacta','Reciba solo y','Sea una lista de datos'],'Es la forma estándar de una EDO.'],
 ['num7','¿Qué pasaría si en un while olvidas actualizar la variable de la condición?','El ciclo no termina nunca',['Termina en una vuelta','Da error de sintaxis','Devuelve cero'],'La condición nunca cambia.','W'],
 ['num8','Para x″ = g(y, x, x′), al definir u = x y v = x′ se obtiene:','u′ = v y v′ = g(y, u, v)',['u′ = g y v′ = u','u′ = x″','Una sola EDO'],'Dos EDO de primer orden.'],
 ['num8','Una EDO de tercer orden necesita:','3 condiciones iniciales',['1','2','Ninguna'],'Una por cada variable del sistema.'],
 ['num8','Euler: u₀ = 0,8, v₀ = 0,4, h = 0,2. u₁ vale:','0,88',['0,84','1,2','0,48'],'u₁ = u₀ + h·v₀.'],
 ['num8','La derivada de datos con menor error, en un punto interior, es:','La diferencia centrada',['Hacia adelante','Hacia atrás','La del primer punto'],'Su error es de orden h².'],
 ['num8','Trapecio con x = 1, 3 e y = 2, 4. La integral vale:','6',['3','12','8'],'(3 − 1)·(2 + 4)/2.'],
 ['num8','Si los límites de una integral van de 4,5 a 1, el resultado:','Cambia de signo respecto de integrar de 1 a 4,5',['Es el mismo','Se duplica','No se puede calcular'],'∫ₐᵇ = −∫ᵇₐ.'],
 ['num8','¿Qué pasaría con el error de Euler si divides el paso h por 2?','Se reduce aproximadamente a la mitad',['Se reduce 16 veces','No cambia','Aumenta'],'Euler es de primer orden.','W']
],'nmn');
