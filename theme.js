// Same theme on every page: the visitor's own choice, otherwise light by day (07-19, device time) and dark by night.
(()=>{const set=()=>{let t=null;try{t=localStorage.getItem('theme')}catch{}const h=new Date().getHours();document.documentElement.dataset.theme=t||(h>=7&&h<19?'light':'dark')};set();document.addEventListener('visibilitychange',set)})();
// Sub-pages ship a plain "◐" button: give it the home page's sun and moon.
addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('theme');if(!b||b.textContent.trim()!=='◐')return;
  const icon=d=>'<svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
  const SUN=icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/>'),MOON=icon('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>');
  const root=document.documentElement,paint=()=>{b.innerHTML=root.dataset.theme==='light'?SUN:MOON};
  new MutationObserver(paint).observe(root,{attributes:true,attributeFilter:['data-theme']});paint()});
