/* Offline UI, original text assets only; no telemetry, network, or personal data. */
(function(){
'use strict';
const game=EC.create(window.EC_STORY), key='ec-v2:'+game.story.id+':'+game.story.version;
const $=id=>document.getElementById(id);let s=game.init(),storageAvailable=true;
try{let raw=localStorage.getItem(key);if(raw){try{s=game.restore(JSON.parse(raw));}catch{localStorage.removeItem(key);}}}catch{storageAvailable=false;}
function persist(){try{if(!storageAvailable)throw Error();localStorage.setItem(key,JSON.stringify({story:s.story,version:s.version,history:s.history}));$('save-status').textContent='Progresso salvo neste aparelho';}catch{storageAvailable=false;$('save-status').textContent='Salvamento local indisponível';}}
function choose(id){s=game.step(s,id);persist();render(true);}
function restart(){s=game.init();persist();render(true);}
function render(focus=false){
 let sc=game.scene(s), opts=game.choices(s);
 $('title').textContent=sc.title;$('speaker').textContent=sc.speaker||'Narrador';$('storytext').textContent=sc.text+(sc.variants||[]).filter(v=>EC.matches(v.when,s)).map(v=>'\n'+v.text).join('');$('previous-response').hidden=!s.lastResponse;$('previous-response').textContent=s.lastResponse;
 $('chapter').textContent=sc.chapter||('MOMENTO '+String(s.history.length+1).padStart(2,'0'));
 $('progress').textContent=s.history.length+' decisão(ões) nesta trajetória';
 $('back').disabled=!s.history.length;$('choices').replaceChildren();$('hotspots').replaceChildren();$('ending').hidden=!sc.ending;
 let img=$('frame'), badge=$('badge');img.alt=sc.alt||'Representação provisória do cenário da cena';badge.hidden=false;badge.textContent=sc.assetStatus==='reuse'?'ARTE REUTILIZADA · PROVISÓRIA':'VISUAL PROVISÓRIO';
 img.onerror=()=>{img.onerror=null;img.src='assets/placeholder.svg';badge.textContent='VISUAL PROVISÓRIO';badge.hidden=false;};
 img.onload=()=>{badge.hidden=img.getAttribute('src')!=='assets/placeholder.svg'&&sc.assetStatus!=='reuse';};
 img.src=sc.asset||'assets/placeholder.svg';
 opts.forEach((c,i)=>{
   const btn=document.createElement('button'), num=document.createElement('span'), label=document.createElement('span');btn.type='button';btn.dataset.choice=c.id;num.className='num';num.textContent=String(i+1).padStart(2,'0');label.textContent=c.label;btn.append(num,label);btn.addEventListener('click',()=>choose(c.id));$('choices').append(btn);
   if(c.hotspot&&Number.isFinite(c.hotspot.x)&&Number.isFinite(c.hotspot.y)){let h=document.createElement('button');h.type='button';h.className='hotspot';h.textContent=i+1;h.title=c.label;h.setAttribute('aria-label',c.label);h.style.left=Math.max(4,Math.min(96,c.hotspot.x))+'%';h.style.top=Math.max(6,Math.min(94,c.hotspot.y))+'%';h.addEventListener('click',()=>choose(c.id));$('hotspots').append(h);}
 });
 if(sc.ending){$('reflection').textContent=sc.reflection||'Você pode recomeçar e explorar outra relação com os acontecimentos.';$('journey').replaceChildren();for(const h of s.history){const c=game.story.scenes[h.scene],opt=c.choices.find(x=>x.id===h.choice);if(c.choices.length<2)continue;const li=document.createElement('li');li.textContent=c.title+': '+opt.label;$('journey').append(li);}}
 if(focus)$('title').focus({preventScroll:true});
}
$('back').addEventListener('click',()=>{if(s.history.length){s=game.previous(s);persist();render(true);}});
$('replay').addEventListener('click',()=>{if(!s.history.length||window.confirm('Recomeçar esta trajetória?'))restart();});
$('again').addEventListener('click',restart);
$('help').addEventListener('click',()=>{const g=$('guide');g.hidden=!g.hidden;$('help').setAttribute('aria-expanded',String(!g.hidden));});
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;if(/^[1-9]$/.test(e.key)){let c=game.choices(s)[Number(e.key)-1];if(c){e.preventDefault();choose(c.id);}}});
render();persist();
})();
