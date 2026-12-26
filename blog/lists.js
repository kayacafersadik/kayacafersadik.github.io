// Search and category chips for the list pages. Groups come from the page: each h2 and what follows it.
(()=>{const main=document.querySelector('main.lists');if(!main)return;
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const groups=[...main.querySelectorAll('h2')].map(h=>{const parts=[h];let n=h.nextElementSibling;while(n&&n.tagName!=='H2'){parts.push(n);n=n.nextElementSibling}
return{name:h.textContent,parts,cards:parts.flatMap(p=>[...p.querySelectorAll('.card')])}});
if(!groups.length)return;
const bar=document.createElement('div');bar.className='filters';
const input=document.createElement('input');input.type='search';input.placeholder='Search this page';input.setAttribute('aria-label','Search this page');
const chips=document.createElement('div');chips.className='chips';
const none=document.createElement('p');none.textContent='Nothing matches. Try another word or choose All.';none.hidden=true;
let pick='';
const apply=()=>{const q=fold(input.value.trim());let shown=0;groups.forEach(g=>{let n=0;const on=!pick||pick===g.name;
g.cards.forEach(c=>{const hit=on&&(!q||fold(c.textContent+' '+[c,...c.querySelectorAll('a')].map(a=>a.href||'').join(' ')).includes(q));c.hidden=!hit;if(hit)n++});g.parts.forEach(p=>p.hidden=!n);shown+=n});none.hidden=shown>0};
[['','All',groups.reduce((a,g)=>a+g.cards.length,0)],...groups.map(g=>[g.name,g.name,g.cards.length])].forEach(([value,label,count])=>{
const b=document.createElement('button');b.type='button';b.textContent=label+' '+count;b.setAttribute('aria-pressed',value===pick);
b.onclick=()=>{pick=value;[...chips.children].forEach(x=>x.setAttribute('aria-pressed',x===b));apply()};chips.append(b)});
input.oninput=apply;bar.append(input,chips,none);main.insertBefore(bar,groups[0].parts[0])})();
