/* ==== Ranking en línea (Supabase, solo funciones RPC) ==== */
const RK_URL='https://oxybjssfuleqvyrpykfj.supabase.co',RK_KEY='sb_publishable_VjJmhd08-e7vW8_2DWjceg_7iqdu6oA';
const RK_ON=!!(RK_URL&&RK_KEY);
const RKK='alquimik.rank',FRK='alquimik.friends',WKK='alquimik.week';
const rkLoad=()=>{try{const o=JSON.parse(localStorage.getItem(RKK)||'null');if(o&&o.dev&&o.code)return o}catch(e){}
  const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';const rand=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>a[b%a.length]).join('');
  const o={dev:rand(24),code:rand(6),on:false};try{localStorage.setItem(RKK,JSON.stringify(o))}catch(e){}return o};
const rkSave=o=>{try{localStorage.setItem(RKK,JSON.stringify(o))}catch(e){}};
const frLoad=()=>{try{return JSON.parse(localStorage.getItem(FRK)||'[]')}catch(e){return []}};
const frSave=a=>{try{localStorage.setItem(FRK,JSON.stringify(a))}catch(e){}};
const weekId=(d=new Date())=>{const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);const y=t.getUTCFullYear();return y+'-W'+String(Math.ceil(((t-Date.UTC(y,0,1))/864e5+1)/7)).padStart(2,'0')};
const weekXp=xp=>{let o;try{o=JSON.parse(localStorage.getItem(WKK)||'null')}catch(e){}const w=weekId();if(!o||o.w!==w){o={w,base:xp};try{localStorage.setItem(WKK,JSON.stringify(o))}catch(e){}}return {w,x:Math.max(0,xp-o.base)}};
const rkRpc=async(fn,body)=>{const r=await fetch(RK_URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:{'Content-Type':'application/json',apikey:RK_KEY,Authorization:'Bearer '+RK_KEY},body:JSON.stringify(body)});if(!r.ok)throw new Error('rk '+r.status);const t=await r.text();return t?JSON.parse(t):null};
const rkSubmit=(rk,name,xp,lvl,passed,dom)=>{if(!RK_ON||!rk.on||!name)return Promise.resolve();const w=weekXp(xp);return rkRpc('submit_score',{p_device:rk.dev,p_code:rk.code,p_name:name,p_xp:xp,p_lvl:lvl,p_passed:passed,p_dom:dom,p_week:w.w,p_week_xp:w.x}).catch(()=>{})};
const rkBoard=(codes,week)=>rkRpc('leaderboard',{p_codes:codes||null,p_week:week||null,p_limit:50});
/* ---- Duelo en vivo: Supabase Realtime (broadcast) sobre websocket ---- */
const duelCode=()=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';return Array.from(crypto.getRandomValues(new Uint8Array(5)),b=>a[b%a.length]).join('')};
const duelLink=c=>location.origin+location.pathname+'#duelo='+c;
const duelRead=()=>{const m=location.hash.match(/#duelo=([A-Z0-9]{5})/i);return m?m[1].toUpperCase():null};
function duelConnect(room,onMsg,onState){
  const url=RK_URL.replace(/^http/,'ws')+'/realtime/v1/websocket?apikey='+encodeURIComponent(RK_KEY)+'&vsn=1.0.0';
  const topic='realtime:alq-duelo-'+room;let ref=1,ws,hb,closed=false,joined=false;const q=[];
  const raw=(o)=>{try{ws.send(JSON.stringify(o))}catch(e){}};
  const open=()=>{ws=new WebSocket(url);onState&&onState('conectando');
    ws.onopen=()=>{raw({topic,event:'phx_join',payload:{config:{broadcast:{self:false,ack:false},presence:{key:''},private:false},access_token:RK_KEY},ref:String(ref++),join_ref:'1'});
      hb=setInterval(()=>raw({topic:'phoenix',event:'heartbeat',payload:{},ref:String(ref++)}),25000)};
    ws.onmessage=ev=>{let m;try{m=JSON.parse(ev.data)}catch(e){return}
      if(m.event==='phx_reply'&&m.topic===topic&&!joined){if(m.payload&&m.payload.status==='ok'){joined=true;onState&&onState('ok');while(q.length)raw(q.shift())}else onState&&onState('error')}
      else if(m.event==='broadcast'&&m.payload)onMsg(m.payload.event,m.payload.payload||{})};
    ws.onclose=()=>{clearInterval(hb);joined=false;if(!closed){onState&&onState('reconectando');setTimeout(()=>{if(!closed)open()},1500)}};
    ws.onerror=()=>{}};
  open();
  return {send:(event,payload)=>{const o={topic,event:'broadcast',payload:{type:'broadcast',event,payload},ref:String(ref++)};if(joined)raw(o);else q.push(o)},close:()=>{closed=true;clearInterval(hb);try{ws.close()}catch(e){}}};
}
function QR({text,size=200}){const q=qrcode(0,'M');q.addData(text);q.make();const n=q.getModuleCount();let d='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c+2} ${r+2}h1v1h-1z`;
  return <svg viewBox={`0 0 ${n+4} ${n+4}`} width={size} height={size} role="img" aria-label="Código QR" className="qrsvg" shapeRendering="crispEdges"><rect width={n+4} height={n+4} fill="#fff"/><path d={d} fill="#111"/></svg>}
const VSI=<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l9 9M4 4v4M4 4h4M20 4l-9 9M20 4v4M20 4h-4"/><path d="M8 16l-4 4M16 16l4 4M6 14l4 4M18 14l-4 4"/></svg>;
