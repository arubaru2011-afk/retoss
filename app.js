const MODOS=['BR con construcción','BR sin construcción','Recarga con construcción','Recarga sin construcción'],TAM=['Solo','Dúos','Tríos','Escuadrones'],CATS=['Combate','Armas y objetos','Supervivencia','Movimiento','Construcción y edición','Lugares','Botín','Equipo','Absurdos','Extremos'],DIF=['Fácil','Medio','Difícil','Extremo'],PTS=[10,25,50,100],RANGOS=[[1,'Novato'],[5,'Profesional'],[10,'Experto'],[18,'Élite'],[28,'Maestro'],[40,'Leyenda']];
const base={h:[],mios:[],res:[],usados:[],temp:null,cfg:{son:true,fx:true},sel:{modo:0,tam:1,cats:[...CATS.keys()],dif:[1,2],tipo:'Aleatorio',num:3}};
let S;try{S={...base,...JSON.parse(localStorage.fnrc||'{}')}}catch{S=base}
const save=()=>{try{localStorage.fnrc=JSON.stringify(S)}catch{alert('No se han podido guardar los datos')}};
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),az=a=>a[Math.random()*a.length|0];
let tab=0,actual=[],msg='',filtro={r:'',d:'',c:'',m:'',q:''};
const puntos=()=>S.h.reduce((a,x)=>a+(x.r===1?x.p:0),0);
function nivel(){const p=puntos(),l=Math.floor((1+Math.sqrt(1+p/12.5))/2),a=50*l*(l-1),b=50*l*(l+1);return{p,l,rango:RANGOS.filter(r=>l>=r[0]).pop()[1],falta:b-p,pct:(p-a)/(b-a)*100}}
function sonido(ns){if(!S.cfg.son)return;try{const a=sonido.a||=new AudioContext();a.resume();ns.forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.09;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.16)})}catch{}}
function confeti(){if(!S.cfg.fx)return;for(let i=0;i<50;i++){const e=document.createElement('i');e.className='conf';e.style.cssText=`left:${Math.random()*100}vw;background:${az(['#ffe234','#2fd8ff','#ff3ea5','#4be06a'])};animation-delay:${Math.random()/2}s`;document.body.append(e);setTimeout(()=>e.remove(),2300)}}
const vigente=()=>S.temp&&new Date().toISOString().slice(0,10)<S.temp.fin;
// Todos los retos posibles con los filtros dados (sin datos de temporada caducados)
function pool(o){const m=o.modo,z=m%2,r=m>1,n=o.tam+1,T=vigente()?S.temp[r?'recarga':'br']:{armas:[],objetos:[],lugares:[]};
 const vale=f=>!(f.includes('c')&&z||f.includes('z')&&!z||f.includes('b')&&r||f.includes('r')&&!r||f.includes('t')&&n<2||f.includes('s')&&n>1);
 const exp=t=>{let l=[{t,k:''}];for(const[tag,arr]of[['{W}',T.armas],['{O}',T.objetos],['{P}',T.lugares]])if(t.includes(tag))l=l.flatMap(x=>arr.map(a=>({t:x.t.replaceAll(tag,a),k:x.k+a})));return l.map(x=>({t:x.t.replaceAll('{N}',n),k:x.k}))};
 const ind=[],com=[];
 for(const x of RETOS)if(vale(x.f)&&o.cats.includes(x.c)&&o.dif.includes(x.d-1))for(const e of exp(x.t)){ind.push({key:x.id+e.k,fam:x.id,n:x.n.replace('{P}',e.k),t:e.t,c:x.c,d:x.d-1,p:PTS[x.d-1]})}
 for(const x of S.mios)if(x.m.includes(m)&&x.j.includes(o.tam)&&o.cats.includes(x.c)&&o.dif.includes(x.d))ind.push({key:x.id,fam:x.id,n:x.n,t:x.t,c:x.c,d:x.d,p:x.p});
 const res=[...RES.filter(x=>vale(x.f)),...S.res.filter(x=>x.m.includes(m)&&x.j.includes(o.tam)).map((x,i)=>({g:'mio'+i,c:x.c,t:x.t}))].filter(x=>o.cats.includes(x.c)).flatMap(x=>exp(x.t).map(e=>({...x,t:e.t})));
 for(const b of OBJ)if(o.cats.includes(b.c))for(let k=1;k<3;k++){const d=Math.min(3,b.d-1+k);if(!o.dif.includes(d))continue;
  for(const a of res)for(const a2 of k>1?res:[null]){if(a2&&(a2.g<=a.g))continue;const t=[a,a2].filter(Boolean).map(y=>y.t);com.push({key:b.n+t.join(),fam:'x'+b.n+a.g,n:`Combo: ${b.n.toLowerCase()} ${k>1?'x3':'x2'}`,t:`En la misma partida: ${b.t}, ${t.join(' y ')}.`,c:b.c,d,p:PTS[d]+15*k,combo:1})}}
 return{ind,com}}
