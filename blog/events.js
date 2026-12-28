// One event list with search and filters: time, kind and place. An event counts as completed once its last day has passed.
(async()=>{
const list=document.getElementById('event-list'),bar=document.getElementById('event-filters'),more=document.getElementById('event-more');if(!list)return;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let all=[];try{all=await (await fetch('events.json',{cache:'no-cache'})).json()}catch{}
let words={};try{words=await (await fetch('events-lang.json',{cache:'no-cache'})).json()}catch{}
// Order of the translations in events-lang.json.
const say=s=>words[s]?.[['tr','de','fr','es','hi','zh','ja','id','ar'].indexOf(document.documentElement.lang)]??s;
const d=new Date(),today=[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
all.forEach(e=>{e.past=!!e.done||(e.end||e.start)<today;e.find=fold([e.title,e.details,e.text,...(words[e.details]||[]),...(words[e.text]||[]),e.url,e.type,e.source].join(' '))});
const HUE={webinar:195,conference:255,seminar:325,video:12};
const ICON={webinar:'💻',conference:'🎤',seminar:'🤝',video:'🎬',upcoming:'⏳',past:'✅',online:'🌐',turkiye:'🇹🇷',america:'🌎',europe:'🌍','':'✨'};
const ROW={time:['📅',150],type:['🏷️',265],place:['📍',25]};
const KIND={webinar:'Webinar',conference:'Conference',seminar:'Seminar & meetup',video:'Video'};
const GROUPS={time:['When',[['upcoming','Upcoming'],['past','Past'],['','All']]],
 type:['Type',[['','All'],...Object.entries(KIND)]],
 place:['Where',[['','All'],['online','Online'],['turkiye','Türkiye'],['america','America'],['europe','Europe']]]};
const pick={time:'upcoming',type:'',place:''},FIRST=6;let everything=false,query='';
const match=(e,p)=>(!p.time||(p.time==='past')===e.past)&&(!p.type||e.type===p.type)&&(!p.place||e.places.includes(p.place))&&(!query||e.find.includes(query));
function button(label,pressed,on){const b=el('button','chip',label);b.type='button';if(pressed!=null)b.setAttribute('aria-pressed',pressed);b.onclick=on;return b}
const input=el('input');input.type='search';input.placeholder='Search events';input.setAttribute('aria-label','Search events');
input.oninput=()=>{query=fold(input.value.trim());
 // A search looks through everything, not only what is ahead.
 if(query)pick.time='';else if(!everything)pick.time='upcoming';draw()};
const rows=el('div','event-rows');bar.append(input,rows);
// The date line and the description are written in the chosen language; event titles stay as the organizer wrote them.
function when(e){
 const lang=document.documentElement.lang||'en',locale=lang==='en'?'en-GB':lang,fmt=new Intl.DateTimeFormat(locale,{day:'numeric',month:'long',year:'numeric'});
 const at=s=>new Date(s+'T12:00:00'),date=!e.start?'':e.end?fmt.formatRange(at(e.start),at(e.end)):fmt.format(at(e.start));
 const who=e.source==='salesforce'?'Salesforce':say('Community');
 const place=say(e.details);
 return [date,place,place.includes(who)?'':who].filter(Boolean).join(' · ')}
function dateBox(e){
 const box=el('span','datebox');box.setAttribute('aria-hidden','true');
 if(!e.start){box.append(el('b','',e.type==='video'?'▶':e.badge));return box}
 const day=new Date(e.start+'T12:00:00'),lang=document.documentElement.lang||'en';
 box.append(el('b','',day.getDate()),el('small','',day.toLocaleDateString(lang,{month:'short'})));return box}
function card(e,next){
 const a=el('a','card link event'+(e.past?' past':'')+(next?' next':''));a.href=e.url;a.target='_blank';a.rel='noopener noreferrer';a.style.setProperty('--h',HUE[e.type]);
 const tags=el('div','tags');
 if(next)tags.append(el('p','meta tag hot','⭐ Coming soon'));
 tags.append(el('p','meta tag kind',ICON[e.type]+' '+KIND[e.type]));
 if(e.past)tags.append(el('p','meta tag','✓ Completed'));
 if(e.recording)tags.append(el('p','meta tag','▶ Watch on demand'));
 if(e.attended)tags.append(el('p','meta tag attended','✓ Attended'));
 const body=el('div','body');body.append(tags,el('h3','',e.title+' ↗'),el('p','dates',when(e)));
 if(e.text)body.append(el('p','',say(e.text)));
 a.append(dateBox(e),body);return a}
function draw(){
 rows.replaceChildren(...Object.entries(GROUPS).map(([key,[name,options]])=>{const row=el('div','event-row');row.style.setProperty('--h',ROW[key][1]);const chips=el('div','chips'+(key==='time'?' seg':''));
  chips.append(...options.map(([v,label])=>{const n=all.filter(e=>match(e,{...pick,[key]:v})).length,b=button(ICON[v]+' '+label+' '+n,pick[key]===v,()=>{pick[key]=v;draw()});
   if(!n&&pick[key]!==v)b.disabled=true;if(key==='type'&&v)b.style.setProperty('--h',HUE[v]);return b}));
  row.append(el('p','meta rowname',ROW[key][0]+' '+name),chips);return row}));
 const hits=all.filter(e=>match(e,pick)).sort((a,b)=>a.past-b.past||(a.past?(b.start||'').localeCompare(a.start||''):a.start.localeCompare(b.start)));
 const plain=!pick.type&&!pick.place&&!query,short=!everything&&pick.time==='upcoming'&&plain&&hits.length>FIRST;
 const groups=new Map();
 (short?hits.slice(0,FIRST):hits).forEach((e,i)=>{const name=e.start?new Date(e.start+'T12:00:00').toLocaleDateString('en-GB',{month:'long',year:'numeric'}):'Recordings';
  if(!groups.has(name))groups.set(name,el('div','tiles'));groups.get(name).append(card(e,i===0&&!e.past&&plain))});
 list.replaceChildren(...(hits.length?[...groups].flatMap(([name,tiles])=>[el('h2',name==='Recordings'?'':'month',name),tiles]):[el('div','card',say('Nothing matches these filters.'))]));
 const whole=!pick.time&&plain;
 more.replaceChildren(whole?button('Show upcoming only',null,()=>{pick.time='upcoming';everything=false;draw()})
  :button('See all events '+all.length,null,()=>{pick.time=pick.type=pick.place='';query=input.value='';everything=true;draw()}))}
draw();
// Short month names follow the chosen language.
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
