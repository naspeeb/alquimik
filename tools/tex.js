/* ---- lecciones más legibles: párrafos cortos, subíndices y fórmulas con KaTeX ---- */
const TX_GR={'α':'\\alpha','β':'\\beta','γ':'\\gamma','δ':'\\delta','Δ':'\\Delta','ε':'\\varepsilon','η':'\\eta','θ':'\\theta','κ':'\\kappa','λ':'\\lambda','μ':'\\mu','ν':'\\nu','ξ':'\\xi','π':'\\pi','ρ':'\\rho','σ':'\\sigma','Σ':'\\Sigma','τ':'\\tau','φ':'\\varphi','Φ':'\\Phi','χ':'\\chi','ψ':'\\psi','ω':'\\omega','Ω':'\\Omega','Γ':'\\Gamma','Λ':'\\Lambda','Θ':'\\Theta','Π':'\\Pi','ζ':'\\zeta','ℋ':'\\mathcal{H}'};
const TX_OP={'·':'\\cdot ','×':'\\times ','−':'-','–':'-','≈':'\\approx ','≤':'\\le ','≥':'\\ge ','≠':'\\ne ','→':'\\to ','←':'\\leftarrow ','⇔':'\\iff ','⇒':'\\Rightarrow ','∝':'\\propto ','∫':'\\int ','∞':'\\infty ','±':'\\pm ','∂':'\\partial ','°':'^{\\circ}','%':'\\%','$':'\\$','#':'\\#','&':'\\&','~':'\\sim ','⇄':'\\rightleftharpoons ','⇌':'\\rightleftharpoons ','∑':'\\sum ','∼':'\\sim ','ℜ':'\\Re ','∆':'\\Delta ','∙':'\\cdot ','…':'\\ldots ','′':"'",'⁄':'/','≡':'\\equiv ','∈':'\\in ','{':'\\{','}':'\\}','|':'|','[':'[',']':']','∛':'\\sqrt[3]','√':'\\sqrt'};
const TX_SUB={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','₊':'+','₋':'-','ₐ':'a','ₑ':'e','ₒ':'o','ₓ':'x','ᵢ':'i','ⱼ':'j','ₖ':'k','ₘ':'m','ₙ':'n','ₚ':'p','ₛ':'s','ₜ':'t','ₗ':'l','ₕ':'h','ᵣ':'r'};
const TX_ACC={'\u0304':'\\bar','\u0305':'\\bar','\u0307':'\\dot','\u0302':'\\hat','\u0303':'\\tilde','\u0308':'\\ddot'};
const TX_SUP={'ˢ':'s','ᵃ':'a','ᵗ':'t','ᵛ':'v','ˡ':'l','ᵉ':'e','ᵒ':'o','ᵖ':'p','ʳ':'r','ᵏ':'k','ᵈ':'d','ⁱ':'i','ᴸ':'L','ⱽ':'V','ᴱ':'E','⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'-','ⁿ':'n','ᵐ':'m','ˣ':'x','⁽':'(','⁾':')'};
const TX_UN=new Set(['m','cm','mm','km','kg','g','mg','s','h','min','L','mL','mol','kmol','K','Pa','kPa','MPa','atm','bar','psi','psia','psig','J','kJ','W','kW','N','ft','lb','lbm','lbf','in','ppm','A','V','rpm','mV','kWh','t','m²','m³']);
const TX_ES=/(^|[^A-Za-zÁ-ú])(dan|da|es|son|con|del|los|las|que|por|una|un|el|la|se|en|de|sin|al|si|no|hay|para|cada|ya|lo|le|su|sus)(?=$|[^A-Za-zÁ-ú])/i;
const TX_FN=new Set(['ln','log','exp','sin','cos','tan','min','max','lim','det']);
const TX_L='A-Za-zÁÉÍÓÚÑáéíóúñü';
function txTok(s){s=s.replace(/[\u1E00-\u1EFFâêîôûÂ]/g,ch=>ch.normalize('NFD')).replace(/½/g,'_{1/2}').replace(/ℜ/g,'ℜ');const T=[];let i=0;const L=new RegExp('['+TX_L+']');
  while(i<s.length){const c=s[i];
    if(c===' '){T.push({k:'sp'});i++;continue}
    if(TX_SUB[c]){let r='';while(i<s.length&&TX_SUB[s[i]])r+=TX_SUB[s[i++]];T.push({k:'sub',v:r});continue}
    if(TX_SUP[c]){let r='';while(i<s.length&&TX_SUP[s[i]])r+=TX_SUP[s[i++]];if(s[i]==='√'){T.push({k:'op',v:'√',idx:r});i++;continue}T.push({k:'sup',v:r});continue}
    if((c==='_'||c==='^')&&s[i+1]==='('){let d=0,j=i+1;for(;j<s.length;j++){if(s[j]==='(')d++;else if(s[j]===')'){d--;if(!d)break}}if(!d&&j<s.length){T.push({k:c==='_'?'sub':'sup',v:s.slice(i+2,j),raw:1});i=j+1;continue}}
    if(c==='_'||c==='^'){const m=s.slice(i+1).match(new RegExp('^(\\([^)]*\\)|\\{[^}]*\\}|[αβγδΔεημνπρστφωΩξλθκΣ]['+TX_L+'0-9ᵢⱼ₀-₉]*|['+TX_L+'0-9,áéíóú*+\\-]+)'));if(m){T.push({k:c==='_'?'sub':'sup',v:m[1].replace(/^\((.*)\)$/,'$1').replace(/^\{(.*)\}$/,'$1'),raw:1});i+=1+m[1].length;continue}}
    if(/[0-9]/.test(c)){const m=s.slice(i).match(/^[0-9]+(?:[.,][0-9]+)*/);T.push({k:'num',v:m[0]});i+=m[0].length;continue}
    if(L.test(c)){const m=s.slice(i).match(new RegExp('^['+TX_L+']+(?: (?:de|del|la|el|en|por|con|a|y|o|los|las)? ?['+TX_L+']{3,})*'));let w=m[0];
      if(/ /.test(w)&&w.split(' ').some(x=>x.length<3&&!/^(de|del|la|el|en|y|o|a)$/.test(x)))w=w.split(' ')[0];
      if(TX_ACC[s[i+w.length]]){if(w.length>1)T.push({k:'w',v:w.slice(0,-1)});T.push({k:'acc',b:w.slice(-1),m:s[i+w.length]});i+=w.length+1;continue}
      T.push({k:'w',v:w});i+=w.length;continue}
    if(TX_GR[c]){if(TX_ACC[s[i+1]]){T.push({k:'acc',b:TX_GR[c],m:s[i+1]});i+=2;continue}T.push({k:'g',v:c});i++;continue}
    if(c==='('||c===')'){T.push({k:c});i++;continue}
    if(c==='/'){T.push({k:'/'});i++;continue}
    T.push({k:'op',v:c});i++}
  return T}
function txAtom(T,i){/* devuelve [inicio,fin) de un átomo con sus sub/sup */let j=i;if(!T[j])return null;
  if(T[j].k==='('){let d=0;for(;j<T.length;j++){if(T[j].k==='(')d++;else if(T[j].k===')'){d--;if(!d){j++;break}}}if(d)return null}
  else if(T[j].k==='op'&&(T[j].v==='√'||T[j].v==='∛')){const a=txAtom(T,j+1);if(!a)return null;j=a[1]}
  else if(['w','num','g','acc'].includes(T[j].k)){const st=T[j].k;j++;if(st==='g'&&T[j]&&(T[j].k==='w'||T[j].k==='acc'))j++;
    while(T[j]&&(T[j].k==='sub'||T[j].k==='sup'))j++;
    if((st==='w'||st==='acc')&&T[j]&&T[j].k==='('){const P=txAtom(T,j);if(P)j=P[1]}}
  else return null;
  while(T[j]&&(T[j].k==='sub'||T[j].k==='sup'))j++;return [i,j]}
function txEmit(T,a,b){let o='';
  for(let i=a;i<b;i++){const t=T[i];
    /* fracción: átomo / átomo */
    const A=txAtom(T,i);if(A&&A[1]<b&&T[A[1]].k==='/'){const B=txAtom(T,A[1]+1);if(B&&B[1]<=b){const un=(x,y)=>T[x].k==='('&&T[y-1].k===')'&&txAtom(T,x)[1]===y&&!(T[y]&&(T[y].k==='sub'||T[y].k==='sup'))?[x+1,y-1]:[x,y];const[n1,n2]=un(A[0],A[1]),[d1,d2]=un(B[0],B[1]);o+='\\dfrac{'+txEmit(T,n1,n2)+'}{'+txEmit(T,d1,d2)+'}';i=B[1]-1;continue}}
    if(t.k==='sp'){if(T[i-1]&&T[i-1].k==='num'&&T[i+1]&&T[i+1].k==='w'&&TX_UN.has(T[i+1].v)){o+='\\,\\mathrm{'+T[i+1].v+'}';i++;}else if((T[i-1]&&T[i-1].k==='w'&&T[i-1].v.length>3)||(T[i+1]&&T[i+1].k==='w'&&T[i+1].v.length>3))o+='\\ ';else o+=' ';continue}
    if(t.k==='num'){o+=t.v.replace(/,/g,'{,}');continue}
    if(t.k==='g'){o+=TX_GR[t.v]+' ';continue}
    if(t.k==='w'){const w=t.v;if(TX_FN.has(w))o+='\\'+w+' ';else if(w==='erf')o+='\\operatorname{erf}';else if(TX_UN.has(w)&&w.length>=2&&T[i-1]&&(T[i-1].k==='/'||T[i-1].k==='num'||(T[i-1].k==='op'&&T[i-1].v==='·'&&T[i-2]&&T[i-2].k==='w'&&TX_UN.has(T[i-2].v))))o+='\\mathrm{'+w+'}';else if(w.length===1)o+=w;else if(w.length<=3&&!/[áéíóúñÁÉÍÓÚ ]/.test(w))o+='\\mathit{'+w+'}';else o+='\\text{'+w+'}';continue}
    if(t.k==='acc'){o+=TX_ACC[t.m]+'{'+t.b+'}';continue}
    if(t.k==='sub'||t.k==='sup'){const v=/^[0-9+\-]+$/.test(t.v)||t.v.length===1&&/[A-Za-z]/.test(t.v)||/^[ijkmn]{2}$/.test(t.v)?t.v:/^[A-Za-z0-9áéíóúñ,]+$/.test(t.v)?'\\text{'+t.v+'}':u2tex(t.v).replace(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g,(m,a,b)=>(/[-+]/.test(a)?'('+a+')':a)+'/'+(/[-+]/.test(b)?'('+b+')':b));o+=(t.k==='sub'?'_{':'^{')+v+'}';continue}
    if(t.k==='('||t.k===')'){o+=t.k==='('?'\\left(':'\\right)';continue}
    if(t.k==='/'){o+='/';continue}
    if(t.v==='√'||t.v==='∛'){const B=txAtom(T,i+1);if(B){const inn=T[B[0]].k==='('?[B[0]+1,B[1]-1]:B;o+=(t.v==='∛'?'\\sqrt[3]{':t.idx?'\\sqrt['+t.idx+']{':'\\sqrt{')+txEmit(T,inn[0],inn[1])+'}';i=B[1]-1;continue}}
    o+=TX_OP[t.v]!==undefined?TX_OP[t.v]:/[=+<>:;,.!'\-*]/.test(t.v)?t.v:'\\text{'+t.v+'}'}
  return o}
const TX_C={};
function u2tex(s){const T=txTok(s);/* paréntesis balanceados o no se usa \left \right */let d=0;for(const t of T){if(t.k==='(')d++;if(t.k===')')d--;if(d<0)break}
  if(d!==0)T.forEach(t=>{if(t.k==='('||t.k===')'){t.v=t.k;t.k='op'}});return txEmit(T,0,T.length)}
function txHTML(s){if(TX_C[s]!==undefined)return TX_C[s];let h=null;try{if(window.katex)h=window.katex.renderToString(u2tex(s),{throwOnError:true,displayMode:false,strict:'ignore'})}catch(e){h=null}TX_C[s]=h;return h}
const Fx=({f})=>{const parts=String(f).split(/\s{3,}|;\s+(?=\S+\s*=)/).filter(Boolean);
  return <div className="fx">{parts.map((p,i)=>{const h=txHTML(p.trim());return h?<div key={i} className="fxk" dangerouslySetInnerHTML={{__html:h}}/>:<div key={i}>{p}</div>})}</div>};
/* texto: subíndices como x_D → x<sub>D</sub> */
const SubT=({t})=>{const re=new RegExp('(['+TX_L+'αβγδΔεημνπρστφωΩ*)0-9])([_^])(\\([^)]*\\)|[A-Za-z0-9áéíóú,]+)','g');const out=[];let k=0,m,last=0;
  while((m=re.exec(t))){out.push(t.slice(last,m.index+1));{const v=m[3].replace(/^\((.*)\)$/,'$1');out.push(m[2]==='_'?<sub key={k++}>{v}</sub>:<sup key={k++}>{v}</sup>)};last=re.lastIndex}out.push(t.slice(last));return <>{out}</>};
const txBal=s=>{let d=0;for(const c of s){if(c==='('||c==='[')d++;else if(c===')'||c===']'){d--;if(d<0)return false}}return d===0};
const txInl=s=>{if(!/[=≈∝→]/.test(s)||/^(?!(?:ln|log|exp|sin|cos|tan)\s)[A-Za-zÁ-ú]{2,}\s+[^=≈∝→\s]/.test(s)||!txBal(s)||/^(y|o|a|e|u)\s/i.test(s)||(s.match(/\//g)||[]).length>=3||TX_ES.test(s)||s.length>90||/[A-Za-zÁÉÍÓÚÑáéíóúñ]{4,}/.test(s.replace(/\b(exp|log|ln)\b/g,'')))return null;const h=TX_C['i:'+s];if(h!==undefined)return h;let r=null;try{r=window.katex?window.katex.renderToString(u2tex(s).replace(/\\dfrac/g,'\\frac'),{throwOnError:true,strict:'ignore'}):null}catch(e){}TX_C['i:'+s]=r;return r};
const MathT=({t})=>{const parts=String(t).split(/(,\s|\sy\s|:\s|;\s|\so\s|\.\s|\s(?:dan|da|es|son|queda|vale|con|sin|si)\s)/i);
  return <>{parts.map((c,i)=>{if(i%2)return c;const m=c.match(/^(.*?)([.)]?)$/);const core=m[1],tail=m[2];const h=core&&txInl(core.trim());return h?<React.Fragment key={i}><span className="mi" dangerouslySetInnerHTML={{__html:h}}/>{tail}</React.Fragment>:<SubT key={i} t={c}/>})}</>};
const bodyParts=b=>{const s=String(b||'').trim();if(!s)return [];
  const num=s.match(/(?:^|\s)1\)\s/)&&s.match(/\s2\)\s/);
  if(num){const i=s.search(/(?:^|\s)1\)\s/);const head=s.slice(0,i).trim(),items=s.slice(i).split(/\s(?=\d\)\s)/).map(x=>x.replace(/^\s*\d\)\s*/,'').trim()).filter(Boolean);return [...(head?[{t:'p',v:head}]:[]),{t:'ol',v:items}]}
  const sents=s.split(/(?<=[.!?])\s+(?=[¿¡A-ZÁÉÍÓÚÑ(0-9"“])/);const out=[];let cur=[];
  const flush=()=>{if(cur.length){out.push({t:'p',v:cur.join(' ')});cur=[]}};
  sents.forEach(x=>{if(/^(Por ejemplo|Ejemplo|Así,|En la práctica)/.test(x)){flush();out.push({t:'ej',v:x});return}if(cur.length&&(x.length>100||cur.join(' ').length>100))flush();cur.push(x);if(cur.length>=2||x.length>100)flush()});flush();return out};
const Body=({t})=>{const ps=bodyParts(t);if(!ps.length)return null;return <div className="body">{ps.map((p,i)=>p.t==='ol'?<ol key={i}>{p.v.map((x,j)=><li key={j}><MathT t={x}/></li>)}</ol>:<p key={i} className={p.t==='ej'?'ej':undefined}><MathT t={p.v}/></p>)}</div>};
