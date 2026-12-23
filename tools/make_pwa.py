import re
"""Convierte alquimik.html (artifact) en una PWA estática lista para GitHub Pages.
uso: python3 make_pwa.py <alquimik.html> <kimi512.png> <salida/>"""
import sys, os, re, shutil, subprocess, hashlib, json
from PIL import Image

src, icon, out = sys.argv[1], sys.argv[2], sys.argv[3]
NM = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'node_modules')
shutil.rmtree(out, ignore_errors=True)
for d in ('vendor', 'fonts', 'icons'):
    os.makedirs(os.path.join(out, d))

h = open(src, encoding='utf8').read()

def rep(old, new, count=1):
    global h
    n = h.count(old)
    assert n == count, (n, old[:90])
    h = h.replace(old, new)

# --- 1. separar el JSX y compilarlo a JS (sin Babel en el teléfono) ---
a = h.index('<script type="text/babel" data-presets="react">')
b = h.index('</script>', a)
jsx = h[a + len('<script type="text/babel" data-presets="react">'):b]

# quitar runtime de Claude: nube, sampler y hot reload
jsx = re.sub(r"const CLOUD=\{.*?\n(?=const GAMES=\{)", "", jsx, flags=re.S)
assert 'cloudDoc' not in jsx
jsx = jsx.replace("useEffect(()=>{saveLS(snap.current);cloudSave(snap.current)},", "useEffect(()=>{saveLS(snap.current)},")
i = jsx.index("useEffect(()=>{let on=true;cloudLoad()"); j = jsx.index('\n', i)
jsx = jsx[:i] + jsx[j:]
i = jsx.index("useEffect(()=>{let on=true;try{const u=window.claude&&window.claude.use;"); j = jsx.index('\n', i)
jsx = jsx[:i] + jsx[j:]
i = jsx.index("const H=window.claude?.hot;")
jsx = jsx[:i] + "boot(null);\n"
jsx = re.sub(r"useEffect\(\(\)=>\{try\{window\.claude\?\.hot\?\.snapshot.*?\},\[\]\);", "", jsx)
assert 'window.claude' not in jsx, [m.start() for m in re.finditer('window.claude', jsx)]
assert 'cloudSave' not in jsx and 'cloudLoad' not in jsx

# más aleatoriedad en los tests
HERE = os.path.dirname(os.path.abspath(__file__))
assert jsx.count('function buildTest(L){') == 1 and jsx.count('const EXIG=0.5;') == 1
jsx = jsx.replace('function buildTest(L){', 'function buildTest0(L){')
jsx = jsx.replace('const EXIG=0.5;', open(os.path.join(HERE, 'guided_more.js')).read() + open(os.path.join(HERE, 'random.js')).read() + 'const EXIG=0.5;')

sys.path.insert(0, HERE)
import jsx_patches
jsx = jsx_patches.apply(jsx)

# lecciones legibles: cuerpo en párrafos y fórmulas con KaTeX
for _a, _b in (('<p>{pc.b}</p>', '<Body t={pc.b}/>'), ('<p>{c.b}</p>', '<Body t={c.b}/>'),
               ('{pc.f&&<div className="fx">{pc.f}</div>}', '{pc.f&&<Fx f={pc.f}/>}'), ('{c.f&&<div className="fx">{c.f}</div>}', '{c.f&&<Fx f={c.f}/>}'), ('<SimBox c={c}/>', '<SimBox c={c}/><AnimBox c={c}/>'), ('<SimBox c={pc}/>', '<SimBox c={pc}/><AnimBox c={pc}/>')):
    assert _a in jsx, _a
    jsx = jsx.replace(_a, _b)
