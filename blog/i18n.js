// Blog pages: menu, headings and filter controls in the home page's languages. Post and page text stays English,
// except translated posts: their body comes from post-lang.js and their title and summary from posts.js.
(()=>{'use strict';
const LANGS=['en','tr','de','fr','es','hi','zh','ja','id','ar'];
const D=new Map([
["Load the trainer from keybr.com", "Alıştırmayı keybr.com’dan yükle", "Trainer von keybr.com laden", "Charger l’exercice depuis keybr.com", "Cargar el entrenador desde keybr.com"],
["Nothing is loaded from keybr.com until you press the button.", "Düğmeye basmadan keybr.com’dan hiçbir şey yüklenmez.", "Erst wenn du den Knopf drückst, wird etwas von keybr.com geladen.", "Rien n’est chargé depuis keybr.com tant que vous n’appuyez pas sur le bouton.", "No se carga nada de keybr.com hasta que pulses el botón."],
["updated", "güncellendi", "aktualisiert", "mis à jour", "actualizado"],
["min read", "dk okuma", "Min. Lesezeit", "min de lecture", "min de lectura"],
["Salesforce roadmap for beginners", "Yeni başlayanlar için Salesforce yol haritası", "Salesforce-Lernpfad für Einsteiger", "Parcours Salesforce pour débutants", "Ruta de Salesforce para principiantes"],
["Role-based learning path with certification stops, in Turkish and English. 🚧 Still growing.", "Sertifika duraklarıyla role göre öğrenme yolu, Türkçe ve İngilizce. 🚧 Büyümeye devam ediyor.", "Rollenbasierter Lernpfad mit Zertifizierungsstationen, auf Türkisch und Englisch. 🚧 Wächst noch.", "Parcours par rôle avec étapes de certification, en turc et en anglais. 🚧 En construction.", "Ruta por rol con paradas de certificación, en turco e inglés. 🚧 Sigue creciendo."],
['Useful skills','Faydalı skill’ler','Nützliche Skills','Skills utiles','Skills útiles'],
['Free AI courses','Ücretsiz AI eğitimleri','Kostenlose KI-Kurse','Cours d’IA gratuits','Cursos de IA gratuitos'],
['Courses you can take without paying.','Ücret ödemeden alabileceğin eğitimler.','Kurse, die du ohne Bezahlung belegen kannst.','Des cours à suivre sans payer.','Cursos que puedes hacer sin pagar.'],
['Artificial intelligence','Yapay zekâ','Künstliche Intelligenz','Intelligence artificielle','Inteligencia artificial'],
['Testing','Test','Testen','Tests','Pruebas'],
['Open all','Hepsini aç','Alle öffnen','Tout ouvrir','Abrir todo'],
['Close all','Hepsini kapat','Alle schließen','Tout fermer','Cerrar todo'],
['Sites worth bookmarking, sorted by area.','Yer imine eklemeye değer siteler, alanlara ayrılmış.','Lesezeichenwürdige Seiten, nach Bereich sortiert.','Des sites à garder en favori, classés par domaine.','Sitios para guardar, ordenados por área.'],
['All areas','Tüm alanlar','Alle Bereiche','Tous les domaines','Todas las áreas'],
['General software','Genel yazılım','Allgemeine Software','Développement général','Software general'],
['Recently added','Yeni eklenenler','Neu hinzugefügt','Ajouts récents','Añadidos recientemente'],
['Useful sites I found','Bulduğum faydalı siteler','Nützliche Websites, die ich gefunden habe','Les sites utiles que j’ai trouvés','Sitios útiles que he encontrado'],
["Salesforce events I follow, online and on site. Not a complete list: only dates I could confirm on the organizer’s own page, checked 28 December 2026. \"Attended\" marks the ones I was personally at.", "Takip ettiğim Salesforce etkinlikleri, online ve yüz yüze. Tam liste değil: yalnız düzenleyenin kendi sayfasında doğrulayabildiğim tarihler, 28 Aralık 2026’da kontrol edildi. \"Katıldım\" etiketi bizzat katıldıklarımı gösterir.", "Salesforce-Events, die ich verfolge, online und vor Ort. Keine vollständige Liste: nur Termine, die ich auf der Seite des Veranstalters bestätigen konnte, geprüft am 28. Dezember 2026. „Teilgenommen“ markiert die, bei denen ich selbst war.", "Les événements Salesforce que je suis, en ligne et sur place. Liste non exhaustive : uniquement les dates confirmées sur la page de l’organisateur, vérifiées le 28 décembre 2026. « J’y étais » indique ceux auxquels j’ai participé.", "Eventos de Salesforce que sigo, en línea y presenciales. No es una lista completa: solo fechas confirmadas en la página del organizador, revisadas el 28 de diciembre de 2026. \"Asistí\" marca aquellos en los que estuve.", "Salesforce के वे इवेंट जिन पर मेरी नज़र रहती है, ऑनलाइन और आमने-सामने। यह पूरी सूची नहीं है: केवल वे तारीख़ें जिनकी पुष्टि मैं आयोजक के अपने पेज पर कर सका, 28 दिसंबर 2026 को जाँची गईं। \"मैं गया था\" उन इवेंट पर लगा है जिनमें मैं खुद शामिल हुआ।", "我关注的 Salesforce 活动，包括线上和线下。并非完整清单：只列出我能在主办方页面上确认的日期，核对于 2026 年 12 月 28 日。“已参加”表示我本人到场的活动。", "私がフォローしている Salesforce イベント（オンラインと現地開催）。網羅的な一覧ではなく、主催者のページで確認できた日程のみを掲載しています（2026年12月28日確認）。「参加済み」は自分が参加したイベントです。", "Acara Salesforce yang saya ikuti, daring maupun tatap muka. Bukan daftar lengkap: hanya tanggal yang bisa saya pastikan di halaman penyelenggara, diperiksa 28 Desember 2026. \"Saya hadir\" menandai acara yang saya datangi sendiri.", "فعاليات Salesforce التي أتابعها، عبر الإنترنت وحضورياً. ليست قائمة كاملة: فقط المواعيد التي تأكدت منها في صفحة المنظّم، وتمت مراجعتها في 28 ديسمبر 2026. تشير \"حضرتها\" إلى ما حضرته بنفسي."],
["Events", "Etkinlikler", "Events", "Événements", "Eventos", "इवेंट", "活动", "イベント", "Acara", "الفعاليات"],
["Search events", "Etkinliklerde ara", "Events durchsuchen", "Rechercher un événement", "Buscar eventos", "इवेंट खोजें", "搜索活动", "イベントを検索", "Cari acara", "ابحث في الفعاليات"],
["When", "Zaman", "Wann", "Quand", "Cuándo", "कब", "时间", "時期", "Waktu", "الوقت"],
["Type", "Tür", "Art", "Type", "Tipo", "प्रकार", "类型", "種類", "Jenis", "النوع"],
["Where", "Yer", "Wo", "Où", "Dónde", "कहाँ", "地点", "場所", "Tempat", "المكان"],
["Upcoming", "Yaklaşan", "Demnächst", "À venir", "Próximos", "आने वाले", "即将举行", "今後", "Mendatang", "القادمة"],
["Past", "Geçmiş", "Vergangen", "Passés", "Pasados", "बीते", "往期", "過去", "Lewat", "السابقة"],
["All", "Tümü", "Alle", "Tous", "Todos", "सभी", "全部", "すべて", "Semua", "الكل"],
["Webinar", "Webinar", "Webinar", "Webinaire", "Webinar", "वेबिनार", "网络研讨会", "ウェビナー", "Webinar", "ندوة عبر الإنترنت"],
["Conference", "Konferans", "Konferenz", "Conférence", "Conferencia", "कॉन्फ़्रेंस", "大会", "カンファレンス", "Konferensi", "مؤتمر"],
["Seminar & meetup", "Seminer ve buluşma", "Seminar & Meetup", "Séminaire et meetup", "Seminario y meetup", "सेमिनार और मीटअप", "研讨会与聚会", "セミナー・ミートアップ", "Seminar & meetup", "ندوة ولقاء"],
["Video", "Video", "Video", "Vidéo", "Vídeo", "वीडियो", "视频", "動画", "Video", "فيديو"],
["Online", "Online", "Online", "En ligne", "En línea", "ऑनलाइन", "线上", "オンライン", "Daring", "عبر الإنترنت"],
["Türkiye", "Türkiye", "Türkei", "Turquie", "Turquía", "तुर्किये", "土耳其", "トルコ", "Turki", "تركيا"],
["America", "Amerika", "Amerika", "Amérique", "América", "अमेरिका", "美洲", "アメリカ", "Amerika", "أمريكا"],
["Europe", "Avrupa", "Europa", "Europe", "Europa", "यूरोप", "欧洲", "ヨーロッパ", "Eropa", "أوروبا"],
["See all events", "Tüm etkinlikleri gör", "Alle Termine ansehen", "Voir tous les événements", "Ver todos los eventos", "सभी इवेंट देखें", "查看全部活动", "すべてのイベントを見る", "Lihat semua acara", "عرض كل الفعاليات"],
["Show upcoming only", "Yalnız yaklaşanlar", "Nur kommende zeigen", "Seulement à venir", "Solo próximos", "केवल आने वाले", "仅看即将举行", "今後の予定のみ", "Hanya yang mendatang", "القادمة فقط"],
["Coming soon", "Çok yakında", "Demnächst", "Bientôt", "Muy pronto", "बहुत जल्द", "即将开始", "まもなく開催", "Segera", "قريباً جداً"],
["Completed", "Tamamlandı", "Abgeschlossen", "Terminé", "Finalizado", "संपन्न", "已结束", "終了", "Selesai", "انتهت"],
["Watch on demand", "Kayıttan izle", "Aufzeichnung ansehen", "À revoir", "Ver grabación", "रिकॉर्डिंग देखें", "观看回放", "録画を見る", "Tonton rekaman", "شاهد التسجيل"],
["Recordings", "Kayıtlar", "Aufzeichnungen", "Enregistrements", "Grabaciones", "रिकॉर्डिंग", "回放", "録画", "Rekaman", "التسجيلات"],
["Attended", "Katıldım", "Teilgenommen", "J’y étais", "Asistí", "मैं गया था", "已参加", "参加済み", "Saya hadir", "حضرتها"],
['Portfolio','Portfolyo','Portfolio','Portfolio','Portafolio'],
['Blog','Blog','Blog','Blog','Blog'],
['Repos','Repos','Repos','Dépôts','Repos'],
['Communities','Topluluklar','Communitys','Communautés','Comunidades'],
['People','Kişiler','Personen','Personnes','Personas'],
['Sites','Siteler','Websites','Sites','Sitios'],
['Books','Kitaplar','Bücher','Livres','Libros'],
['AI News','AI Haberleri','KI-News','Actus IA','Noticias de IA'],
['Completed · Watch on demand','Tamamlandı · Kayıttan izle','Abgeschlossen · Aufzeichnung ansehen','Terminé · À revoir','Finalizado · Ver grabación'],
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
["Extensions", "Eklentiler", "Erweiterungen", "Extensions", "Extensiones"],
["Useful extensions", "Faydalı eklentiler", "Nützliche Erweiterungen", "Extensions utiles", "Extensiones útiles"],
["Browser extensions and tools for Salesforce work, with what to watch out for.", "Salesforce işleri için tarayıcı eklentileri ve araçlar; dikkat edilmesi gerekenlerle.", "Browser-Erweiterungen und Tools für die Salesforce-Arbeit, mit Hinweisen.", "Extensions de navigateur et outils pour Salesforce, avec les points à surveiller.", "Extensiones y herramientas para Salesforce, con lo que conviene vigilar."],
["Browser extensions", "Tarayıcı eklentileri", "Browser-Erweiterungen", "Extensions de navigateur", "Extensiones de navegador"],
["For sandboxes only", "Yalnızca sandbox için", "Nur für Sandboxes", "Pour les sandbox uniquement", "Solo para sandbox"],
["Not browser extensions", "Tarayıcı eklentisi olmayanlar", "Keine Browser-Erweiterungen", "Hors extensions de navigateur", "No son extensiones de navegador"],
["AI basics", "AI temelleri", "KI-Grundlagen", "Bases de l’IA", "Fundamentos de IA"],
["Useful info", "Faydalı Bilgiler", "Nützliches", "Infos utiles", "Información útil"],
["Practise touch typing in the browser.", "10 parmak yazmayı tarayıcıda çalış.", "Zehnfingerschreiben im Browser üben.", "Entraîne-toi à la frappe dans le navigateur.", "Practica mecanografía en el navegador."],
["Notes on Salesforce and AI-assisted development.", "Salesforce ve AI destekli geliştirme üzerine notlar.", "Notizen zu Salesforce und KI-gestützter Entwicklung.", "Des notes sur Salesforce et le développement assisté par IA.", "Notas sobre Salesforce y desarrollo asistido por IA."],
["No post matches. Try another word or category.", "Eşleşen yazı yok. Başka bir kelime ya da kategori dene.", "Kein passender Beitrag. Versuche ein anderes Wort oder eine andere Kategorie.", "Aucun article ne correspond. Essaie un autre mot ou une autre catégorie.", "Ninguna entrada coincide. Prueba otra palabra o categoría."],
["Salesforce repositories worth a look. Stars and dates were read from GitHub on 25 December 2026. A listing is not a security review: read the code and the licence before you use it.", "Göz atmaya değer Salesforce repoları. Yıldız ve tarihler 25 Aralık 2026’da GitHub’dan alındı. Listede olmak güvenlik incelemesi değildir: kullanmadan önce kodu ve lisansı oku.", "Sehenswerte Salesforce-Repositories. Sterne und Daten wurden am 25. Dezember 2026 von GitHub gelesen. Ein Eintrag ist keine Sicherheitsprüfung: Lies Code und Lizenz vor der Nutzung.", "Des dépôts Salesforce à découvrir. Étoiles et dates relevées sur GitHub le 25 décembre 2026. Figurer ici n’est pas un audit de sécurité : lis le code et la licence avant de l’utiliser.", "Repositorios de Salesforce que merecen un vistazo. Estrellas y fechas leídas de GitHub el 25 de diciembre de 2026. Aparecer aquí no es una revisión de seguridad: lee el código y la licencia antes de usarlo."],
["Places to ask, share and meet other Salesforce people.", "Soru sormak, paylaşmak ve başka Salesforce insanlarıyla tanışmak için yerler.", "Orte zum Fragen, Teilen und Kennenlernen anderer Salesforce-Leute.", "Des lieux pour poser des questions, partager et rencontrer d’autres personnes de Salesforce.", "Lugares para preguntar, compartir y conocer a otras personas de Salesforce."],
["One-person channels, blogs and projects that share Salesforce knowledge often. Teams and platforms are on the Sites page. A link here is a suggestion, not an endorsement by them of this site.", "Sık sık Salesforce bilgisi paylaşan kişisel kanallar, bloglar ve projeler. Ekipler ve platformlar Siteler sayfasında. Buradaki link bir öneridir; onların bu siteyi onayladığı anlamına gelmez.", "Kanäle, Blogs und Projekte einzelner Personen, die oft Salesforce-Wissen teilen. Teams und Plattformen stehen auf der Websites-Seite. Ein Link ist eine Empfehlung, keine Befürwortung dieser Website durch sie.", "Chaînes, blogs et projets individuels qui partagent souvent des connaissances Salesforce. Les équipes et plateformes sont sur la page Sites. Un lien est une suggestion, pas une approbation de ce site par ces personnes.", "Canales, blogs y proyectos personales que comparten a menudo conocimiento de Salesforce. Los equipos y plataformas están en la página Sitios. Un enlace es una sugerencia, no un respaldo de esas personas a este sitio."],
["Collected once a day from their public feeds.", "Herkese açık akışlarından günde bir kez toplanır.", "Einmal täglich aus ihren öffentlichen Feeds gesammelt.", "Collecté une fois par jour depuis leurs flux publics.", "Recogido una vez al día de sus feeds públicos."],
["Sites worth bookmarking for Salesforce work.", "Salesforce işleri için yer imine eklemeye değer siteler.", "Lesezeichen-würdige Websites für die Salesforce-Arbeit.", "Des sites à garder en favori pour le travail Salesforce.", "Sitios que merece la pena guardar para trabajar con Salesforce."],
["Books for Salesforce work. The platform changes three times a year, so check the edition before you buy.", "Salesforce işleri için kitaplar. Platform yılda üç kez değiştiği için almadan önce baskıya bak.", "Bücher für die Salesforce-Arbeit. Die Plattform ändert sich dreimal im Jahr, prüfe vor dem Kauf die Auflage.", "Des livres pour travailler avec Salesforce. La plateforme change trois fois par an : vérifie l’édition avant d’acheter.", "Libros para trabajar con Salesforce. La plataforma cambia tres veces al año: revisa la edición antes de comprar."],
["What is changing in AI for developers, by topic. Each headline opens the original source.", "Geliştiriciler için AI’da neler değişiyor, konulara göre. Her başlık asıl kaynağı açar.", "Was sich für Entwickler bei KI ändert, nach Themen. Jede Schlagzeile öffnet die Originalquelle.", "Ce qui change dans l’IA pour les développeurs, par thème. Chaque titre ouvre la source d’origine.", "Qué cambia en la IA para desarrolladores, por temas. Cada titular abre la fuente original."],
["Salesforce events I follow in Türkiye, America and Europe. Not a complete list: only dates I could confirm on the organizer's own page, checked 25 December 2026. \"Attended\" marks the ones I was personally at.", "Türkiye, Amerika ve Avrupa’da takip ettiğim Salesforce etkinlikleri. Tam liste değil: yalnız düzenleyenin kendi sayfasında doğrulayabildiğim tarihler, 25 Aralık 2026’da kontrol edildi. \"Katıldım\" etiketi bizzat katıldıklarımı gösterir.", "Salesforce-Events in der Türkei, Amerika und Europa, die ich verfolge. Keine vollständige Liste: nur Termine, die ich auf der Seite des Veranstalters bestätigen konnte, Stand 25. Dezember 2026. \"Attended\" markiert die, bei denen ich selbst war.", "Les événements Salesforce que je suis en Turquie, en Amérique et en Europe. Liste non exhaustive : seulement les dates confirmées sur la page de l’organisateur, vérifiées le 25 décembre 2026. \"Attended\" marque ceux où j’étais.", "Eventos de Salesforce que sigo en Turquía, América y Europa. No es una lista completa: solo fechas confirmadas en la página del organizador, revisadas el 25 de diciembre de 2026. \"Attended\" marca aquellos en los que estuve."],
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
["Tech bulletin", "Teknoloji bülteni", "Tech-Bulletin", "Bulletin tech", "Boletín tecnológico"],
["Featured","Öne çıkanlar","Im Fokus","À la une","Destacado"]
].map(r=>[r[0],[...r,...LANG_MORE.row(r[0])]]));
// Titles and summaries of translated posts (posts.js) join the same table.
if(typeof POST_NAMES!=='undefined')for(const p of POSTS){const own=POST_NAMES[p.url];if(own)[p.title,p.text].forEach((en,i)=>D.set(en,LANGS.map(l=>own[l]?own[l][i]:en)))}
const main=document.querySelector('main'),nav=document.querySelector('.topnav');
if(!main||!nav)return;
let lang='en';
const seen=new WeakMap(),title=document.title;
// "📝 Blog", "← Portfolio" and "All 12" keep their icon, arrow and count.
// "28 December 2026 · 2 min read" on the post rows: the date in the chosen language, then the reading time.
const tr=s=>{const d=s.match(/^(\s*)(\d{1,2} [A-Z][a-z]+ \d{4}) · (\d+) min read$/);
  if(d)return lang==='en'?s:d[1]+new Date(d[2]).toLocaleDateString(lang,{day:'numeric',month:'long',year:'numeric'})+' · '+d[3]+' '+D.get('min read')[LANGS.indexOf(lang)];
  // A whole title may end in a year, so look it up before splitting off counts.
  const full=D.get(s.trim());if(full)return s.replace(s.trim(),()=>full[LANGS.indexOf(lang)]??s.trim());
  const [,pre,key,post]=s.match(/^([^\p{L}]*)(.*?)(\s*[\d↗]*\s*)$/su)||[],row=D.get(key);return row?pre+(row[LANGS.indexOf(lang)]??key)+post:s};
function put(node,name,owner){
  const kept=seen.get(node)||{},now=node[name];
  // A value we did not write is a new English source.
  const source=kept[name]&&kept[name][1]===now?kept[name][0]:now,next=tr(source);
  if(next!==now)node[name]=next;
  kept[name]=[source,next];seen.set(node,kept);
  if(next!==source)owner.lang=lang;else if(owner.lang===lang&&lang!=='en')owner.removeAttribute('lang');
}
function draw(){
  document.querySelectorAll('.topnav a,.more summary,h1,h2,h3,p.meta,#empty,.side p,.side a,.step .meta,.filters button,.ft,.areahead,.chip,.topic>span:first-child,.toc-small summary,.ticker-label,.consent-link,.feature strong,.feature span,.meta .tag,.post p:not(.meta),.step strong').forEach(e=>{
    e.removeAttribute('lang');e.childNodes.forEach(n=>{if(n.nodeType===3&&n.nodeValue.trim())put(n,'nodeValue',e)})});
  document.querySelectorAll('input[type=search]').forEach(e=>{e.removeAttribute('lang');put(e,'placeholder',e);put(e,'ariaLabel',e)});
  // Month headings on the post list ("December 2026").
  document.querySelectorAll('h2.month').forEach(e=>{const source=e.dataset.en||e.textContent,when=new Date('1 '+source);if(isNaN(when))return;
    e.dataset.en=source;const next=lang==='en'?source:when.toLocaleDateString(lang,{month:'long',year:'numeric'});if(e.textContent!==next)e.textContent=next;if(lang!=='en')e.lang=lang});
  // Short dates on the news tickers ("19 Dec") and the stock card's "updated 26 Dec, 07:59": no year in the text, so add this one to parse.
  document.querySelectorAll('.ticker-date,.side.stock p.meta').forEach(e=>{const source=e.dataset.en||e.textContent;e.dataset.en=source;
    const next=lang==='en'?source:source.replace('updated',()=>D.get('updated')[LANGS.indexOf(lang)]).replace(/\d{1,2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*/,(d,m)=>{const when=new Date(d.split(' ')[0]+' '+m+' '+new Date().getFullYear());return isNaN(when)?d:when.toLocaleDateString(lang,{day:'numeric',month:'short'})});
    if(e.textContent!==next)e.textContent=next});
  document.title=title.split(' | ').map(tr).join(' | ');
}
// The long menu keeps the four main links; the rest open under "More".
const extra=[...nav.querySelectorAll('a')].filter(a=>/^(repos|communities|people|sites|extensions|books|typing)\.html/.test(a.getAttribute('href')));
if(extra.length){const more=document.createElement('details'),head=document.createElement('summary'),list=document.createElement('div');more.className='more';head.textContent='Useful info';
  extra[0].before(more);list.append(...extra);more.append(head,list);if(list.querySelector('[aria-current]'))more.classList.add('here');
  addEventListener('click',e=>{if(!more.contains(e.target)&&!nav.classList.contains('open'))more.open=false});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&more.open){more.open=false;head.focus()}})}
