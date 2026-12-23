/* ---- respaldo del progreso: archivo manual y copia en la nube con código privado ---- */
const BK_CODEK='alquimik.bkcode',BK_LASTK='alquimik.bklast',GA_K='alquimik.gauth';
const bkKeys=()=>{const a=[];for(let i=0;i<localStorage.length;i++)a.push(localStorage.key(i));return a}
const bkKeysOK=()=>bkKeys().filter(k=>(k.startsWith('troncaliq')||k.startsWith('alquimik.'))&&k!==BK_CODEK&&k!==BK_LASTK&&k!==GA_K&&k!=='alquimik.admin'&&k!=='alquimik.duelo');
const bkSnap=()=>{const d={};bkKeysOK().forEach(k=>{d[k]=localStorage.getItem(k)});return {app:'alquimik',v:1,at:new Date().toISOString(),ver:(typeof APP_VER!=='undefined'?APP_VER:''),data:d}};
const bkValid=o=>o&&o.app==='alquimik'&&o.data&&typeof o.data==='object'&&Object.keys(o.data).some(k=>k.startsWith('troncaliq'));
const bkApply=o=>{bkKeysOK().forEach(k=>localStorage.removeItem(k));Object.entries(o.data).forEach(([k,v])=>{if((k.startsWith('troncaliq')||k.startsWith('alquimik.'))&&typeof v==='string')localStorage.setItem(k,v)});const P=Storage.prototype;P.setItem=function(){};P.removeItem=function(){};setTimeout(()=>location.reload(),150)};
const bkSummary=o=>{try{const p=JSON.parse(o.data['troncaliq.v2']||'{}');const n=Object.values(p.prog||{}).filter(x=>x&&(x.best||0)>=4).length;return `${p.xp||0} XP · ${n} niveles aprobados`}catch(e){return ''}};
const bkGen=()=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';const r=new Uint32Array(24);crypto.getRandomValues(r);return Array.from(r,x=>A[x%A.length]).join('')};
const bkFmt=c=>(c||'').replace(/(.{4})(?=.)/g,'$1-');
const bkClean=c=>(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const bkCloudSave=async code=>{const r=await rkRpc('alq_backup_save',{p_code:code,p_data:bkSnap()});localStorage.setItem(BK_LASTK,String(Date.now()));return r};
const bkCloudLoad=async code=>rkRpc('alq_backup_load',{p_code:code});
/* ---- cuenta Google (Supabase Auth, sin librerías) ---- */
const gaGet=()=>{try{return JSON.parse(localStorage.getItem(GA_K)||'null')}catch(e){return null}};
const gaSet=o=>{try{o?localStorage.setItem(GA_K,JSON.stringify(o)):localStorage.removeItem(GA_K)}catch(e){}};
const gaMail=t=>{try{const p=JSON.parse(decodeURIComponent(escape(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))));return p.email||''}catch(e){return ''}};
const gaHome=()=>location.origin+location.pathname;
const gaLogin=()=>{location.href=RK_URL+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(gaHome())};
const gaFromHash=()=>{if(typeof location==='undefined'||!/access_token=/.test(location.hash||''))return null;const h=new URLSearchParams(location.hash.slice(1));const at=h.get('access_token'),rt=h.get('refresh_token'),ex=+h.get('expires_in')||3600;try{history.replaceState(null,'',gaHome())}catch(e){}if(!at)return null;const o={at,rt,exp:Date.now()+ex*1000,mail:gaMail(at)};gaSet(o);return o};
const gaToken=async()=>{let o=gaGet();if(!o)return null;if(Date.now()<o.exp-60000)return o.at;if(!o.rt){gaSet(null);return null}
 const r=await fetch(RK_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{'Content-Type':'application/json',apikey:RK_KEY},body:JSON.stringify({refresh_token:o.rt})});
 if(!r.ok){if(r.status===400||r.status===401)gaSet(null);throw new Error('ga '+r.status)}const j=await r.json();o={at:j.access_token,rt:j.refresh_token||o.rt,exp:Date.now()+(j.expires_in||3600)*1000,mail:gaMail(j.access_token)||o.mail};gaSet(o);return o.at};