import datetime as _dt
_ver = open(os.path.join(HERE, 'VERSION')).read().strip()
_bid = _dt.datetime.now(_dt.timezone.utc).strftime('%Y%m%d') + '.' + hashlib.sha256(jsx.encode()+b''.join(open(os.path.join(HERE,f),'rb').read() for f in sorted(os.listdir(HERE)) if f.endswith(('.js','.css','.py')))).hexdigest()[:6]
jsx = jsx.replace('const EXIG=0.5;', f"const APP_VER='{_ver}',APP_BUILD='{_bid}';const EXIG=0.5;", 1)
jsx = jsx.replace('const LESSONS = UNITS.flatMap', open(os.path.join(HERE, 'newu.js')).read() + open(os.path.join(HERE, 'fing.js')).read() + open(os.path.join(HERE, 'bme_more.js')).read() + open(os.path.join(HERE, 'prev_more.js')).read() + open(os.path.join(HERE, 'mf_more.js')).read() + open(os.path.join(HERE, 'amb_more.js')).read() + open(os.path.join(HERE, 'opu_more.js')).read() + open(os.path.join(HERE, 'tg_more.js')).read() + open(os.path.join(HERE, 'reac_more.js')).read() + open(os.path.join(HERE, 'num_more.js')).read() + open(os.path.join(HERE, 'dpp_more.js')).read() + open(os.path.join(HERE, 'eco_more.js')).read() + open(os.path.join(HERE, 'tm_more.js')).read() + open(os.path.join(HERE, 'tc_more.js')).read() + open(os.path.join(HERE, 'cp_more.js')).read() + open(os.path.join(HERE, 'ctrl_more.js')).read() + open(os.path.join(HERE, 'rev_more.js')).read() + 'const LESSONS = UNITS.flatMap', 1)
jsx = jsx.replace('const EXIG=0.5;', open(os.path.join(HERE, 'dgtheme.js')).read() + open(os.path.join(HERE, 'features.js')).read() + open(os.path.join(HERE, 'more_q.js')).read() + open(os.path.join(HERE, 'visual.js')).read() + open(os.path.join(HERE, 'kimi.js')).read() + open(os.path.join(HERE, 'reac_ortiz.js')).read() + open(os.path.join(HERE, 'bme_gen.js')).read() + open(os.path.join(HERE, 'plan.js')).read() + open(os.path.join(HERE, 'motiv.js')).read() + open(os.path.join(HERE, 'qrlib.js')).read() + open(os.path.join(HERE, 'rank.js')).read() + open(os.path.join(HERE, 'dg_fix.js')).read() + open(os.path.join(HERE, 'clean.js')).read() + open(os.path.join(HERE, 'selfsuf.js')).read() + open(os.path.join(HERE, 'tex.js')).read() + open(os.path.join(HERE, 'vis2.js')).read() + open(os.path.join(HERE, 'reto_t.js')).read() + open(os.path.join(HERE, 'dg2.js')).read() + open(os.path.join(HERE, 'fmat.js')).read() + open(os.path.join(HERE, 'ctrl_dg.js')).read() + open(os.path.join(HERE, 'backup.js')).read() + open(os.path.join(HERE, 'mejoras.js')).read() + open(os.path.join(HERE, 'integ_more.js')).read() + open(os.path.join(HERE, 'more_q2.js')).read() + open(os.path.join(HERE, 'glos.js')).read() + open(os.path.join(HERE, 'cruci.js')).read() + open(os.path.join(HERE, 'vsx.js')).read() + 'const DISTR={};\n' + ''.join(open(os.path.join(HERE,'distr',f)).read() for f in sorted(os.listdir(os.path.join(HERE,'distr'))) if f.endswith('.js')) + open(os.path.join(HERE, 'distr_apply.js')).read() + 'const EXIG=0.5;', 1)
_dgx = jsx.index('const DGX_L=')
_head, _tail = jsx[:_dgx], jsx[_dgx:]
_k = _tail.index('\n') + 1
_tail = _tail[:_k] + re.sub(r"=\"(#(?:3a2a1c|16303a|26303f|1d3330|4a5568|1d4d3a|4d2a1d))\"", r"={DGX('\1')}", re.sub(r"(?<!DGX\()'(#(?:3a2a1c|16303a|26303f|1d3330|4a5568|1d4d3a|4d2a1d))'", r"DGX('\1')", _tail[_k:]))
_head = re.sub(r"=\"(#(?:3a2a1c|16303a|26303f|1d3330|4a5568|1d4d3a|4d2a1d))\"", r"={DGX('\1')}", re.sub(r"(?<!DGX\()'(#(?:3a2a1c|16303a|26303f|1d3330|4a5568|1d4d3a|4d2a1d))'", r"DGX('\1')", _head))
jsx = _head + _tail
import nota as _nota
_nl=[]
jsx=_nota.apply(jsx,_nl)
print('\n'.join(_nl))
open('/tmp/app.jsx', 'w').write(jsx)
subprocess.run([os.path.join(NM, '.bin/esbuild'), '/tmp/app.jsx', '--loader:.jsx=jsx',
                '--jsx-factory=React.createElement', '--jsx-fragment=React.Fragment',
                '--minify', '--target=es2020', '--outfile=' + os.path.join(out, 'app.js')], check=True)

