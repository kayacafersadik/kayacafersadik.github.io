// A post's own text in the chosen language: window.POST_TEXT[lang].blocks, matched to the [data-t] elements.
(() => {
  const texts = window.POST_TEXT || {};
  const root = document.documentElement;
  const main = document.querySelector('main');
  const blocks = [...document.querySelectorAll('[data-t]')];
  // A picture's text is its alt, a control's its aria-label; every other block's is its content.
  const part = (el) => ({ IMG: 'alt', INPUT: 'ariaLabel' }[el.tagName] || 'innerHTML');
  const english = new Map(blocks.map((el) => [el, el[part(el)]]));
  const meta = document.querySelector('p.meta');
  const metaEnglish = meta && meta.textContent;
  const published = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent).datePublished;
  let shown = 'en';
  const render = () => {
    const lang = texts[root.lang] ? root.lang : 'en';
    main.lang = lang;
    if (lang === shown) return;
    shown = lang;
    const pack = texts[lang];
    blocks.forEach((el) => { el[part(el)] = (pack && pack.blocks[el.dataset.t]) || english.get(el); });
    // A date line with more on it (a series part) is a block of its own.
    if (meta && !meta.dataset.t) {
      const date = new Date(published + 'T12:00:00').toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' });
      meta.textContent = lang === 'en' ? metaEnglish : date + ' · Cafer Sadık Kaya';
    }
    // On phones a table cell is labelled by data-h; in another language the column heading is that label.
    document.querySelectorAll('td[data-h]').forEach((td) => {
      const th = td.closest('table').querySelector('thead tr').cells[td.cellIndex];
      td.dataset.en = td.dataset.en || td.dataset.h;
      td.dataset.h = lang === 'en' ? td.dataset.en : th.textContent;
    });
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
