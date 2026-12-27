// Concept demo: a scripted story, no model or system behind it. Every text is [en,tr,de,fr,es].
(()=>{'use strict';
const L=['en','tr','de','fr','es','hi','zh','ja','id','ar'],root=document.getElementById('sim');if(!root)return;
const S={
tip:['💡 My suggestion','💡 Önerim','💡 Mein Vorschlag','💡 Ma suggestion','💡 Mi sugerencia'],
badge:['Concept demo','Konsept demo','Konzeptdemo','Démo conceptuelle','Demo conceptual'],
title:['What the customer did not say','Müşterinin söylemediği','Was der Kunde nicht gesagt hat',"Ce que le client n'a pas dit",'Lo que el cliente no dijo'],
note:['An agent team I am working on: the first prototype is in preparation. This scripted preview shows the idea; nothing here runs a real system or uses real customer data.','Üzerinde çalıştığım bir agent ekibi: ilk prototip hazırlanıyor. Bu senaryolu önizleme fikri gösterir; burada gerçek bir sistem çalışmaz, gerçek müşteri verisi kullanılmaz.','Ein Agententeam, an dem ich arbeite: Der erste Prototyp ist in Vorbereitung. Diese geskriptete Vorschau zeigt die Idee; hier läuft kein echtes System und keine echten Kundendaten.',"Une équipe d'agents sur laquelle je travaille : le premier prototype est en préparation. Cet aperçu scénarisé montre l'idée ; aucun système réel ni donnée client ici.",'Un equipo de agentes en el que estoy trabajando: el primer prototipo está en preparación. Esta vista previa guionizada muestra la idea; no hay ningún sistema ni datos reales.'],
said:['What the customer said','Müşterinin söylediği','Was der Kunde sagte','Ce que le client a dit','Lo que dijo el cliente'],
hidden:['Below the surface','Suyun altında','Unter der Oberfläche','Sous la surface','Bajo la superficie'],
dive:['🤿 Dive in','🤿 Dalışa başla','🤿 Abtauchen','🤿 Plonger','🤿 Sumergirse'],
add:['Add it','Ekle','Ergänzen','Ajouter','Añadir'],
skip:['Skip','Boşver','Auslassen','Ignorer','Omitir'],
added:['Added','Eklendi','Ergänzt','Ajouté','Añadido'],
skipped:['Skipped','Atlandı','Ausgelassen','Ignoré','Omitido'],
ready:['Built, reviewed and tested. Nothing is released without your approval.','Geliştirildi, review edildi, test edildi. Onayınız olmadan hiçbir şey yayına çıkmaz.','Gebaut, geprüft und getestet. Ohne deine Freigabe geht nichts live.','Construit, revu et testé. Rien ne sort sans votre validation.','Creado, revisado y probado. Nada se publica sin tu aprobación.'],
go:['✅ Approve and run one week','✅ Onayla ve bir hafta çalıştır','✅ Freigeben und eine Woche laufen lassen','✅ Valider et simuler une semaine','✅ Aprobar y simular una semana'],
week:['One week in production','Yayında bir hafta','Eine Woche im Betrieb','Une semaine en production','Una semana en producción'],
days:['Mon,Tue,Wed,Thu,Fri,Sat,Sun','Pzt,Sal,Çar,Per,Cum,Cmt,Paz','Mo,Di,Mi,Do,Fr,Sa,So','Lun,Mar,Mer,Jeu,Ven,Sam,Dim','Lun,Mar,Mié,Jue,Vie,Sáb,Dom'],
result:['{n} of 7 events handled','7 olayın {n} tanesi karşılandı','{n} von 7 Ereignissen abgefangen','{n} événements sur 7 pris en charge','{n} de 7 sucesos atendidos'],
locked:['Not explored yet','Henüz keşfedilmedi','Noch nicht erkundet','Pas encore exploré','Aún sin explorar'],
perfect:["Every case was thought through before going live.", "Her durum yayına çıkmadan düşünülmüştü.", "Jeder Fall war vor dem Start durchdacht.", "Chaque cas avait été prévu avant la mise en ligne.", "Cada caso estaba previsto antes de publicar."],
missed:["The risky answers came back to bite during the week.", "Riskli cevaplar hafta içinde karşınıza çıktı.", "Die riskanten Antworten holten dich in der Woche ein.", "Les réponses risquées se sont rappelées à vous dans la semaine.", "Las respuestas arriesgadas pasaron factura durante la semana."],
fix:["Change the risky answers and run again", "Riskli cevapları düzelt ve tekrar çalıştır", "Riskante Antworten ändern und neu starten", "Corriger les réponses risquées et relancer", "Cambiar las respuestas arriesgadas y repetir"],
again:['↻ Start over','↻ Baştan başla','↻ Von vorn','↻ Recommencer','↻ Empezar de nuevo']
,
you:['What the customer sees','Müşterinin gördüğü','Was der Kunde sieht','Ce que voit le client','Lo que ve el cliente'],
sys:['What happens behind it','Arka tarafta olan','Was dahinter passiert','Ce qui se passe derrière','Lo que pasa por detrás'],
bot:['Project agent','Proje agent’ı','Projekt-Agent','Agent projet','Agente de proyecto'],
hello:['Hello! What would you like to improve?','Merhaba! Neyi iyileştirmek istersiniz?','Hallo! Was möchtest du verbessern?','Bonjour ! Que souhaitez-vous améliorer ?','¡Hola! ¿Qué te gustaría mejorar?'],
send:['Send ➤','Gönder ➤','Senden ➤','Envoyer ➤','Enviar ➤'],
got:['Got it. Before building, a few things you did not mention.','Anladım. Geliştirmeden önce, söylemediğiniz birkaç nokta var.','Verstanden. Vor dem Bauen noch ein paar Punkte, die du nicht erwähnt hast.','Compris. Avant de construire, quelques points non évoqués.','Entendido. Antes de construir, algunas cosas que no mencionaste.'],
pick:['Choose a request','Bir talep seç','Anfrage wählen','Choisissez une demande','Elige una petición'],
scn:['Scenario','Senaryo','Szenario','Scénario','Escenario'],
home:['Home','Ana Sayfa','Start','Accueil','Inicio'],
write:['Ask the agent…','Agent’a yazın…','Frag den Agent…','Demandez à l’agent…','Pregunta al agente…'],
ok:['handled','karşılandı','abgefangen','pris en charge','atendido'],
miss:['MISSED','KAÇTI','VERPASST','MANQUÉ','PERDIDO'],
idle:['Waiting for a request…','İstek bekleniyor…','Warte auf eine Anfrage…','En attente d’une demande…','Esperando una petición…'],
s0:['Listen','Dinle','Zuhören','Écoute','Escuchar'],s1:['Analyse','Analiz','Analyse','Analyse','Analizar'],s2:['Advise','Öner','Beraten','Conseil','Aconsejar'],s3:['Build','Geliştir','Bauen','Construire','Crear'],s4:['Review','Review','Review','Revue','Revisar'],s5:['Test','Test','Test','Test','Probar'],s6:['Monitor','İzle','Überwachen','Surveiller','Vigilar']
};
// The three requests a visitor can pick. Each has four unasked questions and a week of events.
const SC=[
{icon:['📨','🏢','🔁','🏖️','📝','🌙','📨'],slug:['duplicate_lead','owner_away','empty_field','weekend'],
logs:['intake.parse  → web leads wait for days','scan  → Lead, Web-to-Lead, assignment rules, duplicate rules','plan.draft  → assign on arrival, follow-up task'],
label:['Lost web requests','Kaybolan web talepleri','Verlorene Web-Anfragen','Demandes web perdues','Solicitudes web perdidas'],
app:['Sales','Satış','Vertrieb','Ventes','Ventas'],
ask:['“People who fill in our website form sometimes wait days for a reply. Last week a large company wrote twice and nobody called. Please send every request to a salesperson right away.”','“Sitedeki formu dolduranlara bazen günlerce dönülmüyor. Geçen hafta büyük bir firma iki kez yazmış, kimse aramamış. Gelen her talep hemen bir satışçıya gitsin.”','„Wer unser Webformular ausfüllt, wartet manchmal tagelang. Letzte Woche schrieb eine große Firma zweimal und niemand rief an. Jede Anfrage soll sofort an den Vertrieb gehen.“','« Les personnes qui remplissent notre formulaire attendent parfois des jours. La semaine dernière, une grande entreprise a écrit deux fois sans être rappelée. Chaque demande doit aller tout de suite à un commercial. »','«Quien rellena nuestro formulario a veces espera días. La semana pasada una empresa grande escribió dos veces y nadie llamó. Cada solicitud debe ir enseguida a un comercial».'],
n1:['Second message, same company','Aynı firmadan ikinci mesaj','Zweite Nachricht derselben Firma','Second message, même société','Segundo mensaje de la misma empresa'],
q1:["If the same company writes again, what should happen?", "Aynı firma tekrar yazarsa ne olsun?", "Was soll passieren, wenn dieselbe Firma erneut schreibt?", "Que faire si la même société réécrit ?", "¿Qué pasa si la misma empresa vuelve a escribir?"],
a1:["Add it to the existing record and alert the salesperson.", "Mevcut kayda eklensin, satışçıya uyarı gitsin.", "An den bestehenden Datensatz anhängen und den Vertrieb benachrichtigen.", "Ajoutez-le à la fiche existante et prévenez le commercial.", "Añadirlo al registro existente y avisar al comercial."],
b1:["It is a duplicate, the system can block it.", "Mükerrer sayılır, sistem engelleyebilir.", "Das ist eine Dublette, das System darf sie blockieren.", "C’est un doublon, le système peut le bloquer.", "Es un duplicado, el sistema puede bloquearlo."],
k1:["Noted. The risk: a second message from an interested company may never be seen.", "Not ettim. Riski şu: ilgilenen bir firmanın ikinci mesajını kimse görmeyebilir.", "Notiert. Risiko: Die zweite Nachricht einer interessierten Firma sieht womöglich niemand.", "Noté. Risque : le second message d’une société intéressée peut passer inaperçu.", "Anotado. Riesgo: quizá nadie vea el segundo mensaje de una empresa interesada."],
r1:["Do not block it: add it to the existing record and alert the salesperson, so the second message is not lost.", "Engellemeyin: mevcut kayda ekleyip satışçıyı uyarın; ikinci mesaj kaybolmasın.", "Nicht blockieren: am bestehenden Datensatz ablegen und den Vertrieb benachrichtigen.", "Ne bloquez pas : ajoutez à la fiche existante et alertez le commercial.", "No lo bloquees: añádelo a la ficha existente y avisa al comercial."],
n2:['Salesperson on leave','Satışçı izinde','Vertriebler im Urlaub','Commercial en congé','Comercial de permiso'],
q2:["The assigned salesperson is on leave. Who gets the request?", "Atanan satışçı izindeyse talep kime gitsin?", "Die zuständige Person ist im Urlaub. Wer bekommt die Anfrage?", "Le commercial désigné est en congé. Qui reçoit la demande ?", "El comercial asignado está de permiso. ¿Quién recibe la solicitud?"],
a2:["The next available person on the team.", "Ekipte sıradaki müsait kişiye.", "Die nächste verfügbare Person im Team.", "La prochaine personne disponible de l’équipe.", "La siguiente persona disponible del equipo."],
b2:["It can wait until they are back.", "Dönünce bakar, beklesin.", "Das kann warten, bis sie zurück ist.", "Elle peut attendre son retour.", "Puede esperar a que vuelva."],
k2:["Noted. The risk: the request waits for days, which is the problem you described.", "Not ettim. Riski şu: talep günlerce bekler; anlattığınız sorun da tam buydu.", "Notiert. Risiko: Die Anfrage liegt tagelang, genau dein Problem.", "Noté. Risque : la demande attend des jours, justement votre problème.", "Anotado. Riesgo: la solicitud espera días, justo el problema que describes."],
r2:["Give every lead a fallback owner, so no request waits for one person.", "Her talebin yedek bir sahibi olsun; kimse tek bir kişiyi beklemesin.", "Jede Anfrage braucht eine Vertretung, damit nichts an einer Person hängt.", "Prévoyez un suppléant pour chaque demande.", "Da a cada solicitud un suplente; que no dependa de una persona."],
n3:['Empty field in the form','Formda boş alan','Leeres Feld im Formular','Champ vide dans le formulaire','Campo vacío en el formulario'],
q3:["If the field your rule relies on is empty, where should it go?", "Kuralın baktığı alan boş gelirse talep nereye gitsin?", "Wohin, wenn das für die Regel nötige Feld leer ist?", "Où envoyer la demande si le champ utilisé est vide ?", "Si el campo que usa la regla está vacío, ¿adónde va?"],
a3:["To a shared queue that someone checks every day.", "Her gün bakılan ortak bir kuyruğa.", "In eine gemeinsame Queue, die täglich geprüft wird.", "Dans une file commune vérifiée chaque jour.", "A una cola compartida que se revisa a diario."],
b3:["People fill that field in anyway.", "O alanı zaten herkes dolduruyor.", "Das Feld füllen ohnehin alle aus.", "Tout le monde remplit ce champ de toute façon.", "Ese campo lo rellena todo el mundo."],
k3:["Noted. The risk: an empty field matches no rule and the request has no owner.", "Not ettim. Riski şu: boş alan hiçbir kurala uymaz, talep sahipsiz kalır.", "Notiert. Risiko: Ein leeres Feld passt zu keiner Regel, die Anfrage bleibt ohne Besitzer.", "Noté. Risque : un champ vide ne correspond à aucune règle et la demande reste sans responsable.", "Anotado. Riesgo: un campo vacío no cumple ninguna regla y la solicitud queda sin dueño."],
r3:["Send unmatched requests to a shared queue that someone checks daily; never rely on the field being filled.", "Kurala uymayanlar her gün bakılan ortak kuyruğa düşsün; alanın dolu geleceğine güvenmeyin.", "Ohne Treffer in eine täglich geprüfte Queue; nicht auf das Feld verlassen.", "Sans correspondance, envoyez dans une file vérifiée chaque jour.", "Sin coincidencia, a una cola revisada cada día; no confíes en el campo."],
n4:['Weekend requests','Hafta sonu talepleri','Anfragen am Wochenende','Demandes du week-end','Solicitudes de fin de semana'],
q4:["A request arrives on Saturday. What should happen?", "Cumartesi bir talep gelirse ne olsun?", "Am Samstag kommt eine Anfrage. Was dann?", "Une demande arrive le samedi. Que faire ?", "Llega una solicitud el sábado. ¿Qué hacemos?"],
a4:["Confirm by email and notify the person on duty.", "E-postayla alındı bilgisi gitsin, nöbetçiye bildirilsin.", "Eingang per E-Mail bestätigen und den Bereitschaftsdienst informieren.", "Accusé de réception par e-mail et alerte à la personne de garde.", "Confirmar por correo y avisar a quien esté de guardia."],
b4:["We will see it on Monday.", "Pazartesi bakarız.", "Das sehen wir am Montag.", "Nous verrons lundi.", "Lo vemos el lunes."],
k4:["Noted. The risk: the customer hears nothing for two days.", "Not ettim. Riski şu: müşteri iki gün boyunca hiç ses alamaz.", "Notiert. Risiko: Der Kunde hört zwei Tage nichts.", "Noté. Risque : le client reste sans nouvelles pendant deux jours.", "Anotado. Riesgo: el cliente no sabe nada en dos días."],
r4:["Send an automatic acknowledgement and put someone on weekend duty.", "Otomatik bir alındı yanıtı gönderin ve hafta sonu nöbetçi belirleyin.", "Automatische Eingangsbestätigung plus Wochenenddienst.", "Accusé de réception automatique et astreinte le week-end.", "Acuse de recibo automático y una guardia de fin de semana."],
e0:['A form is filled in','Form dolduruldu','Formular ausgefüllt','Formulaire rempli','Se rellena el formulario'],
e1:['A new company asks for a price','Yeni bir firma fiyat istedi','Neue Firma fragt nach Preis','Une nouvelle société demande un prix','Una empresa nueva pide precio'],
e2:['The same company writes again','Aynı firma tekrar yazdı','Dieselbe Firma schreibt erneut','La même société réécrit','La misma empresa vuelve a escribir'],
e3:['The assigned salesperson is on leave','Atanan satışçı izinde','Zuständige Person im Urlaub','Le commercial désigné est en congé','El comercial asignado está de permiso'],
e4:['A form arrives with an empty field','Formda bir alan boş geldi','Formular mit leerem Feld','Formulaire avec un champ vide','Llega un formulario con un campo vacío'],
e5:['A request on Saturday','Cumartesi bir talep','Anfrage am Samstag','Une demande le samedi','Una solicitud el sábado'],
e6:['Another form','Bir form daha','Noch ein Formular','Encore un formulaire','Otro formulario']},
{icon:['🏷️','📈','🏖️','✍️','✂️','🔁','🏷️'],slug:['approver_away','manual_price','split_lines','change_after_approval'],
logs:['intake.parse  → discounts approved over chat','scan  → Quote, Quote Line, discount fields, approval process','plan.draft  → approval above 15%, history kept'],
label:['Discount approvals','İndirim onayı','Rabattfreigaben','Accords de remise','Aprobación de descuentos'],
app:['Sales','Satış','Vertrieb','Ventes','Ventas'],
ask:['“My team asks me for discounts on WhatsApp. At month end nobody knows who approved what. Anything above 15% should come to me for approval.”','“Satışçılar indirimi bana WhatsApp’tan soruyor, ay sonunda kimin neye onay verdiği belli olmuyor. %15’in üstü bana onaya gelsin.”','„Mein Team fragt Rabatte per WhatsApp an. Am Monatsende weiß niemand, wer was freigegeben hat. Alles über 15 % soll zu mir zur Freigabe.“','« Mon équipe me demande les remises sur WhatsApp. En fin de mois, personne ne sait qui a accordé quoi. Au-delà de 15 %, cela doit passer par ma validation. »','«Mi equipo me pide descuentos por WhatsApp. A fin de mes nadie sabe quién aprobó qué. Todo lo que pase del 15 % debe llegarme para aprobar».'],
n1:['Approver on leave','Onaylayan izinde','Freigeber im Urlaub','Valideur en congé','Quien aprueba está de permiso'],
q1:["Who approves while you are on leave?", "Siz izindeyken kim onaylasın?", "Wer gibt frei, wenn du im Urlaub bist?", "Qui valide pendant vos congés ?", "¿Quién aprueba cuando estés de permiso?"],
a1:["My deputy, automatically.", "Yerime bakan kişiye otomatik gitsin.", "Automatisch meine Vertretung.", "Mon adjoint, automatiquement.", "Mi sustituto, automáticamente."],
b1:["The team knows these customers; offers can wait for me.", "Ekip müşterisini tanıyor; teklifler beni bekleyebilir.", "Das Team kennt die Kunden; Angebote können auf mich warten.", "L’équipe connaît ses clients ; les devis peuvent m’attendre.", "El equipo conoce a sus clientes; las ofertas pueden esperarme."],
k1:["Noted. The risk: offers go stale and people go back to asking on WhatsApp.", "Not ettim. Riski şu: teklifler bekler, ekip yine WhatsApp’tan sormaya döner.", "Notiert. Risiko: Angebote liegen, und alle fragen wieder per WhatsApp.", "Noté. Risque : les devis traînent et l’équipe revient à WhatsApp.", "Anotado. Riesgo: las ofertas se enfrían y vuelven a preguntar por WhatsApp."],
r1:["Name a delegated approver; in Salesforce an approval can be reassigned or delegated.", "Vekil onaycı tanımlayın; Salesforce'ta onay devredilebilir.", "Eine Vertretung benennen; Freigaben lassen sich delegieren.", "Désignez un approbateur délégué.", "Nombra un aprobador delegado."],
n2:['Price typed by hand','Fiyatın elle yazılması','Preis von Hand eingetragen','Prix saisi à la main','Precio escrito a mano'],
q2:["Someone lowers the price by hand instead of using the discount field. What then?", "Biri indirim alanı yerine fiyatı elle düşürürse ne olsun?", "Jemand senkt den Preis von Hand statt über das Rabattfeld. Was dann?", "Quelqu’un baisse le prix à la main. Que faire ?", "Alguien baja el precio a mano sin usar el campo de descuento. ¿Y entonces?"],
a2:["Calculate the real discount from the list price.", "Gerçek indirim liste fiyatından hesaplansın.", "Den echten Rabatt aus dem Listenpreis berechnen.", "Calculez la remise réelle à partir du prix catalogue.", "Calcular el descuento real desde el precio de lista."],
b2:["The team is told to use the discount field, so check that.", "Ekibe indirim alanını kullanın dedik; ona bakmak yeter.", "Das Team soll das Rabattfeld nutzen; das prüfen wir.", "L’équipe doit utiliser le champ remise ; vérifions-le.", "El equipo debe usar el campo de descuento; miremos ese."],
k2:["Noted. The risk: a large discount passes with no approval at all.", "Not ettim. Riski şu: büyük bir indirim hiç onaya düşmeden geçer.", "Notiert. Risiko: Ein hoher Rabatt geht ganz ohne Freigabe durch.", "Noté. Risque : une forte remise passe sans aucune validation.", "Anotado. Riesgo: un gran descuento pasa sin ninguna aprobación."],
r2:["Calculate from the list price; a typed field can be empty or wrong.", "Liste fiyatından hesaplayın; elle girilen alan boş ya da yanlış olabilir.", "Aus dem Listenpreis rechnen; ein Eingabefeld kann leer oder falsch sein.", "Calculez depuis le prix catalogue ; un champ saisi peut être faux.", "Calcula desde el precio de lista; un campo escrito puede fallar."],
n3:['Discount split across lines','İndirimin satırlara bölünmesi','Rabatt auf Positionen verteilt','Remise répartie sur les lignes','Descuento repartido en líneas'],
q3:["The discount is split over lines, each under 15%. How should we measure it?", "İndirim, her biri %15’in altında satırlara bölünürse neye bakalım?", "Der Rabatt ist auf Positionen unter 15 % verteilt. Woran messen wir?", "La remise est répartie en lignes sous 15 %. Que mesurer ?", "El descuento se reparte en líneas por debajo del 15 %. ¿Qué medimos?"],
a3:["The total discount of the whole quote.", "Teklifin toplam indirimine.", "Den Gesamtrabatt des Angebots.", "La remise totale du devis.", "El descuento total del presupuesto."],
b3:["The limit is per product, so check each line on its own.", "Sınır ürün bazında; her satıra kendi içinde bakalım.", "Die Grenze gilt je Produkt; jede Position einzeln prüfen.", "La limite est par produit ; vérifions chaque ligne.", "El límite es por producto; revisemos cada línea."],
k3:["Noted. The risk: splitting lines becomes an easy way around the approval.", "Not ettim. Riski şu: satır bölmek onaydan kaçmanın kolay yolu olur.", "Notiert. Risiko: Aufteilen umgeht die Freigabe leicht.", "Noté. Risque : découper les lignes contourne facilement la validation.", "Anotado. Riesgo: partir líneas es una forma fácil de saltarse la aprobación."],
r3:["Check the quote total as well as each line, so splitting does not get around it.", "Satırlarla birlikte teklif toplamını da kontrol edin; bölerek kaçılamasın.", "Neben den Positionen auch die Angebotssumme prüfen.", "Contrôlez aussi le total du devis, pas seulement les lignes.", "Revisa también el total de la oferta, no solo las líneas."],
n4:['Quote changed afterwards','Onaydan sonra değişiklik','Änderung nach der Freigabe','Modification après accord','Cambio tras la aprobación'],
q4:["An approved quote is changed afterwards. What should happen?", "Onaylanan teklif sonradan değiştirilirse ne olsun?", "Ein freigegebenes Angebot wird geändert. Was dann?", "Un devis validé est modifié ensuite. Que faire ?", "Se cambia un presupuesto ya aprobado. ¿Qué pasa?"],
a4:["If price or discount changes, it needs approval again.", "Fiyat veya indirim değişirse yeniden onaya gelsin.", "Ändert sich Preis oder Rabatt, erneut freigeben.", "Si le prix ou la remise change, nouvelle validation.", "Si cambia precio o descuento, se vuelve a aprobar."],
b4:["The team is busy; one approval should cover later edits.", "Ekip yoğun; bir onay sonraki düzeltmeleri de kapsasın.", "Das Team ist ausgelastet; eine Freigabe deckt Änderungen ab.", "L’équipe est chargée ; une validation couvre les retouches.", "El equipo va cargado; una aprobación cubre los cambios."],
k4:["Noted. The risk: the approved quote and the one sent may differ.", "Not ettim. Riski şu: onaylanan teklifle giden teklif farklı olabilir.", "Notiert. Risiko: Freigegebenes und versendetes Angebot weichen ab.", "Noté. Risque : le devis envoyé peut différer du devis validé.", "Anotado. Riesgo: la oferta enviada puede no ser la aprobada."],
r4:["Reset the approval when price or discount changes, and keep the history.", "Fiyat ya da indirim değişince onayı sıfırlayın, geçmişi saklayın.", "Freigabe bei Preisänderung zurücksetzen und Historie behalten.", "Réinitialisez la validation si le prix change, gardez l’historique.", "Reinicia la aprobación si cambia el precio y guarda el historial."],
e0:['A 10% discount','%10 indirim','10 % Rabatt','Remise de 10 %','Descuento del 10 %'],
e1:['A 20% discount asked','%20 indirim istendi','20 % Rabatt angefragt','Remise de 20 % demandée','Piden un 20 % de descuento'],
e2:['The manager is on leave','Yönetici izinde','Führungskraft im Urlaub','Le responsable est en congé','La persona responsable está de permiso'],
e3:['A price is edited by hand','Fiyat elle değiştirildi','Preis von Hand geändert','Un prix modifié à la main','Se edita un precio a mano'],
e4:['Discount split into three lines','İndirim üç satıra bölündü','Rabatt auf drei Positionen','Remise sur trois lignes','Descuento en tres líneas'],
e5:['An approved quote is changed','Onaylı teklif değiştirildi','Freigegebenes Angebot geändert','Un devis validé est modifié','Se cambia un presupuesto aprobado'],
e6:['Month-end report','Ay sonu raporu','Monatsabschlussbericht','Rapport de fin de mois','Informe de fin de mes']},
{icon:['⏰','📄','👋','📅','❓','♻️','📄'],slug:['owner_left','notice_period','missing_date','auto_renewal'],
logs:['intake.parse  → a contract lapsed unnoticed','scan  → Contract, Account, renewal dates, owners','plan.draft  → reminder 60 days before end'],
label:['A contract that lapsed','Sessizce biten sözleşme','Still ausgelaufener Vertrag','Contrat expiré en silence','Contrato vencido sin aviso'],
app:['Sales','Satış','Vertrieb','Ventes','Ventas'],
ask:['“A customer’s contract ended and we only found out when they moved to a competitor. Remind the salesperson 60 days before a contract ends.”','“Bir müşterinin sözleşmesi bitmiş, rakibe geçince öğrendik. Sözleşme bitmeden 60 gün önce satışçıya hatırlatma gitsin.”','„Ein Vertrag lief aus und wir merkten es erst, als der Kunde zur Konkurrenz ging. Erinnere den Vertrieb 60 Tage vor Vertragsende.“','« Le contrat d’un client a pris fin et nous l’avons appris quand il est parti chez un concurrent. Prévenez le commercial 60 jours avant la fin. »','«El contrato de un cliente terminó y nos enteramos cuando se fue a la competencia. Avisad al comercial 60 días antes del final».'],
n1:['Owner has left','Sorumlu ayrılmış','Zuständige Person ist weg','Responsable parti','El responsable se fue'],
q1:["The salesperson has left the company. Who gets the reminder?", "Satışçı şirketten ayrıldıysa hatırlatma kime gitsin?", "Die Vertriebsperson ist weg. Wer bekommt die Erinnerung?", "Le commercial a quitté l’entreprise. Qui reçoit le rappel ?", "El comercial dejó la empresa. ¿Quién recibe el aviso?"],
a1:["The account’s new owner, with a copy to the manager.", "Müşterinin yeni sorumlusuna, yöneticisi de bilgide olsun.", "Die neue zuständige Person, mit Kopie an die Leitung.", "Le nouveau responsable du compte, avec copie au manager.", "Al nuevo responsable de la cuenta, con copia a la dirección."],
b1:["The contract already names a salesperson, so use that name.", "Sözleşmede satışçı zaten yazılı; ona gitsin.", "Im Vertrag steht schon ein Vertriebler; an den senden.", "Le contrat nomme déjà un commercial ; envoyons-le à lui.", "El contrato ya indica un comercial; que le llegue a él."],
k1:["Noted. The risk: the reminder lands with someone who no longer works here.", "Not ettim. Riski şu: hatırlatma artık burada çalışmayan birine gider.", "Notiert. Risiko: Die Erinnerung geht an jemanden, der nicht mehr da ist.", "Noté. Risque : le rappel arrive chez quelqu’un qui n’est plus là.", "Anotado. Riesgo: el aviso llega a alguien que ya no está."],
r1:["Assign the account’s new owner and copy the manager.", "Müşterinin yeni sorumlusuna atayın, yöneticisi bilgide olsun.", "Dem neuen Accountverantwortlichen zuweisen, Leitung in Kopie.", "Affectez au nouveau responsable, avec son manager en copie.", "Asigna al nuevo responsable y copia a su jefe."],
n2:['Notice deadline','Fesih bildirim süresi','Kündigungsfrist','Délai de préavis','Plazo de preaviso'],
q2:["Some contracts require notice before they end. Which date do we count back from?", "Bazı sözleşmelerde bitmeden önce bildirim şartı var. 60 günü hangi tarihten sayalım?", "Manche Verträge haben Kündigungsfristen. Ab welchem Datum zählen wir?", "Certains contrats exigent un préavis. À partir de quelle date compter ?", "Algunos contratos exigen preaviso. ¿Desde qué fecha contamos?"],
a2:["Count back from the last day notice can be given.", "Son bildirim gününden geriye sayalım.", "Vom letzten Kündigungstag rückwärts zählen.", "Comptons à rebours depuis la date limite de préavis.", "Contemos hacia atrás desde el último día de preaviso."],
b2:["Every contract has an end date; count from that.", "Her sözleşmede bitiş tarihi belli; ondan sayalım.", "Jeder Vertrag hat ein Enddatum; davon zählen wir.", "Chaque contrat a une date de fin ; partons de là.", "Todo contrato tiene fecha de fin; contemos desde ella."],
k2:["Noted. The risk: the reminder may arrive after the notice period has closed.", "Not ettim. Riski şu: hatırlatma, bildirim süresi kapandıktan sonra gelebilir.", "Notiert. Risiko: Die Erinnerung kommt nach Ablauf der Frist.", "Noté. Risque : le rappel peut arriver après la fin du préavis.", "Anotado. Riesgo: el aviso puede llegar con el plazo ya cerrado."],
r2:["Count back from the notice deadline; the end date is often too late.", "Son bildirim gününden geriye sayın; bitiş tarihi çoğu zaman geç kalır.", "Von der Kündigungsfrist rückwärts rechnen.", "Comptez à rebours depuis la date limite de préavis.", "Cuenta hacia atrás desde el límite de preaviso."],
n3:['Missing end date','Bitiş tarihi boş','Enddatum fehlt','Date de fin absente','Falta la fecha final'],
q3:["Some contracts have no end date in the system. What should we do?", "Sistemde bitiş tarihi boş olan sözleşmeler var. Ne yapalım?", "Bei manchen Verträgen fehlt das Enddatum. Was tun?", "Certains contrats n’ont pas de date de fin. Que faire ?", "Hay contratos sin fecha de fin. ¿Qué hacemos?"],
a3:["List them every week and make the date required.", "Her hafta listelensin, tarih zorunlu olsun.", "Wöchentlich auflisten und das Datum zur Pflicht machen.", "Les lister chaque semaine et rendre la date obligatoire.", "Listarlos cada semana y hacer obligatoria la fecha."],
b3:["Those are old records; let us start with the dated ones.", "Onlar eski kayıtlar; önce tarihi olanlarla başlayalım.", "Das sind Altdaten; wir beginnen mit den datierten.", "Ce sont d’anciens dossiers ; commençons par les datés.", "Son registros antiguos; empecemos por los que tienen fecha."],
k3:["Noted. The risk: those contracts will lapse as silently as the last one.", "Not ettim. Riski şu: o sözleşmeler de aynı şekilde sessizce biter.", "Notiert. Risiko: Diese Verträge laufen ebenso still aus.", "Noté. Risque : ces contrats expireront aussi en silence.", "Anotado. Riesgo: esos contratos vencerán igual de calladamente."],
r3:["Report the gaps weekly and make the date required on new contracts.", "Eksikleri haftalık raporlayın, yeni sözleşmede tarihi zorunlu yapın.", "Lücken wöchentlich melden, Datum bei neuen Verträgen Pflicht.", "Listez les manques chaque semaine et rendez la date obligatoire.", "Informa los huecos cada semana y haz la fecha obligatoria."],
n4:['Automatic renewal','Otomatik yenileme','Automatische Verlängerung','Reconduction tacite','Renovación automática'],
q4:["How should contracts that renew by themselves be handled?", "Kendiliğinden yenilenen sözleşmeler nasıl ele alınsın?", "Wie mit Verträgen umgehen, die sich selbst verlängern?", "Comment traiter les contrats à reconduction tacite ?", "¿Cómo tratamos los contratos que se renuevan solos?"],
a4:["Send a separate review reminder before they renew.", "Yenilenmeden önce ayrı bir gözden geçirme hatırlatması gitsin.", "Vor der Verlängerung eine eigene Prüferinnerung senden.", "Un rappel de revue distinct avant la reconduction.", "Un aviso de revisión aparte antes de renovarse."],
b4:["The money keeps coming in, so a reminder is just noise.", "Para gelmeye devam ediyor; hatırlatma gereksiz kalabalık.", "Das Geld fließt weiter; eine Erinnerung stört nur.", "L’argent continue d’arriver ; un rappel ferait du bruit.", "El dinero sigue entrando; un aviso solo sería ruido."],
k4:["Noted. The risk: an unhappy customer’s renewal goes by without anyone talking to them.", "Not ettim. Riski şu: memnun olmayan bir müşterinin yenilemesi kimse konuşmadan geçer.", "Notiert. Risiko: Niemand spricht vor der Verlängerung mit unzufriedenen Kunden.", "Noté. Risque : la reconduction passe sans que personne parle à un client mécontent.", "Anotado. Riesgo: se renueva sin que nadie hable con un cliente descontento."],
r4:["Remind before auto-renewal too; it is the last chance to talk about price and satisfaction.", "Otomatik yenilenenlerde de hatırlatın; fiyat ve memnuniyet konuşmak için son fırsat.", "Auch vor automatischer Verlängerung erinnern.", "Rappelez aussi avant la reconduction tacite.", "Avisa también antes de la renovación automática."],
e0:['60 days left: reminder sent','60 gün kaldı: hatırlatma','Noch 60 Tage: Erinnerung','J-60 : rappel envoyé','Quedan 60 días: aviso'],
e1:['A renewal call is planned','Yenileme görüşmesi planlandı','Verlängerungsgespräch geplant','Un appel de renouvellement prévu','Se programa la renovación'],
e2:['The salesperson has left','Satışçı ayrılmış','Vertriebsperson ist weg','Le commercial est parti','El comercial ya no está'],
e3:['Notice deadline passes','Bildirim süresi doluyor','Kündigungsfrist läuft ab','Le préavis expire','Vence el preaviso'],
e4:['A contract with no date','Tarihsiz bir sözleşme','Vertrag ohne Datum','Un contrat sans date','Un contrato sin fecha'],
e5:['A contract renews itself','Bir sözleşme kendiliğinden yenileniyor','Vertrag verlängert sich selbst','Un contrat se reconduit','Un contrato se renueva solo'],
e6:['Another reminder','Bir hatırlatma daha','Noch eine Erinnerung','Encore un rappel','Otro aviso']}
];
LANG_MORE.lists(S);LANG_MORE.lists(SC);
const WEEK=[null,null,0,1,2,3,null];
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
let lang='en',sc=0,focusNext=false,phase='surface',at=0,day=0,picks=[null,null,null,null],stage=-1,queue=[],items=[],drawn=0,drawnLang='',timer=0;
const t=k=>(SC[sc][k]||S[k])[L.indexOf(lang)];
const badge=el('span','simbadge'),title=el('h3'),note=el('p'),head=el('div','simhead');head.append(badge,title,note);
const pick=el('div','sx-pick'),split=el('div','sx'),client=el('div','sx-client'),system=el('div','sx-system');
const cHead=el('div','sf-bar'),agent=el('div','sf-agent'),chat=el('div','sx-chat'),dock=el('div','sx-dock');chat.setAttribute('role','log');chat.tabIndex=0;client.append(cHead,agent,chat,dock);
const sHead=el('h4'),pipe=el('ol','sx-pipe'),checks=el('ul','sx-checks'),term=el('div','sx-term'),week=el('div','sx-week'),score=el('p','sx-score');
system.append(sHead,pipe,checks,term,week,score);split.append(client,system);const shell=el('div','sx-stage'),lens=el('i','sx-lens');lens.setAttribute('aria-hidden','true');pick.setAttribute('role','group');
const tabs=SC.map((x,i)=>{const b=el('button'),text=el('span');b.type='button';text.append(el('small'),el('b'));b.append(el('i','',String(i+1)),text);b.onclick=()=>{sc=i;reset()};return b});
pick.append(lens,...tabs);shell.append(pick,split);root.append(head,shell);
// The glass highlight follows the pointer.
shell.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(const n of [pick,split]){const r=n.getBoundingClientRect();n.style.setProperty('--mx',(e.clientX-r.left)+'px');n.style.setProperty('--my',(e.clientY-r.top)+'px')}});
const steps=[0,1,2,3,4,5,6].map(()=>el('li'));pipe.append(...steps);
const rows=[0,1,2,3].map(()=>el('li'));checks.append(...rows);
// Queued items appear one at a time: chat messages on the left, technical lines on the right.
const say=(who,k)=>({who,k}),log=(text,st,cls)=>({log:text,st,cls});
const ask=i=>[log('gap_check('+SC[sc].slug[i]+')  → not specified',2,'warn'),say('ai','q'+(i+1)),say('ai tip','r'+(i+1))];
function push(list){queue.push(...list);render();if(!timer)timer=setTimeout(pump,450)}
function pump(){timer=0;const item=queue.shift();if(item){items.push(item);if(item.st!=null)stage=item.st;if(item.day!=null){day=item.day;if(day>=7)phase='done'}}
  render(!queue.length);if(queue.length)timer=setTimeout(pump,queue[0].who?900:500)}
