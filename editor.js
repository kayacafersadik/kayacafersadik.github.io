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
{dir:'',name:'sfdx-project.json',code:`{
  "packageDirectories": [
    { "path": "force-app", "default": true }
  ],
  "sourceApiVersion": "67.0"
}`}];
// Extension → badge, colour and the language name in the status bar.
const KINDS={cls:['C','#4ec9b0','Apex'],trigger:['⚡','#e5c07b','Apex'],js:['JS','#f1d94c','JavaScript'],html:['<>','#e8734a','HTML'],xml:['XML','#7fb4f5','XML'],json:['{}','#e2c08d','JSON'],soql:['Q','#6ecbf5','SOQL'],tsx:['TS','#61dafb','TypeScript React']};
const kind=n=>KINDS[n.split('.').pop()];
const icon=n=>{const k=kind(n),i=document.createElement('i');i.className='ficon';i.style.color=k[1];i.textContent=k[0];i.setAttribute('aria-hidden','true');return i};
const path=f=>!f.dir?f.name:(f.dir.startsWith('scripts')?'':'force-app › main › default › ')+f.dir.replaceAll('/',' › ')+' › '+f.name;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
// The first rule that matches wins; anything left stays in the plain colour.
const CODE=[['comment',/\/\/[^\n]*/],['str',/'[^'\n]*'|"[^"\n]*"|`[^`]*`?/],['ann',/@\w+/],['num',/\b\d+(?:\.\d+)?\b/],['ctl',/\b(?:return|if|else|for|while|import|export|default|from|await|try)\b/],['kw',/\b(?:public|private|static|with|sharing|class|void|trigger|on|before|after|insert|update|extends|true|false|new|const|async|function|null)\b/],['type',/\b[A-Z]\w*\b/],['fn',/\b[a-z]\w*(?=\s*\()/],['var',/\b[a-zA-Z_$]\w*\b/]];
const MARKUP=[['punct',/<\/?|\/?>|<\?|\?>/],['str',/"[^"\n]*"/],['var',/\{[^}\n]*\}/],['attr',/[\w:-]+(?==)/],['tg',/(?<=<\/?|<\?)[\w:-]+/]];
const SOQL=[['str',/'[^'\n]*'/],['ctl',/\b(?:SELECT|FROM|WHERE|ORDER|BY|LIMIT|DESC|ASC|AND)\b/],['num',/\b\d+\b/],['var',/\b\w+\b/]];
const RULES={soql:SOQL,tsx:CODE,cls:CODE,trigger:CODE,js:CODE,html:MARKUP,xml:MARKUP,json:[['attr',/"[^"\n]*"(?=\s*:)/],['str',/"[^"\n]*"/],['kw',/\b(?:true|false|null)\b/],['num',/\b\d+\b/]]};
function highlight(text,name){const rules=RULES[name.split('.').pop()],re=new RegExp(rules.map(r=>'('+r[1].source+')').join('|'),'g');let out='',last=0,m;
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
const VIEWS={flow:flowView,soql:soqlView};
// Open tabs, newest last; three fit.
let opened=[],source=false;
function drawTabs(){tabs.replaceChildren(...opened.map(n=>{const f=FILES[n],wrap=make('span','t'+(n===current?' on':'')),go=press('tname',null,()=>show(n,false));go.append(icon(f.name),make('span','',f.name));
const x=press('tclose','×',()=>{opened=opened.filter(o=>o!==n);if(n===current)opened.length?show(opened[opened.length-1],false):empty();else drawTabs()});x.setAttribute('aria-label','Close '+f.name);wrap.append(go,x);return wrap}))}
function empty(){clearTimeout(typingTimer);current=-1;drawTabs();view.hidden=false;gutter.hidden=codeEl.parentNode.hidden=true;view.replaceChildren(make('p','vinfo','Pick a file in the explorer.'));$('#file-crumb').textContent='force-app';$('#editor-status').textContent='';tree.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current','false'))}
// Show one file; "type" replays the typing and moves on to the next code file.
function show(n,type){clearTimeout(typingTimer);if(n!==current)folded.clear();current=n;const f=FILES[n];
if(!opened.includes(n))opened=[...opened,n].slice(type?-1:-3);drawTabs();$('#file-crumb').textContent=path(f);
tree.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.dataset.n==n?'true':'false'));
const visual=f.view&&!source;view.hidden=!visual;gutter.hidden=codeEl.parentNode.hidden=!!visual;
$('#view-switch').hidden=f.view!=='flow';$('#view-switch').textContent=source?'Show diagram':'Show XML';
if(visual){render(VIEWS[f.view]);$('#editor-status').textContent=kind(f.name)[2]==='XML'?'Flow  Diagram':'SOQL  Sample data';return}
if(!type||reduced.matches){drawCode(f.code,true);return}let at=0;(function tick(){if(document.hidden){typingTimer=setTimeout(tick,350);return}at=Math.min(f.code.length,at+2);drawCode(f.code.slice(0,at),at>=f.code.length);typingTimer=at<f.code.length?setTimeout(tick,34):setTimeout(()=>{let m=n;do m=(m+1)%FILES.length;while(FILES[m].view);opened=[];show(m,true)},4200)})()}
$('#view-switch').onclick=()=>{source=!source;show(current,false)};
let dir=null;FILES.forEach((f,n)=>{if(f.dir!==dir){dir=f.dir;if(dir)tree.append(make('p','','⌄ '+dir))}const b=press(f.dir?'':'root',null,()=>{source=false;show(n,false)});b.dataset.n=n;b.title=f.name;b.append(icon(f.name),make('span','',f.name));tree.append(b)});
// Claude panel: close it, bring it back.
const claude=$('.cpanel'),claudeBtn=$('#claude-toggle'),setClaude=open=>{claude.classList.toggle('closed',!open);claudeBtn.setAttribute('aria-pressed',String(open))};
claudeBtn.onclick=()=>setClaude(claude.classList.contains('closed'));$('#claude-close').onclick=()=>setClaude(false);
// Full view, so the query page and the flow have room.
const big=$('#maximize'),setBig=on=>{shell.classList.toggle('max',on);document.body.classList.toggle('noscroll',on);big.setAttribute('aria-pressed',String(on));big.textContent=on?'✕ Close':'⛶ Enlarge';if(on)clearTimeout(typingTimer),current>=0&&!FILES[current].view&&drawCode(FILES[current].code,true)};
big.onclick=()=>setBig(!shell.classList.contains('max'));addEventListener('keydown',e=>{if(e.key==='Escape'&&shell.classList.contains('max'))setBig(false)});
// One side panel at a time; pressing the open one closes it.
const panels=[[$('#explorer-toggle'),tree],[$('#git-toggle'),$('#scm')]];
panels.forEach(([btn,panel])=>btn.onclick=()=>{const show=panel.classList.contains('closed');panels.forEach(([b,p])=>{const on=show&&p===panel;p.classList.toggle('closed',!on);b.setAttribute('aria-expanded',String(on))})});
show(0,true);reduced.addEventListener('change',()=>{if(current>=0)show(current,!reduced.matches)});

})();
