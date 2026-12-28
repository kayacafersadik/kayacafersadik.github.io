// Blog pages: menu, headings and filter controls in the home page's languages. Post and page text stays English.
(()=>{'use strict';
const LANGS=['en','tr','de','fr','es','hi','zh','ja','id','ar'];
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
['Typing','10 Parmak','Tippen','Dactylo','Mecanografía'],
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
['Typing practice','10 parmak alıştırması','Tipptraining','Entraînement à la frappe','Práctica de mecanografía'],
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
,
["Loaded live from keybr.com — open in its own tab if it doesn't load here.", "keybr.com’dan canlı yüklenir; burada açılmazsa kendi sekmesinde aç.", "Wird live von keybr.com geladen. Falls es hier nicht lädt, in eigenem Tab öffnen.", "Chargé en direct depuis keybr.com ; s’il ne s’affiche pas ici, ouvre-le dans un onglet.", "Se carga en directo desde keybr.com; si no aparece aquí, ábrelo en su propia pestaña."],
["Useful info", "Faydalı Bilgiler", "Nützliches", "Infos utiles", "Información útil"],
["Practise touch typing in the browser.", "10 parmak yazmayı tarayıcıda çalış.", "Zehnfingerschreiben im Browser üben.", "Entraîne-toi à la frappe dans le navigateur.", "Practica mecanografía en el navegador."],
["Notes on Salesforce and AI-assisted development, every other week.", "İki haftada bir, Salesforce ve AI destekli geliştirme üzerine notlar.", "Alle zwei Wochen Notizen zu Salesforce und KI-gestützter Entwicklung.", "Tous les quinze jours, des notes sur Salesforce et le développement assisté par IA.", "Cada dos semanas, notas sobre Salesforce y desarrollo asistido por IA."],
["No post matches. Try another word or category.", "Eşleşen yazı yok. Başka bir kelime ya da kategori dene.", "Kein passender Beitrag. Versuche ein anderes Wort oder eine andere Kategorie.", "Aucun article ne correspond. Essaie un autre mot ou une autre catégorie.", "Ninguna entrada coincide. Prueba otra palabra o categoría."],
["Salesforce repositories worth a look. Stars and dates were read from GitHub on 25 December 2026. A listing is not a security review: read the code and the licence before you use it.", "Göz atmaya değer Salesforce repoları. Yıldız ve tarihler 25 Aralık 2026’da GitHub’dan alındı. Listede olmak güvenlik incelemesi değildir: kullanmadan önce kodu ve lisansı oku.", "Sehenswerte Salesforce-Repositories. Sterne und Daten wurden am 25. Dezember 2026 von GitHub gelesen. Ein Eintrag ist keine Sicherheitsprüfung: Lies Code und Lizenz vor der Nutzung.", "Des dépôts Salesforce à découvrir. Étoiles et dates relevées sur GitHub le 25 décembre 2026. Figurer ici n’est pas un audit de sécurité : lis le code et la licence avant de l’utiliser.", "Repositorios de Salesforce que merecen un vistazo. Estrellas y fechas leídas de GitHub el 25 de diciembre de 2026. Aparecer aquí no es una revisión de seguridad: lee el código y la licencia antes de usarlo."],
["Places to ask, share and meet other Salesforce people.", "Soru sormak, paylaşmak ve başka Salesforce insanlarıyla tanışmak için yerler.", "Orte zum Fragen, Teilen und Kennenlernen anderer Salesforce-Leute.", "Des lieux pour poser des questions, partager et rencontrer d’autres personnes de Salesforce.", "Lugares para preguntar, compartir y conocer a otras personas de Salesforce."],
["One-person channels, blogs and projects that share Salesforce knowledge often. Teams and platforms are on the Sites page. A link here is a suggestion, not an endorsement by them of this site.", "Sık sık Salesforce bilgisi paylaşan kişisel kanallar, bloglar ve projeler. Ekipler ve platformlar Siteler sayfasında. Buradaki link bir öneridir; onların bu siteyi onayladığı anlamına gelmez.", "Kanäle, Blogs und Projekte einzelner Personen, die oft Salesforce-Wissen teilen. Teams und Plattformen stehen auf der Websites-Seite. Ein Link ist eine Empfehlung, keine Befürwortung dieser Website durch sie.", "Chaînes, blogs et projets individuels qui partagent souvent des connaissances Salesforce. Les équipes et plateformes sont sur la page Sites. Un lien est une suggestion, pas une approbation de ce site par ces personnes.", "Canales, blogs y proyectos personales que comparten a menudo conocimiento de Salesforce. Los equipos y plataformas están en la página Sitios. Un enlace es una sugerencia, no un respaldo de esas personas a este sitio."],
["Collected once a day from their public feeds.", "Herkese açık akışlarından günde bir kez toplanır.", "Einmal täglich aus ihren öffentlichen Feeds gesammelt.", "Collecté une fois par jour depuis leurs flux publics.", "Recogido una vez al día de sus feeds públicos."],
["Sites worth bookmarking for Salesforce work.", "Salesforce işleri için yer imine eklemeye değer siteler.", "Lesezeichen-würdige Websites für die Salesforce-Arbeit.", "Des sites à garder en favori pour le travail Salesforce.", "Sitios que merece la pena guardar para trabajar con Salesforce."],
["Books for Salesforce work. The platform changes three times a year, so check the edition before you buy.", "Salesforce işleri için kitaplar. Platform yılda üç kez değiştiği için almadan önce baskıya bak.", "Bücher für die Salesforce-Arbeit. Die Plattform ändert sich dreimal im Jahr, prüfe vor dem Kauf die Auflage.", "Des livres pour travailler avec Salesforce. La plateforme change trois fois par an : vérifie l’édition avant d’acheter.", "Libros para trabajar con Salesforce. La plataforma cambia tres veces al año: revisa la edición antes de comprar."],
["What is changing in AI for developers, by topic. Each headline opens the original source.", "Geliştiriciler için AI’da neler değişiyor, konulara göre. Her başlık asıl kaynağı açar.", "Was sich für Entwickler bei KI ändert, nach Themen. Jede Schlagzeile öffnet die Originalquelle.", "Ce qui change dans l’IA pour les développeurs, par thème. Chaque titre ouvre la source d’origine.", "Qué cambia en la IA para desarrolladores, por temas. Cada titular abre la fuente original."],
["Salesforce events I follow in Türkiye, America and Europe. Not a complete list: only dates I could confirm on the organizer's own page, checked 25 December 2026. \"Attended\" marks the ones I was personally at.", "Türkiye, Amerika ve Avrupa’da takip ettiğim Salesforce etkinlikleri. Tam liste değil: yalnız düzenleyenin kendi sayfasında doğrulayabildiğim tarihler, 25 Aralık 2026’da kontrol edildi. \"Attended\" bizzat katıldıklarımı gösterir.", "Salesforce-Events in der Türkei, Amerika und Europa, die ich verfolge. Keine vollständige Liste: nur Termine, die ich auf der Seite des Veranstalters bestätigen konnte, Stand 25. Dezember 2026. \"Attended\" markiert die, bei denen ich selbst war.", "Les événements Salesforce que je suis en Turquie, en Amérique et en Europe. Liste non exhaustive : seulement les dates confirmées sur la page de l’organisateur, vérifiées le 25 décembre 2026. \"Attended\" marque ceux où j’étais.", "Eventos de Salesforce que sigo en Turquía, América y Europa. No es una lista completa: solo fechas confirmadas en la página del organizador, revisadas el 25 de diciembre de 2026. \"Attended\" marca aquellos en los que estuve."],
["For Turkish practice, open the settings inside the tool and choose Turkish with the Q or F layout.", "Türkçe alıştırma için aracın içindeki ayarlardan Türkçe’yi ve Q ya da F klavyeyi seç.", "Für türkisches Üben in den Einstellungen des Tools Türkisch mit Q- oder F-Layout wählen.", "Pour t’exercer en turc, choisis dans les réglages de l’outil le turc avec la disposition Q ou F.", "Para practicar en turco, elige en los ajustes de la herramienta turco con la distribución Q o F."],
["Salesforce developer. I write about Salesforce and AI-assisted development.", "Salesforce developer. Salesforce ve AI destekli geliştirme üzerine yazıyorum.", "Salesforce-Entwickler. Ich schreibe über Salesforce und KI-gestützte Entwicklung.", "Développeur Salesforce. J’écris sur Salesforce et le développement assisté par IA.", "Desarrollador Salesforce. Escribo sobre Salesforce y desarrollo asistido por IA."],
["See my portfolio", "Portfolyomu gör", "Mein Portfolio ansehen", "Voir mon portfolio", "Ver mi portafolio"],
["Pick a role and follow its Salesforce learning path, in Turkish and English.", "Bir rol seç ve Salesforce öğrenme yolunu takip et; Türkçe ve İngilizce.", "Wähle eine Rolle und folge ihrem Salesforce-Lernpfad, auf Türkisch und Englisch.", "Choisis un rôle et suis son parcours Salesforce, en turc et en anglais.", "Elige un rol y sigue su ruta de aprendizaje de Salesforce, en turco e inglés."],
["Start the roadmap", "Yol haritasını başlat", "Roadmap starten", "Commencer le parcours", "Empezar la ruta"],
["Salesforce events in Türkiye, America and Europe, and which ones I went to.", "Türkiye, Amerika ve Avrupa’daki Salesforce etkinlikleri ve katıldıklarım.", "Salesforce-Events in der Türkei, Amerika und Europa – und welche ich besucht habe.", "Les événements Salesforce en Turquie, en Amérique et en Europe, et ceux où je suis allé.", "Eventos de Salesforce en Turquía, América y Europa, y a cuáles fui."],
["See events", "Etkinlikleri gör", "Events ansehen", "Voir les événements", "Ver eventos"],
["See more", "Devamını gör", "Mehr ansehen", "Voir plus", "Ver más"],
["New posts in your feed reader.", "Yeni yazılar RSS okuyucunda.", "Neue Beiträge in deinem Feedreader.", "Les nouveaux articles dans ton lecteur de flux.", "Las nuevas entradas en tu lector de feeds."],
["RSS feed", "RSS akışı", "RSS-Feed", "Flux RSS", "Feed RSS"],
["Previous post", "Önceki yazı", "Vorheriger Beitrag", "Article précédent", "Entrada anterior"],
["Next post", "Sonraki yazı", "Nächster Beitrag", "Article suivant", "Entrada siguiente"]
,
["Featured","Öne çıkanlar","Im Fokus","À la une","Destacado"]
].map(r=>[r[0],[...r,...LANG_MORE.row(r[0])]]));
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
  document.querySelectorAll('.topnav a,.more summary,h1,h2,h3,p.meta,#empty,.side p,.side a,.step .meta,.filters button,.chip,.topic>span:first-child,.toc-small summary,.consent-link').forEach(e=>{
    e.removeAttribute('lang');e.childNodes.forEach(n=>{if(n.nodeType===3&&n.nodeValue.trim())put(n,'nodeValue',e)})});
  document.querySelectorAll('input[type=search]').forEach(e=>{e.removeAttribute('lang');put(e,'placeholder',e);put(e,'ariaLabel',e)});
  // Month headings on the post list ("December 2026").
  document.querySelectorAll('h2.month').forEach(e=>{const source=e.dataset.en||e.textContent,when=new Date('1 '+source);if(isNaN(when))return;
    e.dataset.en=source;const next=lang==='en'?source:when.toLocaleDateString(lang,{month:'long',year:'numeric'});if(e.textContent!==next)e.textContent=next;if(lang!=='en')e.lang=lang});
  document.title=title.split(' | ').map(tr).join(' | ');
}
// The long menu keeps the four main links; the rest open under "More".
const extra=[...nav.querySelectorAll('a')].filter(a=>/^(repos|communities|people|sites|books|typing)\.html/.test(a.getAttribute('href')));
if(extra.length){const more=document.createElement('details'),head=document.createElement('summary'),list=document.createElement('div');more.className='more';head.textContent='💡 Useful info';
  extra[0].before(more);list.append(...extra);more.append(head,list);if(list.querySelector('[aria-current]'))more.classList.add('here');
  addEventListener('click',e=>{if(!more.contains(e.target))more.open=false});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&more.open){more.open=false;head.focus()}})}
const sel=document.createElement('select');sel.id='lang';
sel.append(...LANGS.map(l=>{const o=document.createElement('option');o.value=o.lang=l;o.textContent=l.toUpperCase();return o}));
nav.append(sel);
// Same order as the home page: ?lang, the saved choice, then the device's time zone and browser language.
let saved=null;try{saved=localStorage.getItem('lang')}catch{}
const asked=new URLSearchParams(location.search).get('lang');
const ZONES={tr:['Europe/Istanbul','Asia/Istanbul'],de:['Europe/Berlin','Europe/Vienna','Europe/Zurich'],fr:['Europe/Paris'],es:['Europe/Madrid','Atlantic/Canary'],...LANG_MORE.zones};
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
