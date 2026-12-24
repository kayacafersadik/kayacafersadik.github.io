// A small cloud rises from where a button or link is clicked. Our own shape, not a logo.
(()=>{'use strict';
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const CLOUD="M7 18a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 8.6 4.7 4.7 0 0 1 17.5 18z";
const svg='url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="'+CLOUD+'" fill="#6cc4ff" stroke="#fff" stroke-width="1.2"/></svg>')+'") center/contain no-repeat';
const style=document.createElement('style');
style.textContent='.cloud-pop{position:fixed;width:30px;height:30px;margin:-15px 0 0 -15px;pointer-events:none;z-index:2000;background:'+svg+';animation:cloud-pop .6s ease-out forwards}@keyframes cloud-pop{from{transform:scale(.3);opacity:1}to{transform:translateY(-26px) scale(1.15);opacity:0}}'
+'.vrun:disabled{cursor:progress}.vrun:disabled::after{content:"";display:inline-block;width:16px;height:16px;margin-left:8px;vertical-align:-3px;background:'+svg+';animation:cloud-bob .7s ease-in-out infinite alternate}@keyframes cloud-bob{from{transform:translateY(-2px)}to{transform:translateY(2px)}}';
document.head.append(style);
addEventListener('click',e=>{if(!e.clientX&&!e.clientY||!e.target.closest('a,button,summary'))return;
const c=document.createElement('i');c.className='cloud-pop';c.setAttribute('aria-hidden','true');c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';document.body.append(c);c.addEventListener('animationend',()=>c.remove())},true);
})();
