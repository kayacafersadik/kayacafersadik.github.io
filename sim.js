// Concept demo: a scripted scenario, no model or system behind it. Every text is [en,tr,de,fr,es].
(()=>{'use strict';
const L=['en','tr','de','fr','es'],root=document.getElementById('sim');if(!root)return;
const S={
badge:['Concept demo','Konsept demo','Konzeptdemo','Démo conceptuelle','Demo conceptual'],
title:['From one sentence to a safe change','Tek cümleden güvenli değişikliğe','Von einem Satz zur sicheren Änderung',"D'une phrase à un changement sûr",'De una frase a un cambio seguro'],
note:['An agent team I am working on: the first prototype is in preparation. This scripted preview shows the idea; nothing here runs a real system or uses real customer data.','Üzerinde çalıştığım bir agent ekibi: ilk prototip hazırlanıyor. Bu senaryolu önizleme fikri gösterir; burada gerçek bir sistem çalışmaz, gerçek müşteri verisi kullanılmaz.','Ein Agententeam, an dem ich arbeite: Der erste Prototyp ist in Vorbereitung. Diese geskriptete Vorschau zeigt die Idee; hier läuft kein echtes System und keine echten Kundendaten.',"Une équipe d'agents sur laquelle je travaille : le premier prototype est en préparation. Cet aperçu scénarisé montre l'idée ; aucun système réel ni donnée client ici.",'Un equipo de agentes en el que estoy trabajando: el primer prototipo está en preparación. Esta vista previa guionizada muestra la idea; no hay ningún sistema ni datos reales.'],
start:['▶ Start','▶ Başlat','▶ Starten','▶ Démarrer','▶ Iniciar'],
pause:['⏸ Pause','⏸ Duraklat','⏸ Pause','⏸ Pause','⏸ Pausa'],
resume:['▶ Resume','▶ Devam et','▶ Weiter','▶ Reprendre','▶ Continuar'],
again:['↻ Replay','↻ Baştan izle','↻ Nochmal','↻ Rejouer','↻ Repetir'],
idle:['Press Start to follow one request.','Bir isteğin yolculuğunu izlemek için Başlat’a bas.','Drücke Starten, um eine Anfrage zu verfolgen.','Appuyez sur Démarrer pour suivre une demande.','Pulsa Iniciar para seguir una petición.'],
listen:['Listen','Dinleme','Zuhören','Écoute','Escucha'],
analyse:['Analyse','Analiz','Analyse','Analyse','Análisis'],
advise:['Advise','Öneri','Beraten','Conseil','Consejo'],
build:['Build','Geliştirme','Bauen','Construction','Desarrollo'],
check:['Review & test','Review ve test','Review & Test','Revue et test','Revisión y pruebas'],
watch:['Monitor','İzleme','Überwachen','Surveillance','Monitorización'],
cust:['Customer','Müşteri','Kunde','Client','Cliente'],
a1:['Listening agent','Dinleyen agent','Zuhör-Agent',"Agent d'écoute",'Agente de escucha'],
a2:['Analyst agent','Analist agent','Analyse-Agent','Agent analyste','Agente analista'],
a3:['Advisor agent','Danışman agent','Berater-Agent','Agent conseil','Agente asesor'],
a4:['Developer agent','Developer agent','Entwickler-Agent','Agent développeur','Agente desarrollador'],
a5:['Review and QA agent','Review ve QA agent','Review- und QA-Agent','Agent revue et QA','Agente de revisión y QA'],
a6:['Monitoring agent','İzleme agent’ı','Überwachungs-Agent','Agent de surveillance','Agente de monitorización'],
person:['You','Sen','Du','Vous','Tú'],
m1:['“Urgent support requests should reach the right team automatically.”','“Acil destek talepleri otomatik olarak doğru ekibe gitsin.”','„Dringende Supportanfragen sollen automatisch beim richtigen Team landen.“','« Les demandes urgentes doivent arriver automatiquement à la bonne équipe. »','«Las solicitudes urgentes deben llegar solas al equipo correcto».'],
m2:['I understood: route urgent Cases. One thing is open: what counts as urgent?','Anladığım: acil Case’leri yönlendirmek. Açık kalan bir nokta var: neyi acil sayıyoruz?','Verstanden: dringende Cases weiterleiten. Offen ist: Was gilt als dringend?','Compris : router les Cases urgents. Une question : qu’est-ce qui est urgent ?','Entendido: enrutar los Cases urgentes. Falta algo: ¿qué se considera urgente?'],
m3:['“Payment problems, and anything from a premium customer.”','“Ödeme sorunları ve premium müşteriden gelen her şey.”','„Zahlungsprobleme und alles von Premium-Kunden.“','« Les problèmes de paiement et tout ce qui vient d’un client premium. »','«Problemas de pago y todo lo de un cliente premium».'],
m4:['Affected: Case object, support queues, assignment Flow, customer tier on Account.','Etkilenenler: Case object’i, destek queue’ları, atama Flow’u, Account’taki müşteri seviyesi.','Betroffen: Case-Objekt, Support-Queues, Zuweisungs-Flow, Kundenstufe am Account.','Impact : objet Case, files de support, Flow d’affectation, niveau client sur Account.','Afecta a: objeto Case, colas de soporte, Flow de asignación y nivel de cliente en Account.'],
m5:['Something you did not mention: urgent requests at night or at the weekend would wait until morning. Shall I add an on-call escalation?','Söylemediğin bir nokta: gece veya hafta sonu gelen acil talepler sabaha kadar bekler. Nöbetçiye escalation ekleyeyim mi?','Noch nicht erwähnt: Nachts oder am Wochenende bleiben dringende Anfragen bis morgens liegen. Soll ich eine Bereitschafts-Eskalation ergänzen?','Un point non évoqué : la nuit ou le week-end, les urgences attendraient le matin. J’ajoute une escalade d’astreinte ?','Algo no mencionado: de noche o en fin de semana, lo urgente esperaría hasta la mañana. ¿Añado un escalado de guardia?'],
yes:['Add it','Ekle','Ergänzen','Ajouter','Añadir'],
no:['Not now','Şimdilik hayır','Jetzt nicht','Pas maintenant','Ahora no'],
m6y:['“Good point. Add it.”','“Haklısın, ekle.”','„Guter Punkt. Ergänzen.“','« Bien vu. Ajoutez-la. »','«Buen punto. Añádelo».'],
m6n:['“Not now.” Noted as an open risk.','“Şimdilik hayır.” Açık risk olarak not edildi.','„Jetzt nicht.“ Als offenes Risiko notiert.','« Pas maintenant. » Noté comme risque ouvert.','«Ahora no». Queda anotado como riesgo abierto.'],
m7y:['Building routing and after-hours escalation in a sandbox, with tests.','Yönlendirme ve mesai dışı escalation’ı sandbox’ta testleriyle birlikte yapıyorum.','Ich baue Routing und Eskalation außerhalb der Arbeitszeit mit Tests in einer Sandbox.','Je construis le routage et l’escalade hors horaires en sandbox, avec des tests.','Creo el enrutado y el escalado fuera de horario en un sandbox, con pruebas.'],
m7n:['Building the routing in a sandbox, with tests.','Yönlendirmeyi sandbox’ta testleriyle birlikte yapıyorum.','Ich baue das Routing mit Tests in einer Sandbox.','Je construis le routage en sandbox, avec des tests.','Creo el enrutado en un sandbox, con pruebas.'],
m8:['Found a problem with bulk updates and sent it back. Fixed, and all scenarios pass. Nothing is released without a person’s approval.','Toplu güncellemede bir hata buldum ve geri gönderdim. Düzeltildi, tüm senaryolar geçti. İnsan onayı olmadan hiçbir şey yayına çıkmaz.','Fehler bei Massenupdates gefunden und zurückgegeben. Behoben, alle Szenarien bestehen. Ohne menschliche Freigabe geht nichts live.','Problème trouvé sur les mises à jour en masse, renvoyé puis corrigé. Tous les scénarios passent. Rien ne sort sans validation humaine.','Detecté un fallo en actualizaciones masivas y lo devolví. Corregido, pasan todos los casos. Nada se publica sin aprobación humana.'],
ok:['Approve release','Yayını onayla','Freigeben','Approuver la mise en production','Aprobar publicación'],
m9:['Release approved.','Yayın onaylandı.','Freigabe erteilt.','Mise en production approuvée.','Publicación aprobada.'],
m10y:['A queue has no members, so its Cases would wait. Suggestion: a fallback queue and an alert.','Bir queue’da hiç üye yok, oraya düşen Case’ler bekler. Önerim: yedek queue ve uyarı.','Eine Queue hat keine Mitglieder, ihre Cases bleiben liegen. Vorschlag: Ersatz-Queue und Warnung.','Une file n’a aucun membre : ses Cases attendraient. Proposition : file de secours et alerte.','Una cola no tiene miembros y sus Cases quedarían parados. Propongo una cola de respaldo y una alerta.'],
m10n:['Urgent Cases waited overnight. This is the risk noted earlier. I suggest adding the escalation now.','Acil Case’ler gece boyunca bekledi. Bu, daha önce not edilen risk. Escalation’ı şimdi eklemeyi öneriyorum.','Dringende Cases lagen über Nacht. Das ist das notierte Risiko. Ich schlage vor, die Eskalation jetzt zu ergänzen.','Des urgences ont attendu toute la nuit : le risque noté plus tôt. Je propose d’ajouter l’escalade maintenant.','Hubo Cases urgentes esperando toda la noche: el riesgo anotado. Propongo añadir ya el escalado.']
,
pv:['Product preview','Ürün önizlemesi','Produktvorschau','Aperçu du produit','Vista previa del producto'],
empty:['Nothing built yet.','Henüz bir şey yok.','Noch nichts gebaut.','Rien de construit pour l’instant.','Aún no hay nada.'],
screen:['Urgent support','Acil destek','Dringender Support','Support urgent','Soporte urgente'],
rule1:['Payment problem','Ödeme sorunu','Zahlungsproblem','Problème de paiement','Problema de pago'],
rule2:['Premium customer','Premium müşteri','Premium-Kunde','Client premium','Cliente premium'],
queue:['Support queue','Destek queue’su','Support-Queue','File de support','Cola de soporte'],
flow:['Assignment Flow','Atama Flow’u','Zuweisungs-Flow','Flow d’affectation','Flow de asignación'],
night:['Night and weekend escalation','Gece ve hafta sonu escalation','Eskalation nachts und am Wochenende','Escalade nuit et week-end','Escalado de noche y fin de semana'],
risk:['Open risk: nights and weekends','Açık risk: gece ve hafta sonu','Offenes Risiko: Nächte und Wochenenden','Risque ouvert : nuits et week-ends','Riesgo abierto: noches y fines de semana'],
tests:['All scenarios pass','Tüm senaryolar geçti','Alle Szenarien bestehen','Tous les scénarios passent','Pasan todos los casos'],
draft:['Draft','Taslak','Entwurf','Brouillon','Borrador'],
live:['Live','Yayında','Live','En production','En producción'],
alert:['Empty queue detected','Boş queue tespit edildi','Leere Queue erkannt','File vide détectée','Cola vacía detectada'],
late:['Cases waited overnight','Case’ler gece bekledi','Cases lagen über Nacht','Des Cases ont attendu la nuit','Hubo Cases esperando de noche']
};
const STAGES=['listen','analyse','advise','build','check','watch'];
// [stage, speaker, text] or a choice the visitor makes.
const STEPS=[[0,'cust','m1'],[0,'a1','m2'],[0,'cust','m3'],[1,'a2','m4'],[2,'a3','m5'],{ask:['yes','no'],set:true},[2,'cust','m6'],[3,'a4','m7'],[4,'a5','m8'],{ask:['ok']},[4,'person','m9'],[5,'a6','m10']];
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
let lang='en',at=0,added=null,playing=false,waiting=null,timer=0,shown=[];
const t=k=>S[k][L.indexOf(lang)];
const key=k=>S[k]?k:k+(added?'y':'n');
// The frame is built once; only new messages are appended, so focus and screen readers keep their place.
const badge=el('span','simbadge'),title=el('h3'),note=el('p'),head=el('div','simhead');head.append(badge,title,note);
const win=el('div','simwin'),bar=el('div','simbar'),body=el('div','simbody'),list=el('ol','simstages'),log=el('div','simlog'),idle=el('p','simidle');
bar.append(el('i'),el('i'),el('i'),el('span','','agent-team.demo'));log.setAttribute('role','log');log.tabIndex=0;
// Six original robots, one desk per stage.
const COLORS=['#4cc2ff','#b48cff','#ffc857','#4ee0a0','#ff8fa3','#7fd0c8'];
const robot=c=>'<svg viewBox="0 0 64 56" aria-hidden="true" focusable="false"><g class="bot"><path d="M32 4v7" stroke="'+c+'" stroke-width="2"/><circle class="lamp" cx="32" cy="4" r="3" fill="'+c+'"/><rect x="17" y="11" width="30" height="22" rx="8" fill="'+c+'"/><rect x="21" y="16" width="22" height="11" rx="5" fill="#10141d"/><circle class="eye" cx="27" cy="21.5" r="2.6" fill="#fff"/><circle class="eye" cx="37" cy="21.5" r="2.6" fill="#fff"/><rect x="22" y="34" width="20" height="11" rx="4" fill="'+c+'" opacity=".75"/></g><rect x="4" y="44" width="56" height="5" rx="2.5" fill="#4a4f5c"/><rect class="screen" x="23" y="37" width="18" height="9" rx="1.5" fill="#2b303b" stroke="#7b8294"/><path d="M10 49v7M54 49v7" stroke="#4a4f5c" stroke-width="3"/></svg>';
const items=STAGES.map((_,i)=>{const li=el('li'),art=el('div'),name=el('span');art.innerHTML=robot(COLORS[i]);li.append(art,name);return li});list.append(...items);
const card=el('i','simcard','📄');card.setAttribute('aria-hidden','true');const office=el('div','simoffice');office.append(list,card);
const preview=el('div','simpreview'),top=el('div','simtop');top.append(office,preview);body.append(top,log);
// The preview grows from what has been said so far.
function product(){
  const keys=new Set(shown.map(m=>m[2])),yes=keys.has('m6y'),no=keys.has('m6n'),out=[el('h4','',t('pv'))];
  const row=(text,cls)=>out.push(el('div','pv '+(cls||''),text));
  if(!keys.has('m1'))out.push(el('p','',t('empty')));
  else{const bar=el('div','pvbar');bar.append(el('b','',t('screen')),el('em',keys.has('m9')?'on':'',t(keys.has('m9')?'live':'draft')));out.push(bar)}
  if(keys.has('m3')){const chips=el('div','pvchips');chips.append(el('span','',t('rule1')),el('span','',t('rule2')));out.push(chips)}
  if(keys.has('m4')){const made=keys.has('m7y')||keys.has('m7n')?'':'plan';row('📥 '+t('queue'),made);row('⚙️ '+t('flow'),made)}
  if(yes)row('🌙 '+t('night'),keys.has('m7y')?'new':'plan new');
  if(no)row('⚠️ '+t('risk'),'warn');
  if(keys.has('m8'))row('✅ '+t('tests'),'good');
  if(keys.has('m10y'))row('🔔 '+t('alert'),'warn');
  if(keys.has('m10n'))row('🔔 '+t('late'),'warn');
  preview.replaceChildren(...out);
}win.append(bar,body);
const ctl=el('button','simctl');ctl.type='button';root.append(head,win,ctl);
let drawn=0,ask=null,drawnLang='';
ctl.onclick=()=>{if(at>=STEPS.length){at=0;shown=[];added=null;playing=true;next()}else if(playing){playing=false;clearTimeout(timer);draw()}else{playing=true;next()}};
function draw(){
  const done=at>=STEPS.length,stage=shown.length?shown[shown.length-1][0]:-1;
  if(drawnLang!==lang||shown.length<drawn){log.replaceChildren();drawn=0;ask=null;drawnLang=lang}
  badge.textContent=t('badge');title.textContent=t('title');note.textContent=t('note');
  items.forEach((li,i)=>{const on=i===stage&&!done;li.lastChild.textContent=t(STAGES[i]);li.className=on?'on':i<stage||done?'done':'';if(on)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current')});
  if(shown.length){idle.remove()}else{idle.textContent=t('idle');log.append(idle)}
  if(ask){ask.remove();ask=null}
  for(;drawn<shown.length;drawn++){const m=shown[drawn],d=el('div','simmsg '+(m[1]==='cust'||m[1]==='person'?'me':'ai'));d.append(el('b','',t(m[1])),el('span','',t(m[2])));log.append(d)}
  if(waiting){const step=waiting;ask=el('div','simask');step.ask.forEach(k=>{const b=el('button',k==='no'?'':'main',t(k));b.type='button';b.onclick=()=>{if(step.set)added=k==='yes';waiting=null;playing=true;ctl.disabled=false;ctl.focus({preventScroll:true});next()};ask.append(b)});log.append(ask)}
  ctl.textContent=done?t('again'):playing?t('pause'):at?t('resume'):t('start');ctl.disabled=!!waiting;
  log.scrollTop=log.scrollHeight;
  // The work card travels to the active desk.
  const desk=Math.max(stage,0);card.style.left=(desk%3*33.33+23)+'%';card.style.top=(Math.floor(desk/3)*50+4)+'%';card.hidden=stage<0;
  product();
}
function next(){
  clearTimeout(timer);
  const step=STEPS[at];if(!step){playing=false;draw();return}
  at++;
  if(step.ask){playing=false;waiting=step;draw();log.querySelector('.simask button').focus({preventScroll:true});return}
  shown.push([step[0],step[1],key(step[2])]);
  if(at>=STEPS.length)playing=false;
  draw();
  if(playing)timer=setTimeout(next,Math.min(5200,1100+t(shown[shown.length-1][2]).length*28));
}
function language(){const l=document.documentElement.lang;lang=L.includes(l)?l:'en';draw()}
new MutationObserver(language).observe(document.documentElement,{attributeFilter:['lang']});
language();
})();
