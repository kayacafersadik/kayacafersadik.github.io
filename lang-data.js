// Language loader. The scripts that hold their own English, Turkish, German, French and Spanish texts add the other
// five to them from LANG_MORE. The large tables are loaded only for a visitor who needs them:
// lang-more.js for hi, zh, ja, id and ar; i18n-data.js (page text) for any language but English, outside the blog.
(()=>{'use strict';
const CODES=['hi','zh','ja','id','ar'];
// Device time zones that pick a language. India has none: most visitors there read English, so only a Hindi browser gets Hindi.
const ZONES={zh:['Asia/Shanghai'],ja:['Asia/Tokyo'],id:['Asia/Jakarta','Asia/Pontianak','Asia/Makassar','Asia/Jayapura'],ar:['Asia/Riyadh','Africa/Cairo']};
const rows=()=>window.LANG_ROWS||{};
const row=s=>rows()[s]||CODES.map(()=>s);
// A copy of an English table in one language. Links and other texts without a row stay as they are.
const copy=(v,i)=>typeof v==='string'?(rows()[v]?rows()[v][i]:v):Array.isArray(v)?v.map(x=>copy(x,i)):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,copy(x,i)])):v;
// The language the page will open in, chosen the same way as in i18n.js: ?lang, the saved choice, then time zone and browser.
const ALL=['en','tr','de','fr','es',...CODES];
const HOME={tr:['Europe/Istanbul','Asia/Istanbul'],de:['Europe/Berlin','Europe/Vienna','Europe/Zurich'],fr:['Europe/Paris'],es:['Europe/Madrid','Atlantic/Canary'],...ZONES};
function pick(){let saved=null;try{saved=localStorage.getItem('lang')}catch{}
const asked=new URLSearchParams(location.search).get('lang');
let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone}catch{}const own=(navigator.language||'en').slice(0,2).toLowerCase();
const l=asked||saved||(z==='Europe/Zurich'&&ALL.includes(own)?own:Object.keys(HOME).find(k=>HOME[k].includes(z))||own);
return ALL.includes(l)?l:'en'}
const here=document.currentScript.src,inBlog=/\/blog\//.test(location.pathname);
const needs=l=>[CODES.includes(l)&&!window.LANG_ROWS&&'lang-more.js',l!=='en'&&ALL.includes(l)&&!inBlog&&!window.PAGE_TEXT&&'i18n-data.js'].filter(Boolean);
// document.write keeps the order: the table is there before the next script on the page runs.
for(const file of needs(pick()))document.write('<script src="'+new URL(file,here).href+'"><\/script>');
// Choosing a language whose table was not loaded reloads the page in it, before any other listener sees the change.
document.addEventListener('change',e=>{if(e.target.id!=='lang'||!needs(e.target.value).length)return;
e.stopImmediatePropagation();const url=new URL(location.href);url.searchParams.delete('lang');
try{localStorage.setItem('lang',e.target.value)}catch{url.searchParams.set('lang',e.target.value)}
if(url.href===location.href)location.reload();else location.replace(url)},true);
// Arabic reads right to left. The direction follows the page language, whichever script sets it.
const root=document.documentElement,direction=()=>{root.dir=root.lang==='ar'?'rtl':'ltr'};
new MutationObserver(direction).observe(root,{attributeFilter:['lang']});
// Flags beside the language codes. Windows has no flag emoji (it would show the two letters twice), so it keeps the codes.
if(!/Windows/.test(navigator.userAgent))addEventListener('DOMContentLoaded',()=>{
const F={en:'🇬🇧',tr:'🇹🇷',de:'🇩🇪',fr:'🇫🇷',es:'🇪🇸',hi:'🇮🇳',zh:'🇨🇳',ja:'🇯🇵',id:'🇮🇩',ar:'🇸🇦'};
for(const o of document.querySelectorAll('#lang option'))if(F[o.value])o.textContent=F[o.value]+' '+o.textContent;
});
window.LANG_MORE={codes:CODES,zones:ZONES,row,
  tables(t){CODES.forEach((c,i)=>t[c]=copy(t.en,i));return t},
  lists(v){if(Array.isArray(v)){if(v.length===5&&v.every(x=>typeof x==='string'))v.push(...row(v[0]));else v.forEach(x=>this.lists(x))}else if(v&&typeof v==='object')Object.values(v).forEach(x=>this.lists(x))}};
})();
