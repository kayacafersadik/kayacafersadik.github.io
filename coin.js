// The profile photo turns like a medallion: hover with a mouse, tap or press Enter otherwise.
(()=>{
const coin=document.getElementById('coin');if(!coin)return;
const hover=matchMedia('(hover: hover)');
coin.addEventListener('click',e=>{
  if(hover.matches&&e.detail)return; // a mouse already flips it by hovering
  coin.setAttribute('aria-pressed',String(coin.classList.toggle('flipped')));
});
// One small nudge after load, so visitors notice it turns.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setTimeout(()=>coin.classList.add('hint'),1500);
coin.addEventListener('animationend',()=>coin.classList.remove('hint'));
})();
