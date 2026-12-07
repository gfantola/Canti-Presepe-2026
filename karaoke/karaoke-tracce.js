'use strict';
(() => {
 const selector=document.getElementById('karaoke-tracks');
 if(!selector)return;
 const sound=document.getElementById('sound');
 const buttons=[...selector.querySelectorAll('[data-traccia]')];
 const status=document.getElementById('notice');
 const original=sound.getAttribute('src');
 const sources={voce:original,guida:selector.dataset.baseSrc};
 let selected='voce';
 for(const button of buttons)button.addEventListener('click',()=>{
  const next=button.dataset.traccia;
  if(next===selected||!Object.hasOwn(sources,next)||!sources[next])return;
  sound.pause();
  document.getElementById('restart').click();
  selected=next;
  for(const item of buttons)item.setAttribute('aria-pressed',String(item===button));
  sound.src=sources[next];
  sound.load();
  document.getElementById('play').textContent='Avvia il canto';
  status.textContent='Traccia selezionata: '+button.textContent+'. Tocca «Avvia il canto».';
 });
})();
