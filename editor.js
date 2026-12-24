// The Visual Studio Code window on the home page. A scripted look-alike: nothing connects to an org.
(()=>{'use strict';
const $=s=>document.querySelector(s),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const FILES=[
{dir:'classes',name:'EnterpriseIntegration.cls',code:`// Reliable integrations need clear boundaries.
public with sharing class EnterpriseIntegration {
    public static void syncRecord(Id recordId) {
        System.debug('Starting secure sync');
        // Named Credentials keep secrets out of code.
        // Handle retries and failures explicitly.
    }
}`},
{dir:'classes',name:'OpportunityWorkspace.cls',code:`// Salesforce operations, designed for clarity.
public with sharing class OpportunityWorkspace {
    @AuraEnabled
    public static String getStatus(Id oppId) {
        // Validate access and record state.
        return 'Ready for review';
    }
}`},
{dir:'classes',name:'AgentArchitecture.cls',code:`// Exploring agentic enterprise workflows.
public with sharing class AgentArchitecture {
    // Tools should respect permissions.
    // Human approval for sensitive actions.
    // Auditability matters.
}`},
{dir:'triggers',name:'OpportunityTrigger.trigger',code:`// One trigger per object, logic in a handler.
trigger OpportunityTrigger on Opportunity (
    before update
) {
    OpportunityHandler.validate(
        Trigger.new, Trigger.oldMap
    );
}`},
{dir:'lwc/reviewWorkspace',name:'reviewWorkspace.js',code:`import { LightningElement, api, wire } from 'lwc';
import getStatus from
    '@salesforce/apex/OpportunityWorkspace.getStatus';

export default class ReviewWorkspace
    extends LightningElement {
    @api recordId;
    @wire(getStatus, { oppId: '$recordId' })
    status;
}`},
{dir:'lwc/reviewWorkspace',name:'reviewWorkspace.html',code:`<template>
    <lightning-card title="Review">
        <template lwc:if={status.data}>
            <p class="slds-p-around_medium">
                {status.data}
            </p>
        </template>
    </lightning-card>
</template>`},
{dir:'lwc/reviewWorkspace',name:'reviewWorkspace.js-meta.xml',code:`<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle
    xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>67.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__RecordPage</target>
    </targets>
</LightningComponentBundle>`},
{dir:'uiBundles/accountApp/src',name:'AccountList.tsx',code:`// Multi-Framework: React, running on Salesforce.
import { useEffect, useState } from 'react';
import { createDataSDK, gql } from '@salesforce/platform-sdk';

const QUERY = gql\`
  query Accounts {
    uiapi { query { Account(first: 5) {
      edges { node { Id Name @optional { value } } }
    } } }
  }
\`;

export default function AccountList() {
    const [result, setResult] = useState(null);
    useEffect(() => {
        async function load() {
            const sdk = await createDataSDK();
            setResult(await sdk.graphql?.query({ query: QUERY }));
        }
        load();
    }, []);
    const rows = result?.data?.uiapi.query.Account.edges ?? [];
    return (
        <ul>
            {rows.map(({ node }) => (
                <li key={node.Id}>{node.Name?.value}</li>
            ))}
        </ul>
    );
}`},
{dir:'flows',name:'Discount_Approval.flow-meta.xml',view:'flow',code:`<?xml version="1.0" encoding="UTF-8"?>
<Flow xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Discount Approval</label>
    <decisions>
        <name>Discount_over_15</name>
    </decisions>
    <actionCalls>
        <name>Submit_for_approval</name>
        <faultConnector>
            <targetReference>Log_error</targetReference>
        </faultConnector>
    </actionCalls>
    <status>Active</status>
</Flow>`},
{dir:'scripts/soql',name:'openOpportunities.soql',view:'soql',code:''},
{dir:'classes',name:'QuoteBulkHandler.cls',code:`// Bulk safe: one query and one update for any batch size.
public with sharing class QuoteBulkHandler {
    public static void flagLargeDiscounts(List<Quote> quotes) {
        Set<Id> oppIds = new Set<Id>();
        for (Quote q : quotes) {
            oppIds.add(q.OpportunityId);
        }
        Map<Id, Opportunity> opps = new Map<Id, Opportunity>(
            [SELECT Id, Description FROM Opportunity
             WHERE Id IN :oppIds WITH USER_MODE]
        );
        for (Opportunity opp : opps.values()) {
            opp.Description = 'Discount review needed';
        }
        update as user opps.values();
    }
}`},
{dir:'scripts/bulk',name:'bulkLimits.apex',view:'bulk',code:`// Insert 200 quotes and watch the governor limits.
List<Quote> quotes = TestData.quotes(200);
insert quotes;
System.debug(Limits.getQueries());`},
{dir:'pages',name:'QuoteDocument.page',view:'docs',code:`<apex:page standardController="Quote" renderAs="pdf">
    <h1>Quote {!Quote.QuoteNumber}</h1>
    <apex:pageBlock>
        <apex:pageBlockTable value="{!Quote.QuoteLineItems}" var="line">
            <apex:column value="{!line.Product2.Name}"/>
            <apex:column value="{!line.Quantity}"/>
            <apex:column value="{!line.TotalPrice}"/>
        </apex:pageBlockTable>
    </apex:pageBlock>
</apex:page>`},
{dir:'digitalExperiences/site/Customer_Portal1',name:'Customer_Portal1.digitalExperience-meta.xml',view:'site',code:`<?xml version="1.0" encoding="UTF-8"?>
<DigitalExperienceBundle
    xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Customer_Portal1</label>
</DigitalExperienceBundle>`},
{dir:'',name:'sfdx-project.json',code:`{
  "packageDirectories": [
    { "path": "force-app", "default": true }
  ],
  "sourceApiVersion": "67.0"
}`}];
// Extension → badge, colour and the language name in the status bar.
const KINDS={cls:['C','#4ec9b0','Apex'],trigger:['⚡','#e5c07b','Apex'],js:['JS','#f1d94c','JavaScript'],html:['<>','#e8734a','HTML'],xml:['XML','#7fb4f5','XML'],json:['{}','#e2c08d','JSON'],soql:['Q','#6ecbf5','SOQL'],tsx:['TS','#61dafb','TypeScript React'],apex:['A','#4ec9b0','Apex script'],page:['VF','#c586c0','Visualforce'],'digitalExperience-meta':['XP','#73c991','Experience']};
const ext=n=>n.endsWith('.digitalExperience-meta.xml')?'digitalExperience-meta':n.split('.').pop();
const kind=n=>KINDS[ext(n)];
const icon=n=>{const k=kind(n),i=document.createElement('i');i.className='ficon';i.style.color=k[1];i.textContent=k[0];i.setAttribute('aria-hidden','true');return i};
const path=f=>!f.dir?f.name:(f.dir.startsWith('scripts')?'':'force-app › main › default › ')+f.dir.replaceAll('/',' › ')+' › '+f.name;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
// The first rule that matches wins; anything left stays in the plain colour.
const CODE=[['comment',/\/\/[^\n]*/],['str',/'[^'\n]*'|"[^"\n]*"|`[^`]*`?/],['ann',/@\w+/],['num',/\b\d+(?:\.\d+)?\b/],['ctl',/\b(?:return|if|else|for|while|import|export|default|from|await|try)\b/],['kw',/\b(?:public|private|static|with|sharing|class|void|trigger|on|before|after|insert|update|extends|true|false|new|const|async|function|null)\b/],['type',/\b[A-Z]\w*\b/],['fn',/\b[a-z]\w*(?=\s*\()/],['var',/\b[a-zA-Z_$]\w*\b/]];
const MARKUP=[['punct',/<\/?|\/?>|<\?|\?>/],['str',/"[^"\n]*"/],['var',/\{[^}\n]*\}/],['attr',/[\w:-]+(?==)/],['tg',/(?<=<\/?|<\?)[\w:-]+/]];
const SOQL=[['str',/'[^'\n]*'/],['ctl',/\b(?:SELECT|FROM|WHERE|ORDER|BY|LIMIT|DESC|ASC|AND)\b/],['num',/\b\d+\b/],['var',/\b\w+\b/]];
const RULES={soql:SOQL,apex:CODE,page:MARKUP,'digitalExperience-meta':MARKUP,tsx:CODE,cls:CODE,trigger:CODE,js:CODE,html:MARKUP,xml:MARKUP,json:[['attr',/"[^"\n]*"(?=\s*:)/],['str',/"[^"\n]*"/],['kw',/\b(?:true|false|null)\b/],['num',/\b\d+\b/]]};
function highlight(text,name){const rules=RULES[ext(name)],re=new RegExp(rules.map(r=>'('+r[1].source+')').join('|'),'g');let out='',last=0,m;
while((m=re.exec(text))){const i=m.slice(1).findIndex(x=>x!==undefined);out+=esc(text.slice(last,m.index))+'<span class="'+rules[i][0]+'">'+esc(m[0])+'</span>';last=re.lastIndex}
return out+esc(text.slice(last))}
let current=0,typingTimer=0;const codeEl=$('#code-content'),gutter=$('#gutter'),tree=$('#explorer'),view=$('#view'),tabs=$('#file-tab'),shell=$('.terminal-shell');
const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const press=(cls,text,fn)=>{const b=make('button',cls,text);b.type='button';b.onclick=fn;return b};
// Code, with folding: a line ending in "{" folds up to the "}" at the same indent.
const folded=new Set();
function drawCode(text,done){const f=FILES[current],lines=text.split('\n'),shown=[],nums=[];
for(let i=0;i<lines.length;i++){let end=-1;const line=lines[i];
if(done&&/\{\s*$/.test(line)){const pad=line.match(/^\s*/)[0];end=lines.findIndex((l,j)=>j>i&&l.startsWith(pad+'}'))}
const row=make('div','gl');if(end>i+1){const shut=folded.has(i);const b=press('fold',shut?'›':'⌄',()=>{shut?folded.delete(i):folded.add(i);drawCode(f.code,true)});b.setAttribute('aria-label',(shut?'Unfold':'Fold')+' line '+(i+1));b.setAttribute('aria-expanded',String(!shut));row.append(b)}
row.append(String(i+1));nums.push(row);
if(end>i+1&&folded.has(i)){shown.push(line+' …');i=end-1}else shown.push(line)}
codeEl.innerHTML=highlight(shown.join('\n'),f.name);gutter.replaceChildren(...nums);$('#editor-status').textContent=`${kind(f.name)[2]}  UTF-8  Ln ${lines.length}`}
// Flow view, in the manner of a metadata visualizer.
const STEPS={start:['Record-triggered','Quote is updated','Runs when a quote is saved with a changed discount.'],check:['Decision','Discount over 15%?','Reads the total discount of the quote.'],auto:['Update records','Mark as approved','Small discounts go through without waiting.'],ask:['Action','Submit for approval','Sends the quote to the approver or their stand-in.'],fault:['Fault path','Log error, notify admin','If the submit fails, nobody is left guessing.']};
function flowView(){const info=make('p','vinfo','Select a step to see what it does.');
const node=(k,cls)=>{const [type,name,text]=STEPS[k],b=press('fnode '+(cls||k),null,()=>{view.querySelectorAll('.fnode').forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','true');info.textContent=name+': '+text});b.append(make('small','',type),make('strong','',name));return b};
const arrow=t=>make('div','farrow',t||''),col=(...e)=>{const c=make('div','fcol');c.append(...e);return c};
const paths=make('div','fpaths');paths.append(col(arrow('No'),node('auto'),arrow(),make('div','fend','End')),col(arrow('Yes'),node('ask'),arrow(),make('div','fend','End')),col(arrow('Fault'),node('fault'),arrow(),make('div','fend','End')));
const chart=col(node('start'),arrow(),node('check'),paths);chart.classList.add('flow');
return [chart,info]}
// Query page, in the manner of SOQL Builder. The rows are made-up sample data.
const DATA={
Opportunity:{fields:['Name','StageName','Amount'],where:[['All rows',''],['Open only','IsClosed = false',r=>r.StageName!=='Closed Won'],['Amount over 10000','Amount > 10000',r=>r.Amount>10000]],rows:[{Name:'Sample renewal',StageName:'Proposal',Amount:18000},{Name:'Sample pilot',StageName:'Qualification',Amount:6500},{Name:'Sample rollout',StageName:'Closed Won',Amount:42000}]},
Account:{fields:['Name','Industry','BillingCity'],where:[['All rows',''],['Technology only',"Industry = 'Technology'",r=>r.Industry==='Technology']],rows:[{Name:'Sample Account A',Industry:'Technology',BillingCity:'Ankara'},{Name:'Sample Account B',Industry:'Retail',BillingCity:'Izmir'},{Name:'Sample Account C',Industry:'Technology',BillingCity:'Istanbul'}]},
Case:{fields:['CaseNumber','Status','Priority'],where:[['All rows',''],['High priority',"Priority = 'High'",r=>r.Priority==='High']],rows:[{CaseNumber:'00001001',Status:'New',Priority:'High'},{CaseNumber:'00001002',Status:'Working',Priority:'Low'},{CaseNumber:'00001003',Status:'Escalated',Priority:'High'}]}};
const query={object:'Opportunity',fields:['Name','StageName','Amount'],where:1};
const soqlText=()=>{const d=DATA[query.object],w=d.where[query.where][1];return 'SELECT '+(query.fields.join(', ')||'Id')+'\nFROM '+query.object+(w?'\nWHERE '+w:'')+'\nORDER BY '+(query.fields[0]||'Id')+'\nLIMIT 10'};
function soqlView(){const d=DATA[query.object],text=make('pre','vquery'),out=make('div','vrows');text.innerHTML=highlight(soqlText(),'q.soql');
const pick=(label,options,value,fn)=>{const l=make('label','vpick',label),sel=make('select');options.forEach((o,i)=>{const x=make('option','',o);x.value=i;sel.append(x)});sel.value=value;sel.onchange=()=>fn(+sel.value);l.append(sel);return l};
const names=Object.keys(DATA),form=make('div','vform');
form.append(pick('From',names,names.indexOf(query.object),i=>{query.object=names[i];query.fields=[...DATA[names[i]].fields];query.where=0;render(soqlView)}),pick('Where',d.where.map(w=>w[0]),query.where,i=>{query.where=i;render(soqlView)}));
const boxes=make('div','vfields');d.fields.forEach(n=>{const l=make('label'),c=make('input');c.type='checkbox';c.checked=query.fields.includes(n);c.onchange=()=>{query.fields=d.fields.filter(x=>x===n?c.checked:query.fields.includes(x));render(soqlView)};l.append(c,n);boxes.append(l)});
const run=press('vrun','▶ Run query',()=>{const test=d.where[query.where][2],cols=query.fields.length?query.fields:['Id'],table=make('table'),head=make('tr');head.append(...cols.map(c=>make('th','',c)));table.append(head);
const rows=d.rows.filter(r=>!test||test(r));rows.forEach(r=>{const tr=make('tr');tr.append(...cols.map(c=>make('td','',String(r[c]??'—'))));table.append(tr)});out.replaceChildren(make('p','vinfo',rows.length+' rows of sample data'),table)});
return [form,boxes,text,run,out]}
const render=build=>view.replaceChildren(...build());
// Bulk page: what the same trigger logic costs when it is, and is not, bulk safe.
const BULK={size:200,safe:false};
function bulkView(){const {size,safe}=BULK,batches=Math.ceil(size/200),per=Math.min(size,200),used=safe?[1,1]:[per,per],ok=used[0]<=100&&used[1]<=150;
const seg=(items,key)=>{const g=make('div','lstates');items.forEach(([v,label])=>{const b=press('',label,()=>{BULK[key]=v;render(bulkView)});b.setAttribute('aria-pressed',String(BULK[key]===v));g.append(b)});return g};
const meter=(label,n,max)=>{const row=make('div','meter'+(n>max?' over':'')),bar=make('div','mbar'),fill=make('div');fill.style.width=Math.min(100,n/max*100)+'%';bar.append(fill);row.append(make('span','',label+': '+n+' / '+max),bar);return row};
return [make('p','vinfo','Records saved at once'),seg([[1,'1'],[200,'200'],[10000,'10,000']],'size'),make('p','vinfo','How the handler is written'),seg([[false,'Query inside the loop'],[true,'Bulk safe']],'safe'),
make('p','vinfo',batches+(batches>1?' trigger batches':' trigger batch')+' of up to 200 records. Limits below are per batch.'),meter('SOQL queries',used[0],100),meter('DML statements',used[1],150),
make('p','vresult '+(ok?'good':'bad'),ok?'Saved. '+size.toLocaleString('en-US')+' records went through.':'System.LimitException: Too many SOQL queries: 101')]}
// Document page: one Visualforce page, three output formats.
const DOC={type:'pdf'};
const FORMATS={pdf:['PDF','renderAs="pdf"','A fixed page layout, the usual choice for a quote sent to a customer.'],excel:['Excel','contentType="application/vnd.ms-excel#quote.xls"','Excel opens the page’s HTML table. It is not a true .xlsx file.'],word:['Word','contentType="application/msword#quote.doc"','Word opens the page’s HTML. It is not a true .docx file.']};
const LINES=[['Sample license',10,'12,000'],['Sample support',1,'4,000'],['Sample training',2,'2,000']];
function docsView(){const f=FORMATS[DOC.type],g=make('div','lstates'),sheet=make('div','sheet '+DOC.type),table=make('table');
Object.entries(FORMATS).forEach(([k,v])=>{const b=press('',v[0],()=>{DOC.type=k;render(docsView)});b.setAttribute('aria-pressed',String(DOC.type===k));g.append(b)});
[['Product','Quantity','Total'],...LINES].forEach((r,i)=>{const tr=make('tr');tr.append(...r.map(c=>make(i?'td':'th','',String(c))));table.append(tr)});
if(DOC.type!=='excel')sheet.append(make('h4','','Quote 00000001'),make('p','','Sample Account A · valid for 30 days'));sheet.append(table);if(DOC.type!=='excel')sheet.append(make('p','total','Total 18,000'));
const code=make('pre','vquery');code.innerHTML=highlight('<apex:page standardController="Quote"\n    '+f[1]+'>','q.page');
return [g,code,sheet,make('p','vinfo',f[2])]}
// Experience Cloud page: the same data seen by a guest and by a signed-in customer.
const SITE={user:'customer',tab:'Home'};
function siteView(){const g=make('div','lstates');[['guest','Guest'],['customer','Signed-in customer']].forEach(([k,label])=>{const b=press('',label,()=>{SITE.user=k;render(siteView)});b.setAttribute('aria-pressed',String(SITE.user===k));g.append(b)});
const site=make('div','site'),nav=make('div','snav'),body=make('div','sbody'),guest=SITE.user==='guest';
nav.append(make('strong','','Customer Portal'));['Home','My quotes','Support'].forEach(t=>{const b=press('',t,()=>{SITE.tab=t;render(siteView)});b.setAttribute('aria-pressed',String(SITE.tab===t));nav.append(b)});
if(SITE.tab==='Home')body.append(make('h4','',guest?'Welcome':'Welcome back, Sample User'),make('p','',guest?'Sign in to see your quotes and cases.':'You have 1 quote waiting and 1 open case.'));
else if(guest)body.append(make('h4','','Sign in required'),make('p','','Guest users see no records: sharing rules and the guest profile block them.'));
else if(SITE.tab==='My quotes')body.append(make('h4','','My quotes'),make('p','','00000001 · 18,000 · Ready for your signature'));
else body.append(make('h4','','Support'),make('p','','Case 00001002 · Working · We replied yesterday.'));
site.append(nav,body);return [g,site,make('p','vinfo','LWCs appear here when their targets include lightningCommunity__Page.')]}
const VIEWS={flow:flowView,soql:soqlView,bulk:bulkView,docs:docsView,site:siteView};
// Live preview of the LWC beside its code. It follows the title typed in the .html file.
const preview=$('#preview'),PREVIEW={state:'data',title:'Review',form:'desk',status:'Ready for review'};
const setTitle=v=>{const h=FILES.find(x=>x.name==='reviewWorkspace.html');h.code=h.code.replace(/title="[^"]*"/,()=>'title="'+v.replace(/["<>]/g,'')+'"');if(FILES[current]===h)drawCode(h.code,true)};
function drawPreview(){const screen=make('div','lscreen '+PREVIEW.form),head=make('div','lrecord'),card=make('div','lcard'),title=make('div','lhead',PREVIEW.title),body=make('div','lbody'),toast=make('p','ltoast');toast.hidden=true;toast.setAttribute('role','status');
head.append(make('small','','Opportunity'),make('strong','','Sample renewal'),make('span','','Amount 18,000 · Discount 20% · Stage Proposal'));card.append(title,body);
const decide=(status,message)=>{PREVIEW.state='load';drawPreview();setTimeout(()=>{PREVIEW.state='data';PREVIEW.status=status;drawPreview(message)},reduced.matches?0:900)};
if(PREVIEW.state==='data'){const acts=make('div','lacts');if(PREVIEW.status==='Ready for review')acts.append(press('primary','Approve',()=>decide('Approved','Quote approved.')),press('','Reject',()=>decide('Sent back','Quote sent back to the owner.')));else acts.append(press('','Reset',()=>{PREVIEW.status='Ready for review';drawPreview()}));
body.append(make('p','lbadge',PREVIEW.status),make('p','','Discount is above 15%, so a person decides.'),acts)}
else if(PREVIEW.state==='load')body.append(make('div','lspin'));
else card.append(make('p','lnote','The template has no branch for this state, so the card is empty. Add lwc:else to say what happened.'));
screen.append(head,card,toast);
const group=(items,key)=>{const g=make('div','lstates');items.forEach(([k,label])=>{const b=press('',label,()=>{PREVIEW[key]=k;drawPreview()});b.setAttribute('aria-pressed',String(PREVIEW[key]===k));g.append(b)});return g};
const input=make('input');input.value=PREVIEW.title;input.maxLength=40;input.oninput=()=>{PREVIEW.title=input.value;title.textContent=input.value;setTitle(input.value)};
const label=make('label','vpick','Card title');label.append(input);
preview.replaceChildren(make('b','','Live Preview'),group([['desk','Desktop'],['phone','Phone']],'form'),screen,group([['data','Data'],['load','Loading'],['error','Error']],'state'),label,make('p','vinfo','Sample data. Nothing is sent to an org.'));
if(typeof arguments[0]==='string'){toast.textContent=arguments[0];toast.hidden=false}}
function setPreview(f){const on=f&&f.dir==='lwc/reviewWorkspace'&&!f.name.endsWith('.xml');preview.hidden=!on;if(on)drawPreview()}
// Open tabs, newest last; three fit.
let opened=[],source=false;
function drawTabs(){if(current>=0)$('#file-pick').value=current;tabs.replaceChildren(...opened.map(n=>{const f=FILES[n],wrap=make('span','t'+(n===current?' on':'')),go=press('tname',null,()=>show(n,false));go.append(icon(f.name),make('span','',f.name));
const x=press('tclose','×',()=>{opened=opened.filter(o=>o!==n);if(n===current)opened.length?show(opened[opened.length-1],false):empty();else drawTabs()});x.setAttribute('aria-label','Close '+f.name);wrap.append(go,x);return wrap}))}
function empty(){clearTimeout(typingTimer);current=-1;setPreview();drawTabs();view.hidden=false;gutter.hidden=codeEl.parentNode.hidden=true;view.replaceChildren(make('p','vinfo','Pick a file in the explorer.'));$('#file-crumb').textContent='force-app';$('#editor-status').textContent='';tree.querySelectorAll('.file').forEach(b=>b.setAttribute('aria-current','false'))}
// Show one file; "type" replays the typing and moves on to the next code file.
function show(n,type){clearTimeout(typingTimer);if(n!==current)folded.clear();current=n;const f=FILES[n];
if(!opened.includes(n))opened=[...opened,n].slice(type?-1:-3);drawTabs();$('#file-crumb').textContent=path(f);
tree.querySelectorAll('.file').forEach(b=>b.setAttribute('aria-current',b.dataset.n==n?'true':'false'));
const visual=f.view&&!source;view.hidden=!visual;gutter.hidden=codeEl.parentNode.hidden=!!visual;
setPreview(f);$('#view-switch').hidden=!f.view||f.view==='soql';$('#view-switch').textContent=source?'Show preview':'Show source';
if(visual){render(VIEWS[f.view]);$('#editor-status').textContent={flow:'Flow  Diagram',soql:'SOQL  Sample data',bulk:'Apex  Limits demo',docs:'Visualforce  Preview',site:'Experience  Preview'}[f.view];return}
if(!type||reduced.matches){drawCode(f.code,true);return}let at=0;(function tick(){if(document.hidden){typingTimer=setTimeout(tick,350);return}at=Math.min(f.code.length,at+2);drawCode(f.code.slice(0,at),at>=f.code.length);typingTimer=at<f.code.length?setTimeout(tick,34):setTimeout(()=>{let m=n;if(preview.contains(document.activeElement))return;do m=(m+1)%FILES.length;while(FILES[m].view);opened=[];show(m,true)},4200)})()}
$('#view-switch').onclick=()=>{source=!source;show(current,false)};
const groups=new Map([['',tree]]);FILES.forEach((f,n)=>{const dir=f.dir;if(!groups.has(dir)){const box=make('div','fgroup'),head=press('folder',null,()=>{const shut=!box.hidden;box.hidden=shut;head.setAttribute('aria-expanded',String(!shut));head.firstChild.textContent=shut?'›':'⌄'});head.setAttribute('aria-expanded','true');head.title=dir;head.append(make('i','','⌄'),make('span','',dir));tree.insertBefore(head,tree.querySelector('.root'));tree.insertBefore(box,head.nextSibling);groups.set(dir,box)}const b=press(f.dir?'file':'file root',null,()=>{source=false;show(n,false)});b.dataset.n=n;b.title=f.name;b.append(icon(f.name),make('span','',f.name));groups.get(dir).append(b)});
// Phones have no explorer, so a list picks the file.
const picker=$('#file-pick');FILES.forEach((f,n)=>{const o=make('option','',f.name.startsWith('Customer_Portal')?'Experience Site (Customer_Portal1)':f.name);o.value=n;picker.append(o)});picker.onchange=()=>{source=false;show(+picker.value,false)};
// Claude panel: close it, bring it back.
const claude=$('.cpanel'),claudeBtn=$('#claude-toggle'),setClaude=open=>{claude.classList.toggle('closed',!open);claudeBtn.setAttribute('aria-pressed',String(open))};
// Where the preview took the chat's place, the button swaps them back.
claudeBtn.onclick=()=>{if(!preview.hidden&&!claude.classList.contains('closed')&&getComputedStyle(claude).display==='none')preview.hidden=true;else setClaude(claude.classList.contains('closed'))};$('#claude-close').onclick=()=>setClaude(false);
// Full view, so the query page and the flow have room.
const big=$('#maximize'),setBig=on=>{shell.classList.toggle('max',on);document.body.classList.toggle('noscroll',on);big.setAttribute('aria-pressed',String(on));big.textContent=on?'✕ Close':'⛶ Enlarge';if(on)clearTimeout(typingTimer),current>=0&&!FILES[current].view&&drawCode(FILES[current].code,true)};
big.onclick=()=>setBig(!shell.classList.contains('max'));addEventListener('keydown',e=>{if(e.key==='Escape'&&shell.classList.contains('max'))setBig(false)});
// One side panel at a time; pressing the open one closes it.
const panels=[[$('#explorer-toggle'),tree],[$('#git-toggle'),$('#scm')]];
panels.forEach(([btn,panel])=>btn.onclick=()=>{const show=panel.classList.contains('closed');panels.forEach(([b,p])=>{const on=show&&p===panel;p.classList.toggle('closed',!on);b.setAttribute('aria-expanded',String(on))})});
show(0,true);reduced.addEventListener('change',()=>{if(current>=0)show(current,!reduced.matches)});

})();
