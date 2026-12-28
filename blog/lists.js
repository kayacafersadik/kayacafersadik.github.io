// Search and category chips for the list pages. Groups come from the page: each h2 and what follows it.
(()=>{const main=document.querySelector('main.lists');if(!main)return;
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ı/g,'i');
const recent=main.querySelector('h2[data-recent]'),extra=recent?[recent,recent.nextElementSibling]:[];
const groups=[...main.querySelectorAll('h2:not([data-recent])')].map(h=>{const parts=[h];let n=h.nextElementSibling;while(n&&n.tagName!=='H2'){parts.push(n);n=n.nextElementSibling}
return{name:h.textContent,area:h.dataset.area||'',parts,cards:parts.flatMap(p=>[...p.querySelectorAll('.card')])}});
if(!groups.length)return;
const bar=document.createElement('div');bar.className='filters';
const input=document.createElement('input');input.type='search';input.placeholder='Search this page';input.setAttribute('aria-label','Search this page');
const chips=document.createElement('div');chips.className='chips';
const none=document.createElement('p');none.textContent='Nothing matches. Try another word or choose All.';none.hidden=true;
let pick='',area='';
const areas=[...new Set(groups.map(g=>g.area).filter(Boolean))];const areaBar=document.createElement('div');areaBar.className='chips';
const total=list=>list.reduce((a,g)=>a+g.cards.length,0);
const apply=()=>{const q=fold(input.value.trim());let shown=0;groups.forEach(g=>{let n=0;const on=(!pick||pick===g.name)&&(!area||area===g.area);
const forced=!!(q||pick);g.cards.forEach(c=>{const text=fold(c.textContent+' '+(c.dataset.k||'')+' '+[c,...c.querySelectorAll('a')].map(a=>a.href||'').join(' '));const hit=on&&q.split(/\s+/).every(w=>text.includes(w));c.hidden=!hit;if(hit)n++});g.parts.forEach((p,i)=>p.hidden=!n||(folds&&i>0&&!g.open&&!forced));if(folds)g.button.setAttribute('aria-expanded',String(g.open||forced));shown+=n});heads.forEach(([v,p])=>p.hidden=!!area||!groups.some(g=>g.area===v&&!g.parts[0].hidden));none.hidden=shown>0;extra.forEach(p=>p.hidden=!!(q||pick||area))};
const button=(box,label,count,on,click)=>{const b=document.createElement('button');b.type='button';b.textContent=label+' '+count;b.setAttribute('aria-pressed',on);b.onclick=()=>{click();[...box.children].forEach(x=>x.setAttribute('aria-pressed',x===b));apply()};box.append(b)};
const drawSections=()=>{chips.textContent='';const list=groups.filter(g=>!area||g.area===area);
[['','All',total(list)],...list.map(g=>[g.name,g.name,g.cards.length])].forEach(([value,label,count])=>button(chips,label,count,value===pick,()=>{pick=value}))};
if(areas.length>1)[['','All areas',total(groups)],...areas.map(v=>[v,v,total(groups.filter(g=>g.area===v))])].forEach(([value,label,count])=>button(areaBar,label,count,value===area,()=>{area=value;pick='';drawSections()}));
drawSections();
const ICONS={"spark": "M11 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 3v4M17 5h4", "check": "M9 4h6v3H9zM9 5H5v16h14V5h-4M8.5 14l2.5 2.5 4.5-5", "book": "M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 1h13", "play": "M3 6h18v12H3zM10 9l5 3-5 3z", "shield": "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5", "bolt": "M13 2L4 14h7l-1 8 9-12h-7z", "target": "M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M12 12l8-8M16 4h4v4", "pen": "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3", "blocks": "M4 4h7v7H4zM4 13h7v7H4zM13 13h7v7h-7zM16.5 3l4 4-4 4-4-4z", "case": "M3 8h18v12H3zM9 8V5h6v3M3 13h18", "code": "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16", "tree": "M12 3v5M12 8L6 15M12 8l6 7M6 15a2.5 2.5 0 1 0 .01 0M18 15a2.5 2.5 0 1 0 .01 0", "term": "M3 4h18v16H3zM7 9l3 3-3 3M13 15h4", "box": "M12 3l9 4.5v9L12 21l-9-4.5v-9zM3 7.5l9 4.5 9-4.5M12 12v9", "plug": "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"};
const folds=groups.length>2;let tools;const heads=[];
if(folds){main.classList.add('folds');groups.forEach((g,i)=>{const h=g.parts[0],el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const b=el('button','fold'),tile=el('span','tile'),words=el('span','words'),title=el('span','ft'),faces=el('span','faces');b.type='button';
const first=g.cards[0]&&g.cards[0].querySelector('.badge');if(!h.style.getPropertyValue('--h'))h.style.setProperty('--h',(first&&first.style.getPropertyValue('--h'))||String((i*47+200)%360));
const path=ICONS[h.dataset.icon];if(path)tile.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';else tile.textContent=h.textContent.trim().charAt(0);
title.append(...h.childNodes);
const names=g.cards.map(c=>{const t=c.querySelector('h3');return t?t.textContent.replace('↗','').trim():''}).filter(Boolean);
words.append(title);if(names.length)words.append(el('span','peek',names.join(', ')));
faces.setAttribute('aria-hidden','true');g.cards.slice(0,4).forEach(c=>{const f=c.querySelector('.badge');if(f)faces.append(f.cloneNode(true))});
b.append(tile,words,faces,el('small','',g.cards.length),el('span','turn'));h.append(b);g.button=b;g.open=i===0;b.onclick=()=>{g.open=b.getAttribute('aria-expanded')!=='true';if(!g.open){pick='';drawSections()}apply()}});
if(areas.length>1)areas.forEach(v=>{const p=document.createElement('p');p.className='areahead';p.textContent=v;const g=groups.find(x=>x.area===v);g.parts[0].before(p);heads.push([v,p])});
tools=document.createElement('div');tools.className='chips foldtools';[['Open all',true],['Close all',false]].forEach(([label,open])=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{groups.forEach(g=>g.open=open);pick='';drawSections();apply()};tools.append(b)});chips.hidden=true}
input.oninput=apply;if(areas.length>1){areaBar.classList.add('areas');bar.append(input,areaBar,chips,none)}else bar.append(input,chips,none);if(tools)bar.append(tools);main.insertBefore(bar,heads.length?heads[0][1]:groups[0].parts[0]);apply()})();
