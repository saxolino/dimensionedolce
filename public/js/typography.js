/* ================================================
   Niente parole sole nell'ultima riga: le ultime due parole restano unite
   (anche nei testi modificati dal CMS), se c'è spazio per tenerle insieme.
   ================================================ */
(() => {
  const SELECTOR = 'h1,h2,h3,h4,p,dd,li,blockquote,.gal__name,.menu-card__price,.menu-list__name';
  const ties = [];

  // Ultimo spazio prima dell'ultima parola, anche se questa è in un tag a parte (es. <em>).
  const lastSpace = (el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let started = false;
    for (const node of nodes.reverse()) {
      const text = started ? node.data : node.data.replace(/\s+$/, '');
      if (!text.trim() && !started) continue;
      const at = text.search(/\s+\S*$/);
      if (at > 0 || (at === 0 && started)) return { node, at, length: text.slice(at).match(/^\s+/)[0].length };
      started = true;
    }
    return null;
  };

  document.querySelectorAll(SELECTOR).forEach((el) => {
    if (el.querySelector('br,p,li,ul,iframe,input,button')) return;
    const words = el.textContent.trim().split(/\s+/);
    if (words.length < 3 || words.slice(-2).join(' ').length > 28) return;
    const space = lastSpace(el);
    if (!space) return;
    const { node, at, length } = space;
    ties.push({ el, node, loose: node.data, tied: node.data.slice(0, at) + ' ' + node.data.slice(at + length) });
  });

  const apply = () => {
    ties.forEach((t) => { t.node.data = t.tied; });
    const tight = ties.filter((t) => t.el.scrollWidth > t.el.clientWidth + 1 && t.el.clientWidth > 0);
    tight.forEach((t) => { t.node.data = t.loose; });
  };

  let width = 0, timer = 0;
  const onResize = () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    clearTimeout(timer);
    timer = setTimeout(apply, 150);
  };
  width = window.innerWidth;
  apply();
  if (document.fonts) document.fonts.ready.then(apply);
  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('hashchange', apply);
})();