function send(){phase='dive';const[a,b,c]=SC[sc].logs;focusNext=true;push([say('me','ask'),log(a,0),log(b,1),log(c,1),say('ai','got'),...ask(0)])}
function choose(yes){focusNext=true;const i=at;picks[i]=yes;const next=[say('me',(yes?'a':'b')+(i+1)),log('plan.'+(yes?'add(':'risk(')+SC[sc].slug[i]+')',2,yes?'ok':'bad')];
  if(!yes)next.push(say('ai','k'+(i+1)));
  if(at<3){at++;next.push(...ask(at))}else{phase='ready';next.push(log('build  → sandbox',3),log('review  → 1 bulk-safety issue found, fixed',4,'warn'),log('test  → scenarios passed',5,'ok'),say('ai','ready'))}push(next)}
function approve(){focusNext=true;phase='week';day=0;const next=[say('me','go'),log('release  → approved by a person',5,'ok')];
  WEEK.forEach((need,i)=>{const ok=need===null||picks[need]===true;next.push({log:true,ev:'e'+i,ok,st:6,cls:ok?'ok':'bad',day:i+1})});next.push({who:'ai',result:true});push(next)}
function reset(){clearTimeout(timer);focusNext=false;timer=0;phase='surface';at=0;day=0;stage=-1;picks=[null,null,null,null];queue=[];items=[];drawn=0;chat.replaceChildren();term.replaceChildren();render(true)}
const handled=()=>WEEK.filter(w=>w===null||picks[w]===true).length;
const button=(text,cls,run)=>{const b=el('button',cls,text);b.type='button';b.onclick=run;return b};
function bubble(m){const d=el('div','sx-msg '+m.who);if(m.who==='ai')d.append(el('b','',t('bot')));if(m.who==='ai tip')d.append(el('b','',t('tip')));
  d.append(el('span','',m.result?t('result').replace('{n}',handled())+'. '+t(handled()===7?'perfect':'missed'):m.k==='ready'?t('ready'):t(m.k)));return d}
