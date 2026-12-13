(() => {
  'use strict';

  let data = window.SpokiTestProductData || {};
  let orderedKeys = null;
  if (window.SpokiTestProducts || !Object.keys(data).length) return;

  const param = 'test-product';
  const money = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });
  const css = `
    .spoki-collection-filters{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 24px}
    .spoki-collection-filters button{min-height:44px;display:inline-flex;align-items:center;justify-content:center;padding:8px 18px;border-radius:40px;border:1px solid #aaa58e;background:transparent;color:#414831;font:inherit;font-size:16px;cursor:pointer}
    .spoki-collection-filters button[aria-pressed="true"]{background:#575f43;border-color:#575f43;color:#fff}
    .spoki-collection-filters button:focus-visible{outline:2px solid #7c462e;outline-offset:3px}
    .spoki-test-cards > [hidden]{display:none!important}

    .spoki-test-cards,.spoki-test-detail {
      --product-ink:#28271f;
      --product-paper:#f6eee2;
      --product-line:#cfc2ad;
      --product-accent:#575f43;
      color:var(--product-ink);
      font:400 17px/1.5 SpokiV1Onest,Arial,sans-serif;
    }
    .spoki-test-cards *, .spoki-test-detail * { box-sizing:border-box; }
    .spoki-test-cards ::selection,.spoki-test-detail ::selection { background:transparent;color:#754625; }
    .spoki-test-cards { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,3vw,36px); }
    .spoki-test-card { display:flex;min-width:0;flex-direction:column;overflow:hidden;background:#fffaf1;border:1px solid var(--product-line);border-radius:18px; }
    .spoki-test-card-media { aspect-ratio:4/3;overflow:hidden;background:#dfd0b9; }
    .spoki-test-card-media img { display:block;width:100%;height:100%;object-fit:cover;transition:transform .35s ease; }
    .spoki-test-card.is-studio-product .spoki-test-card-media{aspect-ratio:1}
    .spoki-test-detail.is-studio-product .spoki-test-detail-media>img{aspect-ratio:auto;height:auto;max-height:68vh;object-fit:contain;background:transparent}
    .spoki-test-card:hover img,.spoki-test-card:focus-within img { transform:scale(1.04); }
    .spoki-test-card-body { display:flex;flex:1;flex-direction:column;align-items:flex-start;gap:12px;padding:clamp(16px,2.5vw,26px); }
    .spoki-test-card h3,.spoki-test-detail h2 { margin:0;font-family:Georgia,serif;font-weight:400;line-height:1.08;letter-spacing:normal;overflow-wrap:anywhere; }
    .spoki-inner .spoki-test-card h3 { font-size:clamp(22px,1.8vw,28px);line-height:1.18;letter-spacing:.01em;text-wrap:balance;overflow-wrap:normal; }
    .spoki-test-card p,.spoki-test-detail p { margin:0; }
    .spoki-test-card .spoki-test-card-summary { color:#554d3e;font-size:16px; }
    .spoki-test-card .spoki-test-card-price { margin-top:auto;font-size:18px;font-weight:600; }
    .spoki-test-action,.spoki-test-cards a.spoki-test-action {
      display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:44px;
      padding:9px 16px;border:1px solid var(--product-accent);border-radius:10px;
      background:var(--product-accent);color:#fffaf0;font:600 16px/1.25 SpokiV1Onest,Arial,sans-serif;
      text-align:center;text-decoration:none;cursor:pointer;
    }
    .spoki-test-action:hover,.spoki-test-cards a.spoki-test-action:hover { background:#424832;color:#fffaf0; }
    .spoki-test-action:focus-visible,.spoki-test-detail button:focus-visible,.spoki-test-detail input:focus-visible { outline:2px solid #744324;outline-offset:4px; }
    .spoki-test-arrow { width:17px;height:17px;flex:none;transform:rotate(-35deg);transition:transform .2s ease; }
    .spoki-test-action:is(:hover,:focus-visible) .spoki-test-arrow { transform:rotate(0); }
    .spoki-test-detail {
      position:fixed;inset:0;width:min(1040px,calc(100% - 32px));max-width:unset;
      max-height:calc(100% - 32px);margin:auto;padding:0;border:1px solid var(--product-line);
      border-radius:20px;background:var(--product-paper);overflow:auto;overscroll-behavior:contain;
    }
    .spoki-test-detail::backdrop { background:rgb(35 30 22 / .7); }
    html:has(.spoki-test-detail[open]) { overflow:hidden; }
    .spoki-test-detail .collection-item { padding:12px 0;border-bottom:1px solid var(--product-line); }
    .spoki-test-detail .collection-item summary { cursor:pointer;font-size:clamp(21px,2vw,26px);font-weight:650; }
    .spoki-test-detail .collection-item p { margin:12px 0 0; }
    #allrecords .in-tile button[data-season-collection] { padding:0;border:0;border-bottom:1px solid currentColor;background:none;color:inherit;font:inherit;cursor:pointer; }
    .spoki-test-detail-bar { position:sticky;top:0;z-index:1;display:flex;justify-content:flex-end;padding:12px 16px;border-bottom:1px solid var(--product-line);background:var(--product-paper); }
    .spoki-test-detail-close { min-height:44px;border:1px solid var(--product-line);border-radius:10px;background:transparent;color:inherit;padding:8px 14px;font:inherit;cursor:pointer; }
    .spoki-test-detail-close:hover { background:#eee3d3; }
    .spoki-test-detail-grid { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:clamp(20px,4vw,40px);padding:clamp(18px,4vw,40px); }
    .spoki-test-detail-media { min-width:0; }
    .spoki-test-detail-media>img { display:block;width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:14px;background:#dfd0b9; }
    .spoki-test-detail-thumbs { display:flex;flex-wrap:wrap;gap:8px;margin-top:10px; }
    .spoki-test-detail-thumbs button { width:56px;height:56px;padding:0;border:0;border-radius:7px;background:transparent;cursor:pointer; }
    .spoki-test-detail-thumbs button[aria-pressed="true"] { outline:2px solid var(--product-accent);outline-offset:3px; }
    .spoki-test-detail-thumbs img { display:block;width:100%;height:100%;border-radius:4px;object-fit:cover; }
    .spoki-test-detail-copy { display:grid;min-width:0;align-content:start;gap:14px; }
    .spoki-test-detail-copy:only-child { grid-column:1/-1; }
    .spoki-test-detail h2 { font-size:clamp(27px,3.2vw,40px);line-height:1.15;text-wrap:balance;overflow-wrap:normal;letter-spacing:.01em; }
    #spoki-test-detail-title:focus { outline:none; }
    .spoki-test-facts { display:flex;flex-wrap:wrap;gap:7px; }
    .spoki-test-fact { padding:5px 10px;border-radius:20px;color:#fffaf0;background:#575f43;font-size:14px;font-weight:600;line-height:1.4; }
    .spoki-test-fact.is-age { background:#865335; }
    .spoki-test-card[data-safe-photo] .spoki-test-card-media img { object-fit:contain;transform:none; }
    .spoki-test-detail-media>img { object-fit:contain;aspect-ratio:auto;height:auto;background:transparent; }
    .spoki-test-card[data-safe-photo] .spoki-test-card-media{aspect-ratio:auto;background:transparent}
    .spoki-test-card[data-safe-photo] .spoki-test-card-media img{height:auto}
    .spoki-test-card{border:0}
    @media (max-width:760px), (hover:none) and (pointer:coarse) {
      #allrecords .spoki-test-card {border:1px solid #a7866c;}
    }
    .spoki-test-cards[data-spoki-test-catalog="/prazdniki"] { grid-template-columns:repeat(2,minmax(0,1fr)); }
    .spoki-test-card p,.spoki-test-detail p { font-kerning:normal;text-rendering:optimizeLegibility;text-wrap:pretty; }
    .spoki-test-detail-copy p { font-size:18px;line-height:1.6; }
    .spoki-test-detail .spoki-test-detail-price { font-size:clamp(22px,3vw,30px);font-weight:600; }
    .spoki-test-detail-previous { color:#6a5d4b;font-size:.65em;font-weight:400; }
    .spoki-test-detail-options { min-width:0;margin:0;padding:12px 14px;border:1px solid var(--product-line);border-radius:10px; }
    .spoki-test-detail-options legend { padding:0 4px;font-weight:600; }
    .spoki-test-detail-options label { display:flex;align-items:flex-start;gap:10px;padding:8px 0;cursor:pointer; }
    .spoki-test-detail-options input { width:19px;height:19px;margin:3px 0 0;flex:none;accent-color:var(--product-accent); }
    .spoki-test-detail-demo { color:#434b34;font-size:16px; }
    @media(max-width:860px) { .spoki-test-cards { grid-template-columns:repeat(2,minmax(0,1fr)); } }
    @media(max-width:600px) {
      .spoki-test-cards,.spoki-test-detail-grid { grid-template-columns:minmax(0,1fr); }
      .spoki-test-cards[data-spoki-test-catalog="/prazdniki"] { grid-template-columns:minmax(0,1fr); }
      .spoki-test-detail { width:calc(100% - 16px);max-height:calc(100% - 16px);border-radius:14px; }
      .spoki-test-detail-media>img { aspect-ratio:4/3; }
    }
    @media(prefers-reduced-motion:reduce) {
      .spoki-test-card-media img,.spoki-test-arrow { transition:none; }
      .spoki-test-card.is-studio-product .spoki-test-card-media{aspect-ratio:1}
    .spoki-test-detail.is-studio-product .spoki-test-detail-media>img{aspect-ratio:auto;height:auto;max-height:68vh;object-fit:contain;background:transparent}
    .spoki-test-card:hover img,.spoki-test-card:focus-within img { transform:none; }
    }
  `;

  let dialog;
  let openKey;
  let opener;
  const seasonalCards = new Map();

  function element(tag, className, content) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (content) item.textContent = content.replace(/(^|[\s(])(в|во|с|со|к|ко|у|о|об|от|до|из|за|на|по|под|при|для|без|и|а|но|не)\s+/gi, '$1$2\u00a0');
    return item;
  }

  function arrow() {
    const ns = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(ns, 'svg');
    const path = document.createElementNS(ns, 'path');
    icon.setAttribute('viewBox', '0 0 20 20');
    icon.setAttribute('class', 'spoki-test-arrow');
    icon.setAttribute('aria-hidden', 'true');
    path.setAttribute('d', 'M3 10h13m-5-5 5 5-5 5');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.5');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    icon.append(path);
    return icon;
  }

  function rubles(value) {
    return `${money.format(Number(value))} ₽`;
  }

  function image(url, alt) {
    const item = element('img');
    item.src = url;
    item.alt = alt;
    item.decoding = 'async';
    return item;
  }

  function queryFor(key) {
    const url = new URL(window.location.href);
    url.searchParams.delete(param);
    if (key) url.searchParams.set(param, key);
    return url.pathname + url.search + url.hash;
  }

  function card(key, product) {
    const root = element('article', 'spoki-test-card');
    if (product.collection || product.section === '/gips') root.classList.add('is-studio-product');
    if (product.safePhoto) root.setAttribute('data-safe-photo', '');
    if (product.images?.length) {
      const media = element('div', 'spoki-test-card-media');
      const cover = image(product.images[0], '');
      cover.loading = 'lazy';
      media.append(cover);
      root.append(media);
    }
    const body = element('div', 'spoki-test-card-body');
    body.append(element('h3', '', product.displayTitle || product.title));
    if (product.facts?.length) body.append(facts(product));
    if (product.shortSummary || product.summary?.length) {
      body.append(element('p', 'spoki-test-card-summary', product.shortSummary || product.summary[0]));
    }
    if (product.price) body.append(element('p', 'spoki-test-card-price', (product.pricePrefix || '') + rubles(product.price)));
    const details = element('button', 'spoki-test-action', 'Подробнее');
    details.type = 'button';
    details.setAttribute('aria-label', `Подробнее: ${product.title}`);
    details.setAttribute('aria-haspopup', 'dialog');
    details.dataset.spokiTestProductLink = key;
    details.append(arrow());
    body.append(details);
    root.append(body);
    return root;
  }

  function clickedButton(event, selector) {
    const button = event.target.closest('article')?.querySelector(selector);
    if (!button) return;
    const interactive = event.target.closest('a,button,input,select,textarea,label,summary');
    if (interactive && interactive !== button) return;
    if (!interactive && window.getSelection()?.toString()) return;
    return button;
  }

  function facts(product) {
    const row = element('div', 'spoki-test-facts');
    for (const text of product.facts || []) row.append(element('span', 'spoki-test-fact' + (/лет|\+/.test(text) ? ' is-age' : ''), text));
    return row;
  }

  function gallery(product) {
    const media = element('div', 'spoki-test-detail-media');
    const first = image(product.images[0], product.title);
    media.append(first);
    if (product.images.length < 2) return media;

    const thumbnails = element('div', 'spoki-test-detail-thumbs');
    const buttons = product.images.map((src, index) => {
      const button = element('button');
      button.type = 'button';
      button.setAttribute('aria-label', `Фото ${index + 1} из ${product.images.length}`);
      button.setAttribute('aria-pressed', String(index === 0));
      button.append(image(src, ''));
      button.addEventListener('click', () => {
        first.src = src;
        first.alt = `${product.title}, фото ${index + 1}`;
        buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      });
      return button;
    });
    thumbnails.append(...buttons);
    media.append(thumbnails);
    return media;
  }

  function optionGroup(group, index) {
    const field = element('fieldset', 'spoki-test-detail-options');
    field.append(element('legend', '', group.title));
    group.values.forEach((value, choiceIndex) => {
      const label = element('label');
      const input = element('input');
      input.type = group.kind === 'single' ? 'radio' : 'checkbox';
      input.name = `product-option-${index}`;
      input.value = value.surcharge || '0';
      if (input.type === 'radio' && choiceIndex === 0) input.checked = true;
      const amount = Number(input.value);
      const suffix = amount ? ` (${amount > 0 ? '+' : '−'}${rubles(Math.abs(amount))})` : '';
      label.append(input, element('span', '', value.label + suffix));
      field.append(label);
    });
    return field;
  }

  function closeView(restoreFocus = true) {
    if (!dialog) return;
    if (dialog.open) dialog.close();
    dialog.remove();
    dialog = undefined;
    openKey = undefined;
    if (restoreFocus && opener?.isConnected) opener.focus({preventScroll: true});
    opener = undefined;
  }

  function returnToCatalog() {
    if (window.history.state?.spokiCatalogDetail === openKey) {
      closeView();
      window.history.back();
      return;
    }
    window.history.replaceState(window.history.state, '', queryFor());
    closeView();
  }

  function openBooking(key, title, total, options) {
    const formSection = document.getElementById('form');
    if (!formSection) return;
    const url = new URL(window.location.href);
    url.searchParams.delete(param);
    url.hash = formSection.id;
    window.history.replaceState(window.history.state, '', url);
    closeView(false);
    document.dispatchEvent(new CustomEvent('spoki-test-book', { detail: { title, key, total, options } }));
    formSection.scrollIntoView({ block: 'start' });
    formSection.querySelector('input:not([type="hidden"]),textarea,button')?.focus({ preventScroll: true });
  }

  function render(key, selectedDuration) {
    if (key === openKey && dialog?.open) return;
    closeView(false);

    const seasonal = seasonalCards.get(key);
    const product = seasonal || data[key];
    dialog = element('dialog', 'spoki-test-detail');
    if (product.collection || product.section === '/gips') dialog.classList.add('is-studio-product');
    dialog.setAttribute('aria-labelledby', 'spoki-test-detail-title');
    const bar = element('div', 'spoki-test-detail-bar');
    const back = element('button', 'spoki-test-detail-close', 'К каталогу');
    back.type = 'button';
    back.addEventListener('click', returnToCatalog);
    bar.append(back);

    const grid = element('div', 'spoki-test-detail-grid');
    if (product.images?.length) grid.append(gallery(product));
    const copy = element('div', 'spoki-test-detail-copy');
    const title = element('h2', '', product.displayTitle || product.title);
    title.id = 'spoki-test-detail-title';
    title.tabIndex = -1;
    copy.append(title);
    if (product.facts?.length) copy.append(facts(product));

    let total = null;
    const priceValue = product.price ? element('span') : null;
    if (priceValue) {
      const price = element('p', 'spoki-test-detail-price');
      priceValue.setAttribute('aria-live', 'polite');
      price.append(priceValue);
      if (product.priceOld && Number(product.priceOld) > Number(product.price)) {
        price.append(' ', element('s', 'spoki-test-detail-previous', rubles(product.priceOld)));
      }
      copy.append(price);
    }
    if (seasonal) {
      const items = Object.values(data).filter(item => item.collection === key);
      for (const [index, item] of items.entries()) {
        const entry = element('details', 'collection-item');
        entry.open = index === 0;
        entry.append(element('summary', '', item.displayTitle || item.title));
        const metadata = [...(item.facts || []), item.price ? rubles(item.price) : ''].filter(Boolean);
        if (metadata.length) entry.append(element('p', '', metadata.join(' · ')));
        for (const line of item.detailParagraphs || []) entry.append(element('p', '', line));
        copy.append(entry);
      }
    } else {
      for (const line of product.detailParagraphs || [...(product.summary || []), ...(product.description || [])]) copy.append(element('p', '', line));
    }
    (product.options || []).forEach((group, index) => copy.append(optionGroup(group, index)));
    if (selectedDuration) {
      const duration = [...copy.querySelectorAll('fieldset')].find(field => field.querySelector('legend')?.textContent === 'Продолжительность');
      const chosen = [...duration?.querySelectorAll('label') || []].find(label => label.textContent.startsWith(selectedDuration));
      if (chosen) chosen.querySelector('input').checked = true;
    }
    if (priceValue) {
      const updateTotal = () => {
        const extras = [...copy.querySelectorAll('input:checked')].reduce((sum, input) => sum + (Number(input.value) || 0), 0);
        total = Number(product.price) + extras;
        priceValue.textContent = rubles(total);
      };
      updateTotal();
      copy.addEventListener('change', updateTotal);
    }

    if (!seasonal && document.getElementById('form')) {
      const book = element('button', 'spoki-test-action', 'Записаться');
      book.type = 'button';
      book.append(arrow());
      book.addEventListener('click', () => openBooking(key, product.title, total, [...copy.querySelectorAll('input:checked')].map(input=>input.closest('label').textContent).join('; ')));
      copy.append(book, element('p', 'spoki-test-detail-demo', 'Администратор уточнит детали и подтвердит время занятия.'));
    }
    grid.append(copy);
    dialog.append(bar, grid);
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      returnToCatalog();
    });
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) returnToCatalog();
      }
    });
    document.body.append(dialog);
    dialog.showModal();
    openKey = key;
    title.focus({ preventScroll: true });
  }

  function open(value, trigger = document.activeElement) {
    const url = new URL(value, window.location.href);
    const key = url.searchParams.get(param) || url.pathname.split('/').pop();
    if (!Object.hasOwn(data, key)) return false;
    if (new URL(window.location.href).searchParams.get(param) !== key) {
      window.history.pushState({...window.history.state, spokiCatalogDetail: key}, '', queryFor(key));
    }
    render(key);
    opener = trigger;
    return true;
  }

  function sync() {
    const key = new URL(window.location.href).searchParams.get(param);
    const collection = window.history.state?.spokiCatalogDetail;
    if (seasonalCards.has(collection)) render(collection);
    else if (Object.hasOwn(data, key)) render(key);
    else if (key && Object.values(data).some(product => product.legacyKeys?.includes(key))) {
      const canonical = Object.keys(data).find(id => data[id].legacyKeys?.includes(key));
      render(canonical, '2 часа');
    } else {
      closeView();
    }
  }

  const collections = {
    '/tematicheskie': [['thematic', 'Круглый год'], ['winter-clay', 'Новый год'], ['autumn-clay', 'Осень и Хэллоуин']],
    '/svechevarenie': [['candles', 'Круглый год'], ['winter-candles', 'Новый год']]
  };

  function collectionFilters(container, items, section) {
    const groups = collections[section];
    if (!groups) return;
    const labels = [['all', 'Все'], ...groups.filter(([id]) => items.some(([, p]) => p.collection === id))];
    if (labels.length < 3) return;
    const controls = element('div', 'spoki-collection-filters');
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', 'Коллекция мастер-классов');
    const buttons = new Map();
    function choose(id) {
      const active = buttons.has(id) ? id : 'all';
      for (const [key, button] of buttons) button.setAttribute('aria-pressed', String(key === active));
      Array.from(container.children).forEach((node, index) => {
        node.hidden = active !== 'all' && items[index][1].collection !== active;
      });
    }
    for (const [id, label] of labels) {
      const button = element('button', '', label);
      button.type = 'button';
      buttons.set(id, button);
      controls.append(button);
      button.addEventListener('click', () => {
        choose(id);
        const url = new URL(location.href);
        if (id === 'all') url.searchParams.delete('collection');
        else url.searchParams.set('collection', id);
        history.replaceState(history.state, '', url);
      });
    }
    container.before(controls);
    choose(new URL(location.href).searchParams.get('collection'));
  }

  function init() {
    const style = element('style', '', css);
    document.head.append(style);
    const native = window.SpokiEditorCards?.read(window.SpokiProductEditor);
    if (native != null) {
      const section=document.querySelector('[data-spoki-test-catalog]')?.dataset.spokiTestCatalog;
      const updated={};
      orderedKeys=[];
      for(const row of native){
        const key=row.key || ('lesson-'+row.id);
        const old=data[key] || {};
        const cleanPrice=row.price.replace(/[\s\u00a0₽]/g,'').replace(',','.');
        const amount=/^\d+(?:\.\d+)?$/.test(cleanPrice) ? cleanPrice : '';
        const photos=[row.image,...(old.images || []).slice(1)].filter(Boolean);
        updated[key]={...old,section,title:row.title,displayTitle:row.title,
          images:[...new Set(photos)],price:amount,shortSummary:row.text[0] || '',
          summary:row.text.slice(0,1),description:row.text.slice(1),
          detailParagraphs:row.text.length > 1 ? row.text.slice(1) : row.text};
        orderedKeys.push(key);
      }
      data=updated;
    }
    const entries=orderedKeys ? orderedKeys.map(key=>[key,data[key]]) : Object.entries(data);
    document.querySelectorAll('[data-spoki-test-catalog]').forEach((container) => {
      const section = container.dataset.spokiTestCatalog;
      const items = entries.filter(([, product]) => product.section === section);
      if (!orderedKeys && ['/tematicheskie', '/epoksidnaya-smola'].includes(section)) items.sort((a, b) => {
        const size = (p) => Math.ceil((p.displayTitle || p.title).length / 21) * 1000 + (p.shortSummary || '').length;
        return size(a[1]) - size(b[1]);
      });
      if (section === '/tematicheskie' && document.documentElement.dataset.studioSample) {
        const featured = [
          '454532946202-maslyonka', '810496708397-thematic-15', '804800563683-thematic-14',
          '841575240411-thematic-21', '874518564867-winter-clay-11', '351487207313-chashka-muhomor'
        ];
        const rank = new Map(featured.map((key, index) => [key, index]));
        items.sort(([a], [b]) => (rank.get(a) ?? featured.length) - (rank.get(b) ?? featured.length));
      }
      if (orderedKeys || items.length) {
        container.classList.add('spoki-test-cards');
        container.replaceChildren(...items.map(([key, product]) => card(key, product)));
        container.addEventListener('click', event => {
          const details = clickedButton(event, '[data-spoki-test-product-link]');
          if (!details) return;
          open(queryFor(details.dataset.spokiTestProductLink), details);
        });
        collectionFilters(container, items, section);
      }
    });
    for (const button of document.querySelectorAll('button[data-season-collection]')) {
      const collection = button.dataset.seasonCollection;
      const tile = button.closest('article');
      seasonalCards.set(collection, {title:tile.querySelector('h3').textContent});
      tile.addEventListener('click', event => {
        if (!clickedButton(event, '[data-season-collection]')) return;
        history.pushState({...history.state, spokiCatalogDetail:collection}, '', location.href);
        render(collection);
        opener = button;
      });
    }
    window.addEventListener('popstate', sync);
    sync();
  }

  window.SpokiTestProducts = { open };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();