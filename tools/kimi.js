/* ---- niveles: curva creciente hasta el nivel 100 ---- */
const LVMAX=100, XPA=19.2, XPP=1.6;
const xpAt=L=>L<=1?0:Math.round(XPA*Math.pow(L-1,XPP));
const lvlOf=xp=>{let L=1;while(L<LVMAX&&xp>=xpAt(L+1))L++;return L};
const lvlFrac=xp=>{const L=lvlOf(xp);return L>=LVMAX?1:(xp-xpAt(L))/(xpAt(L+1)-xpAt(L))};

/* ---- Kimi disfrazado de los profes (niveles 96 a 100) ---- */
const HAIR_TOP='M27 60C28 45 42 36 60 36C78 36 92 45 93 60C86 52 74 49 60 50C46 49 34 52 27 60Z';
const blazer=(id,bz,sh,o={})=>(<g clipPath={`url(#${id}c)`}>
  <rect x="0" y="98" width="120" height="40" fill={sh}/>
  {o.plaid&&<g stroke="#f2f2f2" strokeWidth="1.1" opacity=".85"><path d="M40 102H80M40 107H80M40 112H80M40 117H80"/><path d="M49 98V124M54 98V124M60 98V124M66 98V124M71 98V124"/></g>}
  {o.stripe&&<g stroke="#7ea6d8" strokeWidth=".8" opacity=".8"><path d="M54 99V122M58 99V122M62 99V122M66 99V122"/></g>}
  <path d="M0 98H45L60 126L75 98H120V140H0Z" fill={bz}/>
  <path d="M45 98L55 98L58 109Z M75 98L65 98L62 109Z" fill={sh} stroke="#0004" strokeWidth=".9"/>
  <path d="M40 98L52 112M80 98L68 112" stroke="#fff3" strokeWidth="1.6" fill="none"/>
  {o.pin&&<circle cx="40" cy="108" r="2.6" fill="#e8b94a" stroke="#9a6d12" strokeWidth=".9"/>}
</g>);
const glasses=(c,rect)=>(<g fill="none" stroke={c} strokeWidth="2.6" strokeLinejoin="round">
  <rect x="38.5" y={rect?72:71} width="19" height={rect?15:17} rx={rect?2.5:6}/><rect x="62.5" y={rect?72:71} width="19" height={rect?15:17} rx={rect?2.5:6}/>
  <path d="M57.5 78Q60 76 62.5 78M38.5 77L31 75M81.5 77L89 75"/></g>);
const beard=(c,grey,big)=>(<g>
  <path d={big?'M32 82C32 100 44 112 60 112C76 112 88 100 88 82C84 94 76 97 70 96C64 99 56 99 50 96C44 97 36 94 32 82Z':'M36 86C38 101 47 107 60 107C73 107 82 101 84 86C79 95 73 97 68 96C63 99 57 99 52 96C47 97 41 95 36 86Z'} fill={c}/>
  {grey&&<path d={big?'M54 104Q60 111 66 104':'M55 101Q60 106 65 101'} stroke={grey} strokeWidth="2.2" fill="none" strokeLinecap="round"/>}
  <path d="M49 89Q55 84 60 87Q65 84 71 89Q65 88 60 90Q55 88 49 89Z" fill={c}/></g>);
const COS={
  /* Carlos Carlesi: pelo corto oscuro, barba de pocos días, chaqueta azul marino, camisa celeste a rayas, piocha */
  carlesi:{u:id=><>{blazer(id,'#1f3561','#dde9f8',{stripe:1,pin:1})}<g clipPath={`url(#${id}c)`}><path d={HAIR_TOP} fill="#2b2522"/><path d="M30 57L35 51L38 55L43 49L47 54L52 48L56 53L60 47L64 53L68 48L73 54L77 49L82 55L85 51L90 57C86 51 75 47 60 47C45 47 34 51 30 57Z" fill="#2b2522"/></g>
    <path d="M36 86C38 101 47 107 60 107C73 107 82 101 84 86C79 95 73 97 68 96C63 99 57 99 52 96C47 97 41 95 36 86Z" fill="#3a2f2a" opacity=".2"/></>,o:()=>null},
  /* Ernesto Pino: pelo negro peinado hacia atrás, chaqueta negra, camisa turquesa, piocha */
  pino:{u:id=><>{blazer(id,'#25272d','#86e3e8',{pin:1})}<g clipPath={`url(#${id}c)`}><path d="M27 61C28 43 42 33 60 33C78 33 92 43 93 61C86 51 76 48 60 48C44 48 34 51 27 61Z" fill="#1b1716"/><path d="M40 42Q60 34 80 42M44 46Q60 39 76 46" stroke="#4a4440" strokeWidth="1.4" fill="none"/></g></>,o:()=>null},
  /* Samuel Carrasco: calvo, lentes oscuros, barba con canas, polerón negro con cordones */
  carrasco:{u:id=><><g clipPath={`url(#${id}c)`}><rect x="0" y="99" width="120" height="40" fill="#1d1f24"/><path d="M48 99Q60 106 72 99" fill="none" stroke="#33363d" strokeWidth="3"/><circle cx="60" cy="108" r="1.6" fill="#7a6a58"/><circle cx="60" cy="114" r="1.6" fill="#7a6a58"/><path d="M45 100L43 124M75 100L77 124" stroke="#d9d9d9" strokeWidth="1.6" strokeLinecap="round"/></g>
    <ellipse cx="60" cy="47" rx="14" ry="4" fill="#fff" opacity=".35"/>{beard('#2e2724','#b9b4ae',false)}</>,o:()=>glasses('#2d3340',false)},
  /* Rodrigo Ortiz: pelo corto peinado hacia atrás, barba negra tupida, chaqueta burdeo, camisa azul marino */
  ortiz:{u:id=><>{blazer(id,'#7a2335','#26304d')}<g clipPath={`url(#${id}c)`}><path d="M27 61C28 43 42 33 60 33C78 33 92 43 93 61C86 51 76 48 60 48C44 48 34 51 27 61Z" fill="#1d1715"/><path d="M42 41Q60 35 78 41M46 45Q60 40 74 45" stroke="#4a403b" strokeWidth="1.3" fill="none"/></g>{beard('#1d1715','#8d8680',true)}</>,o:()=>null},
  /* Javier Silva: entradas, lentes negros rectangulares, chaqueta negra, camisa escocesa blanco y negro */
  silva:{u:id=><>{blazer(id,'#26272b','#1b1b1d',{plaid:1})}<g clipPath={`url(#${id}c)`}><path d="M24 82C23 72 25 65 29 61C30 68 31 75 32 81Z M96 82C97 72 95 65 91 61C90 68 89 75 88 81Z" fill="#4a423d"/></g></>,o:()=>glasses('#111',true)},
};