function generar(sorpresa){const o=sorpresa?{...S.sel,cats:[...CATS.keys()],dif:[0,1,2,3],tipo:'Aleatorio'}:S.sel,{ind,com}=pool(o),out=[],num=sorpresa?az([1,3,5]):o.num;
 for(let i=0;i<num;i++){let l=o.tipo==='Individuales'?ind:o.tipo==='Combinados'?com:(Math.random()<.65&&ind.length||!com.length?ind:com);
  const libre=l.filter(x=>!out.some(y=>y.key===x.key));if(!libre.length)break;
  let c=libre.filter(x=>!S.usados.includes(x.key));if(!c.length)c=libre.sort((a,b)=>S.usados.lastIndexOf(a.key)-S.usados.lastIndexOf(b.key)).slice(0,Math.ceil(libre.length/4));
  const fam=S.usados.slice(-25),v=c.filter(x=>!fam.some(k=>k.startsWith(x.fam))&&!out.some(y=>y.fam===x.fam));
  // primero se sortea la familia para que las que tienen muchas variantes no dominen
  const g=v.length?v:c,f=az([...new Set(g.map(x=>x.fam))]),x=az(g.filter(y=>y.fam===f));
  out.push(x);S.usados.push(x.key)}
 S.usados=S.usados.slice(-400);
 actual=out.map((x,i)=>{const id=Date.now()+'-'+i;S.h.push({id,n:x.n,t:x.t,c:x.c,d:x.d,p:x.p,m:o.modo,j:o.tam,f:Date.now(),r:0,combo:x.combo});return id});
 msg=out.length?(out.length<num?'Solo hay '+out.length+' retos con esos filtros.':''):'No hay retos con esos filtros. Activa más categorías o dificultades.';
 tab=1;save();sonido([330,440,660,880]);pinta();scrollTo(0,0)}
