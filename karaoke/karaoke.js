'use strict';
const byId=id=>document.getElementById(id);
const audio=byId('sound'),seek=byId('seek'),play=byId('play'),section=byId('section'),panel=byId('panel'),notice=byId('notice');
const current=byId('current'),future=byId('next'),display=byId('displayBtn'),cues=window.CANTO||[];
const attackRing=byId('attack-ring'),attackLead=2.2;
const refrainOpening=cues.find(x=>x.section==='Ritornello'&&x.words.length)?.text;
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
let drawKey='',elapsedKey=-1,frame=0,isBig=false,wentFull=false,wake=null,activeParts=[],prep=null,startOverride=null,lastSync=0;
const clock=s=>Number.isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'–:–';
const firstFor=n=>cues.find(x=>x.section===(/^\d+$/.test(n)?'Strofa '+n:n));
function indexAt(t) {
 let lo=0,hi=cues.length;
 while(lo<hi){const mid=(lo+hi)>>1;if(cues[mid].at<=t)lo=mid+1;else hi=mid;}
 return lo-1;
}
function makeRow(cue,text){
 const row=document.createElement('p');
 row.className='row';
 if(!cue?.words?.length){row.textContent=text||'';return {row,parts:[]};}
 const parts=[];
 cue.words.forEach((word,idx)=>{
  if(idx)row.append(' ');
  const group=document.createElement('span');group.className='word';
  word.forEach(([part,start,end])=>{
   const el=document.createElement('span');el.className='sy';el.textContent=part;
   parts.push({el,start,end,pct:null});group.append(el);
  });
  row.append(group);
 });
 return {row,parts};
}
function transition(slot,row,enabled){
 for(const el of slot.querySelectorAll('.leaving'))el.remove();
 const old=slot.firstElementChild;
 if(!enabled||reduce.matches||!old||!old.animate||!row.textContent){slot.replaceChildren(row);return;}
 const now=getComputedStyle(old).opacity;
 old.getAnimations().forEach(x=>x.cancel());
 old.classList.add('leaving');old.setAttribute('aria-hidden','true');
 old.animate([{opacity:now,transform:'translateY(0)'},{opacity:0,transform:'translateY(-.32em)'}],{duration:245,easing:'ease-in',fill:'forwards'}).finished.then(()=>old.remove(),()=>old.remove());
 slot.append(row);row.animate([{opacity:.18,transform:'translateY(.32em)'},{opacity:1,transform:'translateY(0)'}],{duration:360,easing:'cubic-bezier(.22,.65,.25,1)'});
}
function draw(direct=false){
 const t=audio.currentTime,idx=indexAt(t),pos=startOverride??idx,ended=audio.ended,started=!audio.paused||t>.05;
 const row=pos<0?null:cues[pos], upcoming=cues.slice(pos+1).find(x=>x.words.length)||null;
 const key=[started,ended,pos,isBig,startOverride!==null].join(':');
 if(key!==drawKey){
  drawKey=key;
  const intro=!started?'Tocca «Avvia il canto»':'Ascolta l’attacco';
  let text='',tag='',rowData=null,nextData=null;
  if(ended){tag='Fine';if(!isBig)text='Canto concluso';}
  else if(startOverride!==null){tag=row?.section||'Preparati';if(!isBig)text='Ascolta l’attacco';nextData=row?.words.length?row:upcoming;}
  else if(!row){tag=started?'Introduzione':'Pronti a cantare';if(!isBig)text=intro;nextData=upcoming;}
  else if(!row.words.length){tag=row.section;if(!isBig)text=row.section==='Interludio'?'Ascolta l’attacco':'Ascolta il finale';nextData=upcoming;}
  else{tag=row.section;rowData=row;nextData=upcoming;}
  section.textContent=tag;
  const a=makeRow(rowData,text),b=makeRow(nextData,'');
  const animated=!direct&&!audio.paused&&!audio.seeking;
  transition(current,a.row,animated);transition(future,b.row,animated);
  activeParts=a.parts;
  prep=nextData?.words?.length&&(!rowData||rowData.section!==nextData.section||(nextData.section==='Ritornello'&&nextData.text===refrainOpening))?nextData.at:null;
 }
 for(const s of activeParts){
  const entered=t+0.02>=s.start;
  if(entered!==s.pct){s.pct=entered;s.el.classList.toggle('sung',entered);}
 }
 const remaining=prep===null?0:prep-t;
 const inCountdown=remaining>0&&remaining<=attackLead;
 attackRing.classList.toggle('is-visible',inCountdown);
 if(inCountdown)attackRing.style.setProperty('--attack-fill',(100*remaining/attackLead).toFixed(2));
 if((!audio.paused||direct)&&Number.isFinite(audio.duration))seek.value=t;
 const sec=Math.floor(t);if(sec!==elapsedKey){elapsedKey=sec;byId('elapsed').textContent=clock(t);}
}
function redraw(){draw(true)}
function tick(){if(startOverride!==null&&audio.currentTime>=cues[startOverride].at)startOverride=null;draw();if(!audio.paused)frame=requestAnimationFrame(tick)}
async function wakeScreen(){if(navigator.wakeLock&&document.visibilityState==='visible'&&!audio.paused){try{if(!wake||wake.released)wake=await navigator.wakeLock.request('screen')}catch{}}}
function releaseScreen(){if(wake&&!wake.released)wake.release().catch(()=>{});wake=null}
audio.addEventListener('loadedmetadata',()=>{seek.max=audio.duration;byId('duration').textContent=clock(audio.duration);redraw()});
audio.addEventListener('error',()=>{notice.textContent='Audio non disponibile. Ricarica la pagina e riprova.'});
audio.addEventListener('play',()=>{notice.textContent='';play.textContent='Pausa';cancelAnimationFrame(frame);tick();wakeScreen()});
audio.addEventListener('pause',()=>{play.textContent=audio.currentTime>.05&&!audio.ended?'Riprendi':'Avvia il canto';cancelAnimationFrame(frame);redraw();releaseScreen()});
audio.addEventListener('ended',()=>{play.textContent='Ripeti il canto';redraw();releaseScreen()});
audio.addEventListener('seeked',redraw);
audio.addEventListener('timeupdate',()=>{if(audio.paused)redraw()});
function start(){if(audio.ended)audio.currentTime=0;audio.play().catch(()=>{notice.textContent='Tocca di nuovo «Avvia il canto» per far partire l’audio.'})}
play.addEventListener('click',()=>audio.paused||audio.ended?start():audio.pause());
byId('restart').addEventListener('click',()=>{startOverride=null;audio.currentTime=0;if(audio.paused)play.textContent='Avvia il canto';redraw()});
seek.addEventListener('input',()=>{if(Number.isFinite(audio.duration)){startOverride=null;const t=Number(seek.value);audio.currentTime=t;redraw();if(audio.paused)play.textContent=t>.05?'Riprendi':'Avvia il canto';}});
for(const button of document.querySelectorAll('[data-stanza]'))button.addEventListener('click',()=>{
 const target=firstFor(button.dataset.stanza);
 if(!target)return;
 startOverride=cues.indexOf(target);
 audio.currentTime=Math.max(0,target.at-3.1);
 redraw();if(audio.paused)start();
});
function mode(on){
 isBig=on;document.body.classList.toggle('projection',on);display.setAttribute('aria-pressed',String(on));redraw();
 if(on){panel.tabIndex=0;panel.focus({preventScroll:true});}
 else{panel.removeAttribute('tabindex');display.focus({preventScroll:true});}
}
async function leave(){
 mode(false);wentFull=false;
 if(document.fullscreenElement)try{await document.exitFullscreen()}catch{}
}
display.addEventListener('click',async()=>{
 if(isBig){await leave();return}
 mode(true);
 if(document.documentElement.requestFullscreen){try{await document.documentElement.requestFullscreen();if(isBig)wentFull=!!document.fullscreenElement;else if(document.fullscreenElement)await document.exitFullscreen();}catch{}}
});
panel.addEventListener('click',()=>{if(isBig)leave()});
document.addEventListener('keydown',e=>{if(isBig&&['Escape','Enter'].includes(e.key)){e.preventDefault();leave()}});
document.addEventListener('fullscreenchange',()=>{if(isBig&&wentFull&&!document.fullscreenElement){wentFull=false;mode(false)}});
document.addEventListener('visibilitychange',wakeScreen);
redraw();
