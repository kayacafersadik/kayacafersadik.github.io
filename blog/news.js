// Two separate news tickers: Salesforce's announcements with community blogs, and a daily tech bulletin.
// The items come from news.json at the site root, which a daily GitHub Action in the Pages repository writes.
// Each item: { date: 'YYYY-MM-DD', text, url, level } — level picks the color:
// 'info' (default), 'update' (good news), 'urgent' (breaking / time-sensitive).
(()=>{
// news.json and its relative links belong to the site root, one folder above this script.
const base=new URL('../',document.currentScript.src);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
// Scroll speed in pixels per second: the same reading pace however many items there are.
const SPEED=45;
const day=d=>new Date(d+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'});
function ticker(label,cls,items){
  const wrap=el('div','ticker '+cls);
  wrap.append(el('span','ticker-label',label));
  const track=el('div','ticker-track');
  const seq=el('div','ticker-seq');
  items.forEach(it=>{
    const a=el('a','ticker-item lv-'+(it.level||'info'));
    const u=new URL(it.url,base);if(u.protocol==='https:'||u.origin===location.origin)a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';
    a.append(el('span','ticker-date',day(it.date)),' '+it.text);
    seq.append(a);
  });
  const copy=seq.cloneNode(true);
  // The second run only makes the loop seamless: keep it out of the tab order and screen readers.
  copy.setAttribute('aria-hidden','true');copy.querySelectorAll('a').forEach(a=>a.tabIndex=-1);
  track.append(seq,copy);
  // Also runs again when fonts load or the window changes size.
  new ResizeObserver(()=>{
    const time=seq.offsetWidth/SPEED+'s';
    seq.style.animationDuration=copy.style.animationDuration=time;
  }).observe(seq);
  const pause=el('button','ticker-pause','❚❚');pause.type='button';
  pause.setAttribute('aria-label','Pause the '+label+' headlines');pause.setAttribute('aria-pressed','false');
  pause.addEventListener('click',()=>{const on=wrap.classList.toggle('paused');pause.textContent=on?'▶':'❚❚';pause.setAttribute('aria-pressed',String(on))});
  wrap.append(track,pause);
  return wrap;
}
const sfHost=document.getElementById('news-sf'),siteHost=document.getElementById('news-site');
const show=(host,label,cls,items)=>{if(host&&items&&items.length)host.append(ticker(label,cls,items))};
if(sfHost||siteHost)fetch(new URL('news.json',base),{cache:'no-cache'})
  .then(r=>r.ok?r.json():Promise.reject(r.status))
  .then(n=>{show(sfHost,'Salesforce','sf',n.sf);show(siteHost,'Tech bulletin','site',n.tech)})
  .catch(()=>{}); // no news file, no tickers
})();