function marcar(id,r){const x=S.h.find(y=>y.id===id);if(!x||x.r)return;const antes=nivel().l;x.r=r;x.fr=Date.now();save();if(r===1){sonido([523,659,784,1047]);confeti();if(nivel().l>antes)msg='¡Subes al nivel '+nivel().l+'!'}else sonido([300,200]);pinta()}
const carta=(x,i=0)=>`<article class="card d${x.d+1}" style="animation-delay:${i*.1}s"><span class="big pts">${x.p} pts</span><small>${CATS[x.c]}, ${DIF[x.d]}${x.combo?', combinado':''}</small><h3>${esc(x.n)}</h3><p>${esc(x.t)}</p><small>${MODOS[x.m]}, ${TAM[x.j]}, ${new Date(x.f).toLocaleDateString('es-ES')}</small>${x.r?`<h3>${x.r===1?'✅ Completado, +'+x.p+' puntos':'❌ Fallido, 0 puntos'}</h3>`:`<div class="row"><button class="ok" data-a="ok" data-v="${x.id}">COMPLETADO</button><button class="no" data-a="no" data-v="${x.id}">FALLIDO</button></div>`}</article>`;
const chips=(a,l,on)=>`<div class="chips">${l.map((t,i)=>`<button class="${on(i)?'on':''}" data-a="${a}" data-v="${i}">${t}</button>`).join('')}</div>`;
const marcador=()=>{const v=nivel();return`<div class="box"><span class="big">${v.rango}, nivel ${v.l}</span>${v.p} puntos<div class="bar"><i style="width:${v.pct}%"></i></div><small>Faltan ${v.falta} puntos para el nivel ${v.l+1}</small></div>`};
const opciones=(l,v,todo)=>(todo?`<option value="">${todo}</option>`:'')+l.map((t,i)=>`<option value="${i}" ${String(v)===String(i)?'selected':''}>${t}</option>`).join('');
const checks=(n,l)=>`<div class="chips">${l.map((t,i)=>`<label><input type="checkbox" name="${n}" value="${i}" checked style="width:auto"> ${t}</label>`).join('')}</div>`;
function barras(t,nombres,key){const c=nombres.map((_,i)=>S.h.filter(x=>x.r===1&&x[key]===i).length),M=Math.max(1,...c),top=c.indexOf(Math.max(...c));return`<div class="box"><h3>${t}: ${c[top]?nombres[top]:'aún ninguna'}</h3>${c.map((v,i)=>`<small>${nombres[i]} (${v})</small><div class="bar"><i style="width:${v/M*100}%"></i></div>`).join('')}</div>`}
const lista=()=>{const l=S.h.filter(x=>(filtro.r===''||x.r===+filtro.r)&&(filtro.d===''||x.d===+filtro.d)&&(filtro.c===''||x.c===+filtro.c)&&(filtro.m===''||x.m===+filtro.m)&&(x.n+x.t).toLowerCase().includes(filtro.q.toLowerCase())).reverse();return`<p>${l.length} retos${l.length>50?' (se muestran los 50 más recientes)':''}</p>`+l.slice(0,50).map(x=>carta(x)).join('')};
const VISTAS=[
()=>`<h1>FORTNITE<br>RANDOM<br>CHALLENGES</h1>${marcador()}<button class="go" data-a="tab" data-v="1">GENERAR RETOS</button><button class="go alt" data-a="sorpresa">MODO SORPRESA</button><div class="grid">${['Historial','Estadísticas','Configuración'].map((t,i)=>`<button data-a="tab" data-v="${i+2}">${t}</button>`).join('')}</div><p class="box">${vigente()?S.temp.nombre:'⚠️ Temporada no verificada: actualiza en Configuración. Solo salen retos sin armas ni lugares concretos.'}</p>`,
()=>{const s=S.sel;return`<h2>Generador</h2><h3>Modo</h3>${chips('modo',MODOS,i=>s.modo===i)}<h3>Equipo</h3>${chips('tam',TAM,i=>s.tam===i)}<h3>Categorías</h3>${chips('cats',CATS,i=>s.cats.includes(i))}<h3>Dificultad</h3>${chips('dif',DIF,i=>s.dif.includes(i))}<h3>Tipo de reto</h3>${chips('tipo',['Individuales','Combinados','Aleatorio'],i=>['Individuales','Combinados','Aleatorio'][i]===s.tipo)}<h3>Cantidad</h3>${chips('num',[1,3,5],i=>[1,3,5][i]===s.num)}<button class="go" data-a="gen">GENERAR RETOS</button><button class="go alt" data-a="sorpresa">MODO SORPRESA</button><p>${msg}</p>${actual.map((id,i)=>{const x=S.h.find(y=>y.id===id);return x?carta(x,i):''}).join('')}`},
()=>`<h2>Historial</h2><input id="q" placeholder="Buscar reto" value="${esc(filtro.q)}"><select data-f="r">${'<option value="">Todos los resultados</option>'+[['0','Pendientes'],['1','Completados'],['2','Fallidos']].map(([v,t])=>`<option value="${v}" ${filtro.r===v?'selected':''}>${t}</option>`).join('')}</select><select data-f="d">${opciones(DIF,filtro.d,'Todas las dificultades')}</select><select data-f="c">${opciones(CATS,filtro.c,'Todas las categorías')}</select><select data-f="m">${opciones(MODOS,filtro.m,'Todos los modos')}</select><div id="l">${lista()}</div>`,
()=>{const ok=S.h.filter(x=>x.r===1).length,ko=S.h.filter(x=>x.r===2).length,pc=ok+ko?Math.round(ok/(ok+ko)*100):0;let a=0,best=0;for(const x of S.h.filter(x=>x.r).sort((a,b)=>a.fr-b.fr)){a=x.r===1?a+1:0;best=Math.max(best,a)}return`<h2>Estadísticas</h2>${marcador()}<div class="box" style="text-align:center"><div style="width:150px;height:150px;border-radius:50%;margin:auto;display:grid;place-content:center;background:radial-gradient(#12062f 55%,#0000 56%),conic-gradient(#4be06a ${pc}%,${ko?'#e0394f':'#555'} 0)"><span class="big">${pc}%</span></div>de éxito</div><div class="grid">${[['Generados',S.h.length],['Completados',ok],['Fallidos',ko],['Mejor racha',best]].map(([t,v])=>`<div class="box"><span class="big">${v}</span>${t}</div>`).join('')}</div>${barras('Mejor categoría',CATS,'c')}${barras('Mejor dificultad',DIF,'d')}`},
()=>`<h2>Configuración</h2><div class="chips">${['son','fx'].map((k,i)=>`<button class="${S.cfg[k]?'on':''}" data-a="cfg" data-v="${k}">${['Sonidos','Efectos'][i]}: ${S.cfg[k]?'sí':'no'}</button>`).join('')}</div><div class="box"><h3>Temporada descargada</h3><p>${S.temp?`${S.temp.nombre}<br><small>Revisada: ${S.temp.revisado}. Finaliza: ${S.temp.fin}</small>`:'Ninguna'}</p>${S.temp?['br','recarga'].map(k=>`<details><summary>${k==='br'?'Battle Royale':'Recarga'}: armas, objetos y lugares</summary><small>${[...S.temp[k].armas,...S.temp[k].objetos,...S.temp[k].lugares].join(', ')}</small></details>`).join(''):''}<button class="go" data-a="upd">Actualizar biblioteca</button><p>${msg}</p></div>
<div class="box"><h3>Crear reto o restricción</h3><select id="tp"><option value="0">Reto completo</option><option value="1">Restricción para combinados</option></select><input id="nn" placeholder="Nombre del reto (no hace falta en restricciones)" maxlength="60"><textarea id="nt" placeholder="Descripción. Restricción, p. ej.: sin saltar" maxlength="300"></textarea><select id="nc">${opciones(CATS,0)}</select><select id="nd">${opciones(DIF,1)}</select><input id="np" type="number" min="1" max="1000" placeholder="Puntos (vacío: según dificultad)"><small>Modos</small>${checks('m',MODOS)}<small>Jugadores</small>${checks('j',TAM)}<button class="go" data-a="crear">Guardar</button></div>
<div class="box"><h3>Mis retos y restricciones</h3>${[...S.mios,...S.res].map(x=>`<p>${esc(x.n||x.t)} <button data-a="borrar" data-v="${x.id}">Borrar</button></p>`).join('')||'Todavía no has creado ninguno.'}</div><button class="go alt" data-a="reset">Reiniciar estadísticas</button>`];
function pinta(){document.body.className=S.cfg.fx?'fx':'';$('#v').innerHTML=VISTAS[tab]();$('#n').innerHTML=[['🏠','Inicio'],['🎲','Generador'],['📜','Historial'],['📊','Estadísticas'],['⚙️','Ajustes']].map(([e,t],i)=>`<button class="${i===tab?'on':''}" data-a="tab" data-v="${i}"><b>${e}</b>${t}</button>`).join('')}
async function actualizar(manual){try{const r=await fetch('temporada.json?'+Date.now());if(!r.ok)throw 0;const t=await r.json();if(!t.br?.armas||!t.recarga?.armas||!t.fin)throw 0;S.temp=t;save();if(manual)msg='Biblioteca al día (revisión '+t.revisado+').'}catch{if(manual)msg='No se pudo actualizar. Se mantiene la biblioteca guardada.'}if(manual||tab===0)pinta()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const{a,v}=b.dataset,s=S.sel;
 if(a==='tab'){tab=+v;msg='';pinta();scrollTo(0,0)}
 else if(a==='modo'||a==='tam'){s[a]=+v;save();pinta()}
 else if(a==='cats'||a==='dif'){const i=+v;s[a]=s[a].includes(i)?s[a].filter(x=>x!==i):[...s[a],i];save();pinta()}
 else if(a==='tipo'){s.tipo=b.textContent;save();pinta()}
 else if(a==='num'){s.num=+b.textContent;save();pinta()}
 else if(a==='gen')generar();else if(a==='sorpresa')generar(true)
 else if(a==='ok')marcar(v,1);else if(a==='no')marcar(v,2)
 else if(a==='cfg'){S.cfg[v]=!S.cfg[v];save();pinta();sonido([600])}
 else if(a==='upd')actualizar(true)
 else if(a==='crear'){const marc=n=>[...document.querySelectorAll(`[name=${n}]:checked`)].map(x=>+x.value),rs=$('#tp').value==='1',n=$('#nn').value.trim(),t=$('#nt').value.trim(),m=marc('m'),j=marc('j'),d=+$('#nd').value;
  if(!t||(!rs&&!n)||!m.length||!j.length)return alert('Rellena el texto, el nombre (en retos), un modo y un tamaño de equipo.');
  (rs?S.res:S.mios).push({id:'u'+Date.now(),n:rs?'':n,t,c:+$('#nc').value,d,p:Math.min(1000,Math.max(1,Math.round(+$('#np').value)||PTS[d])),m,j});save();pinta();alert('Guardado')}
 else if(a==='borrar'){if(confirm('¿Borrar?')){S.mios=S.mios.filter(x=>x.id!==v);S.res=S.res.filter(x=>x.id!==v);save();pinta()}}
 else if(a==='reset'){if(confirm('Se borrarán historial, puntos y nivel. Tus retos propios se conservan. ¿Seguro?')){S.h=[];S.usados=[];actual=[];save();pinta()}}});
document.addEventListener('change',e=>{const f=e.target.dataset.f;if(f){filtro[f]=e.target.value;$('#l').innerHTML=lista()}});
document.addEventListener('input',e=>{if(e.target.id==='q'){filtro.q=e.target.value;$('#l').innerHTML=lista()}});
pinta();actualizar();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
navigator.storage?.persist?.();
