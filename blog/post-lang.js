// A post's own text in the chosen language: window.POST_TEXT[lang].blocks, matched to the [data-t] elements.
(() => {
  const texts = window.POST_TEXT || {};
  const root = document.documentElement;
  const main = document.querySelector('main');
  const blocks = [...document.querySelectorAll('[data-t]')];
  const english = new Map(blocks.map((el) => [el, el.innerHTML]));
  const meta = document.querySelector('p.meta');
  const metaEnglish = meta && meta.textContent;
  let shown = 'en';
  const render = () => {
    const lang = texts[root.lang] ? root.lang : 'en';
    main.lang = lang;
    if (lang === shown) return;
    shown = lang;
    const pack = texts[lang];
    blocks.forEach((el) => { el.innerHTML = (pack && pack.blocks[el.dataset.t]) || english.get(el); });
    if (meta) {
      const date = new Date('2026-12-30T12:00:00').toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' });
      meta.textContent = lang === 'en' ? metaEnglish : date + ' · Cafer Sadık Kaya';
    }
    document.querySelectorAll('.toc a, .toc-small a').forEach((a) => {
      const heading = a.hash && document.getElementById(a.hash.slice(1));
      if (heading) a.textContent = heading.textContent;
    });
    document.title = document.querySelector('h1').textContent + ' | Cafer Sadık Kaya';
    document.dispatchEvent(new Event('postlang'));
  };
  // The language switcher sets <html lang> first and marks <main> as English right after, so wait a tick.
  new MutationObserver(() => setTimeout(render, 0)).observe(root, { attributeFilter: ['lang'] });
})();
