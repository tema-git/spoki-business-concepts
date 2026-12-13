(() => {
  function mount() {
    const page = document.getElementById('allrecords') || document.body;
    if (page.matches('[data-tilda-mode="edit"]') || document.querySelector('.t-records-editor') ||
        document.body.classList.contains('t-body_edit')) return;
    const header = page.querySelector('.spoki-inner .in-header');
    if (!header) return;
    const fitHeader = () => page.style.setProperty('--studio-header-height', Math.ceil(header.getBoundingClientRect().height) + 'px');
    new ResizeObserver(fitHeader).observe(header);
    fitHeader();
    for (let parent = header.parentElement; parent && parent !== page; parent = parent.parentElement) {
      parent.classList.add('spoki-inner-header-host');
    }

    const nativeSource = document.getElementById('rec6514879401');
    if (nativeSource) {
      for (const [field, target] of [['btitle', 'title'], ['bdescr', 'intro']]) {
        const value = nativeSource.querySelector('[field="' + field + '"]')?.textContent.trim();
        if (!value) continue;
        const text = page.querySelector('[data-in-edit="' + target + '"]');
        if (text && !(text.dataset.titleSource && text.dataset.titleSource === value)) text.textContent = value.replace(/\.\s+(?=Выберите направление)/, '.\n').replace(/мастером-керамистом/g, 'мастером‑керамистом').replace(/(^|[\s(])(в|во|с|со|к|ко|у|о|об|от|до|из|за|на|по|под|при|для|без|и|а|но|не)\s+/gi, '$1$2\u00a0');
      }
      nativeSource.hidden = true;
      nativeSource.style.display = 'none';
    }

    const menu = header.querySelector('.in-menu');
    const nav = header.querySelector('.in-nav');
    const setMenu = (open) => {
      menu.setAttribute('aria-expanded', String(open));
      nav.toggleAttribute('data-open', open);
    };
    menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.hasAttribute('data-open')) {
        setMenu(false);
        menu.focus();
      }
    });
    document.addEventListener('click', (event) => { if (!header.contains(event.target)) setMenu(false); });

    const pointerEffects = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    for (const photo of page.querySelectorAll('.spoki-inner .in-photo')) {
      photo.addEventListener('pointermove', (event) => {
        if (!pointerEffects.matches) return;
        const bounds = photo.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        photo.style.setProperty('--in-x', (x - .5) * 12 + 'px');
        photo.style.setProperty('--in-y', (y - .5) * 12 + 'px');
        photo.style.setProperty('--in-glow-x', x * 100 + '%');
        photo.style.setProperty('--in-glow-y', y * 100 + '%');
        photo.style.setProperty('--in-lit', '1');
      });
      photo.addEventListener('pointerleave', () => {
        for (const key of ['--in-x', '--in-y', '--in-lit']) photo.style.removeProperty(key);
      });
    }

    const signup = page.querySelector('#form');
    if (signup) {
      document.addEventListener('spoki-test-book', (event) => {
        const label = signup.querySelector('[data-in-selected]');
        if (!label || typeof event.detail?.title !== 'string') return;
        const total = event.detail.total;
        const price = Number.isFinite(total) && total > 0
          ? ' · ' + new Intl.NumberFormat('ru-RU').format(total) + ' ₽' : '';
        label.textContent = event.detail.title + price;
        label.hidden = false;
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
})();