// Same top bar as the home page: brand on the left, plain text links, a theme button.
const home=nav.querySelector('a.home');
if(home){const logo=document.createElement('img');logo.src='../favicon.svg';logo.alt='';logo.width=26;logo.height=26;home.replaceChildren(logo,'CAFER S. KAYA')}
nav.querySelectorAll('a:not(.home),.more summary').forEach(e=>{e.textContent=e.textContent.replace(/^[^\p{L}]+/u,'')});
const sel=document.createElement('select');sel.id='lang';
sel.append(...LANGS.map(l=>{const o=document.createElement('option');o.value=o.lang=l;o.textContent=l.toUpperCase();return o}));
nav.append(sel);
const icon=d=>'<svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
const SUN=icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/>'),MOON=icon('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>');
const root=document.documentElement,themeBtn=document.createElement('button');themeBtn.type='button';themeBtn.className='themebtn';themeBtn.setAttribute('aria-label','Switch color theme');
const paint=()=>{themeBtn.innerHTML=root.dataset.theme==='light'?SUN:MOON};
themeBtn.addEventListener('click',()=>{const t=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch{}});
new MutationObserver(paint).observe(root,{attributes:true,attributeFilter:['data-theme']});paint();nav.append(themeBtn);
// Phones show the home link, the language and one menu button; the links open as a list.
const burger=document.createElement('button');burger.type='button';burger.className='burger';burger.textContent='☰';
const menu=open=>{nav.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);const m=nav.querySelector('.more');if(m)m.open=open};
burger.setAttribute('aria-label','Menu');burger.setAttribute('aria-expanded','false');nav.append(burger);
burger.addEventListener('click',e=>{e.stopPropagation();menu(!nav.classList.contains('open'))});
addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);burger.focus()}});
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