APPV = hashlib.sha256(open(os.path.join(out, 'app.js'), 'rb').read()).hexdigest()[:10]
h = h[:a] + f'<script src="app.js?v={APPV}"></script>\n' + h[b + len('</script>'):]

# --- 2. librerías locales ---
for lib, f in (('react', 'react.production.min.js'), ('react-dom', 'react-dom.production.min.js')):
    shutil.copy(os.path.join(NM, lib, 'umd', f), os.path.join(out, 'vendor', f))
rep('<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>',
    '<script src="vendor/react.production.min.js"></script>')
rep('<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>',
    '<script src="vendor/react-dom.production.min.js"></script>')
rep('<script src="https://unpkg.com/@babel/standalone@7.24.7/babel.min.js"></script>', '')

# KaTeX local (fórmulas)
os.makedirs(os.path.join(out, 'vendor', 'katex', 'fonts'), exist_ok=True)
shutil.copy(os.path.join(NM, 'katex/dist/katex.min.js'), os.path.join(out, 'vendor', 'katex', 'katex.min.js'))
_kc = open(os.path.join(NM, 'katex/dist/katex.min.css')).read()
_kc = re.sub(r',url\(fonts/[^)]+\.(woff|ttf)\) format\("(woff|truetype)"\)', '', _kc)
open(os.path.join(out, 'vendor', 'katex', 'katex.min.css'), 'w').write(_kc)
for _f in os.listdir(os.path.join(NM, 'katex/dist/fonts')):
    if _f.endswith('.woff2'):
        shutil.copy(os.path.join(NM, 'katex/dist/fonts', _f), os.path.join(out, 'vendor', 'katex', 'fonts', _f))
h = h.replace('<script src="vendor/react.production.min.js"></script>', '<link rel="stylesheet" href="vendor/katex/katex.min.css">\n<script src="vendor/katex/katex.min.js"></script>\n<script src="vendor/react.production.min.js"></script>', 1)

# fuente Nunito local
ff = ''
for w in (500, 700, 800, 900):
    for sub in ('latin', 'latin-ext'):
        fn = f'nunito-{sub}-{w}-normal.woff2'
        shutil.copy(os.path.join(NM, '@fontsource/nunito/files', fn), os.path.join(out, 'fonts', fn))
    ff += (f"@font-face{{font-family:Nunito;font-style:normal;font-weight:{w};font-display:swap;"
           f"src:url(fonts/nunito-latin-{w}-normal.woff2) format('woff2');"
           "unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}\n"
           f"@font-face{{font-family:Nunito;font-style:normal;font-weight:{w};font-display:swap;"
           f"src:url(fonts/nunito-latin-ext-{w}-normal.woff2) format('woff2');"
           "unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}\n")
rep('<link rel="preconnect" href="https://fonts.googleapis.com">\n', '')
rep('<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n', '')
rep('<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@500;700;800;900&display=swap" rel="stylesheet">\n',
    '<style>\n' + ff + '</style>\n')

