// Geo English Lab app logic. Content lives in data/*.js and drawings in js/diagrams.js.
// Labels each glossary cell with its column header, for the stacked phone layout.
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});
{
/* ================= CONTENT (data/*.js) ================= */
const {terms,readings:R,cases,units,categories,diagrams:D}=window.GEO;
const T=terms.map(t=>({id:t.id,cat:t.category,en:t.en,es:t.es,def:t.definition,ex:t.example,d:t.diagram||null,alt:t.alternatives||[]}));
const byEn=Object.fromEntries(T.map(t=>[t.en,t])),byId=Object.fromEntries(T.map(t=>[t.id,t]));
const UNITS=Object.fromEntries(units.map(u=>[u.id,{name:u.name,cats:u.categories}]));
const unitLabels=Object.fromEntries(units.map(u=>[u.id,u.label]));
const unitCases=u=>cases.filter(c=>c.unit===u);
const CATS={all:'Todo',...Object.fromEntries(Object.entries(categories).map(([k,c])=>[k,c.label])),rev:'Repaso'};
const CCOL=Object.fromEntries(Object.entries(categories).map(([k,c])=>[k,c.color]));

const dcount={};T.forEach(t=>{if(t.d)dcount[t.d]=(dcount[t.d]||0)+1});
const plate=(t,hide,cap)=>t&&t.d&&D[t.d]?`<figure class="plate${hide?' hidekey':''}"><svg viewBox="0 0 240 160" role="img" aria-label="Diagram">${D[t.d]()}</svg>${cap?`<figcaption>${cap}</figcaption>`:''}</figure>`:'';
const PICS=T.filter(t=>t.d&&dcount[t.d]===1&&D[t.d]);

/* ================= STATE ================= */
const store={get(k,d){try{const v=localStorage.getItem('geoEng2.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('geoEng2.'+k,JSON.stringify(v))}catch(e){}}};
// lv: term id -> level 0-5; rev: term ids to review; best: reading id -> best score (%).
let lv=store.get('lv',{}),rev=store.get('rev',[]),best=store.get('best',{});
// Before schema 3, progress was keyed by the English term and by the reading's position.
if(store.get('schema',0)<3){const tid=e=>byEn[e]?.id||e;
  lv=Object.fromEntries(Object.entries(lv).map(([e,v])=>[tid(e),v]));rev=rev.map(tid);
  best=Object.fromEntries(Object.entries(best).map(([i,v])=>[R[i]?.id||i,v]));
  store.set('lv',lv);store.set('rev',rev);store.set('best',best);store.set('schema',3)}
let mode='case',cat='all',S=null,RS=null,unit=store.get('unit',1);if(!UNITS[unit])unit=1;
const UT=()=>T.filter(t=>UNITS[unit].cats.includes(t.cat)),UR=()=>R.filter(r=>r.unit===unit),URev=()=>UT().filter(t=>rev.includes(t.id));
const $=s=>document.querySelector(s),stage=$('#stage');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}
function matchList(input,list){const x=norm(input),ok=list.map(norm);if(ok.includes(x))return 'ok';return ok.some(o=>o.length>=4&&lev(x,o)<=1)?'near':'bad'}
const match=(input,t)=>matchList(input,[t.en,...t.alt]);
const L=t=>lv[t.id]||0;

/* ================= SPEECH ================= */
const hasTTS='speechSynthesis' in window;
function say(text){if(!hasTTS)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text),acc=$('#accent').value;u.lang=acc;u.rate=+$('#rate').value;
const vs=speechSynthesis.getVoices(),v=vs.find(v=>v.lang.replace('_','-')===acc)||vs.find(v=>v.lang.startsWith('en'));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
if(hasTTS){try{speechSynthesis.getVoices()}catch(e){}}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;

/* ================= PROGRESS ================= */
function bump(t,good){const v=L(t);lv[t.id]=good?Math.min(5,v+1):Math.max(0,v-1);
if(good){if(lv[t.id]>=2)rev=rev.filter(e=>e!==t.id)}else if(!rev.includes(t.id))rev.push(t.id);store.set('lv',lv);store.set('rev',rev);renderTop()}
function pct(list){return list.length?Math.round(100*list.reduce((s,t)=>s+Math.min(3,L(t)),0)/(3*list.length)):0}
const ringArc=(p,r)=>`${(2*Math.PI*r*p/100).toFixed(1)} 400`;
function renderTop(){
  $('#utabs').innerHTML=Object.keys(UNITS).map(u=>`<button class="utab" data-u="${u}" aria-pressed="${+u===unit}" title="${UNITS[u].name}">${unitLabels[u]}</button>`).join('');
  $('#unit-select').value=unit;
  const p=pct(UT());
  $('#topic-progress').value=p;
  $('#gPct').textContent=p+'%';
$('#gMast').textContent=UT().filter(t=>L(t)>=3).length+' / '+UT().length;$('#gRev').textContent=URev().length;$('#gRead').textContent=UR().filter(r=>(best[r.id]||0)>=80).length+' / '+UR().length;
$('#trays').innerHTML=UNITS[unit].cats.map(c=>{const ts=T.filter(t=>t.cat===c),q=pct(ts);return `<div class="tray"><div class="tt"><span>${CATS[c]} · ${ts.length} términos</span><b>${q}%</b></div><div class="cells">${ts.map(t=>{const l=Math.min(3,L(t));return `<i title="${esc(t.en)}" style="${l?`background:${l===3?CCOL[c]:'rgba(255,255,255,'+(l===1?.3:.6)+')'};border-color:${l===3?CCOL[c]:'rgba(255,255,255,.3)'}`:''}"></i>`}).join('')}</div></div>`}).join('');
const ch=document.querySelector('[data-c=rev]');if(ch)ch.lastChild.textContent='Repaso ('+URev().length+')'}

function audioButton(words, label = words) {
  return hasTTS ? `<button type="button" class="audio btn small" data-say="${esc(words)}">▶ ${esc(label)}</button>` : '';
}
// caseSel: unit id -> id of the case last opened in that unit.
let caseSel=store.get('case',{});
function showCase() {
  const list = unitCases(unit), item = list.find(c=>c.id===caseSel[unit]) || list[0];
  const picker = list.length>1 ? `<div class="row case-picker" role="group" aria-label="Casos del tema">${list.map((c,i)=>
    `<button type="button" class="chip" data-case="${esc(c.id)}" aria-pressed="${c===item}"><span>Caso ${i+1} · <span lang="en">${esc(c.title)}</span></span></button>`).join('')}</div>` : '';
  stage.innerHTML = `${picker}<h2 class="case-title" lang="en">${esc(item.title)}</h2><p class="case-goal">${esc(item.goal)}</p>
    <div class="rgrid case-layout"><article class="passage case-sheet"><h3 lang="en">${esc(item.document)}</h3>
    <table lang="en"><thead><tr>${item.headers.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
    <tbody>${item.rows.map(row=>`<tr>${row.map((cell,i)=>i===0?`<th scope="row">${esc(cell)}</th>`:`<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    ${item.note?`<p lang="en">${esc(item.note)}</p>`:''}
    <details><summary>${esc(item.sound)}</summary><p>${esc(item.soundTip)}</p><div class="row">${item.sounds.map(s=>audioButton(s)||`<em lang="en">${esc(s)}</em>`).join(' ')}</div></details>
    <details><summary>${esc(item.pattern)}</summary><p>${esc(item.patternTip)}</p><p lang="en"><i>${esc(item.patternExample)}</i></p></details></article>
    <div class="exs"><h3>Decisiones de turno</h3>
    ${item.decisions.map((q,i)=>`<section class="q"><p lang="en"><b>${esc(q.prompt)}</b></p>${q.audio?`${audioButton(q.audio,'Escuchar llamada')}<details ${hasTTS?'':'open'}><summary>Transcripción</summary><p lang="en">${esc(q.transcript)}</p></details>`:''}
      <div class="case-options">${q.options.map((o,j)=>`<button type="button" lang="en" class="opt" data-case-question="${i}" data-choice="${j}">${esc(o)}</button>`).join('')}</div>
      <p class="case-feedback" role="status"></p></section>`).join('')}
    <h3>Tu entrega de turno</h3><label for="case-report">${esc(item.task)}</label>
    <textarea id="case-report" rows="3" lang="en" placeholder="Write your handover in English…"></textarea><p class="muted">También puedes decirlo en voz alta y comparar tu respuesta.</p>
    <details><summary>Comparar con una respuesta modelo</summary><p lang="en">${esc(item.model)}</p>${audioButton(item.model,'Escuchar modelo')}
    ${item.checks.map(c=>`<label class="case-check"><input type="checkbox"> ${esc(c)}</label>`).join('')}</details></div></div>`;
  stage.querySelectorAll('[data-case-question]').forEach(button=>button.addEventListener('click',()=>{
    const q=item.decisions[Number(button.dataset.caseQuestion)];
    const correct=Number(button.dataset.choice)===q.answer;
    const box=button.closest('.q');
    button.classList.add(correct?'ok':'bad');
    button.disabled=true;
    if(correct) box.querySelectorAll('.opt').forEach(b=>b.disabled=true);
    box.querySelector('.case-feedback').textContent=correct?'Correcto. '+q.why:'Revisa el documento y vuelve a intentarlo. '+q.why;
  }));
  stage.querySelectorAll('[data-case]').forEach(button=>button.addEventListener('click',()=>{
    caseSel[unit]=button.dataset.case;store.set('case',caseSel);showCase();
    const b=stage.querySelector(`[data-case="${CSS.escape(button.dataset.case)}"]`);if(b)b.focus({preventScroll:true});
  }));
}

/* ================= NAV ================= */
const MODES=[['case','Caso práctico','Comunicar en el trabajo'],['flash','Tarjetas','Aprender términos'],['reading','Reading','Comprensión técnica'],['writing','Writing','Traducir y completar'],['listening','Listening','Dictado y audio'],['speaking','Speaking','Pronunciación'],['visual','Diagramas','Identificar en esquemas'],['mixed','Mixto','Todo combinado'],['gloss','Glosario','Lista, audio y diagramas']];
function renderNav(){$('#modes').innerHTML=MODES.map(m=>`<button class="mode" data-m="${m[0]}" aria-pressed="${m[0]===mode}"><b>${m[1]}</b></button>`).join('');
$('#mode-select').value=mode;
$('#cats').innerHTML=['all',...UNITS[unit].cats,'rev'].map(c=>`<button class="chip" data-c="${c}" aria-pressed="${c===cat}">${CCOL[c]?`<i style="background:${CCOL[c]}"></i>`:''}<span>${c==='rev'?'Repaso ('+URev().length+')':CATS[c]}</span></button>`).join('');
$('#cats').style.display=['reading','case'].includes(mode)?'none':'';
$('#size').parentElement.hidden=['reading','case','gloss'].includes(mode)}
function chooseMode(value){mode=value;renderNav();start()}
$('#modes').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b)chooseMode(b.dataset.m)});
$('#mode-select').addEventListener('change',e=>chooseMode(e.target.value));
$('#cats').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;renderNav();start()});

/* ================= SESSION ================= */
function pool(){if(cat==='rev')return URev();return cat==='all'?UT():T.filter(t=>t.cat===cat)}
function pick(n,src){return shuf(src||pool()).sort((a,b)=>L(a)-L(b)).slice(0,n)}
function distract(t,k,src){const base=src||UT(),same=shuf(base.filter(x=>x.id!==t.id&&x.cat===t.cat&&(!t.d||x.d!==t.d))),other=shuf(base.filter(x=>x.id!==t.id&&x.cat!==t.cat));return shuf([t,...[...same,...other].slice(0,k)]).map(x=>x.en)}
function itemFor(type,t){
if(type==='mc_def')return{type,t,prompt:'Which term matches this definition?',show:t.def,opts:distract(t,3),ans:t.en};
if(type==='mc_es')return{type,t,prompt:'Choose the English term for:',show:t.es,opts:distract(t,3),ans:t.en};
if(type==='listen_def')return{type,t,prompt:'Listen to the definition and choose the term.',audio:t.def,opts:distract(t,3),ans:t.en};
if(type==='pic')return{type,t,prompt:'Which term does this diagram show?',opts:distract(t,3,PICS.filter(x=>UNITS[unit].cats.includes(x.cat))),ans:t.en};
return{type,t}}
function build(list){const n=+$('#size').value;
if(mode==='visual'){const src=list?list.filter(t=>PICS.includes(t)):pick(n,PICS.filter(t=>pool().includes(t)));return src.map(t=>itemFor('pic',t))}
const ts=list||pick(n);if(!ts.length)return[];
const types={flash:['flash'],writing:['type_es','cloze'],listening:['listen_type','listen_def'],speaking:['speak'],mixed:['mc_def','pic','type_es','cloze','listen_type','mc_es','listen_def']}[mode];
return ts.map((t,i)=>{let ty=types[i%types.length];if(ty==='pic'&&!PICS.includes(t))ty='mc_def';if((ty==='listen_type'||ty==='listen_def')&&!hasTTS)ty='mc_def';return itemFor(ty,t)})}
function start(list){S=null;RS=null;if(mode==='case')return showCase();if(mode==='gloss')return gloss();if(mode==='reading')return readList();
const items=build(list);if(!items.length){stage.innerHTML=`<h2>No hay ejercicios aquí</h2><p class="muted">${cat==='rev'?'No tienes errores pendientes de repaso. Buen trabajo.':'Elige otra categoría.'}</p>`;return}
S={items,i:0,first:new Map(),wrong:new Set(),done:0,total:items.length,log:[],ok:0,bad:0,streak:0,bestStreak:0};show()}

/* ================= RENDER ITEM ================= */
const TYPN={flash:'Tarjeta',mc_def:'Vocabulario',mc_es:'Vocabulario',type_es:'Writing · traducción',cloze:'Writing · completar',listen_type:'Listening · dictado',listen_def:'Listening · definición',speak:'Speaking',pic:'Diagrama'};
function progress(){const p=Math.round(100*S.done/S.total);return `<div class="label"><span>${TYPN[S.items[S.i]?.type]||''}${S.items[S.i]?.retry?' · repetición':''}</span><span>Ítem ${Math.min(S.i+1,S.total)} de ${S.total}</span></div>
<div class="sbar"><i id="sbi" style="width:${p}%"></i><span id="sbt">${p}% completado</span></div>
<div class="dotsrow" id="drow">${S.items.map((x,k)=>`<i class="${S.log[k]||(k===S.i?'now':'')}"></i>`).join('')}</div>
<div class="kpis"><span class="kpi">Aciertos <b id="kOk">${S.ok}</b></span><span class="kpi">Errores <b id="kBad">${S.bad}</b></span><span class="kpi">Racha <b id="kSt">${S.streak}</b></span></div>`}
function show(){const it=S.items[S.i];if(!it)return finish();const t=it.t;let h=progress(),side='';
if(it.type==='flash'){h+=`<div class="split"><div><p class="muted" style="margin:8px 0 0">${CATS[t.cat]}</p><div class="big">${esc(t.en)}</div><div class="row"><button class="audio" data-say="${esc(t.en)}">▶ Escuchar</button></div>
<div id="back" hidden style="margin-top:16px"><p class="mid" style="margin-bottom:6px"><b>${esc(t.es)}</b></p><p style="margin:0 0 8px">${esc(t.def)}</p><p class="ex" style="margin:0">“${esc(t.ex)}” <button class="audio btn small" data-say="${esc(t.ex)}">▶</button></p></div>
<div class="row" style="margin-top:18px" id="fa"><button class="btn" id="reveal">Mostrar significado</button></div></div><div id="fpl" hidden>${plate(t)}</div></div>`}
else if(it.opts){const pic=it.type==='pic';
h+=`<div class="${pic?'split':''}"><div><p class="prompt">${esc(it.prompt)}</p>${it.show?`<p class="mid">${esc(it.show)}</p>`:''}${it.audio?`<p><button class="audio" data-say="${esc(it.audio)}">▶ Escuchar de nuevo</button></p>`:''}
<div class="opts">${it.opts.map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>${pic?`<div id="picbox">${plate(t,true)}</div>`:''}</div>`}
else if(['type_es','cloze','listen_type'].includes(it.type)){
const pr=it.type==='type_es'?`Write the English term for <b>${esc(t.es)}</b>`:it.type==='cloze'?'Complete the sentence with the missing term.':'Listen and write the term you hear.';
const re=new RegExp('\\b'+t.en.replace(/[.*+?^${}()|[\]\\\/-]/g,'\\$&')+'\\b','i');
const body=it.type==='cloze'?`<p class="mid">${esc(t.ex.replace(re,'_____'))}</p><p class="muted">Pista: ${esc(t.es)} · ${t.en.length} caracteres</p>`:it.type==='listen_type'?`<p><button class="audio" data-say="${esc(t.en)}">▶ Escuchar</button> <button class="audio" data-say="${esc(t.ex)}">▶ En una frase</button></p>`:`<p class="muted">${esc(t.def)}</p>`;
h+=`<p class="prompt">${pr}</p>${body}<form id="tf"><input type="text" id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribe en inglés"><div class="row" style="margin-top:12px"><button class="btn">Comprobar</button><button type="button" class="btn ghost" id="idk">No lo sé</button></div></form>`}
else if(it.type==='speak'){h+=`<div class="split"><div><p class="prompt">Say the English term for:</p><div class="big" style="font-size:28px">${esc(t.es)}</div><p class="muted">${esc(t.def)}</p>
<div class="row" style="gap:16px;margin-top:10px">${SR?'<button class="mic" id="mic">Hablar</button>':''}<div><button class="audio" data-say="${esc(t.en)}">▶ Escuchar modelo</button><p class="muted" id="heard" style="margin:8px 0 0">${SR?'Pulsa «Hablar» y di el término.':'Escucha el modelo, repítelo en voz alta y autoevalúate.'}</p></div></div>
<div class="row" style="margin-top:16px" id="selfrate">${SR?'':'<button class="btn" id="showAns">Ver respuesta</button>'}</div></div>${plate(t,true)}</div>`}
h+='<div class="fb" id="fb"></div><div class="row" style="margin-top:14px" id="nx"></div>';
stage.innerHTML=h;
if(it.type==='listen_type'||it.type==='listen_def')say(it.type==='listen_type'?t.en:it.audio);
const ti=$('#ti');if(ti)ti.focus({preventScroll:true})}

const info=t=>t?`${esc(t.en)} = ${esc(t.es)}. “${esc(t.ex)}”`:'';
function result(good,msg,note){const it=S.items[S.i],key=it.t.id+it.type;
if(!S.first.has(key))S.first.set(key,good);bump(it.t,good);S.log[S.i]=good?'ok':'bad';
if(good){S.ok++;S.streak++;S.bestStreak=Math.max(S.bestStreak,S.streak)}else{S.bad++;S.streak=0;S.wrong.add(it.t.id);if((it.retry||0)<2){S.items.push({...it,retry:(it.retry||0)+1});S.total++}}
S.done++;const fb=$('#fb');fb.className='fb '+(good?'ok':'bad');fb.innerHTML=msg+(note?`<small>${note}</small>`:'');
stage.querySelectorAll('.opt,#tf button,#ti,#mic').forEach(b=>b.disabled=true);
const pb=$('#picbox .plate');if(pb)pb.classList.remove('hidekey');stage.querySelectorAll('.split .plate.hidekey').forEach(p=>p.classList.remove('hidekey'));
$('#nx').innerHTML=`<button class="btn" id="next">${S.i+1<S.items.length?'Siguiente':'Ver resultados'}</button> <button class="audio" data-say="${esc(it.t.en)}">▶ ${esc(it.t.en)}</button>`;
$('#next').focus({preventScroll:true});const p=Math.round(100*S.done/S.total);$('#sbi').style.width=p+'%';$('#sbt').textContent=p+'% completado';
$('#drow').innerHTML=S.items.map((x,k)=>`<i class="${S.log[k]||''}"></i>`).join('');$('#kOk').textContent=S.ok;$('#kBad').textContent=S.bad;$('#kSt').textContent=S.streak}

stage.addEventListener('click',e=>{const el=e.target;
const sv=el.closest('[data-say]');if(sv){say(sv.dataset.say);return}
if(el.classList.contains('term')){const w=el.dataset.w,t=byEn[w];say(w);if(t&&!el.nextElementSibling?.classList.contains('tip'))el.insertAdjacentHTML('afterend',`<span class="tip">${esc(t.es)}</span>`);return}
if(RS)return readClick(el);
const rc=el.closest('[data-r]');if(rc){openReading(+rc.dataset.r);return}
if(!S)return;const it=S.items[S.i];
if(el.id==='next'){S.i++;show();return}
if(el.id==='reveal'){$('#back').hidden=false;const f=$('#fpl');if(f)f.hidden=false;$('#fa').innerHTML='<button class="btn" id="knew">Lo sabía</button><button class="btn ghost" id="didnt">No lo sabía</button>';say(it.t.en);return}
if(el.id==='knew'){$('#fa').innerHTML='';result(true,'Bien. Sigue así.');return}
if(el.id==='didnt'){$('#fa').innerHTML='';result(false,'Esta tarjeta volverá al final de la sesión.');return}
const op=el.closest('.opt');if(op&&!op.disabled){const good=op.dataset.o===it.ans;op.classList.add(good?'ok':'bad');
if(!good)stage.querySelectorAll('.opt').forEach(b=>{if(b.dataset.o===it.ans)b.classList.add('ok')});
result(good,good?'¡Correcto!':'Incorrecto. La respuesta es <b>'+esc(it.ans)+'</b>.',info(it.t));return}
if(el.id==='idk'){result(false,'La respuesta es <b>'+esc(it.t.en)+'</b>.',info(it.t));return}
if(el.id==='mic'){listen(it);return}
if(el.id==='showAns'){say(it.t.en);$('#selfrate').innerHTML=`<p style="margin:0 12px 0 0">Respuesta: <b>${esc(it.t.en)}</b></p><button class="btn" id="saidOk">Lo dije bien</button><button class="btn ghost" id="saidBad">Debo repetirlo</button>`;return}
if(el.id==='saidOk'){$('#selfrate').innerHTML='';result(true,'¡Bien dicho!',info(it.t));return}
if(el.id==='saidBad'){$('#selfrate').innerHTML='';result(false,'Escucha el modelo otra vez; volverá al final.',info(it.t));return}
});
stage.addEventListener('submit',e=>{e.preventDefault();if(RS)return gradeReading();const it=S.items[S.i],v=$('#ti').value;if(!v.trim())return;const m=match(v,it.t);
result(m==='ok',m==='ok'?'¡Correcto!':m==='near'?'Casi. Revisa la ortografía: <b>'+esc(it.t.en)+'</b>':'Incorrecto. La respuesta es <b>'+esc(it.t.en)+'</b>.',info(it.t));if(m==='ok')say(it.t.en)});

function listen(it){const mic=$('#mic'),heard=$('#heard');let r;try{r=new SR()}catch(e){return fallback()}
r.lang=$('#accent').value;r.maxAlternatives=5;r.interimResults=false;mic.classList.add('on');mic.textContent='Escuchando';heard.textContent='Habla ahora…';
r.onresult=ev=>{const alts=[...ev.results[0]].map(a=>a.transcript);const good=alts.some(a=>match(a,it.t)!=='bad');
heard.innerHTML='Oí: «'+esc(alts[0])+'»';result(good,good?'El navegador reconoció el término.':'No coincidió con <b>'+esc(it.t.en)+'</b>. Escucha el modelo; volverá al final.',info(it.t))};
r.onerror=ev=>{mic.classList.remove('on');mic.textContent='Hablar';if(['not-allowed','service-not-allowed','audio-capture'].includes(ev.error))fallback();else heard.textContent='No te escuché bien. Inténtalo otra vez.'};
r.onend=()=>{mic.classList.remove('on');mic.textContent='Hablar'};try{r.start()}catch(e){fallback()}}
function fallback(){const m=$('#mic');if(m)m.remove();$('#heard').textContent='El micrófono no está disponible en esta vista. Escucha el modelo, repítelo en voz alta y autoevalúate.';$('#selfrate').innerHTML='<button class="btn" id="showAns">Ver respuesta</button>'}

const ring=(p,col='var(--cu)')=>`<div class="ring"><svg viewBox="0 0 84 84"><circle cx="42" cy="42" r="34" fill="none" stroke="var(--line)" stroke-width="10"/><circle cx="42" cy="42" r="34" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${ringArc(p,34)}"/></svg><b>${p}%</b></div>`;
function finish(){const firsts=[...S.first.values()],ok=firsts.filter(Boolean).length,n=firsts.length,p=n?Math.round(100*ok/n):0;
const missed=[...S.wrong].map(id=>byId[id]);
stage.innerHTML=`<div class="label"><span>Resultados</span><span>${CATS[cat]}</span></div><h2>${p>=80?'Excelente sesión':p>=50?'Buen avance':'Sigue practicando'}</h2>
<div class="score">${ring(p,p>=80?'var(--ok)':p>=50?'var(--cu)':'var(--bad)')}<div><b>Correctas al primer intento: ${ok} de ${n}</b><br><span class="muted">Mejor racha: ${S.bestStreak}. Los errores se repitieron dentro de la sesión.</span></div></div>
${missed.length?`<h3 style="margin:18px 0 8px">Para repasar</h3><ul>${missed.map(t=>`<li><b>${esc(t.en)}</b> — ${esc(t.es)}</li>`).join('')}</ul>`:'<p>Sin errores. ¡Perfecto!</p>'}
<div class="row" style="margin-top:18px">${missed.length?'<button class="btn cu" id="again">Repetir incorrectos</button>':''}<button class="btn ${missed.length?'ghost':''}" id="newS">Nueva sesión</button></div>`;
const a=$('#again');if(a)a.onclick=()=>start(missed);$('#newS').onclick=()=>start()}

/* ================= READING ================= */
function readList(){stage.innerHTML=`<div class="label"><span>Reading</span><span>${UR().length} lecturas · 4 ejercicios cada una</span></div><h2 style="margin-bottom:6px">Elige una lectura</h2><p class="muted" style="margin:0 0 16px">Cada lectura trae comprensión, verdadero/falso, completar frases y emparejar términos, todo en una misma página.</p>
<div class="rlist">${UR().map(r=>{const i=R.indexOf(r),b=best[r.id]||0;return `<button class="rcard" data-r="${i}">${plate({d:r.figure.diagram})}<span style="display:flex;gap:8px;align-items:center;font-size:13px;color:var(--mut)"><i style="width:10px;height:10px;border-radius:50%;background:${CCOL[r.category]}"></i>${CATS[r.category]}</span><b style="font-size:17px">${esc(r.title)}</b><span class="muted">Mejor puntaje: ${b}%</span><span class="mini"><i style="width:${b}%"></i></span></button>`}).join('')}</div>`}
function openReading(i){const r=R[i];RS={i,r,ans:{},credited:{},gapOrder:shuf(r.gaps.sentences.map(g=>g.answers[0]).concat(r.gaps.extraWords)),
mcOpts:r.comprehension.map(q=>shuf([q.answer,...q.distractors])),matchDefs:shuf(r.match.map(e=>byEn[e].def))};drawReading()}
function qBox(id,inner){const st=RS.res?RS.res[id]:null;return `<div class="q ${st===true?'ok':st===false?'bad':''}" data-q="${id}">${inner}${st===false&&RS.show?`<span class="ans">${esc(RS.key[id])}</span>`:''}</div>`}
function drawReading(){const r=RS.r,a=RS.ans,n=r.comprehension.length+r.trueFalse.length+r.gaps.sentences.length+r.match.length;
const done=Object.keys(a).filter(k=>a[k]!==''&&a[k]!=null).length,pct=Math.round(100*done/n);
RS.key={};r.comprehension.forEach((q,k)=>RS.key['mc'+k]=q.answer);r.trueFalse.forEach((q,k)=>RS.key['tf'+k]=q.answer?'True':'False');r.gaps.sentences.forEach((g,k)=>RS.key['gap'+k]=g.answers[0]);r.match.forEach((e,k)=>RS.key['ma'+k]=byEn[e].def);
let h=`<div class="label"><span>Reading · ${CATS[r.category]}</span><span><button class="btn ghost small" id="rback">← Todas las lecturas</button></span></div>
<div class="sbar"><i style="width:${RS.res?RS.score:pct}%"></i><span>${RS.res?'Puntaje: '+RS.score+'%':'Respondidas: '+done+' de '+n}</span></div>
<div class="rgrid"><article class="passage"><h2 style="font-size:22px;margin-bottom:12px">${esc(r.title)}</h2>${r.paragraphs.map((p,k)=>`<p>${esc(p).replace(/\[\[(.+?)\]\]/g,(m,w)=>`<button class="term" data-w="${w}">${w}</button>`)} <button class="audio btn small" data-say="${esc(p.replace(/\[\[|\]\]/g,''))}" aria-label="Leer párrafo">▶</button></p>`).join('')}${plate({d:r.figure.diagram},false,esc(r.figure.caption))}<p class="muted" style="margin:10px 0 0">Toca un término resaltado para ver su traducción. ▶ lee el párrafo en voz alta.</p></article>
<div class="exs"><h3><em>A</em>Comprehension</h3>${r.comprehension.map((q,k)=>qBox('mc'+k,`<p>${esc(q.question)}</p><div class="row">${RS.mcOpts[k].map(o=>`<button class="pill" data-a="mc${k}" data-v="${esc(o)}" aria-pressed="${a['mc'+k]===o}">${esc(o)}</button>`).join('')}</div>`)).join('')}
<h3><em>B</em>True or false?</h3>${r.trueFalse.map((q,k)=>qBox('tf'+k,`<p>${esc(q.statement)}</p><div class="row">${['True','False'].map(o=>`<button class="pill" data-a="tf${k}" data-v="${o}" aria-pressed="${a['tf'+k]===o}">${o}</button>`).join('')}</div>`)).join('')}
<h3><em>C</em>Complete the sentences</h3><div class="bank">${RS.gapOrder.map(w=>`<span>${esc(w)}</span>`).join('')}</div>${r.gaps.sentences.map((g,k)=>{const parts=esc(g.text).split('___');return qBox('gap'+k,`<p>${parts[0]}<input type="text" class="gapin" data-a="gap${k}" value="${esc(a['gap'+k]||'')}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Respuesta">${parts[1]||''}</p>`)}).join('')}
<h3><em>D</em>Match each term with its definition</h3>${r.match.map((e,k)=>qBox('ma'+k,`<p><b>${esc(e)}</b> <button class="audio btn small" data-say="${esc(e)}">▶</button></p><select data-a="ma${k}" aria-label="Definición de ${esc(e)}"><option value="">Elige una definición…</option>${RS.matchDefs.map(d=>`<option ${a['ma'+k]===d?'selected':''}>${esc(d)}</option>`).join('')}</select>`)).join('')}
<form id="rf" class="row" style="margin-top:16px"><button class="btn">Comprobar respuestas</button>${RS.res&&RS.score<100?'<button type="button" class="btn cu" id="rretry">Reintentar incorrectas</button><button type="button" class="btn ghost" id="rshow">Ver respuestas</button>':''}</form>
${RS.res?`<div class="score">${ring(RS.score,RS.score>=80?'var(--ok)':RS.score>=50?'var(--cu)':'var(--bad)')}<div><b>${RS.score===100?'¡Lectura completada sin errores!':'Correctas: '+Object.values(RS.res).filter(Boolean).length+' de '+n}</b><br><span class="muted">${RS.score===100?'Prueba otra lectura.':'Las incorrectas están marcadas en rojo. Usa «Reintentar incorrectas» para volver a intentarlas.'}</span></div></div>`:''}
</div></div>`;
const y=window.scrollY;stage.innerHTML=h;window.scrollTo(0,y)}
function readClick(el){if(el.id==='rback'){RS=null;return readList()}
const pl=el.closest('.pill');if(pl){RS.ans[pl.dataset.a]=pl.dataset.v;if(RS.res)delete RS.res[pl.dataset.a];drawReading();return}
if(el.id==='rretry'){for(const k in RS.res)if(!RS.res[k]){delete RS.ans[k];delete RS.res[k]}RS.show=false;drawReading();return}
if(el.id==='rshow'){RS.show=true;drawReading()}}
stage.addEventListener('change',e=>{if(!RS)return;const s=e.target.closest('select[data-a]');if(s){RS.ans[s.dataset.a]=s.value;if(RS.res)delete RS.res[s.dataset.a];drawReading()}});
stage.addEventListener('input',e=>{if(!RS)return;const g=e.target.closest('.gapin');if(g)RS.ans[g.dataset.a]=g.value});
function creditReading(key,term,correct,answered){
  if(!term || !answered || RS.credited[key]===true || RS.credited[key]===correct)return;
  RS.credited[key]=correct;
  bump(term,correct);
}
function gradeReading(){const r=RS.r,a=RS.ans,res={};
r.comprehension.forEach((q,k)=>res['mc'+k]=a['mc'+k]===q.answer);
r.trueFalse.forEach((q,k)=>res['tf'+k]=a['tf'+k]===(q.answer?'True':'False'));
r.gaps.sentences.forEach((g,k)=>{res['gap'+k]=!!a['gap'+k]&&matchList(a['gap'+k],g.answers)==='ok';const t=byEn[g.answers[0]]||T.find(t=>g.answers.includes(t.en));creditReading('gap'+k,t,res['gap'+k],a['gap'+k]?.trim())});
r.match.forEach((e,k)=>{res['ma'+k]=a['ma'+k]===byEn[e].def;creditReading('ma'+k,byEn[e],res['ma'+k],a['ma'+k])});
const vals=Object.values(res);RS.res=res;RS.score=Math.round(100*vals.filter(Boolean).length/vals.length);
best[r.id]=Math.max(best[r.id]||0,RS.score);store.set('best',best);renderTop();drawReading()}

/* ================= GLOSSARY ================= */
function gloss(){const list=pool();stage.innerHTML=`<div class="label"><span>Glosario</span><span>${list.length} términos</span></div>
<input type="text" id="gq" placeholder="Buscar en inglés o español" style="margin-bottom:12px"><div class="scroll"><table class="stack"><thead><tr><th>English</th><th>Español</th><th>Definition</th><th>Diagrama</th><th>Dominio</th></tr></thead><tbody id="gb"></tbody></table></div>`;
const draw=()=>{const q=norm($('#gq').value);$('#gb').innerHTML=list.filter(t=>!q||norm(t.en+' '+t.es+' '+t.def).includes(q)).map(t=>{const l=Math.min(3,L(t));
return `<tr><td><button class="audio btn small" data-say="${esc(t.en)}" aria-label="Escuchar">▶</button> <b>${esc(t.en)}</b></td><td>${esc(t.es)}</td><td>${esc(t.def)}<br><span class="ex">${esc(t.ex)}</span></td><td>${plate(t)}</td><td><span class="lvl">${[1,2,3].map(k=>`<i style="${k<=l?'background:'+CCOL[t.cat]+';border-color:'+CCOL[t.cat]:''}"></i>`).join('')}</span></td></tr>`}).join('')};
$('#gq').addEventListener('input',draw);draw()}

function chooseUnit(value){unit=+value;store.set('unit',unit);cat='all';renderNav();renderTop();start()}
$('#utabs').addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(b)chooseUnit(b.dataset.u)});
$('#unit-select').addEventListener('change',e=>chooseUnit(e.target.value));
for(const u of units) $('#unit-select').add(new Option(u.menuLabel||u.label,u.id));
for(const [id,label] of MODES) $('#mode-select').add(new Option(label,id));
renderNav();renderTop();start();
}
