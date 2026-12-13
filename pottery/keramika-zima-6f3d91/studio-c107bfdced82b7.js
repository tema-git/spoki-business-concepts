(() => {
  // Tilda keeps a permanent system address for each page, including before a slug is assigned.
  if (!/^\/page\d+\.html$/.test(location.pathname)) return;
  const pages = {"/":441742109,"/goncharnie":441742209,"/tematicheskie":441742309,"/epoksidnaya-smola":441742509,"/svechevarenie":441742609,"/gips":441742709,"/svidanie":441742809,"/detskie":441742909,"/prazdniki":441743009,"/abonementy":441743109,"/kak-nas-iskat":441743209,"/feedback":441743309,"/blog":441743509,"/spasibo":441743709,"/private-policy":441743809,"/not-found":441743909,"/soglasie":441744009,"/epoksicourse":441744109,"/goncharniycourse":441744209,"/courselepka":441744409,"/sertifikati":441744509,"/courses":441744609};
  const keys = ['href','data-spoki-url','data-url','data-success-url','data-form-success-url','data-redirect-url'];
  const selector = keys.map(name => '[' + name + ']').join(',');
  function update(element) {
    for (const name of keys) {
      const value = element.getAttribute(name);
      if (!value || !/^(?:\/[^/]|https?:\/\/)/.test(value)) continue;
      let url;
      try { url = new URL(value,location.href); } catch { continue; }
      if (![location.hostname,'keramikamsk.ru','www.keramikamsk.ru','project21684716.tilda.ws'].includes(url.hostname)) continue;
      const id = pages[url.pathname];
      if (id) element.setAttribute(name,'/page'+id+'.html'+url.search+url.hash);
    }
  }
  function scan(element) {
    if (element.matches(selector)) update(element);
    element.querySelectorAll(selector).forEach(update);
  }
  new MutationObserver(recs => {
    for (const record of recs) {
      if (record.type==='attributes') update(record.target);
      else for (const node of record.addedNodes) if (node.nodeType===1) scan(node);
    }
  }).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:keys});
  scan(document.documentElement);
})();