const gaRpc=async(fn,body)=>{const at=await gaToken();if(!at)throw new Error('ga sin sesión');const r=await fetch(RK_URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:{'Content-Type':'application/json',apikey:RK_KEY,Authorization:'Bearer '+at},body:JSON.stringify(body||{})});if(!r.ok)throw new Error('ga '+r.status);const t=await r.text();return t?JSON.parse(t):null};
const gaSave=async()=>{const r=await gaRpc('alq_backup_save_me',{p_data:bkSnap()});localStorage.setItem(BK_LASTK,String(Date.now()));return r};
const gaLoad=()=>gaRpc('alq_backup_load_me',{});
/* cuentas admin: la lista vive en el servidor (tabla alq_admin); aquí solo se guarda el resultado */
const ADM_K='alquimik.admin';
const ADM_ON=()=>{try{return localStorage.getItem(ADM_K)==='1'&&!!gaGet()}catch(e){return false}};
const admCheck=async()=>{try{if(!gaGet()){localStorage.removeItem(ADM_K);return false}const r=await gaRpc('alq_is_admin',{});const on=r===true;on?localStorage.setItem(ADM_K,'1'):localStorage.removeItem(ADM_K);return on}catch(e){return ADM_ON()}};
const GA_NEW=(typeof window!=='undefined'&&typeof location!=='undefined')?gaFromHash():null;
if(typeof window!=='undefined'&&typeof localStorage!=='undefined'&&typeof setTimeout!=='undefined')setTimeout(()=>{admCheck()},GA_NEW?2500:1500);
/* copia automática: si hay código, sube al salir de la app y cada 10 minutos de uso */
(function(){if(typeof document==='undefined'||!document.addEventListener||typeof localStorage==='undefined')return;let busy=false;const tick=async(force)=>{const c=localStorage.getItem(BK_CODEK),g=gaGet();if((!c&&!g)||busy||!navigator.onLine)return;const last=+localStorage.getItem(BK_LASTK)||0;if(!force&&Date.now()-last<10*60000)return;busy=true;try{if(g)await gaSave()}catch(e){}try{if(c)await bkCloudSave(c)}catch(e){}busy=false};
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')tick(true)});setInterval(()=>tick(false),60000);setTimeout(()=>tick(false),8000)})();

function BackupBox({toast}){
 const [mode,setMode]=useState(null),[msg,setMsg]=useState(''),[pend,setPend]=useState(null),[code,setCode]=useState(()=>localStorage.getItem(BK_CODEK)||''),[inp,setInp]=useState(''),[busy,setBusy]=useState(false);
 const fileRef=useRef(null);
 const saveFile=async()=>{const s=JSON.stringify(bkSnap());const d=new Date().toISOString().slice(0,10);const name=`alquimik-respaldo-${d}.json`;
  try{const f=new File([s],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Respaldo de Alquimik'});toast('Respaldo listo');return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'application/json'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);toast('Respaldo descargado')};
 const readFile=e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!bkValid(o))throw 0;setPend(o);setMsg('')}catch(x){setMsg('Ese archivo no es un respaldo de Alquimik.')}};r.readAsText(f)};
 const turnOn=async()=>{setBusy(true);setMsg('');const c=code||bkGen();try{await bkCloudSave(c);localStorage.setItem(BK_CODEK,c);setCode(c);setMsg('Copia guardada. Anota el código en un lugar seguro: es la única forma de recuperar tu progreso.')}catch(e){setMsg(String(e&&e.message||'').includes('alq_backup')||String(e).includes('404')?'La copia en la nube todavía no está habilitada. Usa el archivo por ahora.':'No pude conectar. Revisa tu internet e intenta de nuevo.')}setBusy(false)};
 const fetchCode=async()=>{const c=bkClean(inp);if(c.length<20){setMsg('El código tiene 24 letras y números.');return}setBusy(true);setMsg('');try{const o=await bkCloudLoad(c);if(!bkValid(o))setMsg('No encontré una copia con ese código.');else{setPend({...o,code:c})}}catch(e){setMsg('No pude conectar. Revisa tu internet e intenta de nuevo.')}setBusy(false)};
 const doRestore=()=>{if(pend.code)localStorage.setItem(BK_CODEK,pend.code);bkApply(pend)};
 const [ga,setGa]=useState(()=>gaGet());const [more,setMore]=useState(false);
 const gaErr=e=>String(e&&e.message||'').match(/40[34]/)?'La cuenta Google todavía no está habilitada en el servidor.':'No pude conectar. Revisa tu internet e intenta de nuevo.';
 const gaNow=async()=>{setBusy(true);setMsg('');try{await gaSave();setMsg('Copia guardada en tu cuenta Google.')}catch(e){setMsg(gaErr(e))}setBusy(false)};
 const gaBring=async()=>{setBusy(true);setMsg('');try{const o=await gaLoad();if(!bkValid(o))setMsg('Tu cuenta todavía no tiene una copia guardada.');else setPend(o)}catch(e){setMsg(gaErr(e))}setBusy(false)};
 if(pend)return(<div className="bkbox"><b>¿Restaurar este respaldo?</b><p className="note" style={{margin:'6px 0'}}>Del {new Date(pend.at).toLocaleString('es-CL')}{pend.ver?` (versión ${pend.ver})`:''}. {bkSummary(pend)}.<br/>Reemplaza el progreso que tienes ahora en este teléfono.</p>
  <div className="stack12"><button className="btn blue" onClick={doRestore}>Sí, restaurar</button><button className="btn ghost" onClick={()=>setPend(null)}>Cancelar</button></div></div>);
 return(<div className="bkbox">
  <b>Respaldo del progreso</b>
  <p className="note" style={{margin:'4px 0 10px'}}>{ga?'Tu avance se guarda en tu cuenta Google. En otro teléfono, entra con la misma cuenta y lo recuperas.':'Entra con tu cuenta Google y tu avance se guarda solo. Si cambias de teléfono, entras con la misma cuenta y lo recuperas.'}</p>
  <div className="stack12">
   {ga?<div className="bkcode"><small>Conectado con Google{ga.mail?`: ${ga.mail}`:''}.</small>{ADM_ON()&&<small><b>Cuenta admin:</b> vidas sin límite.</small>}
     <button className="btn ghost" disabled={busy} onClick={gaNow}>{busy?'Guardando…':'Guardar copia ahora'}</button>
     <button className="btn ghost" disabled={busy} onClick={gaBring}>Traer mi copia de Google</button>
     <button className="link" onClick={()=>{gaSet(null);try{localStorage.removeItem(ADM_K)}catch(e){}setGa(null)}}>Desconectar Google</button></div>
    :<button className="btn blue" onClick={gaLogin}>Entrar con Google</button>}
   {!more&&!code?<button className="link" onClick={()=>setMore(true)}>Otras formas de respaldar</button>:<>
   <button className="btn ghost" onClick={saveFile}>Guardar respaldo en un archivo</button>
   <button className="btn ghost" onClick={()=>fileRef.current&&fileRef.current.click()}>Restaurar desde un archivo</button>
   {code?<div className="bkcode"><small>Copia en la nube con código activada. Tu código de recuperación:</small><code>{bkFmt(code)}</code>
     <button className="btn ghost" onClick={()=>{try{navigator.clipboard.writeText(bkFmt(code));toast('Código copiado')}catch(e){}}}>Copiar código</button>
     <button className="btn ghost" disabled={busy} onClick={turnOn}>{busy?'Guardando…':'Guardar copia ahora'}</button></div>
    :<button className="btn ghost" disabled={busy} onClick={turnOn}>{busy?'Activando…':'Copia en la nube sin cuenta (con código)'}</button>}
   {mode!=='code'?<button className="btn ghost" onClick={()=>{setMode('code');setMsg('')}}>Recuperar con un código</button>
    :<form onSubmit={e=>{e.preventDefault();fetchCode()}}><input className="minp" value={inp} placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX" autoCapitalize="characters" autoComplete="off" spellCheck={false} onChange={e=>setInp(e.target.value)} aria-label="Código de recuperación"/><button className="btn blue" type="submit" disabled={busy} style={{marginTop:8}}>{busy?'Buscando…':'Buscar mi copia'}</button></form>}
   <p className="note" style={{fontSize:12}}>El código es privado: no lo compartas. Quien lo tenga puede cargar tu progreso. No es el código de amigo.</p></>}
   <input ref={fileRef} type="file" accept=".json,application/json" style={{display:'none'}} onChange={readFile}/>
  </div>
  {msg&&<p className="note" style={{marginTop:8}}>{msg}</p>}
 </div>)}
(function(){if(typeof document==='undefined'||!document.createElement||!document.head)return;const st=document.createElement('style');st.textContent='.bkbox{margin-top:16px;padding:14px;border-radius:16px;background:var(--card,rgba(127,127,127,.08));border:1px solid rgba(127,127,127,.2);text-align:left}.bkcode{display:flex;flex-direction:column;gap:8px}.bkcode code{font-size:17px;font-weight:700;letter-spacing:1px;word-break:break-all;user-select:all}';document.head.appendChild(st)})();

/* tras volver del inicio de sesión con Google */
function GaPrompt(){const [st,setSt]=useState(null);
 useEffect(()=>{if(!GA_NEW)return;(async()=>{try{const o=await gaLoad();const loc=bkSnap();const xpOf=x=>{try{return JSON.parse(x.data['troncaliq.v2']||'{}').xp||0}catch(e){return 0}};
  if(bkValid(o)&&xpOf(o)>xpOf(loc)){setSt({o,xc:xpOf(o),xl:xpOf(loc)})}else{await gaSave();setSt({ok:true});setTimeout(()=>setSt(null),3500)}}catch(e){setSt({err:String(e&&e.message||'').match(/40[34]/)?'Entraste con Google, pero el servidor todavía no tiene habilitada la copia.':'Entraste con Google, pero no pude guardar la copia ahora. Se intentará solo más tarde.'});setTimeout(()=>setSt(null),6000)}})()},[]);
 if(!st)return null;
 return(<div className="ovl" onClick={()=>!st.o&&setSt(null)}><div className="msheet pop" onClick={e=>e.stopPropagation()}>
  {st.o?<><b>Encontré tu progreso en Google</b><p className="note" style={{margin:'8px 0 14px'}}>Copia del {new Date(st.o.at).toLocaleString('es-CL')}: {bkSummary(st.o)}. En este teléfono tienes {st.xl} XP.</p>
   <div className="stack12"><button className="btn blue" onClick={()=>bkApply(st.o)}>Traer el progreso de Google</button><button className="btn ghost" onClick={async()=>{try{await gaSave()}catch(e){}setSt(null)}}>Quedarme con el de este teléfono</button></div></>
  :<><b>{st.ok?'Conectado con Google':'Cuenta Google'}</b><p className="note" style={{marginTop:8}}>{st.ok?'Tu progreso quedó guardado y se seguirá copiando solo.':st.err}</p></>}
 </div></div>)}

/* link de duelo o desafío abierto en el navegador y no en la app instalada */
const LINK0=(typeof location!=='undefined'&&/#(duelo|reto)=/.test(location.hash||''))?location.href:null;
const isStandalone=()=>{try{return (typeof matchMedia!=='undefined'&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}catch(e){return false}};
function LinkHint(){
 const [o,setO]=useState(()=>!!LINK0&&!isStandalone());
 if(!o)return null;
 const m=LINK0.match(/#duelo=([A-Z0-9]{5})/i),code=m?m[1].toUpperCase():null;
 const copy=async()=>{try{await navigator.clipboard.writeText(code||LINK0)}catch(e){}};
 return <div className="ovl" role="dialog" aria-modal="true"><div className="msheet pop">
  <b>{code?'Te invitaron a un duelo':'Te mandaron un desafío'}</b>
  <p className="note" style={{margin:'8px 0 14px'}}>Este link se abrió en el navegador, no en tu app. Si tienes Alquimik instalada, ábrela desde tu pantalla de inicio, toca <b>Versus</b> y luego <b>Unirme a un duelo o desafío</b>{code?<> con el código <b>{code}</b></>:<> y pega el link</>}. Así juegas con tu progreso.</p>
  <div className="stack12"><button className="btn" onClick={()=>{copy();setO(false)}}>{code?'Copiar código y abrir la app':'Copiar link y abrir la app'}</button><button className="btn ghost" onClick={()=>{setO(false);setTimeout(()=>dispatchEvent(new Event('alq-link-play')),50)}}>Jugar aquí en el navegador</button></div>
 </div></div>}
