/* ==== Reactores 1: reacciones fluido-sólido (núcleo sin reaccionar) ==== */
addLessons('reac',[
 {id:'reac8',n:'Reacciones fluido-sólido: núcleo sin reaccionar',idea:'Cuando un gas reacciona con una partícula sólida (tostación, combustión de carbón, lixiviación), la reacción avanza desde afuera hacia adentro y la etapa más lenta controla el tiempo.',teach:[
  {h:'El modelo',b:'La partícula tiene un núcleo sin reaccionar que se achica. Alrededor queda una capa de ceniza (producto sólido poroso) si el producto es sólido. El reactivo gaseoso debe: 1) cruzar la película de gas, 2) difundir por la ceniza y 3) reaccionar en la superficie del núcleo.'},
  {h:'Control por película de gas',b:'La resistencia está afuera: la concentración en la superficie es casi cero. Para una esfera, el avance es lineal: t/τ = X_B. Es típico con gases muy diluidos o poca velocidad del gas.',f:'t/τ = X_B'},
  {h:'Control por difusión en la ceniza',b:'La capa de producto frena al reactivo y es más gruesa a medida que avanza: t/τ = 1 − 3(1 − X_B)^(2/3) + 2(1 − X_B). El tiempo de conversión completa crece con el cuadrado del radio.',f:'τ = ρ_B R² / (6 b D_e C_A)'},
  {h:'Control por reacción química',b:'La superficie del núcleo se achica y con ella la velocidad: t/τ = 1 − (1 − X_B)^(1/3). Es muy sensible a la temperatura (Arrhenius) y τ crece linealmente con el radio.',f:'t/τ = 1 − (1 − X_B)^(1/3)'},
  {h:'Cómo saber qué controla',b:'Varía el tamaño: si τ ∝ R² controla la ceniza; si τ ∝ R, la reacción (o la película, que da R^1,5 a R²). Varía la temperatura: si el tiempo cambia mucho, controla la reacción; la difusión cambia poco. Varía la velocidad del gas: si cambia el tiempo, controla la película.',tr:'Concluir desde un solo experimento: hay que variar tamaño, temperatura o velocidad del gas.'},
  {h:'Datos de presión en un batch',b:'Para una reacción en fase gas a volumen constante, la presión total se relaciona con la conversión: P = P₀(1 + ε_A·x_A), con ε_A = (moles de producto − moles de reactivo)/moles de reactivo, por mol alimentado. Así una tabla P–t se transforma en x–t y se aplica el método integral o el diferencial (diferencias centrales).',f:'x_A = (P/P₀ − 1)/ε_A'},
  {h:'Cómo predecir: partículas que reaccionan',b:'Partículas más chicas siempre reaccionan antes, más aún si controla la ceniza (cuatro veces más rápido al dividir el radio por dos). Subir la temperatura acelera mucho si controla la reacción y casi nada si controla la difusión.',wi:1}]}
],[
 ['reac8','En el modelo de núcleo sin reaccionar, con control por película de gas, la relación tiempo-conversión es:','t/τ = X_B',['t/τ = 1 − (1 − X)^(1/3)','t/τ = X²','t/τ = ln(1/(1 − X))'],'La resistencia externa no cambia con el avance.'],
 ['reac8','Si el tiempo de conversión completa crece con el cuadrado del radio, controla:','La difusión en la ceniza',['La reacción química','La película de gas siempre','Nada'],'τ = ρR²/(6bD_eC).'],
 ['reac8','Si al subir 20 °C el tiempo de reacción baja a la mitad, probablemente controla:','La reacción química',['La difusión en la ceniza','La película de gas','El tamaño'],'La reacción sigue Arrhenius; la difusión depende poco de T.'],
 ['reac8','Con control por reacción química, para X_B = 0,875 la fracción t/τ es:','0,5',['0,875','0,125','0,25'],'1 − (0,125)^(1/3) = 1 − 0,5.'],
 ['reac8','Una reacción 2A → B + 3C en fase gas, A puro. ε_A vale:','1',['2','0,5','3'],'(1 + 3 − 2)/2.'],
 ['reac8','Con ε_A = 1 y P₀ = 26,7 kPa, si P = 33,9 kPa la conversión es:','≈ 0,27',['≈ 0,79','≈ 0,54','≈ 0,13'],'x = (P/P₀ − 1)/ε_A.'],
 ['reac8','La derivada dx/dt por diferencias centrales en el punto j se estima como:','(x_{j+1} − x_{j−1})/(t_{j+1} − t_{j−1})',['x_j/t_j','(x_{j+1} − x_j)/t_j','x_{j+1}·t_{j−1}'],'Usa los vecinos a ambos lados.'],
 ['reac8','¿Qué pasaría con el tiempo de conversión completa si divides el radio por 2 y controla la ceniza?','Se reduce a un cuarto',['A la mitad','No cambia','Se duplica'],'τ ∝ R².','W']
],'rcn');
