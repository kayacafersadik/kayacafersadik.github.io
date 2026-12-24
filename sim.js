// Concept demo: a scripted story, no model or system behind it. Every text is [en,tr,de,fr,es].
(()=>{'use strict';
const L=['en','tr','de','fr','es'],root=document.getElementById('sim');if(!root)return;
const S={
badge:['Concept demo','Konsept demo','Konzeptdemo','Démo conceptuelle','Demo conceptual'],
title:['What the customer did not say','Müşterinin söylemediği','Was der Kunde nicht gesagt hat',"Ce que le client n'a pas dit",'Lo que el cliente no dijo'],
note:['An agent team I am working on: the first prototype is in preparation. This scripted preview shows the idea; nothing here runs a real system or uses real customer data.','Üzerinde çalıştığım bir agent ekibi: ilk prototip hazırlanıyor. Bu senaryolu önizleme fikri gösterir; burada gerçek bir sistem çalışmaz, gerçek müşteri verisi kullanılmaz.','Ein Agententeam, an dem ich arbeite: Der erste Prototyp ist in Vorbereitung. Diese geskriptete Vorschau zeigt die Idee; hier läuft kein echtes System und keine echten Kundendaten.',"Une équipe d'agents sur laquelle je travaille : le premier prototype est en préparation. Cet aperçu scénarisé montre l'idée ; aucun système réel ni donnée client ici.",'Un equipo de agentes en el que estoy trabajando: el primer prototipo está en preparación. Esta vista previa guionizada muestra la idea; no hay ningún sistema ni datos reales.'],
said:['What the customer said','Müşterinin söylediği','Was der Kunde sagte','Ce que le client a dit','Lo que dijo el cliente'],
ask:['“Urgent support requests should reach the right team automatically.”','“Acil destek talepleri otomatik olarak doğru ekibe gitsin.”','„Dringende Supportanfragen sollen automatisch beim richtigen Team landen.“','« Les demandes urgentes doivent arriver automatiquement à la bonne équipe. »','«Las solicitudes urgentes deben llegar solas al equipo correcto».'],
hidden:['Below the surface','Suyun altında','Unter der Oberfläche','Sous la surface','Bajo la superficie'],
dive:['🤿 Dive in','🤿 Dalışa başla','🤿 Abtauchen','🤿 Plonger','🤿 Sumergirse'],
add:['Add it','Ekle','Ergänzen','Ajouter','Añadir'],
skip:['Skip','Boşver','Auslassen','Ignorer','Omitir'],
added:['Added','Eklendi','Ergänzt','Ajouté','Añadido'],
skipped:['Skipped','Atlandı','Ausgelassen','Ignoré','Omitido'],
n1:['Nights and weekends','Gece ve hafta sonu','Nächte und Wochenenden','Nuits et week-ends','Noches y fines de semana'],
q1:['Who sees an urgent request on Saturday night?','Cumartesi gecesi gelen acil talebi kim görecek?','Wer sieht samstagnachts eine dringende Anfrage?','Qui voit une urgence le samedi soir ?','¿Quién ve una urgencia un sábado por la noche?'],
w1:['Advisor agent','Danışman agent','Berater-Agent','Agent conseil','Agente asesor'],
n2:['Many records at once','Aynı anda çok kayıt','Viele Datensätze auf einmal','Beaucoup d’enregistrements','Muchos registros a la vez'],
q2:['What happens when 500 Cases are imported together?','500 Case birlikte içeri alınırsa ne olur?','Was passiert, wenn 500 Cases zugleich importiert werden?','Que se passe-t-il si 500 Cases sont importés d’un coup ?','¿Qué pasa si se importan 500 Cases de golpe?'],
w2:['QA agent','QA agent','QA-Agent','Agent QA','Agente de QA'],
n3:['Nobody in the queue','Queue’da kimse yok','Niemand in der Queue','Personne dans la file','Nadie en la cola'],
q3:['Where does a Case go if the whole team is on leave?','Ekibin tamamı izindeyse Case nereye düşecek?','Wohin geht ein Case, wenn das ganze Team Urlaub hat?','Où va un Case si toute l’équipe est en congé ?','¿Adónde va un Case si todo el equipo está de permiso?'],
w3:['Monitoring agent','İzleme agent’ı','Überwachungs-Agent','Agent de surveillance','Agente de monitorización'],
n4:['Who may see what','Kim neyi görebilir','Wer was sehen darf','Qui voit quoi','Quién puede ver qué'],
q4:['Should every agent see premium customer details?','Premium müşteri bilgisini her agent görmeli mi?','Soll jeder Mitarbeiter Premium-Kundendaten sehen?','Chaque conseiller doit-il voir les données premium ?','¿Debe cada agente ver los datos premium?'],
w4:['Review agent','Review agent','Review-Agent','Agent de revue','Agente de revisión'],
ready:['Built, reviewed and tested. Nothing is released without your approval.','Geliştirildi, review edildi, test edildi. Onayın olmadan hiçbir şey yayına çıkmaz.','Gebaut, geprüft und getestet. Ohne deine Freigabe geht nichts live.','Construit, revu et testé. Rien ne sort sans votre validation.','Creado, revisado y probado. Nada se publica sin tu aprobación.'],
go:['✅ Approve and run one week','✅ Onayla ve bir hafta çalıştır','✅ Freigeben und eine Woche laufen lassen','✅ Valider et simuler une semaine','✅ Aprobar y simular una semana'],
week:['One week in production','Yayında bir hafta','Eine Woche im Betrieb','Une semaine en production','Una semana en producción'],
days:['Mon,Tue,Wed,Thu,Fri,Sat,Sun','Pzt,Sal,Çar,Per,Cum,Cmt,Paz','Mo,Di,Mi,Do,Fr,Sa,So','Lun,Mar,Mer,Jeu,Ven,Sam,Dim','Lun,Mar,Mié,Jue,Vie,Sáb,Dom'],
e0:['Payment problem','Ödeme sorunu','Zahlungsproblem','Problème de paiement','Problema de pago'],
e1:['Premium customer writes','Premium müşteri yazdı','Premium-Kunde schreibt','Un client premium écrit','Escribe un cliente premium'],
e2:['500 Cases imported','500 Case içeri alındı','500 Cases importiert','500 Cases importés','Se importan 500 Cases'],
e3:['Team on leave','Ekip izinde','Team im Urlaub','Équipe en congé','Equipo de permiso'],
e4:['Sensitive case opened','Hassas bir kayıt açıldı','Sensibler Fall geöffnet','Dossier sensible ouvert','Se abre un caso sensible'],
e5:['Urgent request at night','Gece acil talep','Dringende Anfrage nachts','Urgence en pleine nuit','Urgencia de madrugada'],
e6:['Another payment problem','Bir ödeme sorunu daha','Noch ein Zahlungsproblem','Encore un problème de paiement','Otro problema de pago'],
result:['{n} of 7 events handled','7 olayın {n} tanesi karşılandı','{n} von 7 Ereignissen abgefangen','{n} événements sur 7 pris en charge','{n} de 7 sucesos atendidos'],
perfect:['Nothing slipped through. That is what asking the unsaid questions buys.','Hiçbir şey kaçmadı. Söylenmeyeni sormanın karşılığı bu.','Nichts ist durchgerutscht. Das bringen die unausgesprochenen Fragen.','Rien n’est passé à travers : voilà l’intérêt des questions non dites.','No se escapó nada: eso aportan las preguntas no dichas.'],
missed:['What you skipped showed up during the week.','Atladıkların hafta içinde karşına çıktı.','Was du ausgelassen hast, tauchte in der Woche auf.','Ce que vous avez ignoré est apparu dans la semaine.','Lo que omitiste apareció durante la semana.'],
fix:['Add what I skipped and rerun','Atladıklarımı ekle ve tekrar çalıştır','Ausgelassenes ergänzen und erneut laufen','Ajouter l’ignoré et relancer','Añadir lo omitido y repetir'],
again:['↻ Start over','↻ Baştan başla','↻ Von vorn','↻ Recommencer','↻ Empezar de nuevo']
};
// Which hidden need each day depends on; null is covered by the sentence itself.
const WEEK=[null,null,1,2,3,0,null],ICON=['💳','⭐','📦','🏖️','🔒','🌙','💳'],COLOR=['#ffc857','#4ee0a0','#7fd0c8','#ff8fa3'];
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const robot=c=>'<svg viewBox="0 0 48 52" aria-hidden="true" focusable="false"><path d="M24 4v7" stroke="'+c+'" stroke-width="2"/><circle cx="24" cy="4" r="3" fill="'+c+'"/><rect x="9" y="11" width="30" height="22" rx="8" fill="'+c+'"/><rect x="13" y="16" width="22" height="11" rx="5" fill="#10141d"/><circle cx="19" cy="21.5" r="2.6" fill="#fff"/><circle cx="29" cy="21.5" r="2.6" fill="#fff"/><rect x="14" y="34" width="20" height="11" rx="4" fill="'+c+'" opacity=".8"/><path d="M17 45l-4 6M31 45l4 6" stroke="'+c+'" stroke-width="3" stroke-linecap="round"/></svg>';
let lang='en',phase='surface',at=0,day=0,picks=[null,null,null,null],timer=0;
const t=k=>S[k][L.indexOf(lang)];
const badge=el('span','simbadge'),title=el('h3'),note=el('p'),head=el('div','simhead');head.append(badge,title,note);
const win=el('div','ice'),sky=el('div','icesky'),said=el('b'),ask=el('p'),sea=el('div','sea'),below=el('h4'),list=el('ol','needs'),diver=el('div','diver'),panel=el('div','weekbox'),actions=el('div','acts'),live=el('p','vh');
live.setAttribute('aria-live','polite');diver.setAttribute('aria-hidden','true');
const tip=el('div','icetip');tip.append(said,ask);sky.append(tip);
const needs=[0,1,2,3].map(()=>{const li=el('li'),who=el('em'),name=el('b'),q=el('p'),tag=el('span','mark');li.append(who,name,q,tag);li.parts={who,name,q,tag};list.append(li);return li});
sea.append(below,list,diver);win.append(sky,sea,panel,actions);root.append(head,win,live);
const button=(key,cls,run)=>{const b=el('button',cls,t(key));b.type='button';b.onclick=run;return b};
function choose(yes){picks[at]=yes;if(at<3)at++;else phase='ready';render(true)}
function tick(){day++;if(day>=7)phase='done';render(day>=7);if(day<7)timer=setTimeout(tick,900)}
function start(){clearTimeout(timer);phase='week';day=0;render();timer=setTimeout(tick,600)}
function reset(){clearTimeout(timer);phase='surface';at=0;day=0;picks=[null,null,null,null];render(true)}
function render(focus){
  badge.textContent=t('badge');title.textContent=t('title');note.textContent=t('note');said.textContent=t('said');ask.textContent=t('ask');below.textContent=t('hidden');
  needs.forEach((li,i)=>{const p=li.parts,now=phase==='dive'&&i===at,seen=now||picks[i]!==null;
    li.className=(now?'now ':'')+(seen?'seen ':'')+(picks[i]===true?'yes':picks[i]===false?'no':'');
    p.who.textContent=seen?t('w'+(i+1)):'';p.name.textContent=seen?t('n'+(i+1)):'? ? ?';p.q.textContent=seen?t('q'+(i+1)):'';
    p.tag.textContent=picks[i]===true?'✓ '+t('added'):picks[i]===false?'✕ '+t('skipped'):''});
  diver.hidden=phase!=='dive';if(phase==='dive'){diver.innerHTML=robot(COLOR[at]);diver.style.top=(needs[at].offsetTop+8)+'px'}
  const running=phase==='week'||phase==='done';panel.hidden=!running;panel.replaceChildren();
  if(running){const grid=el('div','week'),names=t('days').split(',');
    names.forEach((name,i)=>{const shown=i<day,ok=WEEK[i]===null||picks[WEEK[i]]===true,c=el('div',shown?(ok?'hit':'bad'):'');c.append(el('b','',name),el('i','',shown?ICON[i]:'·'),el('span','',shown?t('e'+i):''),el('em','',shown?(ok?'✓':'✕'):''));grid.append(c)});
    panel.append(el('h4','',t('week')),grid);
    if(phase==='done'){const n=WEEK.filter(w=>w===null||picks[w]===true).length;panel.append(el('p','score',t('result').replace('{n}',n)),el('p','',t(n===7?'perfect':'missed')))}}
  actions.replaceChildren();
  if(phase==='surface')actions.append(button('dive','main',()=>{phase='dive';render(true)}));
  if(phase==='dive')actions.append(button('add','main',()=>choose(true)),button('skip','',()=>choose(false)));
  if(phase==='ready')actions.append(el('p','',t('ready')),button('go','main',start));
  if(phase==='done'){if(picks.includes(false))actions.append(button('fix','main',()=>{picks=[true,true,true,true];start()}));actions.append(button('again','',reset))}
  live.textContent=phase==='dive'?t('w'+(at+1))+': '+t('q'+(at+1)):phase==='done'?panel.querySelector('.score').textContent:'';
  if(focus){const b=actions.querySelector('button');if(b)b.focus({preventScroll:true})}
}
function language(){const l=document.documentElement.lang;lang=L.includes(l)?l:'en';render()}
new MutationObserver(language).observe(document.documentElement,{attributeFilter:['lang']});
language();
})();
