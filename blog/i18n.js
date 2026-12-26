// Blog pages: menu, headings and filter controls in the home page's five languages. Post and page text stays English.
(()=>{'use strict';
const LANGS=['en','tr','de','fr','es'];
const D=new Map([
['Portfolio','Portfolyo','Portfolio','Portfolio','Portafolio'],
['Blog','Blog','Blog','Blog','Blog'],
['Repos','Repos','Repos','Dépôts','Repos'],
['Communities','Topluluklar','Communitys','Communautés','Comunidades'],
['People','Kişiler','Personen','Personnes','Personas'],
['Sites','Siteler','Websites','Sites','Sitios'],
['Books','Kitaplar','Bücher','Livres','Libros'],
['AI News','AI Haberleri','KI-News','Actus IA','Noticias de IA'],
['Events','Etkinlikler','Events','Événements','Eventos'],
['Roadmap','Yol Haritası','Roadmap','Parcours','Hoja de ruta'],
['Typing','Klavye','Tippen','Dactylo','Mecanografía'],
['GitHub repos','GitHub repoları','GitHub-Repos','Dépôts GitHub','Repositorios de GitHub'],
['Useful sites','Faydalı siteler','Nützliche Websites','Sites utiles','Sitios útiles'],
['Apex and architecture','Apex ve mimari','Apex und Architektur','Apex et architecture','Apex y arquitectura'],
['Getting started and delivery','Başlangıç ve teslimat','Einstieg und Delivery','Débuter et livrer','Primeros pasos y entrega'],
['Ask and discuss','Sor ve tartış','Fragen und diskutieren','Questions et discussions','Preguntar y debatir'],
['Slack workspaces','Slack workspace’leri','Slack-Workspaces','Espaces Slack','Espacios de Slack'],
['Meet people','İnsanlarla tanış','Leute treffen','Rencontrer','Conocer gente'],
['No upcoming event confirmed yet','Henüz kesinleşmiş etkinlik yok','Noch kein Termin bestätigt','Aucun événement confirmé pour l’instant','Aún no hay eventos confirmados'],
['Türkiye','Türkiye','Türkei','Turquie','Turquía'],
['America','Amerika','Amerika','Amérique','América'],
['Europe','Avrupa','Europa','Europe','Europa'],
['New from the people and channels we follow','Takip ettiğimiz kişi ve kanallardan yeni','Neues von Personen und Kanälen, denen wir folgen','Nouveautés des personnes et chaînes suivies','Novedades de las personas y canales que seguimos'],
['Videos and courses','Videolar ve kurslar','Videos und Kurse','Vidéos et cours','Vídeos y cursos'],
['MVPs and Golden Hoodies','MVP’ler ve Golden Hoodie’ler','MVPs und Golden Hoodies','MVP et Golden Hoodies','MVP y Golden Hoodies'],
['Blogs','Bloglar','Blogs','Blogs','Blogs'],
['Open source and tools','Open source ve araçlar','Open Source und Tools','Open source et outils','Código abierto y herramientas'],
['Official examples and tools','Resmi örnekler ve araçlar','Offizielle Beispiele und Tools','Exemples et outils officiels','Ejemplos y herramientas oficiales'],
['Architecture and testing','Mimari ve test','Architektur und Tests','Architecture et tests','Arquitectura y pruebas'],
['Libraries and components','Kütüphaneler ve component’ler','Bibliotheken und Komponenten','Bibliothèques et composants','Bibliotecas y componentes'],
['Developer tools and DevOps','Geliştirici araçları ve DevOps','Entwicklertools und DevOps','Outils de développement et DevOps','Herramientas de desarrollo y DevOps'],
['Learn and read','Öğren ve oku','Lernen und lesen','Apprendre et lire','Aprender y leer'],
['Channels and podcasts','Kanallar ve podcast’ler','Kanäle und Podcasts','Chaînes et podcasts','Canales y pódcast'],
['Official references','Resmi kaynaklar','Offizielle Referenzen','Références officielles','Referencias oficiales'],
['Handy','Kullanışlı','Praktisches','Pratique','Útiles'],
['Practice and challenges','Pratik ve challenge’lar','Übungen und Challenges','Exercices et défis','Práctica y retos'],
['More blogs','Diğer bloglar','Weitere Blogs','Autres blogs','Más blogs'],
['Components and frameworks','Component ve framework’ler','Komponenten und Frameworks','Composants et frameworks','Componentes y frameworks'],
['Interviews and careers','Mülakat ve kariyer','Interviews und Karriere','Entretiens et carrière','Entrevistas y carrera'],
['HTML, CSS, JavaScript and LWC','HTML, CSS, JavaScript ve LWC','HTML, CSS, JavaScript und LWC','HTML, CSS, JavaScript et LWC','HTML, CSS, JavaScript y LWC'],
['Algorithms and problem solving','Algoritma ve problem çözme','Algorithmen und Problemlösen','Algorithmes et résolution de problèmes','Algoritmos y resolución de problemas'],
['Developer tools and extensions','Geliştirici araçları ve eklentiler','Entwicklertools und Erweiterungen','Outils et extensions de développement','Herramientas y extensiones'],
['Free apps and packages','Ücretsiz uygulama ve paketler','Kostenlose Apps und Pakete','Applications et packages gratuits','Apps y paquetes gratuitos'],
['Free APIs for integration practice','Integration pratiği için ücretsiz API’ler','Kostenlose APIs zum Üben von Integrationen','API gratuites pour s’exercer aux intégrations','API gratuitas para practicar integraciones'],
['Typing practice','Klavye pratiği','Tipptraining','Entraînement à la frappe','Práctica de mecanografía'],
['Topics','Konular','Themen','Sujets','Temas'],
['CRM stock','CRM hissesi','CRM-Aktie','Action CRM','Acción CRM'],
['Follow','Takip et','Folgen','Suivre','Seguir'],
['New here, or changing role?','Yeni misin, rol mü değiştiriyorsun?','Neu hier oder Rollenwechsel?','Nouveau ou en changement de rôle ?','¿Nuevo aquí o cambiando de rol?'],
['On this page','Bu sayfada','Auf dieser Seite','Sur cette page','En esta página'],
['Related posts','İlgili yazılar','Ähnliche Beiträge','Articles liés','Entradas relacionadas'],
['All','Tümü','Alle','Tout','Todo'],
['All posts','Tüm yazılar','Alle Beiträge','Tous les articles','Todas las entradas'],
['AI & Agents','AI ve agent’lar','KI & Agenten','IA et agents','IA y agentes'],
['Salesforce','Salesforce','Salesforce','Salesforce','Salesforce'],
['Building','Geliştirme','Entwicklung','Création','Desarrollo'],
['Search posts','Yazılarda ara','Beiträge durchsuchen','Rechercher des articles','Buscar entradas'],
['Search this page','Bu sayfada ara','Diese Seite durchsuchen','Rechercher sur cette page','Buscar en esta página'],
['Cookie choices','Çerez tercihleri','Cookie-Einstellungen','Choix des cookies','Preferencias de cookies'],
['Language','Dil','Sprache','Langue','Idioma']
].map(r=>[r[0],r]));
const main=document.querySelector('main'),nav=document.querySelector('.topnav');
if(!main||!nav)return;
let lang='en';
const seen=new WeakMap(),title=document.title;
// "📝 Blog", "← Portfolio" and "All 12" keep their icon, arrow and count.
const tr=s=>{const [,pre,key,post]=s.match(/^([^\p{L}]*)(.*?)(\s*[\d↗]*\s*)$/su)||[],row=D.get(key);return row?pre+row[LANGS.indexOf(lang)]+post:s};
function put(node,name,owner){
  const kept=seen.get(node)||{},now=node[name];
  // A value we did not write is a new English source.
  const source=kept[name]&&kept[name][1]===now?kept[name][0]:now,next=tr(source);
  if(next!==now)node[name]=next;
  kept[name]=[source,next];seen.set(node,kept);
  if(next!==source)owner.lang=lang;else if(owner.lang===lang&&lang!=='en')owner.removeAttribute('lang');
}
function draw(){
  document.querySelectorAll('.topnav a,h1,h2,h3,.filters button,.chip,.topic>span:first-child,.toc-small summary,.consent-link').forEach(e=>{
    e.removeAttribute('lang');e.childNodes.forEach(n=>{if(n.nodeType===3&&n.nodeValue.trim())put(n,'nodeValue',e)})});
  document.querySelectorAll('input[type=search]').forEach(e=>{e.removeAttribute('lang');put(e,'placeholder',e);put(e,'ariaLabel',e)});
  // Month headings on the post list ("December 2026").
  document.querySelectorAll('h2.month').forEach(e=>{const source=e.dataset.en||e.textContent,when=new Date('1 '+source);if(isNaN(when))return;
    e.dataset.en=source;const next=lang==='en'?source:when.toLocaleDateString(lang,{month:'long',year:'numeric'});if(e.textContent!==next)e.textContent=next;if(lang!=='en')e.lang=lang});
  document.title=title.split(' | ').map(tr).join(' | ');
}
const sel=document.createElement('select');sel.id='lang';
sel.append(...LANGS.map(l=>{const o=document.createElement('option');o.value=o.lang=l;o.textContent=l.toUpperCase();return o}));
nav.append(sel);
// Same order as the home page: ?lang, the saved choice, then the device's time zone and browser language.
let saved=null;try{saved=localStorage.getItem('lang')}catch{}
const asked=new URLSearchParams(location.search).get('lang');
const ZONES={tr:['Europe/Istanbul','Asia/Istanbul'],de:['Europe/Berlin','Europe/Vienna','Europe/Zurich'],fr:['Europe/Paris'],es:['Europe/Madrid','Atlantic/Canary']};
function guess(){let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone}catch{}const own=(navigator.language||'en').slice(0,2).toLowerCase();
  if(z==='Europe/Zurich'&&LANGS.includes(own))return own;return Object.keys(ZONES).find(l=>ZONES[l].includes(z))||own}
function apply(l){lang=LANGS.includes(l)?l:'en';sel.value=lang;
  // The page text is English, so mark it as such while the document language follows the choice (alerts and AI news read it).
  document.documentElement.lang=lang;main.lang='en';sel.setAttribute('aria-label',D.get('Language')[LANGS.indexOf(lang)]);draw()}
apply(asked||saved||guess());
sel.addEventListener('change',()=>{apply(sel.value);try{localStorage.setItem('lang',sel.value)}catch{}});
// Sidebar, filters, headings and the cookie link are also added by other scripts, some after a fetch.
new MutationObserver(draw).observe(document.body,{childList:true,subtree:true});
})();
