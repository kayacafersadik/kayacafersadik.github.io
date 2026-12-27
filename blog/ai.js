// Developer-focused AI headlines with topic filters, from news.json (written by the daily GitHub Action).
// data-mode="home": the newest headline of each topic. Otherwise: the whole list.
(()=>{
const host=document.getElementById('ai-news');if(!host)return;
const base=new URL('../',document.currentScript.src);
const home=host.dataset.mode==='home';
const TOPICS=['tools','models','agents','salesforce','industry'];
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
    li.append(el('span','ai-meta',day+' · '+i.source+' · '+(w[i.topic]||i.topic)),a);list.append(li);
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
