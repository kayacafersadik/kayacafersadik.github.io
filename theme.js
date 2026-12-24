// Same theme on every page: the visitor's own choice, otherwise light by day (07-19, device time) and dark by night.
(()=>{const set=()=>{let t=null;try{t=localStorage.getItem('theme')}catch{}const h=new Date().getHours();document.documentElement.dataset.theme=t||(h>=7&&h<19?'light':'dark')};set();document.addEventListener('visibilitychange',set)})();
