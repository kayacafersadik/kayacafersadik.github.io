// "Back to top" button, shown after the visitor has scrolled down.
(()=>{
const b=document.getElementById('totop');if(!b)return;
const update=()=>{b.hidden=scrollY<600};
addEventListener('scroll',update,{passive:true});update();
b.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
})();

// Project tabs: when the menu is used further down the page, bring the start of the chosen panel back into view.
document.querySelectorAll('.hubmenu [role=tab]').forEach(tab=>tab.addEventListener('click',()=>{const hub=tab.closest('.hub'),gap=hub.getBoundingClientRect().top-96;if(gap<0)scrollBy({top:gap,behavior:'instant'})}));

// Project carousel: loops, follows mouse drag and touch swipe, has side arrows, dots, and a play button (it does not move by itself).
(()=>{const GAP=18,DELAY=6000,calm=matchMedia('(prefers-reduced-motion: reduce)');
const per=v=>v.clientWidth>=860?3:v.clientWidth>=540?2:1;
const make=(tag,cls,label,text)=>{const e=document.createElement(tag);e.className=cls;if(label){e.type='button';e.setAttribute('aria-label',label)}if(text)e.textContent=text;return e};
const grids=[...document.querySelectorAll('.hubbody [role=tabpanel]:not(#panel-rnd) .grid')],every=grids.flatMap(g=>[...g.children]);
// Loose project links sit side by side in one row instead of stacking.
every.forEach(c=>{const links=[...c.querySelectorAll(':scope>a.small-link')];if(!links.length)return;[...c.childNodes].filter(n=>n.nodeType===3&&!n.textContent.trim()).forEach(n=>n.remove());c.querySelectorAll(':scope>p:empty').forEach(e=>e.remove());const row=make('div','owl-links');row.append(...links);c.append(row)});
// One card size per tab: measure that tab's cards at the current width, also while the tab is hidden.
const uniform=(w,host,cards)=>{const box=make('div','owl-measure grid owl-stage');box.style.width=w+'px';cards.forEach(c=>{const k=c.cloneNode(true);k.classList.remove('reveal');k.style.cssText='';box.append(k)});host.append(box);
const tallest=Math.max(0,...[...box.querySelectorAll('.owl-links')].map(r=>{r.style.minHeight='';return r.offsetHeight}));host.closest('.hubbody').style.setProperty('--links',tallest+'px');
const h=Math.ceil(Math.max(...[...box.children].map(c=>c.offsetHeight)));box.remove();return h};
grids.forEach(grid=>{
const originals=[...grid.children],total=originals.length;originals.forEach((c,i)=>c.dataset.i=i);
const root=make('div','owl'),view=make('div','owl-view'),prev=make('button','owl-nav owl-prev','Previous slide','‹'),next=make('button','owl-nav owl-next','Next slide','›'),foot=make('div','owl-foot'),dots=make('div','owl-dots'),play=make('button','owl-play','Pause','❚❚');
let on=false,step=0,busy=false,held=false,paused=true,seen=false,x0=null,dx=0,dragged=false;
const at=x=>grid.style.transform=`translate3d(${x}px,0,0)`,rest=()=>-step;
const mark=()=>{const i=+grid.children[1].dataset.i;[...dots.children].forEach((d,k)=>d.setAttribute('aria-current',k===i))};
const shift=dir=>{if(dir>0)grid.append(grid.firstElementChild);else grid.prepend(grid.lastElementChild)};
const slide=(dir,fast)=>{if(!on||busy)return;busy=true;const done=()=>{grid.style.transition='none';if(dir)shift(dir);at(rest());view.scrollLeft=0;busy=false;mark()};
if(calm.matches||fast){done();return}grid.style.transition='transform .55s cubic-bezier(.22,.7,.25,1)';at(rest()-dir*step);setTimeout(done,570)};
const goTo=i=>{if(busy)return;let k=[...grid.children].findIndex((c,p)=>p>0&&+c.dataset.i===i);if(k<0)return;k-=1;if(!k)return;
if(k===1){slide(1);return}grid.style.transition='none';while(+grid.children[1].dataset.i!==i)shift(1);at(rest());mark()};
originals.forEach((c,i)=>{const d=make('button','owl-dot',`Slide ${i+1}`);d.onclick=()=>goTo(i);dots.append(d)});
const layout=()=>{if(!view.clientWidth)return;const n=per(view),want=total>1&&total>=n,w=n===1?view.clientWidth*.88:(view.clientWidth-GAP*(n-1))/n;
const tall=uniform(w,root,originals);
grid.querySelectorAll('[data-clone]').forEach(c=>c.remove());originals.forEach(c=>grid.append(c));
on=want;root.classList.toggle('on',on);grid.style.transition='none';
if(!on){grid.style.transform='';originals.forEach(c=>{c.style.flexBasis='';c.style.height=tall+'px'});return}
if(total<n+2)originals.forEach(c=>{const k=c.cloneNode(true);k.dataset.clone='1';k.classList.remove('reveal');k.setAttribute('aria-hidden','true');k.querySelectorAll('a,button').forEach(a=>a.tabIndex=-1);grid.append(k)});
step=w+GAP;[...grid.children].forEach(c=>{c.style.flexBasis=w+'px';c.style.height=tall+'px'});shift(-1);at(rest());mark()};
prev.onclick=()=>slide(-1);next.onclick=()=>slide(1);
play.onclick=()=>{paused=!paused;play.textContent=paused?'▶':'❚❚';play.setAttribute('aria-label',paused?'Play':'Pause')};if(paused){play.textContent='▶';play.setAttribute('aria-label','Play')}
view.addEventListener('pointerdown',e=>{if(!on||busy||e.button)return;if(e.pointerType==='mouse')e.preventDefault();x0=e.clientX;dx=0;dragged=false});
addEventListener('pointermove',e=>{if(x0===null)return;dx=e.clientX-x0;if(Math.abs(dx)>6){dragged=true;root.classList.add('dragging')}if(dragged){grid.style.transition='none';at(rest()+Math.max(-step,Math.min(step,dx)))}});
const release=()=>{if(x0===null)return;x0=null;root.classList.remove('dragging');if(!dragged)return;const dir=Math.abs(dx)>Math.min(70,step*.2)?(dx<0?1:-1):0;
if(dir){slide(dir)}else{grid.style.transition='transform .3s';at(rest())}};
addEventListener('pointerup',release);addEventListener('pointercancel',release);
view.addEventListener('click',e=>{if(dragged){e.preventDefault();e.stopPropagation();dragged=false}},true);
view.addEventListener('dragstart',e=>e.preventDefault());
grid.addEventListener('focusin',e=>{const c=e.target.closest('.card');view.scrollLeft=0;if(!on||!c)return;const k=[...grid.children].indexOf(c);if(k<1||k>per(view))goTo(+c.dataset.i)});
root.addEventListener('pointerenter',()=>held=true);root.addEventListener('pointerleave',()=>held=false);
new IntersectionObserver(es=>seen=es[0].isIntersecting).observe(root);
setInterval(()=>{if(on&&!paused&&!held&&seen&&!document.hidden&&x0===null&&!root.contains(document.activeElement))slide(1)},DELAY);
let again=0;const words=new MutationObserver(()=>{clearTimeout(again);again=setTimeout(layout,60)});originals.forEach(c=>words.observe(c,{subtree:true,childList:true,characterData:true}));
grid.before(root);view.append(grid);foot.append(prev,dots,next,play);root.append(view,foot);
document.querySelectorAll('.hubmenu [role=tab]').forEach(t=>t.addEventListener('click',()=>setTimeout(()=>{if(view.clientWidth&&view.clientWidth!==width){width=view.clientWidth;layout()}},60)));
grid.classList.add('owl-stage');let width=0;new ResizeObserver(()=>{if(view.clientWidth&&view.clientWidth!==width){width=view.clientWidth;layout()}}).observe(view)})})();

// The whole project card opens the project: its first link is followed when the picture or text is clicked.
(()=>{const body=document.querySelector('.hubbody');if(!body)return;
body.addEventListener('click',e=>{const card=e.target.closest('.card'),link=card&&card.querySelector('a.small-link');
if(!link||e.target.closest('a,button,summary,input')||String(getSelection()))return;
if(e.metaKey||e.ctrlKey)open(link.href,'_blank','noopener');else link.click()})})();
