/* ================= MODO PRUEBA POR PROFESOR =================
   Preguntas tomadas de: Cinética y Diseño de Reactores / Meyer - controles de estudio (#1 a #6, todas las versiones),
   Cinética y Diseño de Reactores / Ortiz - Ayudantía (N°1 a N°8 y Ejercicios resueltos),
   Termodinámica de Procesos / Meyer (Guía de ciclos de gas ideal con respuestas y Problemas de segunda ley con resultado).
   Formato: [pregunta, correcta, [distractores], explicación, fuente] */
const PQ_MEYER_CIN=[
 ['La reacción gaseosa irreversible CH₄ + Cl₂ → CH₂Cl₂ + H₂ ocurre isotérmicamente en un batch cerrado de volumen constante. A medida que avanza, la presión:','Permanece constante',['Aumenta','Disminuye','No se puede saber sin la expresión cinética'],'Σν = 0: los moles no cambian. Con T y V constantes, P = nRT/V no cambia.','Control #1'],
 ['N₂O₄ ⇌ 2NO + O₂ está en equilibrio (K) y 2NO → N₂ + O₂ es lenta e irreversible (k). Partiendo de N₂O₄ puro, ¿velocidad de descomposición de N₂O₄?','−kK[N₂O₄]/[O₂]',['−kK[N₂O₄]','−kK[N₂]','k[NO]'],'Del equilibrio, [NO]² = K[N₂O₄]/[O₂]. Luego r_N₂ = k[NO]² = kK[N₂O₄]/[O₂] = −r_N₂O₄.','Control #1'],
 ['HCOOH → CO₂ + H₂ (k₁) y HCOOH → CO + H₂O (k₂), ambas irreversibles. ¿Velocidad de formación de CO?','k₂[HCOOH]',['k₁[HCOOH]','(k₁ + k₂)[HCOOH]','k₂[CO]'],'El CO solo se forma en la segunda reacción.','Control #1'],
 ['CSTR de 100 L alimentado con 20 L/min de A a 0,1 M (densidad constante). Reacción de primer orden irreversible, k = 0,01 s⁻¹. ¿Concentración de salida?','0,025 mol/L',['0,0033 mol/L','0,075 mol/L','0,05 mol/L'],'Q = 0,333 L/s. C_A = C_A0/(1 + kV/Q) = 0,1/(1 + 3) = 0,025 M.','Control #1'],
 ['CO + 2H₂ ⇌ CH₃OH (velocidad R₁) y CO + H₂O ⇌ CO₂ + H₂ (R₂). ¿Velocidad a la que aparece CO?','−R₁ − R₂',['R₁ + R₂','−R₁ + R₂','R₁ − R₂'],'El CO es reactivo en ambas: r_CO = Σν·R = −R₁ − R₂.','Control #1'],
 ['R = k·P_A·P_B^0,5/(1 + K_P·P_A), con P en kPa y R en mol/L·s. ¿Unidades de k?','mol/(L·s·kPa^1,5)',['mol/(L·s·kPa^0,5)','L·s·kPa/mol','s⁻¹'],'El denominador es adimensional; el numerador tiene kPa^1,5.','Control #1'],
 ['V = V₀(1 + ε_A·x_A) es válida para:','Gases y soluciones ideales isotermas',['Siempre','Solo gases ideales','Gases y soluciones ideales a cualquier T'],'Supone T (y P) constantes y comportamiento ideal.','Control #2'],
 ['PFR con A → 2B en fase gas: 20 L/min de A puro a 1,2 bar y 230 °C. Sale con 75% de conversión a 1 bar y 420 °C. ¿Caudal de salida?','57,9 L/min',['35 L/min','48,2 L/min','25 L/min'],'Q = Q₀(1 + ε_A·x_A)(P₀/P)(T/T₀) = 20·1,75·1,2·(693/503). Las temperaturas van en kelvin.','Control #2'],
 ['¿Cuándo se puede aplicar el cuasi equilibrio para obtener la cinética de una reacción no elemental?','Cuando un paso es mucho más lento y los demás están en equilibrio',['Cuando el intermediario se mantiene constante','Cuando el intermediario está en pequeña cantidad','Cuando todos los pasos están en equilibrio'],'Las otras dos primeras condiciones corresponden al pseudo estado estacionario.','Control #2'],
 ['Una descomposición A → P es de segundo orden en A cuando [A] es muy baja. ¿Puede ser un mecanismo unimolecular?','Sí: con [A] muy baja, R = k₁k₃[A]²/(k₃ + k₂[A]) tiende a k₁[A]²',['No, la descomposición unimolecular siempre es de primer orden','No, solo podría ser de orden cero','Solo si la reacción global es elemental'],'Con k₃ ≫ k₂[A] el denominador queda k₃ y el orden es 2.','Control #2'],
 ['Reacción catalítica A + B → C, donde A y B se adsorben y C no. ¿Mecanismo correcto?','A + S ⇌ AS; B + S ⇌ BS; AS + BS → C + 2S',['A + S ⇌ AS; B + S ⇌ BS; AS + BS ⇌ CS + S; CS ⇌ C + S','A + S ⇌ AS; AS + B → C + S','A + B → C en fase gas, sin sitios'],'Si C no se adsorbe, sale directo a la fase fluida y libera los dos sitios.','Control #2'],
 ['Reactivos y productos son gases ideales. Para conversión completa, ¿qué ε_A duplica el volumen inicial?','1',['2','0,5','0,333'],'V = V₀(1 + ε_A·1) = 2V₀ → ε_A = 1.','Control #2'],
 ['NO + ½O₂ ⇌ NO₂ tiene R = k[NO][O₂]^½. ¿Se puede concluir que es elemental?','No: que la ley calce con la estequiometría no prueba que sea elemental',['Sí, porque los órdenes coinciden','Sí, porque es reversible','Sí, porque el orden total es 1,5'],'Una reacción elemental no puede tener coeficientes fraccionarios; la coincidencia no basta.','Control #2'],
 ['Batch isotermo de volumen constante con A → 2B. Se llena con A puro a 25 °C y 3 bar y la conversión final es 50%. ¿Presión final?','4,5 bar',['1,5 bar','3 bar','6 bar'],'n_f = n₀/2 + 2·n₀/2 = 1,5·n₀; P = 1,5·3 bar.','Control #2'],
 ['Para que un sólido funcione como catalizador de una reacción, ¿qué se requiere?','Que al menos un reactivo se adsorba químicamente en su superficie',['Que los productos se adsorban físicamente','Que no haya contacto con los reactivos','Que la reacción sea en fase líquida'],'Sin quimisorción de algún reactivo, la superficie no cambia el camino de reacción.','Control #2'],
 ['CO + ½O₂ → CO₂ en un batch isotermo e isobárico de 25 L, cargado con CO y O₂ 1:1. ¿Volumen final con 80% de conversión?','20 L',['40 L','25 L','15 L'],'ε_A = 0,5·(−½)/1 = −0,25; V = 25·(1 − 0,25·0,8) = 20 L.','Control #2'],
 ['La densidad de la partícula de catalizador es 1,2 kg/L y el factor de huecos del lecho es 0,6. ¿Densidad bulk?','0,48 kg/L',['0,72 kg/L','1,2 kg/L','0,60 kg/L'],'ρ_b = ρ_p·(1 − ϕ) = 1,2·0,4.','Control #3'],
 ['¿Cuándo hay que considerar la caída de presión de un PBR en la velocidad de reacción?','Solo en fase gaseosa, porque cambia las concentraciones',['Siempre','Solo si Σν ≠ 0','Solo si el factor de expansión es distinto de cero'],'En líquidos la presión casi no cambia la concentración.','Control #3'],
 ['El factor de fricción para la caída de presión en lechos rellenos se obtiene de:','La ecuación de Ergun',['La ecuación de Fanning','La ecuación de Darcy','Es una constante'],'f = (1 − ϕ)/ϕ³·[150(1 − ϕ)/Re + 1,75].','Control #3'],
 ['En un PBR con A(g) + B(g) → C(g) + D(g), la presión de entrada es 2 bar y a la mitad del reactor es 1,8 bar. ¿Presión de salida?','1,57 bar',['1,60 bar','1,62 bar','1,80 bar'],'(P/P₀)² = 1 − δz. A la mitad: 0,81 = 1 − δz/2 → δz = 0,38. Salida: P = 2·√0,62.','Control #3'],
 ['Para una reacción en fase gas de orden 1 o 2 en un PBR, la caída de presión hace que la velocidad de reacción a lo largo del reactor:','Disminuya respecto del caso sin caída de presión',['Aumente','No cambie','Dependa solo de la temperatura'],'Menor presión, menor concentración, menor velocidad para orden positivo.','Control #3'],
 ['Batch de volumen constante, C_A0 = 1 M: 30% de conversión a los 5 min y 50% a los 10 min. ¿Velocidad aproximada?','0,04 mol/L·min',['0,06 mol/L·min','0,05 mol/L·min','1,2 mol/L·min'],'R ≈ C_A0·Δx/Δt = 1·0,2/5.','Control #3'],
 ['Para A(g) → R(g) en un lecho relleno, ¿la caída de presión depende de la conversión?','No: con ε_A = 0 no depende de la conversión',['Sí, siempre depende','Sí, por ser fase gas','Solo si la reacción es exotérmica'],'El caudal solo cambia con la conversión si cambian los moles.','Control #3'],
 ['Reacción de primer orden en un batch de volumen constante: 30% de conversión a los 5 min. ¿k?','0,0713 min⁻¹',['0,06 min⁻¹','0,0036 min⁻¹','0,24 min⁻¹'],'−ln(1 − x) = kt → k = −ln(0,7)/5.','Control #3'],
 ['El número de Reynolds para la caída de presión en tubos rellenos se define como:','d·v·ρ/μ, con d el diámetro equivalente de la partícula',['D·v·ρ/μ, con D el diámetro del tubo','L·v·ρ/μ, con L el largo del tubo','D·G/μ, con D el diámetro del tubo'],'La longitud característica del lecho es la partícula.','Control #3'],
 ['En un CSTR adiabático, ¿cuándo pueden aparecer tres soluciones (x_A, T)?','Solo en un rango de temperaturas y fracciones molares de entrada',['Siempre','Siempre, y el reactor puede operar en cualquiera','Nunca: solo una es posible'],'La multiplicidad depende de las condiciones de entrada.','Control #4'],
 ['CSTR con una reacción exotérmica y serpentín de enfriamiento. Conocida la conversión, la temperatura es:','T = [T₀(1 + βx_A) + St·T_ext]/(1 + St)',['T = T₀(1 + βx_A)','T = T₀(1 + βx_A) + St·T_ext','T = T₀(1 + βx_A) + St(T_ext − T₀)'],'Balance de energía con intercambio UA(T_ext − T), adimensionalizado con St = UA/F₀c_P.','Control #4'],
 ['La relación T = T₀(1 + βx_A) se usa en:','Cualquier reactor operando adiabáticamente',['Solo si Δc_P = 0','Solo si β es constante','Solo con c_P constante y Σν = 0'],'Sale de combinar balance de masa y energía sin intercambio de calor.','Control #4'],
 ['St = UA/(F₀c_P) y St* = U/(ρ₀v₀c_P). Aplicados a un reactor tubular:','Son distintos y St/St* = 4L/D_t',['Son iguales','St* no es adimensional','No guardan relación'],'A = πD_tL y el área de flujo es πD_t²/4: el cociente queda 4L/D_t.','Control #4'],
 ['3A → P + S en fase gas, adiabático. T₀ = 550 K, 2 bar, C_A = 0,01 mol/L, ΔH_r = −135 000 J/mol, c_P = 1 J/g·K y M_A = 45 g/mol. ¿Aumento máximo de T, en % de T₀?','41,6 %',['124,9 %','13,9 %','4,2 %'],'y_A0 = C_A·RT/P ≈ 0,229; β = y_A0(−ΔH)/[(−ν_A)c_P·T₀] = 0,229·135000/(3·45·550).','Control #4'],
 ['En un CSTR, x_A = kV/(Q₀ + kV) con k = k₀exp[−E/RT₀·(1 − T₀/T)] se cumple:','Solo si la reacción es de primer orden',['Solo si el reactor es adiabático','Siempre','Solo si es de primer orden y adiabático'],'Es el balance del CSTR para cinética de primer orden; la T puede venir de cualquier balance de energía.','Control #4'],
 ['En un batch adiabático a presión constante con reacción en fase gas, β = y_A0(−ΔH_r)/[(−ν_A)·c·T₀] debe usar:','c_P',['c_V','c_P − R','Da lo mismo'],'A volumen constante se usa c_V; a presión constante, c_P.','Control #4'],
 ['Con datos de concentración vs tiempo y sin conocer la expresión cinética, el método integral:','No es el mejor: obliga a suponer la forma de la ley de velocidad',['Es siempre el mejor','Es el único posible','No sirve con datos de batch'],'El integral parte de una expresión supuesta y la verifica.','Control #5'],
 ['A + B → P + S elemental en fase líquida, batch de volumen constante, C_A0 = 0,01 M y C_B = 3 M. Con x = 0,1, R = 0,027 mol/L·s. ¿k?','1 L/mol·s',['0,078 L/mol·s','2,7 L/mol·s','0,9 L/mol·s'],'k = R/[C_A0(1 − x)·C_B] = 0,027/(0,009·3).','Control #5'],
 ['A ⇌ S + P catalítica con R = k(C_A − C_SC_P/K)/(1 + K_SC_S + K_PC_P). Velocidad inicial 0,1 mol/L·s con C_A0 = 0,05 M. ¿k?','2 s⁻¹',['0,2 s⁻¹','5 s⁻¹','0,1 s⁻¹'],'Al inicio C_S = C_P = 0, así que R_i = k·C_A0.','Control #5'],
 ['Primer orden catalizado por un sólido poroso: k = 0,1 s⁻¹ y 𝒟_eff = 0,001 cm²/s. ¿Diámetro máximo de una pastilla esférica sin resistencias difusionales?','6 mm',['3 mm','1 mm','10 mm'],'φ = L_P√(k/𝒟) = 1 → L_P = 0,1 cm; en esfera L_P = d/6 → d = 0,6 cm.','Control #5'],
 ['Si el módulo de Thiele de primer orden es 10, el factor de efectividad es aproximadamente:','0,10',['0,997','0,09','Depende de la geometría'],'Para φ grande, η ≈ 1/φ sin importar la geometría.','Control #5'],
 ['Soporte de catalizador: ¿en qué rango está el área superficial de la sílica gel?','200 a 600 m²/g',['500 a 1500 m²/g','150 a 225 m²/g','4 a 11 m²/g'],'Según la tabla de soportes de los apuntes del curso.','Control #5'],
 ['A + B → P + S en fase líquida, B en gran exceso, C_A0 = 0,01 M. Con x = 0,103, R = 0,0298 y con x = 0,200, R = 0,0251. ¿Orden en A?','1,5',['1','2','0,5'],'n = ln(0,0298/0,0251)/ln(0,00897/0,008).','Control #5'],
 ['Thiele igual a 10 y velocidad observada 0,2 mol/kg·s con esferas de 3 mm. ¿Velocidad con esferas de 1,5 mm?','0,4 mol/kg·s',['0,2 mol/kg·s','0,1 mol/kg·s','0,8 mol/kg·s'],'Con control difusional η ≈ 1/φ y φ ∝ tamaño: la mitad del tamaño duplica la velocidad.','Control #5'],
 ['Pastilla plana, primer orden, isoterma, con módulo de Thiele igual a 1. ¿Factor de efectividad (2 cifras)?','0,76',['0,70','0,67','1,0'],'η = tanh(φ)/φ = tanh(1).','Control #5'],
 ['Para R = kC_A/(1 + KC_A), la mejor forma de obtener k y K es graficar:','1/R vs 1/C_A',['1/R vs C_A','R vs 1/C_A','R vs C_A'],'1/R = 1/k·(1/C_A) + K/k: una recta.','Control #5'],
 ['Partículas de 4 mm de un sólido B se consumen en 17,3 min con control de la difusión en las cenizas. ¿Tiempo para partículas de 13,9 mm?','209 min',['60,1 min','17,3 min','726 min'],'Con control en cenizas, τ ∝ R₀²: 17,3·(13,9/4)².','Control #6'],
 ['Si la conversión de una partícula esférica es directamente proporcional al tiempo, se puede suponer que:','Se forman cenizas y controla la transferencia de masa externa',['Se forman cenizas y controla la reacción en la superficie','Controla la difusión a través de las cenizas','No se forman cenizas y controla la transferencia externa'],'Con cenizas y control externo, t = τ·x_B.','Control #6'],
 ['Una briqueta esférica de 7 cm forma en 1 h una capa de cenizas de ~20% del diámetro. Si controla la difusión en las cenizas, ¿tiempo de consumo total?','9,6 h',['5 h','1,25 h','2,0 h'],'Con r_C/R₀ = 0,8: t/τ = 1 − 3·0,8² + 2·0,8³ = 0,104 → τ = 1/0,104.','Control #6'],
 ['Las partículas se consumen en 6 min con 1 cm y en 12 min con 2 cm. ¿Qué mecanismos son compatibles?','Cenizas con control externo, o control de la reacción en la superficie',['Control de la difusión en las cenizas','Sin cenizas con control externo','Solo control de la reacción química'],'Esos dos casos dan τ ∝ R₀; los otros dan τ ∝ R₀² o R₀^1,5.','Control #6'],
 ['Sin cenizas, controla la transferencia externa en flujo turbulento con k_g = E·𝒟/r_C^½. ¿Relación t/τ?','t/τ = 1 − (r_C/R₀)^(3/2)',['t/τ = 1 − (r_C/R₀)^(2/3)','t/τ = 1 − (r_C/R₀)^(1/2)','t/τ = 1 − 3(r_C/R₀)² + 2(r_C/R₀)³'],'Al integrar con k_g ∝ r_C^(−½) aparece el exponente 3/2.','Control #6'],
 ['Partículas esféricas de 14,9 mm quedan con 5,3 mm después de 5 min. ¿Conversión?','0,95',['0,64','0,87','0,36'],'x_B = 1 − (r_C/R₀)³.','Control #6'],
 ['Una partícula de 8 mm se consume en 10 min, y a los 2 min tiene 6,4 mm. ¿Qué controla?','La reacción en la superficie',['Cenizas con control externo','Sin cenizas con control externo','La difusión en las cenizas'],'El radio baja lineal con el tiempo: t/τ = 1 − r_C/R₀ → 10·(1 − 0,8) = 2 min.','Control #6']
];
const PQ_ORTIZ_CIN=[
 ['CO₂ + 4H₂ → CH₄ + 2H₂O con 2 mol de CO₂ y 4 mol de H₂. ¿Reactivo limitante?','H₂',['CO₂','Ninguno: están en proporción','No se puede saber sin la conversión'],'Se compara n_i0/ν_i: CO₂ = 2/1 = 2; H₂ = 4/4 = 1. El menor es el limitante.','Ayudantía N°1'],
 ['¿Cómo se relacionan la extensión ξ y la conversión del limitante?','ξ = n_A0·X_A/(−ν_A)',['ξ = n_A0·X_A·ν_A','ξ = X_A/n_A0','ξ = n_A0·(1 − X_A)'],'Igualando n_A = n_A0 + ν_A·ξ con n_A = n_A0(1 − X_A).','Ayudantía N°1'],
 ['Para 2A + ½B ⇌ C + D con concentraciones en M, K = [C][D]/([A]²[B]^½). ¿Unidades de K?','M^−0,5',['M^0,5','Adimensional','M^−1'],'M·M/(M²·M^0,5) = M^−0,5.','Ayudantía N°1'],
 ['¿Qué supone la hipótesis del pseudo estado estacionario (PSSH)?','Que la concentración de cada intermediario no cambia: d[int]/dt ≈ 0',['Que todos los pasos están en equilibrio','Que la reacción global está en equilibrio','Que los reactivos no se consumen'],'Se plantea velocidad de formación menos consumo del intermediario igual a cero.','Ayudantía N°2'],
 ['2NO ⇌ N₂O₂*; N₂O₂* + H₂ → N₂O* + H₂O; N₂O* + H₂ → N₂ + H₂O. Con PSSH, ¿ley de velocidad?','R = k₁k₂[NO]²[H₂]/(k₋₁ + k₂[H₂])',['R = k₁k₂[NO]²[H₂]/k₋₁','R = k₁[NO]²','R = k₃[N₂O*][H₂]'],'Se despeja [N₂O₂*] del PSSH y se reemplaza en R = R₃ (o en cualquier especie: todas dan lo mismo).','Ayudantía N°2'],
 ['El mismo mecanismo del NO, pero ahora el segundo paso es mucho más lento que el resto (cuasi equilibrio). ¿Ley de velocidad?','R = (k₁k₂/k₋₁)·[NO]²[H₂]',['R = k₁k₂[NO]²[H₂]/(k₋₁ + k₂[H₂])','R = k₁[NO]²[H₂]','R = k₂[NO][H₂]'],'R = R₂ = k₂[N₂O₂*][H₂], con el primer paso en equilibrio: [N₂O₂*] = (k₁/k₋₁)[NO]².','Ayudantía N°2'],
 ['En una reacción catalítica con intermediarios AE y BE, ¿qué ecuación permite eliminar [E] libre?','El balance de sitios: [E₀] = [E] + [AE] + [BE]',['[E] = [E₀]','[AE] = [BE]','La ley de Henry'],'El catalizador total se reparte entre libre y ocupado.','Ayudantía N°3'],
 ['Solución de densidad 1,02 kg/L con fracciones molares 46% A (60 g/mol), 23% B (46 g/mol) y 31% C (18 g/mol). ¿Concentración molar total?','23,3 mol/L',['10,7 mol/L','43,8 mol/L','17,0 mol/L'],'PM de mezcla = 0,46·60 + 0,23·46 + 0,31·18 = 43,8 g/mol; C_T0 = 1020/43,8.','Ayudantía N°4'],
 ['Un batch necesita 3,33 h de reacción y 1 h para llenar, acondicionar, descargar y limpiar. ¿Tiempo de ciclo?','4,33 h',['3,33 h','2,33 h','1 h'],'La ecuación de diseño da el tiempo de reacción; el ciclo suma los tiempos muertos.','Ayudantía N°4'],
 ['Primer orden en un PFR que logra 20,57%. Se conecta en serie otro PFR idéntico. ¿Conversión total?','36,9 %',['41,1 %','20,6 %','30,0 %'],'Con τ iguales: (1 − X₂) = (1 − X₁)² = 0,7943².','Ayudantía N°4'],
 ['Fase gas A → B + C, alimentación con 30% molar de A y el resto inertes. ¿ε_A?','0,3',['1','0,7','−0,3'],'ε_A = (Σν/−ν_A)·y_A0 = (−1 + 1 + 1)·0,3.','Ayudantía N°5'],
 ['Gas a 2,5 atm y 40 °C con 30% molar de A (R = 0,082 atm·L/mol·K). ¿C_A0?','0,0292 mol/L',['0,0973 mol/L','0,234 mol/L','0,0073 mol/L'],'C_A0 = y_A0·P/(RT) = 0,3·2,5/(0,082·313).','Ayudantía N°5'],
 ['Fase gas A + B → C con y_A0 = 0,35. ¿ε_A?','−0,35',['0,35','−1','0,65'],'ε_A = (1 − 1 − 1)·0,35.','Ayudantía N°6'],
 ['En la forma adimensional θ = 1 + β·X_A de un reactor adiabático, si la reacción es endotérmica:','β es negativo y la temperatura baja al avanzar la conversión',['β es positivo','β es cero','La temperatura sube igual que en una exotérmica'],'β = −ΔH_R·C_A0/(ρ·c_P·T₀): con ΔH_R > 0 queda negativo.','Ayudantía N°6'],
 ['Pastillas con densidad aparente 2,1 y densidad bulk 1,05. ¿Factor de huecos del lecho?','0,5',['0,25','2','0,75'],'ε_r = 1 − ρ_B/ρ_A.','Ayudantía N°8'],
 ['Según la ayudantía de reactores heterogéneos, si Bi > 1 y φ > 1:','Hay control difusional externo e interno y se toma η ≈ 1/φ',['Controla la cinética y η = 1','El reactor se comporta como CSTR','Controla la capa límite y η = 0'],'Con φ > 1 la difusión interna limita; con Bi > 1 también la externa pesa.','Ayudantía N°8'],
 ['¿Longitud característica l_C para calcular el módulo de Thiele en una esfera de radio R?','R/3',['R/2','R','2R'],'Placa: L; cilindro: R/2; esfera: R/3.','Ayudantía N°8'],
 ['Si el número de Péclet del lecho es mayor que 1, el reactor se comporta como:','Un PFR',['Un CSTR','Un batch','Un reactor de membrana'],'Pe > 1 indica poca dispersión axial.','Ayudantía N°8']
];
const PQ_MEYER_TG=[
 ['Ciclo de Otto con aire, relación de compresión 8:1 (γ = 1,4). ¿Eficiencia?','56,5 %',['43,5 %','87,5 %','64,8 %'],'η = 1 − 1/r^(γ−1) = 1 − 8^(−0,4).','Guía de ciclos de gas ideal, problema 1'],
 ['El mismo Otto 8:1 parte de 0,95 bar y 17 °C. ¿Temperatura al final de la compresión?','666 K',['535 K','2320 K','1160 K'],'Compresión isentrópica: T₂ = T₁·r^(γ−1) = 290·8^0,4.','Guía de ciclos de gas ideal, problema 1'],
 ['Ciclo Diesel con relación de compresión 18 y razón de corte 2. ¿Eficiencia?','63 %',['68,5 %','56,5 %','50 %'],'η = 1 − (1/r^0,4)·(r_c^1,4 − 1)/[1,4·(r_c − 1)]. El 68,5% sería un Otto con r = 18.','Guía de ciclos de gas ideal, problema 2'],
 ['Brayton: aire entra al compresor a 0,95 bar y 22 °C, razón de presiones 6 y eficiencia del compresor 0,82. ¿Temperatura real de salida?','535 K',['492 K','295 K','620 K'],'T₂s = 295·6^0,2857 = 492 K; T₂ = T₁ + (T₂s − T₁)/η_c.','Guía de ciclos de gas ideal, problema 3'],
 ['Brayton con P₂/P₁ = 4,5 y entrada a 1 bar y 27 °C. ¿Temperatura de salida del compresor isentrópico?','461 K',['300 K','1350 K','405 K'],'T₂ = 300·4,5^0,2857.','Guía de ciclos de gas ideal, problema 9'],
 ['Se quiere comprimir aire 10:1 en dos etapas isentrópicas con enfriamiento intermedio hasta T₁. ¿Presión intermedia (x·P₁) que minimiza el trabajo?','x = √10',['x = 5','x = 10','x = 10^(1/3)'],'El trabajo mínimo se logra con igual razón de compresión en cada etapa.','Guía de ciclos de gas ideal, problema 6'],
 ['Una máquina recibe 12,0×10⁶ BTU/h desde una caldera a 800 K y entrega 3,6×10⁶ BTU/h de trabajo, con el ambiente a 298 K. ¿Calor al ambiente?','8,4×10⁶ BTU/h',['3,6×10⁶ BTU/h','12×10⁶ BTU/h','4,5×10⁶ BTU/h'],'Q_c = Q_h − W.','Problemas de segunda ley, problema 10'],
 ['La misma máquina (η = 30% entre 800 K y 298 K), ¿es reversible?','No: su eficiencia es menor que la de Carnot (62,8%)',['Sí, porque cumple la primera ley','Sí, porque Q_c > W','No se puede saber'],'Carnot: 1 − 298/800 = 0,628.','Problemas de segunda ley, problema 10'],
 ['Un recipiente aislado de 20 L tiene 10 L de aire a 3 bar y 27 °C y 10 L de vacío. Se rompe la membrana. ¿ΔS del universo?','6,92 J/K',['0 J/K','−6,92 J/K','3,46 J/K'],'n = PV/RT = 1,20 mol; ΔS = nR·ln(V₂/V₁) = 1,20·8,314·ln 2. Es irreversible.','Problemas de segunda ley, problema 5']
];
/* Modo prueba en pausa hasta tener todas las pruebas por profesor */
const SHOW_PRUEBAS=false;
const PRUEBAS=[
 {id:'pr-meyer-cin',prof:'Meyer',t:'reac',n:'Prueba Meyer · Cinética',d:'Preguntas de los controles de estudio #1 a #6.',pool:PQ_MEYER_CIN,nq:10,min:20},
 {id:'pr-ortiz-cin',prof:'Ortiz',t:'reac',n:'Prueba Ortiz · Cinética',d:'Basada en las ayudantías N°1 a N°8.',pool:PQ_ORTIZ_CIN,nq:8,min:16},
 {id:'pr-meyer-tg',prof:'Meyer',t:'tg',n:'Prueba Meyer · Termodinámica',d:'Guía de ciclos de gas ideal y problemas de segunda ley, con sus respuestas.',pool:PQ_MEYER_TG,nq:6,min:15}
].map(P=>({...P,prueba:true,boss:true,ids:[],g:[],teach:[],idea:`Simulacro de ${P.nq} preguntas en ${P.min} minutos con material del profesor ${P.prof}. Se aprueba con 4,0 (50% de exigencia).`}));
PRUEBAS.forEach(P=>P.pool.forEach((r,i)=>{r.id=P.id+':'+i}));

