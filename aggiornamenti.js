'use strict';
(() => {
 const button=document.getElementById('check-version');
 const status=document.getElementById('update-status');
 const current=Number(button.dataset.version);
 button.addEventListener('click',async()=>{
  if(button.disabled)return;
  button.disabled=true;
  status.textContent='Verifica in corso…';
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
    status.textContent='Apro la versione '+version+'…';
    const target=new URL(location.href);
    target.searchParams.set('v',String(version));
    target.searchParams.set('_',Date.now().toString());
    location.replace(target.href);
    navigating=true;
   }else{
    status.textContent='Sei già aggiornato (v'+current+').';
   }
  }catch{
   status.textContent=navigator.onLine===false?'Sei offline. Riprova quando sei online.':'Non riesco a verificare. Riprova tra poco.';
  }finally{
   clearTimeout(timer);
   if(!navigating)button.disabled=false;
  }
 });
})();
