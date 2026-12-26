// Plays the steps of a .demo block. Without this script every screenshot is simply shown.
(()=>{'use strict';
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.demo').forEach(demo=>{
const shots=[...demo.querySelectorAll('.demo-shot')],steps=[...demo.querySelectorAll('.demo-steps li')];
const toggle=demo.querySelector('.demo-toggle');
let at=0;
function show(n){at=(n+steps.length)%steps.length;
shots.forEach((s,i)=>s.classList.toggle('on',i===at));
steps.forEach((s,i)=>{s.classList.toggle('on',i===at);s.querySelector('button').setAttribute('aria-current',i===at?'step':'false')})}
function pause(on){demo.classList.toggle('paused',on)}
demo.classList.add('js');
steps.forEach((step,i)=>{
step.querySelector('button').addEventListener('click',()=>{show(i);pause(true)});
step.querySelector('i').addEventListener('animationend',()=>show(i+1))});
toggle.hidden=false;
toggle.addEventListener('click',()=>pause(!demo.classList.contains('paused')));
if(still)pause(true);
// Start only when the demo is on screen, so the first step is not missed.
new IntersectionObserver((entries,watch)=>{if(!entries[0].isIntersecting)return;show(0);watch.disconnect()},{threshold:.4}).observe(demo);
});
})();
