'use strict';
(() => {
 const sound=document.getElementById('sound');
 const buttons=[...document.querySelectorAll('[data-traccia]')];
 const status=document.getElementById('notice');
 const original=sound.getAttribute('src');
 const sources={voce:original,guida:'audio/tu-scendi-dalle-stelle-base-con-guida.mp3?v=31'};
 let selected='voce';
 for(const button of buttons)button.addEventListener('click',()=>{
  const next=button.dataset.traccia;
  if(next===selected||!Object.hasOwn(sources,next))return;
  sound.pause();
  selected=next;
  for(const item of buttons)item.setAttribute('aria-pressed',String(item===button));
  document.getElementById('restart').click();
  sound.src=sources[next];
  sound.load();
  document.getElementById('play').textContent='Avvia il canto';
  status.textContent='Traccia selezionata: '+button.textContent+'. Tocca «Avvia il canto».';
 });
})();
