// Two separate news tickers: Salesforce's own announcements, and this site's own updates.
// Manually curated for now — intended to be kept up to date by an agent later.
// Each item: { date: 'YYYY-MM-DD', text, url, level } — level picks the color:
// 'info' (default), 'update' (good news), 'urgent' (breaking / time-sensitive).
const SF_NEWS = [
  { date: '2026-12-03', text: 'Cyber Week 2026: how shoppers and brands used AI agents', url: 'https://www.salesforce.com/news/press-releases/2026/12/03/cyber-week-results-2026/', level: 'info' },
  { date: '2026-12-02', text: 'Salesforce and OpenAI introduced ChatGPTforce, bringing the CRM into ChatGPT', url: 'https://www.salesforce.com/news/press-releases/2026/12/02/chatgptforce-announcement/', level: 'info' },
  { date: '2026-12-02', text: 'Salesforce reported its third quarter fiscal 2027 results', url: 'https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/', level: 'info' },
  { date: '2026-12-01', text: 'Missionforce Foundry launched for government and regulated industries', url: 'https://www.salesforce.com/news/press-releases/2026/12/01/missionforce-foundry-launch/', level: 'info' }
];
const SITE_NEWS = [
  { date: '2026-12-25', text: 'Events page now covers T\u00fcrkiye, America and Europe', url: 'events.html', level: 'update' },
  { date: '2026-12-25', text: 'The profile photo now flips to an illustrated avatar', url: '../index.html', level: 'update' }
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
