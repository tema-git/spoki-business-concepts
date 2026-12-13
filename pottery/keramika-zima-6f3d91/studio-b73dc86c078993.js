(() => {
  const id = '6514898401';
  function refresh() {
    if (window.tilda_mode === 'edit' || document.body.classList.contains('t-body_edit')) return;
    const source = document.getElementById('rec' + id);
    if (!source) return;
    const photos = new Map();
    for (const card of source.querySelectorAll('.t-card__col')) {
      const label = card.querySelector('[field^="li_title__"]')?.textContent.trim() || '';
      const lesson = /^Занятие\s+(\d+)$/i.exec(label);
      if (!lesson) continue;
      const image = card.querySelector('[bgimgfield],img[data-original],img');
      const url = image?.getAttribute('data-original') || image?.getAttribute('src');
      if (url && !url.startsWith('data:')) photos.set(lesson[1], url);
    }
    for (const slot of document.querySelectorAll('[data-lesson-photo]')) {
      const url = photos.get(slot.dataset.lessonPhoto);
      slot.hidden = !url;
      const image = slot.querySelector('img');
      if (!url) {
        image.removeAttribute('src');
        continue;
      }
      function sizeFromOriginal() {
        if (image.naturalHeight) slot.style.setProperty('--lesson-photo-ratio',image.naturalWidth / image.naturalHeight);
      }
      image.addEventListener('load',sizeFromOriginal,{once:true});
      if (image.getAttribute('src') !== url) {
        image.removeAttribute('width');
        image.removeAttribute('height');
        slot.style.removeProperty('--lesson-photo-ratio');
        image.src = url;
      }
      if (image.complete) sizeFromOriginal();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refresh, {once:true});
  else refresh();
})();