function render(settled){
  badge.textContent=t('badge');title.textContent=t('title');note.textContent=t('note');
  pick.setAttribute('aria-label',t('pick'));pick.style.setProperty('--i',sc);
  tabs.forEach((tab,i)=>{tab.querySelector('small').textContent=t('scn')+' '+(i+1);tab.querySelector('b').textContent=SC[i].label[L.indexOf(lang)];tab.setAttribute('aria-pressed',i===sc)});
  client.setAttribute('aria-label',t('you'));const waffle=el('i','sf-waffle');waffle.setAttribute('aria-hidden','true');cHead.replaceChildren(waffle,el('b','',t('app')),el('span','',t('home')),el('span','on','Leads'));
  if(sc===1)cHead.lastChild.textContent='Quotes';if(sc===2)cHead.lastChild.textContent='Contracts';
  const face=el('i','','🤖');face.setAttribute('aria-hidden','true');agent.replaceChildren(face,el('b','',t('bot')),el('em','',t('badge')));sHead.textContent=t('sys');
  if(drawnLang!==lang){chat.replaceChildren();term.replaceChildren();drawn=0;drawnLang=lang}
  if(!drawn)chat.replaceChildren(bubble({who:'ai',k:'hello'}));
  for(;drawn<items.length;drawn++){const m=items[drawn];if(m.who)chat.append(bubble(m));else term.append(el('div',m.cls||'',m.ev?'day '+m.day+'  '+t(m.ev)+'  → '+t(m.ok?'ok':'miss'):m.log))}
  chat.querySelector('.sx-typing')?.remove();if(queue.length){const d=el('div','sx-typing');d.append(el('i'),el('i'),el('i'));chat.append(d)}
  term.dataset.idle=items.length?'':t('idle');
  steps.forEach((li,i)=>{li.textContent=t('s'+i);li.className=i===stage&&phase!=='done'?'on':i<stage||phase==='done'?'done':''});
  rows.forEach((li,i)=>{const asked=phase!=='surface'&&i<=at&&(picks[i]!==null||items.some(m=>m.k==='q'+(i+1)));
    li.className=picks[i]===true?'yes':picks[i]===false?'no':asked?'now':'';li.textContent=(picks[i]===true?'✓ ':picks[i]===false?'✕ ':asked?'? ':'· ')+(asked?t('n'+(i+1)):t('locked'))});
  const running=phase==='week'||phase==='done';week.hidden=!running;score.hidden=phase!=='done';
  if(running){const names=t('days').split(',');week.replaceChildren(...names.map((name,i)=>{const shown=i<day,ok=WEEK[i]===null||picks[WEEK[i]]===true,c=el('div',shown?(ok?'hit':'bad'):'');c.title=t('e'+i);c.append(el('b','',name),el('i','',shown?SC[sc].icon[i]:'·'),el('em','',shown?(ok?'✓':'✕'):''));return c}))}
  if(phase==='done')score.textContent=t('result').replace('{n}',handled());
  dock.replaceChildren();
  if(phase==='surface'){const box=el('div','sx-input',t('ask'));box.setAttribute('aria-label',t('write'));dock.append(box,button(t('send'),'main',send))}
  else if(!queue.length){
    if(phase==='dive'){const two=[button(t('a'+(at+1)),'reply',()=>choose(true)),button(t('b'+(at+1)),'reply',()=>choose(false))];dock.append(...(at%2?two.reverse():two))}
    if(phase==='ready')dock.append(button(t('go'),'main',approve));
    if(phase==='done'){if(picks.includes(false))dock.append(button(t('fix'),'main',()=>{picks=[true,true,true,true];approve()}));dock.append(button(t('again'),'',reset))}}
  chat.scrollTop=chat.scrollHeight;term.scrollTop=term.scrollHeight;
  if(settled&&focusNext&&!queue.length){const b=dock.querySelector('button');if(b){b.focus({preventScroll:true});focusNext=false}}
}
function language(){const l=document.documentElement.lang;lang=L.includes(l)?l:'en';render()}
new MutationObserver(language).observe(document.documentElement,{attributeFilter:['lang']});
language();
})();
