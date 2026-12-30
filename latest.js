// The four newest posts beside the featured one on the home page. The list comes from blog/posts.js.
(()=>{'use strict';
const list=document.getElementById('latest-posts');
if(!list||typeof POSTS==='undefined')return;
const featured=document.querySelector('.blogcard a[href]').getAttribute('href').replace('blog/','');
const posts=POSTS.filter(p=>p.url!==featured).slice(0,4);
function draw(){
const lang=document.documentElement.lang||'en';
const day=new Intl.DateTimeFormat(lang==='en'?'en-GB':lang,{day:'numeric',month:'long',year:'numeric',timeZone:'UTC',calendar:'gregory'});
list.replaceChildren(...posts.map(p=>{
const li=document.createElement('li'),a=document.createElement('a'),title=document.createElement('b'),date=document.createElement('small');
a.href='blog/'+p.url;const own=typeof POST_NAMES!=='undefined'&&POST_NAMES[p.url]&&POST_NAMES[p.url][lang];title.textContent=own?own[0]:p.title;title.lang=own?lang:'en';title.dir='auto';date.textContent=day.format(new Date(p.date));
a.append(title,date);li.append(a);return li}));
}
draw();
new MutationObserver(draw).observe(document.documentElement,{attributeFilter:['lang']});
})();
