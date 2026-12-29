// Cookie / consent banner. A cookieless, anonymous GoatCounter page count
// always runs (see privacy.html) and needs no consent. Everything else —
// the optional, more detailed analytics layer below — loads ONLY after the
// visitor accepts. Declining (or ignoring the banner) means it never loads.
// GA_ID (Google Analytics 4) and CLARITY_ID (Microsoft Clarity: heatmaps and session
// recordings) are public by design. Choosing "necessary only" later removes their
// cookies and reloads the page so neither keeps running.
// Stored value 'all2' means the visitor accepted the notice that names Clarity; an
// older 'all' only covered Google Analytics, so that visitor is asked again.
(()=>{
const GA_ID='G-1LBKTT0QMQ';
const CLARITY_ID='100v9wcbiyy';
const KEY='consent';
const get=()=>{try{return localStorage.getItem(KEY)}catch{return null}};
const put=v=>{try{localStorage.setItem(KEY,v)}catch{}};
let lang='en';try{lang=(document.documentElement.lang||localStorage.getItem('lang')||navigator.language||'en').slice(0,2)}catch{lang=(navigator.language||'en').slice(0,2)}lang=lang==='tr'?'tr':'en';
const T={tr:{text:'Sayfa sayımı için çerezsiz, anonim bir istatistik her zaman çalışır. İzin verirsen Google Analytics ve Microsoft Clarity de yüklenir: şehir, cihaz ve tarayıcı gibi ayrıntıları, sayfada nereye tıkladığını ve kaydırdığını gösterirler; Clarity ziyaretini sonradan izlenebilecek şekilde kaydeder. İzin vermezsen bu araçlar hiç yüklenmez.',accept:'Kabul et',reject:'Yalnızca gerekli',more:'Daha fazla bilgi',pref:'Çerez tercihleri'},
en:{text:'A cookieless, anonymous page count always runs. If you agree, Google Analytics and Microsoft Clarity also load: they show details such as your city, device and browser, and where you click and scroll; Clarity records your visit so it can be replayed. If you decline, neither tool loads.',accept:'Accept',reject:'Necessary only',more:'Learn more',pref:'Cookie choices'}}[lang];
function loadClarity(){
 if(!CLARITY_ID||window.clarity)return;
 window.clarity=function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};
 window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});
 const s=document.createElement('script');s.async=true;s.src='https://www.clarity.ms/tag/'+CLARITY_ID;document.head.append(s)
}
function loadExtra(){
 if(!GA_ID)return;
 window['ga-disable-'+GA_ID]=false;
 if(window.gtag)return;
 const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.append(s);
 window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
 gtag('js',new Date());gtag('config',GA_ID,{allow_google_signals:false,allow_ad_personalization_signals:false})
}
function stopExtra(){
 window['ga-disable-'+GA_ID]=true;
 if(window.clarity)window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'denied'});
 for(const c of document.cookie.split(';')){
  const n=c.split('=')[0].trim();
  if(n==='_ga'||n.startsWith('_ga_')||n==='_clck'||n==='_clsk')for(const d of ['',';domain='+location.hostname,';domain=.'+location.hostname])document.cookie=n+'=;max-age=0;path=/'+d
 }
}
function apply(v){
 if(v==='all2'){loadExtra();loadClarity()}
 else if(v==='all')loadExtra();
 else stopExtra()
}
const PRIVACY=new URL('privacy.html',document.currentScript.src).href; // consent.js sits at the site root, so this works from any address
function privacyHref(){return PRIVACY}
function show(){
 if(document.getElementById('consent-bar'))return;
 const bar=document.createElement('div');bar.id='consent-bar';bar.setAttribute('role','dialog');bar.setAttribute('aria-label',T.pref);
 bar.innerHTML='<p>'+T.text+' <a href="'+privacyHref()+'">'+T.more+'</a></p><div class="consent-actions"><button type="button" data-v="necessary">'+T.reject+'</button><button type="button" data-v="all2">'+T.accept+'</button></div>';
 document.body.append(bar);
 bar.querySelectorAll('button').forEach(b=>b.onclick=()=>{const loaded=!!(window.gtag||window.clarity);put(b.dataset.v);apply(b.dataset.v);bar.remove();if(loaded&&b.dataset.v==='necessary')location.reload()});
}
const v=get();
if(v)apply(v);
if(!v||v==='all')show();
window.openConsentChoices=()=>{const b=document.getElementById('consent-bar');if(b)b.remove();show()};
})();

// Anonymous, cookieless click counts in GoatCounter: CV, e-mail, detail pages and links that leave the site.
addEventListener('click',e=>{
 const a=e.target.closest&&e.target.closest('a[href]'),gc=window.goatcounter;if(!a||!gc||!gc.count)return;
 let u;try{u=new URL(a.getAttribute('href'),location.href)}catch{return}
 const host=u.host.replace(/^www\./,'');let name='';
 if(u.protocol==='mailto:')name='email';
 else if(u.host!==location.host)name='out-'+host+(/^(github|linkedin)\.com$/.test(host)?u.pathname:'');
 else if(/(^|\/)cv\.html$/.test(u.pathname))name='cv';
 else if(u.pathname!==location.pathname&&/^\/(index\.html)?$/.test(location.pathname)&&/\.html$/.test(u.pathname))name='page-'+u.pathname.split('/').pop().replace('.html','');
 if(name)gc.count({path:'click-'+name,title:name,event:true});
});
