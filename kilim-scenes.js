// Plays each .scene as a short walkthrough. Without this script every picture is shown in order.
(()=>{'use strict';
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// A .scene without a .stage is plain text and a picture; only staged ones are played.
document.querySelectorAll('.scene').forEach(scene=>{
if(!scene.querySelector('.stage'))return;
const stage=scene.querySelector('.stage'),frames=[...stage.querySelectorAll('.frame')],spot=stage.querySelector('.spot'),buttons=[...scene.querySelectorAll('.k-steps button')];
let at=0,timer=0,seen=false,held=false;
scene.classList.add('js');
// The stage takes the tallest picture, so nothing jumps between steps.
stage.style.aspectRatio=scene.dataset.ratio;
function show(n){at=(n+frames.length)%frames.length;
frames.forEach((f,i)=>f.classList.toggle('on',i===at));
buttons.forEach((b,i)=>b.setAttribute('aria-current',i===at?'step':'false'));
const W=stage.clientWidth,near=W<600&&frames[0].dataset.focus,zoom=near?2.3:1;
// On a narrow screen each picture is enlarged around the part the step is about.
if(near&&frames[0].naturalWidth)stage.style.aspectRatio=(frames[0].naturalWidth/(frames[0].naturalHeight*zoom));else stage.style.aspectRatio=scene.dataset.ratio;
const left=f=>near?-Math.min(Math.max(W*zoom*f.dataset.focus/100-W/2,0),W*(zoom-1)):0;
frames.forEach(f=>{f.style.width=zoom*100+'%';f.style.maxWidth='none';f.style.left=left(f)+'px'});
const to=frames[at].dataset.spot;spot.hidden=!to;
if(to){const [x,y]=to.split(',');const f=frames[at],sx=left(f)+W*zoom*x/100;
spot.hidden=sx<0||sx>W;spot.style.left=sx+'px';spot.style.top=(W*zoom*f.naturalHeight/f.naturalWidth*y/100)+'px'}}
function play(){clearTimeout(timer);if(still||held||!seen)return;timer=setTimeout(()=>{show(at+1);play()},at===frames.length-1?3600:2600)}
buttons.forEach((b,i)=>b.addEventListener('click',()=>{held=true;clearTimeout(timer);show(i)}));
addEventListener('resize',()=>show(at));
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){show(at);play()}else clearTimeout(timer)},{threshold:.5}).observe(stage);
frames[0].addEventListener('load',()=>show(at));
show(0);
});
})();
