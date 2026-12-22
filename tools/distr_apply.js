/* ---- alternativas incorrectas reescritas para que la correcta no se delate por su largo ---- */
(function(){let n=0;BANK.forEach(q=>{const d=DISTR[q.id];if(!d||!q.choices)return;const w=Array.isArray(d)?d:d.w;const c=Array.isArray(d)?q.choices[0]:(d.c||q.choices[0]);if(!w||w.length<2)return;q.choices=[c,...w];n++});if(typeof window!=='undefined')window.__distrN=n})();