/* ================= DESAFÍOS INTEGRADORES =================
   Cada uno cruza 2 o 3 ramos con las mismas ecuaciones que usan sus lecciones. */
const INTEG=[
 {id:'int-cstr',t:'reac',n:'Reactor, calor y control',ramos:['reac','tc','ctrl'],teach:[{h:'Qué vas a encadenar',b:'1) Cinética: dimensionas un CSTR de primer orden. 2) Balance de energía: calculas el calor que libera la reacción y el agua de enfriamiento. 3) Control: ves cómo responde la temperatura del reactor a un escalón, modelada como un sistema de primer orden.'}],
  f:()=>{const k=pick([0.1,0.2,0.3]),v=rnd(5,20,5),X=pick([0.7,0.8,0.9]),C0=pick([1,2]),dH=rnd(50,120,10),tau=X/(k*(1-X)),V=tau*v,Q=v/60*C0*X*dH,dTw=pick([5,10]),mw=Q/(4.18*dTw),K=pick([1.5,2,3]),tp=pick([4,6,8]);
   return {st:`A → B, primer orden, k = ${k} min⁻¹, en un CSTR isotérmico. Se alimentan ${v} L/min con C_A0 = ${C0} mol/L y se quiere X = ${X}. ΔH_r = −${dH} kJ/mol. El calor se retira con agua (cp = 4,18 kJ/kg·K) que se calienta ${dTw} °C. La temperatura del reactor responde a la válvula de agua como G(s) = ${K}/(${tp}s + 1), con t en minutos.`,steps:[
   SN('¿Tiempo espacial del CSTR?',tau,[-Math.log(1-X)/k,X/k,tau*60],'min',1,'CSTR de primer orden: τ = X/[k(1 − X)].'),
   SN('¿Volumen del reactor?',V,[tau/v,-Math.log(1-X)/k*v,V/1000],'L',0,'V = τ·v₀.'),
   SN('¿Calor que hay que retirar?',Q,[Q*60,v*C0*dH,Q/X],'kW',1,'Q̇ = F_A0·X·(−ΔH_r), con F_A0 = v₀·C_A0 pasado a mol/s.'),
   SN('¿Flujo de agua de enfriamiento?',mw,[Q/4.18,mw*dTw,Q/(4.18*dTw)*60],'kg/s',3,'ṁ = Q̇/(cp·ΔT).'),
   SN('Si la válvula da un escalón de +1 unidad, ¿cambio final de la temperatura?',K,[K*0.632,1/K,K*tp],'°C',2,'Valor final = K·Δu.'),
   SN('¿Cuánto tarda en llegar al 63,2% de ese cambio?',tp,[3*tp,tp/2,0.632*tp],'min',1,'Es la constante de tiempo τ_p.')]}}},
 {id:'int-reciclo',t:'bme',n:'Planta con reciclo y costos',ramos:['bme','reac','eco'],teach:[{h:'Qué vas a encadenar',b:'1) Balance de masa con reciclo: alimentación al reactor y reciclo. 2) Reactor: el tamaño depende del flujo que realmente entra. 3) Economía: costo anual de la materia prima y valor actual de ese gasto.'}],
  f:()=>{const F0=rnd(50,150,10),X=pick([0.4,0.5,0.6]),P=pick([1.5,2,3]),h=8000,i=pick([8,10,12])/100,n=pick([5,10]),Fr=F0/X,R=Fr-F0,cost=F0*h*P/1e6*0.06,pa=(1-Math.pow(1+i,-n))/i;
   return {st:`Un reactor convierte ${Math.round(X*100)}% del A que recibe por paso. Un separador ideal saca todo el producto y recicla el A sin reaccionar. Alimentación fresca: ${F0} kmol/h de A, que cuesta US$${P} por kg (M = 60 kg/kmol). La planta opera ${h} h/año. Tasa de descuento: ${Math.round(i*100)}%, horizonte ${n} años.`,steps:[
   SQ('¿Cuál es la conversión global de A?',['100%: el A sin reaccionar vuelve al reactor',`${Math.round(X*100)}%`,`${Math.round(X*X*100)}%`,'Depende del reciclo'],'Con separación ideal, todo A termina reaccionando.'),
   SN('¿Flujo de A que entra al reactor?',Fr,[F0,F0*X,F0*(1+X)],'kmol/h',0,'F_r·X = F₀ → F_r = F₀/X.'),
   SN('¿Flujo de reciclo?',R,[F0*X,Fr,F0*(1-X)],'kmol/h',0,'Reciclo = F_r − F₀.'),
   SQ('Si el reactor fuera más pequeño y bajara la conversión por paso, ¿qué pasa?',['Sube el reciclo y se agrandan bombas, separador e intercambiadores','Baja el reciclo','La conversión global cae a cero','No cambia nada del lazo'],'El lazo maneja F₀/X: menos conversión por paso, más flujo que recircula.'),
   SN('¿Costo anual de materia prima?',cost,[cost/60,F0*h*P/1e6,cost*X],'millones US$/año',2,`kg/año = ${F0} kmol/h·60 kg/kmol·${h} h; por US$${P}/kg.`),
   SN(`¿Valor presente de ese gasto en ${n} años?`,cost*pa,[cost*n,cost/pa,cost*n/(1+i)],'millones US$',1,'VP = A·(P/A), con (P/A) = [1 − (1 + i)⁻ⁿ]/i.')]}}},
 {id:'int-bomba',t:'mf',n:'Bombeo, energía y costo',ramos:['mf','eco'],teach:[{h:'Qué vas a encadenar',b:'1) Mecánica de fluidos: Reynolds, factor de fricción y pérdida de carga. 2) Bernoulli con bomba: altura y potencia. 3) Economía: costo anual de la electricidad.'}],
  f:()=>{const Q=rnd(10,40,5)/1000,D=pick([0.1,0.15]),L=rnd(100,400,50),z=rnd(5,25,5),eta=pick([0.65,0.7,0.75]),f=0.02,pr=pick([0.1,0.12,0.15]),A=Math.PI*D*D/4,v=Q/A,Re=1000*v*D/0.001,hf=f*L/D*v*v/19.62,H=z+hf,W=1000*9.81*Q*H/eta/1000,E=W*8000;
   return {st:`Se bombean ${Q*1000} L/s de agua (ρ = 1000 kg/m³, μ = 0,001 Pa·s) por ${L} m de tubería de ${D*100} cm de diámetro hasta un estanque ${z} m más alto. Ambos estanques abiertos. Usa f = 0,02 (Darcy) y desprecia pérdidas menores. Bomba con ${Math.round(eta*100)}% de eficiencia, 8000 h/año, electricidad a US$${pr}/kWh.`,steps:[
   SN('¿Velocidad en la tubería?',v,[Q/D,Q/(D*D),v*4],'m/s',2,'v = Q/(πD²/4).'),
   SQ(`Re ≈ ${nf(Re,0)}. ¿Qué régimen es?`,['Turbulento','Laminar','De transición','No se puede saber'],'Sobre ~4000 el flujo en tubería es turbulento.'),
   SN('¿Pérdida por fricción?',hf,[f*L*v*v/19.62,f*L/D*v/19.62,hf*9.81],'m',2,'h_f = f·(L/D)·v²/(2g).'),
   SN('¿Altura que debe entregar la bomba?',H,[z,hf,z-hf],'m',1,'Bernoulli entre superficies abiertas: H = Δz + h_f (velocidades y presiones se cancelan).'),
   SN('¿Potencia eléctrica?',W,[W*eta,1000*9.81*Q*z/eta/1000,W*1000],'kW',2,'P = ρ·g·Q·H/η.'),
   SN('¿Costo anual de electricidad?',E*pr,[E,W*pr*8760,E*pr/1000],'US$/año',0,'Energía = P·horas; costo = energía·precio.')]}}},
 {id:'int-cobre',t:'elec',n:'Electroobtención y su costo',ramos:['elec','eco','bme'],teach:[{h:'Qué vas a encadenar',b:'1) Electroquímica: leyes de Faraday con eficiencia de corriente. 2) Energía específica a partir del voltaje de celda. 3) Balance: cobre que entra y sale del electrolito. 4) Economía: costo eléctrico por tonelada.'}],
  f:()=>{const I=rnd(20,40,5)*1000,ef=pick([0.85,0.9,0.92]),Vc=pick([1.9,2,2.1]),pr=pick([0.08,0.1,0.12]),Qe=rnd(50,150,10),c1=pick([45,50]),mh=I*3600*ef*63.55/(2*96485)/1000,sec=Vc*2*96485/(63.55*ef)/3600,dc=mh*1000/(Qe*1000)*1000;
   return {st:`Una nave de electroobtención trabaja con ${I/1000} kA por circuito, eficiencia de corriente ${Math.round(ef*100)}% y voltaje de celda ${nf(Vc,1)} V (Cu²⁺ + 2e⁻ → Cu; M = 63,55 g/mol; F = 96485 C/mol). Al circuito entran ${Qe} m³/h de electrolito con ${c1} g/L de Cu. Electricidad a US$${pr}/kWh.`,steps:[
   SN('¿Cobre depositado por hora?',mh,[mh/ef,mh*2,I*3600*63.55/96485/1000],'kg/h',1,'m = I·t·η·M/(n·F).'),
   SN('¿Energía específica?',sec,[sec*ef,Vc*96485/(63.55*3600),sec*1000],'kWh/kg',3,'E = V·n·F/(M·η), pasado de J/g a kWh/kg.'),
   SN('¿Costo eléctrico por tonelada de cobre?',sec*1000*pr,[sec*pr,sec*1000,sec*1000*pr*ef],'US$/t',0,'kWh/t por precio.'),
   SN('¿Cuánto baja la concentración de Cu en el electrolito al pasar?',dc,[c1-dc,dc*1000,c1],'g/L',2,'Balance de Cu: lo que se deposita sale del electrolito. Δc = ṁ/Q.'),
   SQ('Si baja la eficiencia de corriente, ¿qué pasa con el costo por tonelada?',['Sube: se gasta más carga por cada kg de cobre','Baja','No cambia, depende solo del voltaje','Se anula'],'La energía específica es inversamente proporcional a η.')]}}},
 {id:'int-gases',t:'amb',n:'Combustión, emisión y lavado de gases',ramos:['bme','amb','tm'],teach:[{h:'Qué vas a encadenar',b:'1) Balance con reacción: SO₂ que se forma al quemar un combustible con azufre. 2) Ambiental: concentración en mg/m³ y cumplimiento de norma. 3) Transferencia de masa: absorción del SO₂ en agua con la ley de Henry.'}],
  f:()=>{const m=rnd(100,500,50),S=pick([1,2,3]),Q=rnd(5,15,1)*1000,SO2=m*S/100/32*64,C=SO2*1e6/Q,lim=Math.max(50,Math.floor(C*pick([0.1,0.2,0.3])/50)*50),eff=Math.max(0,1-lim/C),H=pick([30,40]),y=pick([0.001,0.002]),x=y/H;
   return {st:`Se queman ${m} kg/h de un combustible con ${S}% de azufre en peso; todo el S pasa a SO₂ (S = 32, SO₂ = 64 g/mol). Los gases salen con ${Q} m³/h (25 °C y 1 atm). La norma es ${lim} mg/m³. Se evalúa lavarlos con agua a 1 atm, con H = ${H} atm para el SO₂.`,steps:[
   SN('¿SO₂ generado?',SO2,[m*S/100,SO2/2,m*S*64/32],'kg/h',2,'kg S/h·(64/32).'),
   SN('¿Concentración en los gases?',C,[C/1000,SO2/Q,C*24.45/64],'mg/m³',0,'C = ṁ/Q, pasando kg a mg.'),
   SQ('¿Cumple la norma sin tratamiento?',C<=lim?['Sí','No','Solo de noche','No se puede saber']:['No: hay que abatir SO₂','Sí','Sí, si se diluye con aire','No se puede saber'],'Se compara con el límite en las mismas condiciones de referencia.'),
   SN('¿Eficiencia mínima de abatimiento?',eff*100,[lim/C*100,(1-eff)*50,100],'%',1,'η = 1 − C_norma/C_entrada (0 si ya cumple).'),
   SN(`Con y_SO₂ = ${y} en el gas, ¿fracción molar de SO₂ en el agua en equilibrio?`,x,[y*H,y,x*1000],'',6,'Henry: p = H·x, con p = y·P y P = 1 atm.')]}}},
 {id:'int-adiab',t:'tc',n:'Precalentar y reaccionar',ramos:['tc','rq2','tg'],teach:[{h:'Qué vas a encadenar',b:'1) Transferencia de calor: un intercambiador en contracorriente precalienta la alimentación. 2) Balance de energía: calor y vapor necesarios. 3) Reactores no isotérmicos: aumento adiabático de temperatura y límite del catalizador.'}],
  f:()=>{const m=rnd(1,3,0.5),cp=pick([2,2.5,3]),T1=rnd(20,40,10),T2=T1+rnd(100,200,20),Ts=T2+rnd(30,60,10),U=pick([400,600]),dH=rnd(40,80,10),cpm=pick([100,150]),X=pick([0.6,0.8]),Q=m*cp*(T2-T1),dt1=Ts-T2,dt2=Ts-T1,lm=(dt2-dt1)/Math.log(dt2/dt1),dTad=dH*1000/cpm;
   return {st:`Se calientan ${nf(m,1)} kg/s de alimentación (cp = ${nf(cp,1)} kJ/kg·K) de ${T1} a ${T2} °C con vapor que condensa a ${Ts} °C (λ = 2000 kJ/kg). U = ${U} W/m²·K. Luego entra a un reactor adiabático con A → B, ΔH_r = −${dH} kJ/mol y Σθ·cp = ${cpm} J/mol·K por mol de A.`,steps:[
   SN('¿Calor de precalentamiento?',Q,[m*(T2-T1),m*cp*T2,Q*1000],'kW',0,'Q = ṁ·cp·ΔT.'),
   SN('¿ΔT media logarítmica?',lm,[(dt1+dt2)/2,dt2-dt1,Ts-T1],'°C',1,'Con vapor que condensa a T constante: ΔT₁ = T_s − T_sal, ΔT₂ = T_s − T_ent.'),
   SN('¿Área del intercambiador?',Q*1000/(U*lm),[Q/(U*lm),Q*1000/(U*(dt1+dt2)/2),Q*1000/U],'m²',2,'A = Q/(U·ΔT_ml).'),
   SN('¿Vapor necesario?',Q/2000,[Q/4.18,2000/Q,Q/2000*3600],'kg/s',3,'ṁ_v = Q/λ.'),
   SN(`¿Temperatura de salida del reactor con X = ${X}?`,T2+dTad*X,[T2+dTad,T2+dH*X,T1+dTad*X],'°C',0,'T = T₀ + (−ΔH_r)·X/Σθcp. Un ΔT en K es igual en °C.'),
   SQ('Si el catalizador no tolera esa temperatura, ¿qué haces primero?',['Dividir el reactor en etapas con enfriamiento intermedio','Precalentar más la alimentación','Subir la conversión por etapa','Eliminar el intercambiador'],'Es la solución típica para reacciones exotérmicas adiabáticas con límite de temperatura.')]}}}
].map(I=>({...I,integ:true,g:[],idea:'Un problema real casi nunca es de un solo ramo: el resultado de un cálculo es el dato del siguiente. '+I.ramos.map(t=>TOP[t]?TOP[t].n:t).join(', ')+'.'}));

/* ================= REPASO ESPACIADO ================= */
const SPACE=[1,3,7];
const dayStart=o=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+o);return d.getTime()};
const isDue=e=>!e.due||e.due<=Date.now();
const daysTo=e=>Math.max(0,Math.round(((e.due||0)-dayStart(0))/864e5));

function PTimer({end,onEnd}){
  const [now,setNow]=useState(Date.now());
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return ()=>clearInterval(t)},[]);
  const left=Math.max(0,end-now), over=left<=0;
  useEffect(()=>{if(over)onEnd()},[over]);
  const m=Math.floor(left/60000),s=Math.floor(left/1000)%60;
  return <span className="ptimer" style={{color:left<60000?'var(--bad)':'var(--ink)'}} aria-label="Tiempo restante">{m}:{String(s).padStart(2,'0')}</span>;
}
