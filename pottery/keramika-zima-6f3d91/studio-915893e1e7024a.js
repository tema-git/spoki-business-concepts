(() => {
  if (window.SpokiEditorCards) return;
  function paragraphs(element) {
    if (!element) return [];
    const copy = element.cloneNode(true);
    for (const br of copy.querySelectorAll('br')) br.replaceWith('\n');
    for (const p of copy.querySelectorAll('p,div,li')) p.append('\n');
    return copy.textContent.split(/\n/).map(line => line.replace(/\s+/g, ' ').trim()).filter(Boolean);
  }
  function read(config) {
    if (!config || window.tilda_mode === 'edit' || document.body.classList.contains('t-body_edit')) return null;
    const source = document.getElementById('rec' + config.record);
    if (!source) return null;
    source.hidden = true;
    source.style.setProperty('display', 'none', 'important');
    return [...source.querySelectorAll('.t-card__col')].map(card => {
      const heading = card.querySelector('[field^="li_title__"]');
      const id = heading?.getAttribute('field').split('__').pop();
      const anchor = card.querySelector('.t-card__btn');
      const photo = card.querySelector('[bgimgfield],img[data-original],img');
      const price = anchor?.querySelector('.t-btnflex__text')?.textContent.trim() || '';
      const target = card.querySelector('.t-card__link') || anchor;
      const candidate = target?.getAttribute('href') || target?.dataset.spokiUrl || '';
      let href = '';
      if (candidate) {
        const url = new URL(candidate, location.href);
        if (['https:', 'http:'].includes(url.protocol)) href = url.href;
      }
      return {id, key: config.items[id], title: paragraphs(heading).join(' '),
        text: paragraphs(card.querySelector('[field^="li_descr__"]')), price, href,
        image: photo?.getAttribute('data-original') || photo?.getAttribute('src') || ''};
    }).filter(item => item.id && item.title);
  }
  window.SpokiEditorCards = {read};
})();