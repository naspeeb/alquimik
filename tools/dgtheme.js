/* ---- gráficos y diagramas con fondo claro u oscuro según el celular ---- */
const DG_DARK={...CL};
const DG_LIGHT={ink:'#1f2a37',mu:'#6b7785',bl:'#2f6fe0',hot:'#e07b12',cold:'#0b93bf',ok:'#14965a',red:'#e0453a',yl:'#a87d00',pk:'#d63c74',f:'#eef2f7',f2:'#dfe6f0'};
const dgMQ=(typeof window!=='undefined'&&window.matchMedia)?window.matchMedia('(prefers-color-scheme: light)'):null;
Object.assign(CL,dgMQ&&dgMQ.matches?DG_LIGHT:DG_DARK);
if(dgMQ){const f=()=>{try{location.reload()}catch(e){}};dgMQ.addEventListener?dgMQ.addEventListener('change',f):dgMQ.addListener&&dgMQ.addListener(f)}
const DGX_L={'#3a2a1c':'#fbe3cf','#16303a':'#d6eef6','#26303f':'#e3e8f0','#1d3330':'#d8efe6','#4a5568':'#9aa6b5','#1d4d3a':'#cdeedd','#4d2a1d':'#f8d9cc'};
const DGX=h=>dgMQ&&dgMQ.matches&&DGX_L[h]||h;
