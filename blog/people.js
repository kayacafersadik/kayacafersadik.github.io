// The newest videos and posts from the people on this page, from the daily news.json.
fetch('../news.json').then(r=>r.json()).then(({people})=>{const box=document.getElementById('fresh'),list=box.querySelector('ul');
const make=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e};
(people||[]).filter(e=>e.url.startsWith('https://')).forEach(e=>{const li=make('li',''),a=make('a',e.text+' ↗');a.href=e.url;a.target='_blank';a.rel='noopener noreferrer';
li.append(a,make('span',e.source+' · '+(e.kind==='video'?'Video':'Article')+' · '+new Date(e.date+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'})));list.append(li)});
box.hidden=!list.children.length}).catch(()=>{});
