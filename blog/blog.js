(()=>{
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const day=d=>new Date(d+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
const row=p=>{const a=el('a','row');a.href=p.url;const m=el('p','meta');m.append(el('span','tag '+p.cat,CATEGORIES[p.cat]),' '+day(p.date)+' · '+p.min+' min read');a.append(m,el('h3','',p.title),el('p','',p.text));return a};
const list=document.getElementById('posts');
if(list){
const chips=document.getElementById('chips'),search=document.getElementById('search'),empty=document.getElementById('empty');
const asked=new URLSearchParams(location.search).get('cat');let cat=CATEGORIES[asked]?asked:'';
const draw=()=>{const q=search.value.trim().toLowerCase();
const found=POSTS.filter(p=>(!cat||p.cat===cat)&&(!q||(p.title+' '+p.text+' '+CATEGORIES[p.cat]).toLowerCase().includes(q)));
list.replaceChildren();let month='';
for(const p of found){const m=new Date(p.date+'T12:00:00').toLocaleDateString('en-GB',{month:'long',year:'numeric'});if(m!==month){month=m;list.append(el('h2','month',m))}list.append(row(p))}
empty.hidden=found.length>0;
chips.replaceChildren(...[['','All'],...Object.entries(CATEGORIES)].map(([k,name])=>{const n=POSTS.filter(p=>!k||p.cat===k).length,b=el('button','chip',name+' '+n);b.type='button';b.setAttribute('aria-pressed',k===cat);b.onclick=()=>{cat=k;history.replaceState(null,'',k?'?cat='+k:location.pathname);draw()};return b}))};
search.addEventListener('input',draw);draw();
}
const more=document.getElementById('more');
if(more){const here=location.pathname.split('/').pop(),me=POSTS.find(p=>p.url===here||p.url===here+'.html');if(me){
const rest=POSTS.filter(p=>p!==me).sort((a,b)=>(b.cat===me.cat)-(a.cat===me.cat)).slice(0,2);more.append(el('h2','month','Keep reading'),...rest.map(row))}}
})();
