(() => {
  const phone = window.matchMedia('(max-width: 760px)');
  const root = document.documentElement;
  const shortPageScreens = 3;

  function updateScrollIndicator() {
    const height = Math.max(root.scrollHeight, document.body.scrollHeight);
    root.toggleAttribute('data-spoki-short-page',
      phone.matches && height <= shortPageScreens * root.clientHeight + 1);
  }

  function sizeLessonPhoto(img) {
    if (img.naturalWidth && img.naturalHeight) {
      img.parentElement.style.setProperty('--lesson-photo-ratio', img.naturalWidth / img.naturalHeight);
    }
  }

  function init() {
    document.querySelectorAll('.in-lesson .in-lesson-photos figure > img').forEach(img => {
      sizeLessonPhoto(img);
      img.addEventListener('load', () => sizeLessonPhoto(img));
    });
    updateScrollIndicator();
    window.addEventListener('resize', updateScrollIndicator);
    if (window.ResizeObserver) new ResizeObserver(updateScrollIndicator).observe(document.body);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true});
  else init();
})();