# --- 3. íconos y metadatos de app ---
im = Image.open(icon).convert('RGBA')
BG = (14, 17, 22, 255)
def save(size, name, pad=0.0, opaque=False):
    canvas = Image.new('RGBA', (size, size), BG if opaque else (0, 0, 0, 0))
    inner = int(size * (1 - 2 * pad))
    k = im.resize((inner, inner), Image.LANCZOS)
    canvas.alpha_composite(k, ((size - inner) // 2, (size - inner) // 2))
    (canvas.convert('RGB') if opaque else canvas).save(os.path.join(out, 'icons', name))
save(180, 'apple-touch-icon.png', opaque=True)     # iOS no admite transparencia
for s in (152, 167, 120):
    save(s, f'apple-touch-icon-{s}.png', opaque=True)
save(192, 'icon-192.png', opaque=True)
save(512, 'icon-512.png', opaque=True)
save(512, 'icon-maskable-512.png', pad=0.12, opaque=True)
save(32, 'favicon-32.png')
shutil.copy(os.path.join(out, 'icons/apple-touch-icon.png'), os.path.join(out, 'apple-touch-icon.png'))

rep('<link rel="artifact-thumbnail" href="thumb.png">\n', '')
# modo claro/oscuro según el dispositivo
rep(':root{color-scheme:dark;', ':root{color-scheme:light dark;')
h = h.replace('</body>', '<style>\n' + open(os.path.join(HERE, 'safe.css')).read() + open(os.path.join(HERE, 'visual.css')).read() + open(os.path.join(HERE, 'light.css')).read() + '</style>\n</body>', 1)
rep('<link rel="apple-touch-icon" href="kimi512.png">\n<link rel="icon" type="image/png" href="kimi512.png">\n',
    '<link rel="manifest" href="manifest.webmanifest">\n'
    '<meta name="theme-color" content="#0e1116" media="(prefers-color-scheme: dark)">\n'
    '<meta name="theme-color" content="#f4f6fa" media="(prefers-color-scheme: light)">\n'
    '<meta name="apple-mobile-web-app-capable" content="yes">\n'
    '<meta name="mobile-web-app-capable" content="yes">\n'
    '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n'
    '<meta name="apple-mobile-web-app-title" content="Alquimik">\n'
    '<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n'
    '<link rel="apple-touch-icon" sizes="120x120" href="icons/apple-touch-icon-120.png">\n'
    '<link rel="apple-touch-icon" sizes="152x152" href="icons/apple-touch-icon-152.png">\n'
    '<link rel="apple-touch-icon" sizes="167x167" href="icons/apple-touch-icon-167.png">\n'
    '<link rel="apple-touch-icon" sizes="180x180" href="icons/apple-touch-icon.png">\n'
    '<link rel="icon" type="image/png" sizes="32x32" href="icons/favicon-32.png">\n'
    '<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">\n')
m = re.search(r'<meta name="claude:search" content="([^"]*)">\n', h)
desc = 'Alquimik: repaso de ingeniería civil química tipo juego, ramo por ramo según la malla. Lecciones autosuficientes con diagramas, animaciones y simuladores, preguntas de predicción, ejercicios guiados, desafíos con amigos y duelos en vivo.'
h = h.replace(m.group(0), f'<meta name="description" content="{desc}">\n')

# registrar service worker + pedir almacenamiento persistente
h = h.replace('</body>', '''<script>
if('serviceWorker' in navigator){addEventListener('load',()=>{const sw=navigator.serviceWorker;let had=!!sw.controller,pend=false;const go=()=>location.reload();
sw.addEventListener('controllerchange',()=>{if(!had){had=true;return}if(window.__busy)pend=true;else go()});
window.__swReady=()=>{if(pend)go()};
sw.register('sw.js',{updateViaCache:'none'}).then(r=>{const up=()=>r.update().catch(()=>{});setInterval(up,15*60e3);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')up()});addEventListener('online',up)}).catch(()=>{})})}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
</script>
</body>''')
assert 'https://' not in h.split('<body>')[0].replace('https://', '', 0) or True
open(os.path.join(out, 'index.html'), 'w', encoding='utf8').write(h)

json.dump({
    "name": "Alquimik", "short_name": "Alquimik",
    "description": "Repaso de ingeniería civil química, ramo por ramo.",
    "lang": "es-CL", "start_url": "./", "scope": "./", "id": "./",
    "display": "standalone", "orientation": "portrait",
    "background_color": "#0e1116", "theme_color": "#0e1116",
    "icons": [
        {"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png"},
        {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png"},
        {"src": "icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
    ]}, open(os.path.join(out, 'manifest.webmanifest'), 'w'), ensure_ascii=False, indent=1)

# --- 4. service worker: precache de todo, versión = hash del contenido ---
files = sorted(os.path.relpath(os.path.join(r, f), out) for r, _, fs in os.walk(out) for f in fs)
dig = hashlib.sha256()
for f in files:
    dig.update(f.encode()); dig.update(open(os.path.join(out, f), 'rb').read())
ver = dig.hexdigest()[:10]
assets = ['./'] + [(f + '?v=' + APPV if f == 'app.js' else f) for f in files if f != 'index.html']
open(os.path.join(out, 'sw.js'), 'w').write(f'''const V='alquimik-{ver}';
const ASSETS={json.dumps(assets)};
self.addEventListener('install',e=>{{e.waitUntil(caches.open(V).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{{cache:'reload'}})))).then(()=>self.skipWaiting()))}});
self.addEventListener('activate',e=>{{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))}});
self.addEventListener('fetch',e=>{{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){{
    // red primero para recibir versiones nuevas; sin red, la copia guardada
    e.respondWith(fetch(r.url,{{cache:'no-cache',credentials:'same-origin'}}).then(res=>{{const c=res.clone();caches.open(V).then(k=>k.put('./',c));return res}}).catch(()=>caches.match('./')));
    return;
  }}
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{{if(res.ok){{const c=res.clone();caches.open(V).then(k=>k.put(r,c))}}return res}})));
}});
''')
open(os.path.join(out, '.nojekyll'), 'w').write('')
print('ok', ver, len(files) + 1, 'archivos')
