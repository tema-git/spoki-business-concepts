// Sandbox: links stay within this directory and no information is submitted.
(() => {
  const script = document.currentScript;
  const variant = new URL(location.href).searchParams.get('style')==='light' ? 'light' : 'night';
  document.documentElement.dataset.winter=variant;
  const base = new URL('./', script.src);
  const revision = "4";
  const pages = new Set(script.dataset.routes.split(' '));
  const getLink = raw => {
    if (!raw || /^(?:#|tel:|mailto:)/i.test(raw)) return raw;
    let url;
    try {url = new URL(raw, base)} catch {return raw}
    if (![location.host, 'keramikamsk.ru', 'www.keramikamsk.ru'].includes(url.host)) return raw;
    if (url.href.startsWith(base.href)) {
      const leaf=url.pathname.slice(base.pathname.length).replace(/\.html$/,'');
      if (leaf && leaf!=='index' && !pages.has(leaf)) return raw;
      if (url.searchParams.get('style') === variant && url.searchParams.get('v')===revision) return raw;
      url.searchParams.set('style',variant);
      url.searchParams.set('v',revision);
      return url.href;
    }
    const name = url.pathname.replace(/^\/|\/$/g,'');
    if (name && !pages.has(name)) return raw;
    url.searchParams.set('style',variant);
    url.searchParams.set('v',revision);
    return new URL((name ? name + '.html' : './') + url.search + url.hash,base).href;
  };
  window.previewLink=getLink;
  const fix = el => {
    if (el.tagName === 'FORM') {
      if (el.querySelector('.winter-demo-note')) return;
      const note = document.createElement('div');
      note.className='winter-demo-note';
      note.setAttribute('role','status');
      note.textContent = 'Тестовая версия. Заявка не отправляется в студию.';
      el.append(note);
      return;
    }
    for (const a of ['href','data-spoki-url']) {
      const raw=el.getAttribute(a);
      if (!raw) continue;
      const next=getLink(raw);
      if (raw!==next) el.setAttribute(a,next);
      if(new URL(next,location.href).href.startsWith(base.href))el.removeAttribute('target');
    }
  };
  const scan = node => {
    if (node.nodeType!==1) return;
    if (node.matches('form,a[href],[data-spoki-url]')) fix(node);
    node.querySelectorAll('form,a[href],[data-spoki-url]').forEach(fix);
  };
  document.addEventListener('DOMContentLoaded',()=>{
    scan(document.body);
    new MutationObserver(items=>{
      for (const item of items) {
        if (item.type==='attributes') fix(item.target);
        else item.addedNodes.forEach(scan);
      }
    }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href','data-spoki-url']});
  });
  addEventListener('submit',event=>{
    event.preventDefault();
    event.stopImmediatePropagation();
    const form=event.target;
    const phone=form.querySelector('input[type="tel"]');
    if(phone && phone.value && phone.value.replace(/\D/g,'').length<10) {
      phone.setCustomValidity('Проверьте номер телефона');
      phone.addEventListener('input',()=>phone.setCustomValidity(''),{once:true});
    }
    if (!form.reportValidity())return;
    fix(form);
    const note=form.querySelector('.winter-demo-note');
    form.reset();
    note.textContent='Проверка пройдена. Данные не отправлены. ';
    const again=document.createElement('button');
    again.type='button';again.textContent='Заполнить ещё раз';
    again.onclick=()=>{
      note.textContent='Тестовая версия. Заявка не отправляется в студию.';
      form.querySelector('input:not([type="hidden"])')?.focus();
    };
    note.append(again);note.scrollIntoView({block:'nearest'});
  },true);
})();
