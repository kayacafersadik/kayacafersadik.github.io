// Developer-focused AI headlines with topic filters, from news.json (written by the daily GitHub Action).
// data-mode="home": the newest headline of each topic. Otherwise: the whole list.
(()=>{
const host=document.getElementById('ai-news');if(!host)return;
const base=new URL('../',document.currentScript.src);
const home=host.dataset.mode==='home';
const TOPICS=['tools','models','agents','salesforce','industry'];
// Small drawings for the home list, one per topic: our own art, so nothing is loaded from the news sites.
const ART={
tools:'<path d="M24 16 14 24l10 8M40 16l10 8-10 8M35 12l-6 24"/>',
models:'<rect x="22" y="14" width="20" height="20" rx="4"/><path d="M27 14V8M37 14V8M27 40v-6M37 40v-6M22 19h-6M22 29h-6M48 19h-6M48 29h-6"/>',
agents:'<circle cx="32" cy="13" r="5"/><circle cx="19" cy="35" r="5"/><circle cx="45" cy="35" r="5"/><path d="m29 17-7 14M35 17l7 14M24 35h16"/>',
salesforce:'<path d="M23 35a9 9 0 0 1-1-18 11 11 0 0 1 20 1 8.5 8.5 0 0 1 0 17z"/>',
industry:'<rect x="17" y="17" width="30" height="21" rx="4"/><path d="M26 17v-4h12v4M17 26h30"/>'};
const art=t=>{const s=el('span','ai-thumb ai-'+t);s.setAttribute('aria-hidden','true');s.innerHTML='<svg viewBox="0 0 64 48">'+(ART[t]||ART.industry)+'</svg>';return s};
const WORDS={
en:{title:'AI news for developers',all:'All',tools:'Coding tools',models:'Models & APIs',agents:'Agents & protocols',salesforce:'Salesforce',industry:'Industry & career',more:'All AI news ↗',note:'Headlines are in English and collected automatically each morning.'},
tr:{title:'Geliştiriciler için AI haberleri',all:'Tümü',tools:'Kodlama araçları',models:'Modeller ve API’ler',agents:'Ajanlar ve protokoller',salesforce:'Salesforce',industry:'Sektör ve meslek',more:'Tüm AI haberleri ↗',note:'Başlıklar İngilizcedir ve her sabah otomatik toplanır.'},
de:{title:'KI-News für Entwickler',all:'Alle',tools:'Coding-Tools',models:'Modelle & APIs',agents:'Agenten & Protokolle',salesforce:'Salesforce',industry:'Branche & Beruf',more:'Alle KI-News ↗',note:'Die Schlagzeilen sind auf Englisch und werden jeden Morgen automatisch gesammelt.'},
fr:{title:'Actualités IA pour développeurs',all:'Tout',tools:'Outils de code',models:'Modèles et API',agents:'Agents et protocoles',salesforce:'Salesforce',industry:'Secteur et métier',more:'Toutes les actualités IA ↗',note:'Les titres sont en anglais et collectés automatiquement chaque matin.'},
es:{title:'Noticias de IA para desarrolladores',all:'Todo',tools:'Herramientas de código',models:'Modelos y API',agents:'Agentes y protocolos',salesforce:'Salesforce',industry:'Sector y profesión',more:'Todas las noticias de IA ↗',note:'Los titulares están en inglés y se recogen automáticamente cada mañana.'}};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let items=[],topic='';
LANG_MORE.tables(WORDS);
function draw(){
  const w=WORDS[document.documentElement.lang.slice(0,2)]||WORDS.en;
  const locale=document.documentElement.lang||'en';
  host.replaceChildren();
  if(home)host.append(el('h3','',w.title));
  const chips=el('div','ai-chips');
  for(const k of ['',...TOPICS]){
    const b=el('button','ai-chip',k?w[k]:w.all);b.type='button';b.setAttribute('aria-pressed',String(k===topic));
    b.onclick=()=>{topic=k;draw();host.querySelector('[aria-pressed="true"]').focus()};
    chips.append(b);
  }
  let shown=topic?items.filter(i=>i.topic===topic):items;
  if(home)shown=topic?shown.slice(0,4):TOPICS.map(t=>items.find(i=>i.topic===t)).filter(Boolean);
  const list=el('ul','ai-list');
  for(const i of shown){
    const li=el('li'),a=el('a','',i.text);a.href=i.url;a.target='_blank';a.rel='noopener noreferrer';a.lang='en';
    const day=new Date(i.date+'T12:00:00').toLocaleDateString(locale,{day:'numeric',month:'short'});
    const meta=el('span','ai-meta',day+' · '+i.source+' · '+(w[i.topic]||i.topic));
    if(home){const text=el('div');text.append(meta,a);li.className='ai-pic';li.append(art(i.topic),text)}
    else li.append(meta,a);
    list.append(li);
  }
  host.append(chips,list,el('p','note',w.note));
  if(home){const m=el('a','small-link',w.more);m.href=new URL('blog/ai.html',base).href;host.append(m)}
}
fetch(new URL('news.json',base),{cache:'no-cache'})
  .then(r=>r.ok?r.json():Promise.reject(r.status))
  .then(n=>{
    items=(n.ai||[]).filter(i=>/^https:\/\//.test(i.url));
    if(!items.length)return;
    host.hidden=false;draw();
    new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  })
  .catch(()=>{}); // no news file, no list
})();
