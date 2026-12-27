// A side panel that answers a few fixed questions about this portfolio.
// It only looks like an agent: the answers are written here and nothing is sent anywhere.
(()=>{'use strict';
const T={
en:{open:'Ask the agent',title:'Portfolio agent',note:'Agentforce-style demo with ready answers. Not connected to Salesforce or any AI.',hi:'Hi! Pick a question.',close:'Close',go:'Go to section',
q:[['What does Cafer do?','Salesforce development and integration: 8 years in software, 5 of them on Salesforce.','#experience'],['Which project can I look at?','“Quote to approval”: a discount check, approval, a platform event and an ERP callout. 30 Apex tests pass with 93% coverage.','#projects'],['How do I get in touch?','Use the contact section at the bottom of this page.','#contact']]},
tr:{open:'Ajana sor',title:'Portfolyo ajanı',note:'Hazır cevaplı, Agentforce tarzı bir demo. Salesforce’a ya da bir yapay zekâya bağlı değil.',hi:'Merhaba! Bir soru seç.',close:'Kapat',go:'Bölüme git',
q:[['Cafer ne yapıyor?','Salesforce geliştirme ve entegrasyon: 8 yıllık yazılım deneyiminin 5 yılı Salesforce üzerinde.','#experience'],['Hangi projeye bakabilirim?','“Tekliften onaya”: indirim kontrolü, onay, platform event ve ERP callout. 30 Apex testi %93 kapsamla geçiyor.','#projects'],['Nasıl iletişime geçerim?','Sayfanın altındaki iletişim bölümünü kullanabilirsin.','#contact']]},
de:{open:'Agent fragen',title:'Portfolio-Agent',note:'Demo im Agentforce-Stil mit festen Antworten. Nicht mit Salesforce oder einer KI verbunden.',hi:'Hallo! Wähle eine Frage.',close:'Schließen',go:'Zum Abschnitt',
q:[['Was macht Cafer?','Salesforce-Entwicklung und Integration: 8 Jahre Software, davon 5 mit Salesforce.','#experience'],['Welches Projekt kann ich ansehen?','„Vom Angebot zur Freigabe“: Rabattprüfung, Freigabe, Platform Event und ERP-Callout. 30 Apex-Tests bestehen bei 93 % Abdeckung.','#projects'],['Wie nehme ich Kontakt auf?','Über den Kontaktbereich unten auf dieser Seite.','#contact']]},
fr:{open:'Demander à l’agent',title:'Agent du portfolio',note:'Démo de style Agentforce avec des réponses préparées. Non reliée à Salesforce ni à une IA.',hi:'Bonjour ! Choisissez une question.',close:'Fermer',go:'Voir la section',
q:[['Que fait Cafer ?','Développement et intégration Salesforce : 8 ans dans le logiciel, dont 5 sur Salesforce.','#experience'],['Quel projet puis-je voir ?','« Du devis à l’approbation » : contrôle de remise, approbation, platform event et callout ERP. 30 tests Apex réussissent avec 93 % de couverture.','#projects'],['Comment vous contacter ?','Par la section contact en bas de cette page.','#contact']]},
es:{open:'Preguntar al agente',title:'Agente del portfolio',note:'Demo estilo Agentforce con respuestas preparadas. No está conectada a Salesforce ni a una IA.',hi:'¡Hola! Elige una pregunta.',close:'Cerrar',go:'Ir a la sección',
q:[['¿Qué hace Cafer?','Desarrollo e integración en Salesforce: 8 años en software, 5 de ellos en Salesforce.','#experience'],['¿Qué proyecto puedo ver?','«De la oferta a la aprobación»: control de descuento, aprobación, platform event y callout al ERP. Pasan 30 pruebas Apex con un 93 % de cobertura.','#projects'],['¿Cómo contacto?','En la sección de contacto al final de esta página.','#contact']]}};
const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const style=make('style');
style.textContent='.agent-tab{position:fixed;right:0;top:55%;z-index:900;writing-mode:vertical-rl;border:0;border-radius:10px 0 0 10px;padding:14px 8px;background:#0b5cab;color:#fff;font:600 13px/1 inherit;font-family:inherit;cursor:pointer}'
+'.agent{position:fixed;top:0;right:0;bottom:0;z-index:1100;width:min(340px,100vw);display:flex;flex-direction:column;background:#fff;color:#181818;box-shadow:-8px 0 30px rgba(0,0,0,.35)}.agent[hidden]{display:none}'
+'.agent header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 14px;background:#032d60;color:#fff}.agent header button{border:0;background:none;color:#fff;font-size:20px;cursor:pointer}'
+'.agent p{margin:0;font-size:13px;line-height:1.5}.agent .note{padding:8px 14px;font-size:11px;color:#444;background:#eef4ff}'
+'.agent-log{flex:1;overflow:auto;display:flex;flex-direction:column;gap:8px;padding:14px}.agent-log p{padding:9px 11px;border-radius:12px;background:#f3f3f3;align-self:flex-start;max-width:90%}.agent-log p.me{align-self:flex-end;background:#0b5cab;color:#fff}.agent-log a{display:block;margin-top:4px;color:#0b5cab;font-weight:600}'
+'.agent-qs{display:flex;flex-direction:column;gap:6px;padding:12px 14px;border-top:1px solid #ddd}.agent-qs button{text-align:left;border:1px solid #0b5cab;border-radius:18px;background:#fff;color:#0b5cab;padding:8px 12px;font:inherit;font-size:13px;cursor:pointer}';
document.head.append(style);
const tab=make('button','agent-tab'),panel=make('aside','agent'),head=make('header'),name=make('strong'),x=make('button','','×'),note=make('p','note'),log=make('div','agent-log'),qs=make('div','agent-qs');
tab.type=x.type='button';tab.setAttribute('aria-expanded','false');panel.hidden=true;log.setAttribute('aria-live','polite');
head.append(name,x);panel.append(head,note,log,qs);document.body.append(tab,panel);
LANG_MORE.tables(T);
const lang=()=>T[document.documentElement.lang]||T.en;
function fill(){const t=lang();tab.textContent='✦ '+t.open;name.textContent='✦ '+t.title;x.setAttribute('aria-label',t.close);panel.setAttribute('aria-label',t.title);note.textContent=t.note;log.replaceChildren(make('p','',t.hi));
qs.replaceChildren(...t.q.map(([q,a,to])=>{const b=make('button','',q);b.type='button';b.onclick=()=>{const reply=make('p','',a),link=make('a','',t.go);link.href=to;link.onclick=()=>{if(innerWidth<700)set(false)};reply.append(link);log.append(make('p','me',q),reply);log.scrollTop=log.scrollHeight};return b}))}
const set=open=>{panel.hidden=!open;tab.hidden=open;tab.setAttribute('aria-expanded',String(open));open?x.focus():tab.focus()};
tab.onclick=()=>set(true);x.onclick=()=>set(false);panel.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
fill();new MutationObserver(fill).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
