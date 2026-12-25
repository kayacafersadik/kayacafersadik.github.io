// "Back to top" button, shown after the visitor has scrolled down.
(()=>{
const b=document.getElementById('totop');if(!b)return;
const update=()=>{b.hidden=scrollY<600};
addEventListener('scroll',update,{passive:true});update();
b.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
})();
