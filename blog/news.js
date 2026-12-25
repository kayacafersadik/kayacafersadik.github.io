// Two separate news tickers: Salesforce's own announcements, and this site's own updates.
// Manually curated for now — intended to be kept up to date by an agent later.
// Each item: { date: 'YYYY-MM-DD', text, url, level } — level picks the color:
// 'info' (default), 'update' (good news), 'urgent' (breaking / time-sensitive).
const SF_NEWS = [
  { date: '2026-08-31', text: 'Salesforce announced the Winter \u201927 release, including Slack Code', url: 'https://www.salesforce.com/news/stories/winter-2026-product-release-announcement/', level: 'info' },
  { date: '2026-09-17', text: 'Dreamforce 2026 wrapped up in San Francisco (15\u201317 September)', url: 'https://www.salesforce.com/events/world-tour/', level: 'info' }
];
const SITE_NEWS = [
  { date: '2026-12-25', text: 'v1.40.0 published: LICENSE, license page, consent banner for optional analytics', url: '../license.html', level: 'update' },
  { date: '2026-12-25', text: 'New: an Events page for Salesforce events in T\u00fcrkiye', url: 'events.html', level: 'update' }
];
(()=>{
// Item links are written relative to blog/, so resolve them from this script's folder.
const base=document.currentScript.src;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const day=d=>new Date(d+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'});
function ticker(label,cls,items){
  const wrap=el('div','ticker '+cls);
  wrap.append(el('span','ticker-label',label));
  const track=el('div','ticker-track');
  const seq=el('div','ticker-seq');
  items.forEach(it=>{
    const a=el('a','ticker-item lv-'+(it.level||'info'));
    a.href=new URL(it.url,base).href;a.target='_blank';a.rel='noopener noreferrer';
    a.append(el('span','ticker-date',day(it.date)),' '+it.text);
    seq.append(a);
  });
  track.append(seq,seq.cloneNode(true));
  wrap.append(track);
  return wrap;
}
const sfHost=document.getElementById('news-sf');
if(sfHost&&SF_NEWS.length)sfHost.append(ticker('Salesforce','sf',SF_NEWS));
const siteHost=document.getElementById('news-site');
if(siteHost&&SITE_NEWS.length)siteHost.append(ticker('This site','site',SITE_NEWS));
})();
