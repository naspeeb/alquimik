/* ---- alternativas incorrectas reescritas para que la correcta no se delate por su largo ---- */
(function(){let n=0;BANK.forEach(q=>{const d=DISTR[q.id];if(!d||!q.choices)return;const w=Array.isArray(d)?d:d.w;const c=Array.isArray(d)?q.choices[0]:(d.c||q.choices[0]);if(!w||w.length<2)return;q.choices=[c,...w];n++});if(typeof window!=='undefined')window.__distrN=n})();
/* ---- preguntas duplicadas: se deja una sola versión ---- */
(function(){const X=new Set(['mq69','mq95','mq5','mq6','mq16','mq48','mq60','mq61','mq116','fz869','tmn13','fz971','mq162','mq272','mq280','mq287','mq340','mq346','mq350','mq334','mq90','mq497','m2b25','m2b26']);for(const A of [BANK,typeof CAZA!=='undefined'?CAZA:[]])for(let i=A.length-1;i>=0;i--)if(X.has(A[i].id))A.splice(i,1)})();
