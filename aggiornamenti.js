'use strict';
(() => {
 const button=document.getElementById('check-version');
 const status=document.getElementById('update-status');
 const pull=document.getElementById('pull-status');
 const current=Number(button.dataset.version);
 let hideTimer=0,touch=null;
 const threshold=76;
 function showPull(message){
  clearTimeout(hideTimer);
  pull.textContent=message;
  pull.hidden=false;
 }
 function hidePull(){pull.hidden=true;pull.textContent='';}
 async function check(fromPull){
  if(button.disabled)return;
  button.disabled=true;
  const say=text=>{status.textContent=text;if(fromPull)showPull(text);};
  say('Verifica in corso…');
  let navigating=false;
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),8000);
  try{
   const url=new URL('version.json',location.href);
   url.searchParams.set('_',Date.now().toString());
   const response=await fetch(url,{cache:'no-store',signal:controller.signal});
   if(!response.ok)throw Error('version unavailable');
   const {version}=await response.json();
   if(!Number.isSafeInteger(version)||version<1)throw Error('invalid version');
   if(version>current){
    say('Apro la versione '+version+'…');
    const target=new URL(location.href);
    target.searchParams.set('v',String(version));
    target.searchParams.set('_',Date.now().toString());
    location.replace(target.href);
    navigating=true;
   }else{
    say('Sei già aggiornato (v'+current+').');
   }
  }catch{
   say(navigator.onLine===false?'Sei offline. Riprova quando sei online.':'Non riesco a verificare. Riprova tra poco.');
  }finally{
   clearTimeout(timer);
   if(!navigating){
    button.disabled=false;
    if(fromPull)hideTimer=setTimeout(hidePull,2800);
   }
  }
 }
 button.addEventListener('click',()=>check(false));
 function cancel(){
  const show=!!touch?.active;
  touch=null;
  if(show)hidePull();
 }
 document.addEventListener('touchstart',ev=>{
  if(touch)cancel();
  if(button.disabled||ev.touches.length!==1||window.scrollY>1||ev.target.closest?.('button,a,input,select,textarea,summary,audio,video,[contenteditable]'))return;
  const p=ev.touches[0];
  touch={id:p.identifier,x:p.clientX,y:p.clientY,dy:0,active:false};
 },{passive:true});
 document.addEventListener('touchmove',ev=>{
  if(!touch)return;
  if(ev.touches.length!==1||window.scrollY>1){cancel();return;}
  const p=ev.touches[0];
  if(p.identifier!==touch.id){cancel();return;}
  const x=Math.abs(p.clientX-touch.x), y=p.clientY-touch.y;
  if(y<-7||x>Math.max(14,y*1.1)){cancel();return;}
  if(y<12&&!touch.active)return;
  if(ev.cancelable)ev.preventDefault();
  touch.active=true;
  touch.dy=Math.max(0,y);
  showPull(touch.dy>=threshold?'Rilascia per aggiornare':'Trascina per aggiornare');
 },{passive:false});
 document.addEventListener('touchend',ev=>{
  if(!touch||ev.touches.length)return;
  const ready=touch.active&&touch.dy>=threshold&&window.scrollY<=1;
  cancel();
  if(ready)check(true);
 },{passive:true});
 document.addEventListener('touchcancel',cancel,{passive:true});
})();
