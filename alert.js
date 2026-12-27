// Urgent announcements at the very top of the page. Nothing is shown when all is well.
// Two sources: serious incidents from official status pages (read live by the visitor's browser),
// and announcements written by hand in alerts.json.
(()=>{
const base=new URL('.',document.currentScript.src);
const SERIOUS=['major','critical'];
const TEXT={en:{critical:'Critical',warning:'Important',outage:'serious incident',details:'Details',close:'Close'},
tr:{critical:'Kritik',warning:'Önemli',outage:'ciddi arıza',details:'Ayrıntılar',close:'Kapat'},
de:{critical:'Kritisch',warning:'Wichtig',outage:'schwere Störung',details:'Details',close:'Schließen'},
fr:{critical:'Critique',warning:'Important',outage:'incident grave',details:'Détails',close:'Fermer'},
es:{critical:'Crítico',warning:'Importante',outage:'incidencia grave',details:'Detalles',close:'Cerrar'}};
window.LANG_MORE&&LANG_MORE.tables(TEXT);
const json=url=>fetch(url,{cache:'no-cache'}).then(r=>r.ok?r.json():Promise.reject(r.status));
const link=u=>/^https:\/\//.test(u||'')?u:'';
// Atlassian-style status pages (GitHub, Claude).
const statuspage=(name,host)=>()=>json(`https://${host}/api/v2/incidents/unresolved.json`).then(d=>
  d.incidents.filter(i=>SERIOUS.includes(i.impact)).map(i=>({id:i.id,level:i.impact==='critical'?'critical':'warning',service:name,text:i.name,url:link(i.shortlink)||`https://${host}/`})));
const SOURCES=[
  // Salesforce Trust: only open incidents it rates as major.
  ()=>json('https://api.status.salesforce.com/v1/incidents/active').then(d=>d.filter(i=>(i.IncidentImpacts||[]).some(x=>x.severity==='major'&&!x.endTime)).map(i=>{
    const x=i.IncidentImpacts.find(x=>x.severity==='major'&&!x.endTime),n=(i.instanceKeys||[]).length;
    const what=String(x.type||'incident').replace(/([a-z0-9])([A-Z])/g,'$1 $2').toLowerCase();
    return {id:'sf'+i.id,level:'critical',service:'Salesforce',text:what+(n?` (${n} instance${n>1?'s':''})`:''),url:'https://status.salesforce.com/incidents/'+encodeURIComponent(i.id)};
  })),
  statuspage('GitHub','www.githubstatus.com'),
  statuspage('Claude','status.claude.com'),
  // OpenAI's page only publishes an overall indicator.
  ()=>json('https://status.openai.com/api/v2/status.json').then(d=>SERIOUS.includes(d.status.indicator)?[{id:'openai-'+d.status.indicator,level:d.status.indicator==='critical'?'critical':'warning',service:'OpenAI',text:d.status.description,url:'https://status.openai.com/'}]:[]),
];
// Written by hand. "until" is required, so a forgotten announcement disappears by itself.
const manual=()=>json(new URL('alerts.json',base)).then(d=>(d.alerts||[]).filter(a=>Date.parse(a.until)>Date.now()).map(a=>({id:'m-'+a.id,level:a.level==='warning'?'warning':'critical',manual:a.text,url:link(a.url)})));
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const closed=()=>{try{return JSON.parse(sessionStorage.getItem('alerts-closed'))||[]}catch{return[]}};
const host=el('div','alerts');host.setAttribute('role','region');host.setAttribute('aria-live','polite');host.setAttribute('aria-label','Alerts');
document.body.prepend(host);
let items=[];
function draw(){
  const lang=(document.documentElement.lang||'en').slice(0,2),w=TEXT[lang]||TEXT.en,off=closed();
  host.replaceChildren(...items.filter(a=>!off.includes(a.id)).sort((a,b)=>(b.level==='critical')-(a.level==='critical')).slice(0,3).map(a=>{
    const row=el('div','alert '+a.level);
    const text=a.manual?(a.manual[lang]||a.manual.en||a.manual.tr||''):`${a.service}: ${w.outage} – ${a.text}`;
    row.append(el('strong','',w[a.level]),el('span','',text));
    if(a.url){const l=el('a','',w.details+' ↗');l.href=a.url;l.target='_blank';l.rel='noopener noreferrer';row.append(l)}
    const x=el('button','','×');x.type='button';x.setAttribute('aria-label',w.close);
    x.onclick=()=>{try{sessionStorage.setItem('alerts-closed',JSON.stringify([...closed(),a.id]))}catch{}items=items.filter(i=>i.id!==a.id);draw()};
    row.append(x);return row;
  }));
}
// The fixed menu and tickers move down by the banner's height.
new ResizeObserver(()=>document.documentElement.style.setProperty('--alert-h',host.offsetHeight+'px')).observe(host);
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
// A source that cannot be read adds nothing.
const load=()=>Promise.allSettled([manual(),...SOURCES.map(s=>s())]).then(r=>{items=r.flatMap(x=>x.status==='fulfilled'?x.value:[]);draw()});
load();setInterval(load,5*60*1000);
})();
