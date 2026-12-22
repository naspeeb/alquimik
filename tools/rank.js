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
