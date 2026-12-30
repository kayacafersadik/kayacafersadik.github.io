(()=>{
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const day=d=>new Date(d+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
const row=p=>{const a=el('a','row post');a.href=p.url;const pic=el('img','thumb');pic.src='covers/'+p.url.replace('.html','')+(p.img||'.svg');pic.alt='';pic.width=132;pic.height=66;pic.loading='lazy';pic.onerror=()=>pic.remove();const t=el('div'),m=el('p','meta');m.append(el('span','tag '+p.cat,CATEGORIES[p.cat]),' '+day(p.date)+' · '+p.min+' min read');t.append(m,el('h3','',p.title),el('p','',p.text));a.append(pic,t);return a};
const main=document.querySelector('main'),list=document.getElementById('posts'),more=document.getElementById('more');
// Everything under the menu becomes the reading column; the side column sits next to it.
const side=el('aside','rail'),col=el('div','col'),grid=el('div','blog-grid');
// The news tickers stay outside the two columns, so their headlines have the full width of the page.
const above=document.getElementById('news-sf'),below=document.getElementById('news-site');
col.append(...[...main.children].filter(e=>!e.classList.contains('topnav')&&e!==above&&e!==below));grid.append(col,side);main.append(...[above,grid,below].filter(Boolean));main.classList.add('wide');
const box=(title,cls)=>{const b=el('section','card side'+(cls?' '+cls:''));if(title)b.append(el('h2','',title));return b};
const link=(href,text,cls)=>{const a=el('a',cls,text);a.href=href;return a};
let topics=null;
if(list){
const about=box('','about'),pic=el('img');pic.src='../mascot.svg';pic.alt='';pic.width=64;pic.height=72;
about.append(pic,el('strong','','Cafer Sadık Kaya'),el('p','','Salesforce developer. I write about Salesforce and AI-assisted development.'),link('../','See my portfolio'));
topics=box('Topics','topics');
const road=box('🗺️ New here, or changing role?');road.classList.add('road');road.append(el('p','','Pick a role and follow its Salesforce learning path, in Turkish and English.'),link('../learn/','Start the roadmap'));
const events=box('🎟️ Events');events.classList.add('events');events.append(el('p','','Salesforce events in Türkiye, America and Europe, and which ones I went to.'),link('events.html','See events'));
const stock=box('CRM stock');stock.classList.add('stock');stock.hidden=true;
fetch('../stock.json').then(r=>r.ok?r.json():null).then(d=>{
  if(!d||!d.price)return;
  stock.hidden=false;
  const chg=d.changePercent||0, up=chg>=0;
  const row=el('p','stock-row');
  row.append(el('strong','','$'+d.price.toFixed(2)),' ',el('span','stock-chg '+(up?'up':'down'),(up?'▲':'▼')+' '+Math.abs(chg)+'%'));
  const meta=el('p','meta', (d.exchange||'NYSE')+' · '+d.symbol+' · updated '+new Date(d.updated).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}));
  stock.append(row,meta,link('https://www.google.com/finance/quote/CRM:NYSE','See more','stock-link'));
}).catch(()=>{});

const feed=box('Follow');feed.append(el('p','','New posts in your feed reader.'),link('feed.xml','RSS feed'));
side.append(about,topics,road,events,stock,feed);
const chips=document.getElementById('chips'),search=document.getElementById('search'),empty=document.getElementById('empty');
const asked=new URLSearchParams(location.search).get('cat');let cat=CATEGORIES[asked]?asked:'';
const draw=()=>{const q=search.value.trim().toLowerCase();
const found=POSTS.filter(p=>(!cat||p.cat===cat)&&(!q||(p.title+' '+p.text+' '+CATEGORIES[p.cat]+' '+Object.values((typeof POST_NAMES!=='undefined'&&POST_NAMES[p.url])||{}).join(' ')).toLowerCase().includes(q)));
list.replaceChildren();let month='';
for(const p of found){const m=new Date(p.date+'T12:00:00').toLocaleDateString('en-GB',{month:'long',year:'numeric'});if(m!==month){month=m;list.append(el('h2','month',m))}list.append(row(p))}
empty.hidden=found.length>0;
topics.querySelectorAll('.topic').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===cat));
chips.replaceChildren(...[['','All'],...Object.entries(CATEGORIES)].map(([k,name])=>{const n=POSTS.filter(p=>!k||p.cat===k).length,b=el('button','chip',name+' '+n);b.type='button';b.setAttribute('aria-pressed',k===cat);b.onclick=()=>{cat=k;history.replaceState(null,'',k?'?cat='+k:location.pathname);draw()};return b}))};
topics.append(...[['','All posts'],...Object.entries(CATEGORIES)].map(([k,name])=>{const b=el('button','topic');b.type='button';b.dataset.k=k;b.append(el('span','',name),el('span','n',POSTS.filter(p=>!k||p.cat===k).length));b.onclick=()=>{cat=k;history.replaceState(null,'',k?'?cat='+k:location.pathname);draw()};return b}));
search.addEventListener('input',draw);draw();
}
if(more){const here=location.pathname.split('/').pop(),me=POSTS.find(p=>p.url===here||p.url===here+'.html');if(me){
const rest=POSTS.filter(p=>p!==me).sort((a,b)=>(b.cat===me.cat)-(a.cat===me.cat)).slice(0,2);more.append(el('h2','month','Related posts'),...rest.map(row));
const i=POSTS.indexOf(me),step=el('nav','step');step.setAttribute('aria-label','Previous and next post');
// POSTS is newest first, so the older post is the next one in the list.
for(const [p,label,cls] of [[POSTS[i+1],'Previous post','prev'],[POSTS[i-1],'Next post','next']])if(p){const a=link(p.url,'',cls);a.append(el('span','meta',label),el('strong','',p.title));step.append(a)}
more.append(step)}
const heads=[...col.querySelectorAll(':scope > h2')];
if(heads.length){const toc=(tag,cls)=>{const b=el(tag,cls),ol=el('ol');heads.forEach((h,n)=>{if(!h.id)h.id='s'+(n+1);const li=el('li');li.append(link('#'+h.id,h.textContent));ol.append(li)});b.append(el(tag==='details'?'summary':'h2','','On this page'),ol);return b};
side.append(toc('section','card side toc'));col.insertBefore(toc('details','toc-small'),col.querySelector(':scope > p:not(.meta)'))}
const bar=el('div','read');bar.setAttribute('aria-hidden','true');document.body.append(bar);
const track=()=>{const end=more.offsetTop-innerHeight*.6;bar.style.transform='scaleX('+Math.min(1,Math.max(0,end>0?scrollY/end:1))+')';
let now=heads[0];for(const h of heads)if(h.getBoundingClientRect().top<140)now=h;
side.querySelectorAll('.toc a').forEach(a=>a.toggleAttribute('data-now',now&&a.hash==='#'+now.id))};
addEventListener('scroll',track,{passive:true});addEventListener('resize',track);track()}
})();
