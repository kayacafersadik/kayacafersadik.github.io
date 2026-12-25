(()=>{'use strict';
// Draws the winding career road behind the Experience cards; without it the cards still read as a list.
const line=document.querySelector('#experience .timeline');
if(!line||!window.ResizeObserver)return;
const NS='http://www.w3.org/2000/svg';
const make=(name,attrs,parent)=>{const el=document.createElementNS(NS,name);for(const k in attrs)el.setAttribute(k,attrs[k]);return parent.appendChild(el)};
const svg=make('svg',{class:'road','aria-hidden':'true',focusable:'false'},line);
function draw(){
  const cards=[...line.querySelectorAll('.entry')],narrow=matchMedia('(max-width:900px)').matches,mid=line.clientWidth/2;
  const points=cards.map((c,i)=>[narrow?(i%2?34:12):mid+(i%2?44:-44),c.offsetTop+c.offsetHeight/2,getComputedStyle(c).getPropertyValue('--c').trim()]);
  svg.replaceChildren();
  if(points.length<2)return;
  const grad=make('linearGradient',{id:'road-colours',gradientUnits:'userSpaceOnUse',x1:0,y1:points[0][1],x2:0,y2:points[points.length-1][1]},make('defs',{},svg));
  points.forEach((p,i)=>make('stop',{offset:i/(points.length-1),'stop-color':p[2]},grad));
  let d=`M${points[0][0]},${points[0][1]}`;
  for(let i=1;i<points.length;i++){const[ax,ay]=points[i-1],[x,y]=points[i],m=(ay+y)/2;d+=`C${ax},${m} ${x},${m} ${x},${y}`}
  make('path',{d,stroke:'url(#road-colours)'},svg);
  points.forEach(p=>make('circle',{cx:p[0],cy:p[1],r:8,stroke:p[2]},svg));
}
const sizes=new ResizeObserver(draw);
[line,...line.querySelectorAll('.entry')].forEach(el=>sizes.observe(el));
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();
