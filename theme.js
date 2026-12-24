// Same theme on every page: the choice made on the home page, otherwise the system setting.
(()=>{const q=matchMedia('(prefers-color-scheme: light)'),set=()=>{let t=null;try{t=localStorage.getItem('theme')}catch{}document.documentElement.dataset.theme=t||(q.matches?'light':'dark')};set();q.addEventListener('change',set)})();
