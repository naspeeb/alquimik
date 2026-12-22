# Reemplazos exactos de notación para alinear con el material de cada ramo
NOTA=[
("<button className=\"btn ghost\" onClick={()=>{setFallos([]);setToast('Lista de fallos vacía');setMenu(null)}}>Vaciar lista de fallos</button>","<BackupBox toast={setToast}/>\n        <button className=\"btn ghost\" onClick={()=>{setFallos([]);setToast('Lista de fallos vacía');setMenu(null)}}>Vaciar lista de fallos</button>"),
("return i===0||passed(u.ls[i-1].id)}","return i===0||passed(L.id)||passed(u.ls[i-1].id)}"),
# --- Termodinámica de Procesos: Q + W_E = ΔH + ΔEC + ΔEP; T_H/T_L; Q_H/Q_L; h_f y w_E
("f:'ΔH + ΔEC + ΔEP = Q + W_s'","f:'Q + W_E = ΔH + ΔEC + ΔEP'"),
("f:'W_s = ṁ·(h₂ − h₁)'","f:'W_E = ṁ·(h₂ − h₁)'"),
("f:'ΔP/ρ + Δv²/2 + g·Δz + F = W_s/ṁ'","f:'ΔP/ρ + Δv²/2 + g·Δz + h_f = w_E'"),
("(W_s/η_c) y el de la turbina baja (W_s·η_t)","(W_E,s/η_c) y el de la turbina baja (W_E,s·η_t)"),
("(W_s/0,82)","(W_E,s/0,82)"),
("'W_s = ṁ·(h₂ − h₁): en la turbina h baja y el trabajo sale (negativo con la convención de los apuntes).'","'W_E = ṁ·(h₂ − h₁): en la turbina h baja, así que W_E < 0: con la convención Q + W, el trabajo que entrega el sistema es negativo.'"),
("T_C/T_H","T_L/T_H"),("T_H no supera a T_C","T_H no supera a T_L"),
("'Foco caliente T_c'","'Foco caliente T_H'"),("'Foco frío T_f'","'Foco frío T_L'"),
("{Tx(168,58,'Q_c',CL.hot,'start')}","{Tx(168,58,'Q_H',CL.hot,'start')}"),("{Tx(168,134,'Q_f',CL.cold,'start')}","{Tx(168,134,'Q_L',CL.cold,'start')}"),
("'η ≤ 1 − T_f/T_c'","'η ≤ 1 − T_L/T_H'"),("'η = 1 − T_f/T_c.'","'η = 1 − T_L/T_H.'"),("'W = η·Q_c.'","'W = η·Q_H.'"),
("'Q_f = Q_c − W. También: Q_f/Q_c = T_f/T_c.'","'Q_L = Q_H − W. También: Q_L/Q_H = T_L/T_H.'"),
("'Q_c = Q_h − W.'","'Q_L = Q_H − W.'"),("'Sí, porque Q_c > W'","'Sí, porque Q_L > W'"),
("'COP = Q_frío/W. Se mueve","'COP = Q_L/W. Se mueve"),("f:'COP = Q_frío / W'","f:'COP = Q_L/W'"),
# --- Mecánica de Fluidos: (NPSH)d / (NPSH)r, h_L,menor, h_A, P_A = h_A·γ·Q, e_M
("NPSH_A","NPSH_d"),("NPSH_R","NPSH_r"),("NPSH_D","NPSH_d"),
("h_acc = K·v²/(2g)","h_L,menor = K·v²/(2g)"),
("f:'P_eje = ρ·g·Q·H / η',tr:'Olvidar dividir por la eficiencia.'","f:'P_A = h_A·γ·Q    P_I = P_A/e_M',tr:'Olvidar dividir por la eficiencia e_M.'"),
("'P_eje = ρgQH/η con Q en m³/s (÷ 3600).'","'P_I = γ·Q·h_A/e_M con Q en m³/s (÷ 3600).'"),
("'P_eje = ρgQH/η'","'P_I = γ·Q·h_A/e_M'"),
("f:'h_b = ΔP/ρg + ΔV²/2g + Δz + h_L'","f:'h_A = ΔP/γ + Δv²/2g + Δz + h_L'"),
("h_b = Δz + Δv²/2g + ΔP/ρg + h_f","h_A = Δz + Δv²/2g + ΔP/γ + h_L"),
("b:'La potencia que recibe el fluido es ρ·g·Q·H. El motor debe entregar más, según la eficiencia de la bomba.',f:'P_eje = ρ·g·Q·H/η'","b:'La potencia que la bomba entrega al fluido es P_A = h_A·γ·Q, con h_A la carga de la bomba y γ = ρ·g el peso específico. El motor debe entregar más: P_I = P_A/e_M, con e_M la eficiencia mecánica de la bomba.',f:'P_A = h_A·γ·Q    e_M = P_A/P_I'"),
("'P_eje = P_hidráulica/η.'","'P_I = P_A/e_M: la potencia de entrada es la que recibe el fluido dividida por la eficiencia.'"),
("h_bomba = ΔP/(ρg) + ΔV²/(2g) + Δz + h_L","h_A = ΔP/γ + Δv²/(2g) + Δz + h_L"),
("entre estanques abiertos quedan Δz y h_f.'","entre estanques abiertos quedan Δz y h_L.'"),
("'ρ · g · Q · h_b',['Q / h_b'","'γ · Q · h_A',['Q / h_A'"),
# --- Transferencia de Calor: ΔT_ML y Q para flujo de calor
("ΔTml","ΔT_ML"),("ΔT_ml","ΔT_ML"),
("f:'F·x_F = L·x_L   q = U·A·ΔT'","f:'F·x_F = L·x_L   Q = U·A·ΔT'"),
# --- Físico-Química: P_v(T) es la presión de vapor; la del gas es presión parcial
("f:'saturado: p_v = P_sat(T)'","f:'saturado: p_parcial = P_v(T)'"),
("f:'HR = p_v / P_sat(T)'","f:'HR = p_parcial/P_v(T) · 100'"),
("compara la presión parcial del vapor con su presión de vapor. El termómetro","compara la presión parcial del vapor de agua (p_parcial) con su presión de vapor P_v(T) a la temperatura del aire. El termómetro"),
("f:'y_i·P = x_i·P_i^sat'","f:'y_i·P = x_i·P_v,i(T)'"),
("f:'K_i = y_i/x_i = P_i^sat/P'","f:'K_i = y_i/x_i = P_v,i(T)/P'"),
("f:'P = x_solvente·P_sat'","f:'P = x_solvente·P_v(T)'"),
# --- Cinética y Reactores: velocidad de la reacción i = R_i; extensión ε
("b:'Es la variación de la extensión por unidad de tiempo y de volumen. En reacciones catalizadas se expresa por masa o volumen de catalizador. La velocidad de un compuesto j es la suma de lo que aporta cada reacción.',f:'ℜ = (1/V)·dε/dt ;  rⱼ = Σνᵢⱼ·ℜᵢ'","b:'La velocidad de la reacción i, Rᵢ, es la variación de su extensión εᵢ por unidad de tiempo y de volumen. En reacciones catalizadas se expresa por masa o volumen de catalizador. La velocidad del compuesto j, rⱼ, es la suma de lo que aporta cada reacción, con νᵢⱼ su coeficiente estequiométrico en la reacción i (negativo si se consume).',f:'Rᵢ = (1/V)·dεᵢ/dt ;  rⱼ = Σᵢ νᵢⱼ·Rᵢ'"),
("Q̇ = n₀cP·dT/dt + ΔHr·V·ℜ","Q̇ = n₀cP·dT/dt + ΔHr·V·R"),
("Con extensión de reacción es lo mismo: ξ = n_A0·X/(−ν_A). Con varias reacciones se suma un ξ por reacción.',f:'n_j = n_j0 + (ν_j/−ν_A)·n_A0·X ;  n_j = n_j0 + Σᵢ ν_ij·ξᵢ'","Con extensión de reacción es lo mismo: ε = n_A0·X/(−ν_A). Con varias reacciones se suma un εᵢ por reacción.',f:'n_j = n_j0 + (ν_j/−ν_A)·n_A0·X ;  n_j = n_j0 + Σᵢ ν_ij·εᵢ'"),
# --- Transferencia de Masa: Rayleigh con L₁ (inicial) y L₂ (final), y* en equilibrio
("La ecuación de Rayleigh relaciona lo que queda en el hervidor con la composición.',f:'ln(L₀/L) = ∫ dx/(y − x)'","La ecuación de Rayleigh relaciona lo que queda en el hervidor con la composición: L₁ y x₁ son los moles y la fracción del volátil al inicio, L₂ y x₂ al final, e y* la fracción en el vapor en equilibrio con x.',f:'ln(L₁/L₂) = ∫ₓ₂ˣ¹ dx/(y* − x)'"),
# --- Ingeniería Económica: D = (B − VS)/n, VAN con F_j e I₀, inflación T_f
("la inversión depreciable dividida en los años de vida útil.',f:'D = (I − VR) / n'","el valor del bien B menos su valor de salvamento VS, dividido en los n años de vida útil.',f:'D = (B − VS)/n'"),
("incluida la inversión con signo negativo. Si el VAN es positivo, el proyecto rinde más que la TMAR y crea valor.',f:'VAN = −I + Σ F_k / (1 + i)ᵏ'","incluida la inversión inicial I₀ con signo negativo. F_j es el flujo del año j e i la TMAR. Si el VAN es positivo, el proyecto rinde más que la TMAR y crea valor.',f:'VAN = −I₀ + Σ F_j/(1 + i)ʲ'"),
("Mezclar ambas cosas es un error clásico.',f:'(1 + i) = (1 + i_real)·(1 + f)'","Mezclar ambas cosas es un error clásico. Con i la tasa real y T_f la tasa de inflación, la tasa nominal i_n cumple la relación de Fisher.',f:'1 + i_n = (1 + i)·(1 + T_f)'"),
("Relación de Fisher: (1 + i_nom) = (1 + i_real)(1 + f).',f:'1 + i_n = (1 + i_r)(1 + f)'","Relación de Fisher, con i la tasa real y T_f la inflación: (1 + i_n) = (1 + i)(1 + T_f).',f:'1 + i_n = (1 + i)·(1 + T_f)'"),
("b:'VAN = Σ FCN_t/(1 + i)^t con la tasa mínima atractiva.","b:'VAN = Σ FCN_j/(1 + i)ʲ − I₀, con FCN_j el flujo de caja neto del año j e i la tasa mínima atractiva (TMAR)."),
("f:'VAN = −I₀ + Σ FCN/(1 + i)^t'","f:'VAN = −I₀ + Σ FCN_j/(1 + i)ʲ'"),
# --- Ingeniería Ambiental: emisión E y velocidad del viento u
("La concentración baja con la velocidad del viento y con la altura efectiva.',f:'C ∝ Q/(u·σy·σz)'","La concentración sube con la tasa de emisión E (g/s) y baja con la velocidad del viento u y con la altura efectiva H.',f:'C ∝ E/(2π·u·σy·σz)'"),
  ["b:'Signo + para celdas electrolíticas (hay que aplicar más) y − para galvánicas (se obtiene menos). La potencia es corriente por voltaje.',f:'ΔV = E ± Σ|η| ± I·R ± ΔVt ;  W = I·ΔV'","b:'ΔV es el voltaje real de la celda y ΔE el potencial termodinámico (E cátodo − E ánodo). Ση suma los sobrepotenciales de los electrodos, I·R es la caída óhmica en el electrolito y ΔV_t el aumento del voltaje con el tiempo por cambios en la superficie del electrodo. Signo + para celdas electrolíticas (hay que aplicar más) y − para galvánicas (se obtiene menos). El costo de producción es la potencia W = I·ΔV: la producción fija I, así que la ingeniería apunta a bajar ΔV.',f:'ΔV = ΔE ± Ση ± I·R ± ΔV_t ;  W = I·ΔV'"],
  ["f:'Y = P_v·M_v / ((P − P_v)·M_g)'","f:'Y = P_v·PM_v / ((P − P_v)·PM_G) = P^s·γ·PM_v / ((P − P^s·γ)·PM_G)'"],
  ["f:'HR = P_v / P_sat(T)',d:'psy'","f:'γ = P_v / P^s(T)',d:'psy'"],
  ["entre 30 y 180 °F el material usa Cp","entre 30 y 180 °F se usa Cp"],
  ["f:'(Y_s − Y₁)·Δh_v = (Cp_g + Cp_v·Y₁)·(t₁ − t_s)'","f:'T^s = T₁ − (Y^s − Y₁)·Δh_v^s/(Cp_G + Cp_v·Y₁)'"],
  ["{h:'Bulbo húmedo',b:'Es la temperatura de una pequeña cantidad de agua que se evapora en un flujo de aire, cuando el calor que recibe por convección iguala al que gasta en evaporar. Para aire-agua coincide con la temperatura de saturación adiabática.'}","{h:'Bulbo húmedo',b:'Es la temperatura de una pequeña cantidad de agua que se evapora en un flujo de aire, cuando el calor que recibe por convección, h_c·A·(T − T_bh), iguala al que gasta en evaporar, K_Y·A·(Y^bh − Y)·Δh_v^bh. K_Y es el coeficiente de transferencia de masa y Y^bh la humedad saturada a T_bh. Para aire-agua coincide con la temperatura de saturación adiabática.',f:'T_bh = T − (Y^bh − Y)·K_Y·Δh_v^bh/h_c'}"],
]
def apply(jsx,log):
    for a,b in NOTA:
        n=jsx.count(a)
        if n==0: log.append('NOTA sin match: '+a[:60])
        jsx=jsx.replace(a,b)
    return jsx
