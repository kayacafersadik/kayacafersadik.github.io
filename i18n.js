(()=>{'use strict';
// English needs no table. For any other language lang-data.js has loaded i18n-data.js.
const D=window.PAGE_TEXT||{},LANGS=['en','tr','de','fr','es','hi','zh','ja','id','ar'],ATTR=['aria-label','placeholder','alt'];
for(const k in D)D[k].push(...LANG_MORE.row(k));
// Pages without their own menu get the home page's menu button; added first so it is translated too.
const bar=document.querySelector('nav.nav'),links=bar&&bar.querySelector('.links'),acts=bar&&bar.querySelector('.actions');
if(links&&acts&&!document.getElementById('menu-toggle')){
const b=document.createElement('button');b.type='button';b.id='menu-toggle';b.className='iconbtn sub-menu';b.setAttribute('aria-label','Open navigation');b.setAttribute('aria-expanded','false');
b.innerHTML='<svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
acts.append(b);
const show=open=>{bar.classList.toggle('open',open);b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?'Close navigation':'Open navigation')};
b.addEventListener('click',()=>show(!bar.classList.contains('open')));
links.addEventListener('click',()=>show(false));
addEventListener('click',e=>{if(!bar.contains(e.target))show(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){show(false);b.focus()}});
}
const sel=document.getElementById('lang');
const texts=[],attrs=[];
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
for(let n;n=w.nextNode();){const k=n.nodeValue.trim();if(D[k]&&!n.parentElement.closest('script,style,#code-content'))texts.push([n,n.nodeValue,k])}
document.querySelectorAll('[aria-label],[placeholder],[alt]').forEach(e=>ATTR.forEach(a=>{const k=e.getAttribute(a);if(D[k]&&e.id!=='theme'&&e.id!=='menu-toggle')attrs.push([e,a,k])}));
const title=document.title;let lang='en';
const t=k=>lang==='en'||!D[k]?k:D[k][LANGS.indexOf(lang)-1];
// The theme and menu buttons get their label from the page script, so translate after it writes.
const buttons=['theme','menu-toggle'].map(id=>document.getElementById(id)).filter(Boolean);
const source=new Map();
function label(e){const now=e.getAttribute('aria-label');if(D[now])source.set(e,now);const k=source.get(e);if(k&&now!==t(k))e.setAttribute('aria-label',t(k))}
buttons.forEach(e=>new MutationObserver(()=>label(e)).observe(e,{attributeFilter:['aria-label']}));
// The carousel is built by a deferred script, so its buttons are picked up once those have run.
addEventListener('DOMContentLoaded',()=>document.querySelectorAll('.owl-nav,.owl-play').forEach(e=>{buttons.push(e);new MutationObserver(()=>label(e)).observe(e,{attributeFilter:['aria-label']});label(e)}));
function apply(l){lang=LANGS.includes(l)?l:'en';document.documentElement.lang=lang;document.title=t(title);
texts.forEach(([n,raw,k])=>n.nodeValue=raw.replace(k,()=>t(k)));attrs.forEach(([e,a,k])=>e.setAttribute(a,t(k)));buttons.forEach(label);sel.value=lang}
let saved=null;try{saved=localStorage.getItem('lang')}catch{}
const asked=new URLSearchParams(location.search).get('lang');
// Country is read from the device time zone: no location service and no network request.
const ZONES={tr:['Europe/Istanbul','Asia/Istanbul'],de:['Europe/Berlin','Europe/Vienna','Europe/Zurich'],fr:['Europe/Paris'],es:['Europe/Madrid','Atlantic/Canary'],...LANG_MORE.zones};
function guess(){let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone}catch{}const own=(navigator.language||'en').slice(0,2).toLowerCase();
// Switzerland has several languages, so a supported browser language wins there.
if(z==='Europe/Zurich'&&LANGS.includes(own))return own;return Object.keys(ZONES).find(l=>ZONES[l].includes(z))||own}
apply(asked||saved||guess());
const term=document.getElementById('terminal');
if(term)new MutationObserver(list=>list.forEach(m=>m.addedNodes.forEach(node=>{if(node.nodeType!==1)return;const tw=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);for(let n;n=tw.nextNode();){const k=n.nodeValue.trim();if(D[k]&&!n.parentElement.closest('script,style,#code-content')){const raw=n.nodeValue;texts.push([n,raw,k]);n.nodeValue=raw.replace(k,()=>t(k))}}}))).observe(term,{childList:true,subtree:true});
sel.addEventListener('change',()=>{apply(sel.value);try{localStorage.setItem('lang',sel.value)}catch{}});
})();
