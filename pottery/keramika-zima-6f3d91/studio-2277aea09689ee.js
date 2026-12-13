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

(function(){
function bootstrap(){
const nativeDocument=window.document;
if (nativeDocument.querySelector('.record[recordid],#t-records-editor,.t-records-editor') || nativeDocument.documentElement.classList.contains('tilda-edit-mode') || window.tilda_mode === 'edit' || window.tildamode === 'edit' || nativeDocument.querySelector('#allrecords[data-tilda-mode="edit"]') || nativeDocument.body.classList.contains('t-body_edit') || /(?:^|\/)page\/\?pageid=/.test(location.pathname+location.search)) return;
const root=nativeDocument.getElementById('allrecords');
if(!root || root.dataset.spokiV1Started || root.querySelectorAll('[data-spoki-part]').length!==15) return;
if(!["6514861201", "6514861301", "6514861501", "6514862001"].every(id=>nativeDocument.getElementById('rec'+id)))return;
root.dataset.spokiV1Started='1';
root.dataset.concept='1';
root.classList.add('spoki-v1-active');
const document=new Proxy(nativeDocument,{get(target,key){
 if(key==='documentElement')return root;
 if(key==='body')return root;
 if(key==='querySelector')return root.querySelector.bind(root);
 if(key==='querySelectorAll')return root.querySelectorAll.bind(root);
 if(key==='getElementById')return id=>root.querySelector('#'+CSS.escape(id));
 const value=Reflect.get(target,key,target); return typeof value==='function'?value.bind(target):value;
}});

const header=root.querySelector('.header');
const headerPart=header.closest('[data-spoki-part]');
const spacer=nativeDocument.createElement('div');spacer.className='spoki-header-spacer';spacer.setAttribute('aria-hidden','true');header.before(spacer);
 const wheelFilm = document.querySelector('[data-wheel-film]');
 if (wheelFilm) {
   const fineMotion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
   const clearOffset = () => {
     wheelFilm.style.removeProperty('--wheel-x');
     wheelFilm.style.removeProperty('--wheel-y');
   };
   wheelFilm.addEventListener('pointermove', event => {
     if (!fineMotion.matches) return;
     const rect = wheelFilm.getBoundingClientRect();
     wheelFilm.style.setProperty('--wheel-x', ((event.clientX - rect.left) / rect.width * 8 - 4) + 'px');
     wheelFilm.style.setProperty('--wheel-y', ((event.clientY - rect.top) / rect.height * 8 - 4) + 'px');
   }, {passive:true});
   wheelFilm.addEventListener('pointerleave', clearOffset);
   fineMotion.addEventListener('change', clearOffset);
 }
function measureHeader(){const height=Math.ceil(header.getBoundingClientRect().height);spacer.style.height=height+'px';root.style.setProperty('--studio-header-height',height+'px');root.querySelectorAll('.spoki-v1-part').forEach(part=>part.style.setProperty('--studio-header-height',height+'px'));}
measureHeader();new ResizeObserver(measureHeader).observe(header);
// Mark only this port's Tilda wrapper chain; fixed positioning must escape block clipping.
for(let parent=headerPart;parent&&parent!==root;parent=parent.parentElement)parent.classList.add('spoki-v1-header-host');
root.querySelectorAll('.spoki-v1-part a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{const target=root.querySelector(link.getAttribute('href'));if(target){event.preventDefault();target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});}}));

const nativeAudiences=new Set();
const sourceRecords={"basic": "6514861501", "gallery": "6514862001", "hero": "6514861201", "promotion": "6514861301"};
function source(kind){return sourceRecords[kind]?nativeDocument.getElementById('rec'+sourceRecords[kind]):null;}
function plainLines(element){
 if(!element)return '';
 const copy=element.cloneNode(true);
 copy.querySelectorAll('br').forEach(n=>n.replaceWith(nativeDocument.createTextNode('\n')));
 copy.querySelectorAll('p,div,li').forEach(n=>n.append(nativeDocument.createTextNode('\n')));
 return copy.textContent.replace(/\u00a0/g,' ').trim();
}
function field(kind,name){return plainLines(source(kind)?.querySelector('[field="'+name+'"]'));}
function safeImage(value){
 if(!value)return null;
 value=value.trim();
 if(/^data:image\/(?:png|jpeg|webp|gif|avif);base64,[a-z0-9+/=\s]+$/i.test(value))return value;
 try {const url=new URL(value,document.baseURI);if((url.origin===location.origin||url.protocol==='https:')&&!url.username&&!url.password)return url.href;}catch{}
 return null;
}
const editorConfig={"home-self": {"record": 6514861901, "items": {"194119665228908": 0, "263860573734451": 1, "222268432662815": 2}}, "home-couple": {"record": 6514861801, "items": {"162355568823131": 0, "242285928581937": 1, "41904704337367": 2}}, "home-company": {"record": 6514861701, "items": {"91746234367574": 0, "55117469609545": 1, "157681570400476": 2}}, "home-family": {"record": 6514861601, "items": {"133572728559825": 0, "88635634960799": 1}}, "offer": {"record": 6514861401}};
// The first tab and studio gallery can be edited in the visual block as well as in Tilda's Content tab.
// Take the visual values once, before the public page renders a selected tab or rebuilds its gallery.
function captureEditorImages(root, readUrl) {
  const visualCards = new Map();
  for (const card of root.querySelectorAll('#class-cards [data-editor-card]')) {
    const image = card.querySelector('.class-image img');
    visualCards.set(card.dataset.editorCard, {
      initial: card.dataset.editorPhoto || '',
      current: readUrl(image?.getAttribute('data-original') || image?.getAttribute('src')) || ''
    });
  }

  const gallery = root.querySelector('#studio .gallery');
  const figures = Array.from(gallery?.querySelectorAll('figure') || []);
  const visualGallery = figures.map(figure => {
    const image = figure.querySelector('img');
    return {
      url: readUrl(image?.getAttribute('data-original') || image?.getAttribute('src')),
      title: figure.querySelector('figcaption')?.textContent.trim() || '',
      alt: image?.alt || ''
    };
  }).filter(photo => photo.url);

  // Compare the content fields shared by both Tilda editors. Alt text may be generated by Tilda.
  const signature = photos => JSON.stringify(photos.map(photo => [photo.url, photo.title]));
  const originalGallery = gallery?.dataset.editorPhotos || '';
  const visualSignature = signature(visualGallery);

  return {
    card(id, nativeUrl) {
      const visual = visualCards.get(id);
      return visual && nativeUrl === visual.initial ? visual.current : nativeUrl;
    },
    gallery(nativePhotos) {
      if (originalGallery && visualSignature !== originalGallery && signature(nativePhotos) === originalGallery) {
        return visualGallery;
      }
      return nativePhotos;
    }
  };
}
const editorImages = captureEditorImages(root, safeImage);

function applyNativeSources(catalog,renderCards){
 const prices={
  'Гончарный круг':'2 700 ₽','Ручная лепка':'2 500 ₽',
  'Свидание: гончарный круг':'7 400 ₽','Свидание: ручная лепка':'7 000 ₽',
  'Свидание: свечи':'6 400 ₽',
  'Курс: гончарное дело':'32 000 ₽','Курс: ручная лепка':'25 000 ₽','Курс: эпоксидная смола':'26 000 ₽'
 };
 const offerLabels=Object.fromEntries(Object.values(catalog).flat().map(row=>['Описание · '+row[0],row[3]]));
 const labels={...prices,...offerLabels,'Телефон':'+7 926 206-08-80','Адрес':'Москва, ул. Гончарная, 38','Как пройти':'Подъезд 8а · м. Таганская','Часы работы':'10:00–21:00'};
 const bindings=[];
 function bind(selector,from,key){
  root.querySelectorAll(selector).forEach(element=>{
   const walker=nativeDocument.createTreeWalker(element,NodeFilter.SHOW_TEXT);
   while(walker.nextNode()){const node=walker.currentNode;if(node.textContent.includes(from))bindings.push({node,template:node.textContent,from,key});}
  });
 }
 bind('.clay-price','2 700 ₽','Гончарный круг');
 bind('.date-price','7 400 ₽','Свидание: гончарный круг');
 Object.keys(prices).filter(k=>k.startsWith('Курс:')).forEach(key=>bind('.course-list [data-book="'+key+'"] strong',prices[key],key));
 bind('.contacts-grid>div>p','Москва, ул. Гончарная, 38','Адрес');
 bind('.contacts-grid>div>p','Подъезд 8а · м. Таганская','Как пройти');
 bind('.hero .eyebrow,.contacts-grid>div>p','10:00–21:00','Часы работы');
 const gallery=root.querySelector('#studio .gallery');
 const hero=root.querySelector('.hero h1'),heroDefault=[...hero.childNodes].map(n=>n.cloneNode(true));
 const intro=root.querySelector('.hero-description'),introDefault=intro.textContent;
 const shortAddress=root.querySelector('.location-card p'),shortDefault=shortAddress.textContent;
 const studioAddress=root.querySelector('#studio .eyebrow'),studioDefault=studioAddress.textContent;
 const offer=root.querySelector('#offers');
 const offerTitle=offer.querySelector('h2'),offerDescription=offer.querySelector('.offer-description');
 const offerGallery=offer.querySelector('.offer-gallery'),offerForm=offer.querySelector('form');
 const promoSource=nativeDocument.getElementById('rec'+editorConfig.offer.record);
 if(promoSource){promoSource.hidden=true;promoSource.style.setProperty('display','none','important');}
 const options=[...root.querySelectorAll('select[name="Занятие"] option')].map(option=>{const name=option.textContent;option.value=name;return {option,name};});
 let previous='';
 function samplePromotionRequested(){
   if(location.protocol==='file:'||location.hostname==='127.0.0.1'||location.hostname==='localhost'){
     return new URLSearchParams(location.search).get('spoki-promo')==='1';
   }
   if(location.hostname!=='tilda.ru')return false;
   try{
     const preview=new URL(window.parent.location.href);
     return preview.hostname==='tilda.ru'&&preview.searchParams.get('pageid')==='441742109'&&preview.searchParams.get('previewmode')==='yes'&&preview.searchParams.get('spoki-promo')==='1';
   }catch{return false;}
 }
 function galleryPhotos(record, limit = Infinity) {
   if (!record) return [];
   // In loop mode Tilda puts a copy of the last slide at index zero.
   const slides = [...record.querySelectorAll('.t-slds__item:not(.t-slds__item_dummy)')];
   const originalsFirst = slides.filter(slide => slide.getAttribute('data-slide-index') !== '0');
   const nodes = (originalsFirst.length ? originalsFirst : slides).map(slide =>
     slide.querySelector('[data-original],img')
   );
   const result = [];
   for (const node of (nodes.length ? nodes : record.querySelectorAll('[data-original],img'))) {
     if (!node) continue;
     const url = safeImage(node.getAttribute('data-original') || node.getAttribute('data-src') || node.getAttribute('src'));
     if (!url || result.some(photo => photo.url === url)) continue;
     const slide = node.closest('.t-slds__item');
     const field = node.closest('[bgimgfield]')?.getAttribute('bgimgfield') || '';
     const index = /^gi_img__(\d+)$/.exec(field)?.[1];
     const title = index === undefined ? '' : record.querySelector('[field="gi_title__' + index + '"]')?.textContent.trim() || '';
     const caption = slide?.querySelector('.t-slds__title,.t-slds__descr');
     result.push({url, title, alt: node.getAttribute('aria-label') || node.getAttribute('alt') || caption?.textContent.trim() || ''});
     if (result.length >= limit) break;
   }
   return result;
 }
 function update(){
  const title=field('hero','btitle'),description=field('hero','bdescr');
  let promotionTitle=field('promotion','btitle'),promotionDescription=[field('promotion','bdescr'),field('promotion','text')].filter(Boolean).join('\n');
  if(!promotionTitle&&!promotionDescription&&samplePromotionRequested()){
    promotionTitle='Пример акции · Ручная лепка';promotionDescription='Создайте свою форму из глины. Подробности занятия уточните у студии.';
  }
  const raw=field('basic','text'),values={...labels};
  // Match full named labels, including labels which themselves contain a colon.
  for(const line of raw.split('\n')){
   for(const key of Object.keys(labels).sort((a,b)=>b.length-a.length)){
    if(line.trim().startsWith(key+':')){
     const value=line.trim().slice(key.length+1).trim();
     if(value && (!(key in prices)||/^(?:от\s+)?[\d\s.,]+\s*(?:₽|руб\.?)(?:\s.*)?$/i.test(value)))values[key]=value;
     break;
    }
   }
  }
  const studioPhotos = editorImages.gallery(galleryPhotos(source('gallery')));
  
  const uniquePromo = galleryPhotos(promoSource, 3);
  const signature=JSON.stringify([title,description,promotionTitle,promotionDescription,values,studioPhotos,uniquePromo]);
  if(signature===previous)return;previous=signature;
  if(title){
   const lines=title.split('\n').filter(Boolean);hero.replaceChildren(nativeDocument.createTextNode(lines[0]));
   if(lines.length>1){const em=nativeDocument.createElement('em');em.textContent=lines.slice(1).join(' ');hero.append(nativeDocument.createElement('br'),em);}
  }else hero.replaceChildren(...heroDefault.map(n=>n.cloneNode(true)));
  intro.textContent=description||introDefault;
  offerTitle.textContent=promotionTitle;offerDescription.textContent=promotionDescription;
  offerGallery.replaceChildren(...uniquePromo.map(photo=>{const img=nativeDocument.createElement('img');img.src=photo.url;img.alt=photo.alt;img.loading='lazy';return img;}));
  const context=offerForm.elements['Выбранное занятие'];context.defaultValue=promotionTitle;context.value=promotionTitle;
  offerTitle.hidden=!promotionTitle;offerDescription.hidden=!promotionDescription;offer.hidden=!(promotionTitle||promotionDescription);
  bindings.forEach(({node,template,from,key})=>{node.textContent=template.replace(from,values[key]);});
  const addressChanged=values['Адрес']!==labels['Адрес'];
  shortAddress.textContent=addressChanged?values['Адрес']:shortDefault;
  studioAddress.textContent=addressChanged?values['Адрес']:studioDefault;
  const enteredPhone=values['Телефон'].trim();
  const digits=enteredPhone.replace(/\D/g,'');
  const validPhone=digits.length>=10&&digits.length<=15&&/^[+\d\s().-]+$/.test(enteredPhone);
  const currentPhone=validPhone?enteredPhone:labels['Телефон'];
  const currentDigits=validPhone?(digits.length===11&&digits.startsWith('8')?'7'+digits.slice(1):digits):'79262060880';
  root.querySelectorAll('[data-alisa-phone]').forEach(link=>{
    const caption=link.querySelector('.studio-phone-number');
    if(caption){caption.textContent=currentPhone;link.setAttribute('aria-label','Позвонить в студию, '+currentPhone);}
    else link.textContent=currentPhone;
    link.href='tel:+'+currentDigits;
  });
  root.querySelectorAll('[data-max-number]').forEach(el=>el.textContent=currentPhone);
  Object.entries(catalog).filter(([group])=>!nativeAudiences.has(group)).flatMap(([,rows])=>rows).forEach(row=>{if(row[6] in prices)row[4]=values[row[6]];row[3]=values['Описание · '+row[0]]||row[3];});
  options.forEach(({option,name})=>{option.textContent=name+(name in prices?' · '+values[name]:'');if(name in prices)option.dataset.price=values[name];});
  root.querySelector('select[name="Занятие"]').dispatchEvent(new Event('change',{bubbles:true}));
  if (gallery && source('gallery')) {
    const existing = new Map([...gallery.querySelectorAll('figure')].map(figure => [
      figure.querySelector('img')?.getAttribute('src'), figure
    ]));
    const slides = studioPhotos.map(photo => {
      const figure = existing.get(photo.url) || nativeDocument.createElement('figure');
      let image = figure.querySelector('img');
      if (!image) {
        image = nativeDocument.createElement('img');
        image.loading = 'lazy';
        image.decoding = 'async';
        image.src = photo.url;
        figure.append(image);
      }
      image.alt = photo.alt || photo.title;
      let caption = figure.querySelector('figcaption');
      if (!caption) {
        caption = nativeDocument.createElement('figcaption');
        figure.append(caption);
      }
      caption.textContent = photo.title;
      caption.hidden = !caption.textContent;
      return figure;
    });
    if (slides.length !== gallery.children.length ||
        slides.some((slide, i) => slide !== gallery.children[i])) gallery.replaceChildren(...slides);
    const gallerySection = gallery.closest('.studio-section');
    gallerySection.hidden = slides.length === 0;
    gallerySection.querySelector('.gallery-controls').hidden = slides.length < 2;
  }

  renderCards(root.querySelector('[data-audience][aria-selected="true"]')?.dataset.audience||'self');
 }
 update();
 // Observe only explicitly bound source records, never editor DOM or the rendered port.
 if(promoSource)new MutationObserver(update).observe(promoSource,{subtree:true,childList:true,attributes:true,attributeFilter:['data-original','src']});
 Object.keys(sourceRecords).forEach(kind=>{const record=source(kind);if(record)new MutationObserver(update).observe(record,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['src','alt','data-original','data-src','data-slide-index']});});
}

// Original: v1.js
{
const embeddedImages={"kids-studio.webp":"https://static.tildacdn.com/tila6330-6461-4634-b639-383637376364/alisa-source-17.webp","family-studio.webp":"https://static.tildacdn.com/tila3261-6266-4961-b263-363566313561/alisa-source-560.webp","candles-made.webp": "https://static.tildacdn.com/tila6132-6163-4663-a632-313964373361/alisa-source-1645.webp", "date-couple.webp": "https://static.tildacdn.com/tila6437-3266-4034-b961-633137633239/alisa-source-1056.webp", "date-mugs.webp": "https://static.tildacdn.com/tila3637-6538-4163-b532-336265396534/alisa-source-1475.webp", "heart-bowl.webp": "https://static.tildacdn.com/tila3334-3536-4863-a431-323062363435/alisa-source-25.webp", "painted-mug.webp": "https://static.tildacdn.com/tila6333-6561-4235-a433-346266626633/keramika-basics-2.webp", "studio-main.webp": "https://static.tildacdn.com/tila3666-3830-4262-a239-643933656264/alisa-source-2059.webp", "studio-table.webp": "https://static.tildacdn.com/tila6466-6539-4332-a336-366637663137/alisa-source-1864.webp", "thematic-clay.webp": "https://static.tildacdn.com/tila6134-3666-4439-b232-653232313534/alisa-source-29.webp", "wheel-hands.webp": "https://static.tildacdn.com/tila3838-3566-4230-b137-643036616630/alisa-source-2232.webp"};
const cards = document.querySelector('#class-cards');
const catalog = {"self":[["Гончарный круг","https://static.tildacdn.com/tila6133-6238-4364-b765-373035343934/studio-dec-592.webp","Взрослым · 14+","Почувствуйте, как глина слушается ваших рук. Сделайте чашку, боул или небольшую вазу.","2 700 ₽","2 часа · за участника","Гончарный круг","/goncharnie#format"],["Тематическая лепка","https://static.tildacdn.com/tila3461-6336-4634-b935-663437303263/studio-dec-588-02.webp","На выбор","Выберите изделие и тему занятия: от чашки с рельефом до тарелки с надписью.","от 2 500 ₽","Цена зависит от изделия","Тематическая лепка","/tematicheskie#format"],["Ваша первая чашка","https://static.tildacdn.com/tila6334-6364-4361-a532-636466303262/studio-dec-583.webp","Начните с любимого","Немного глины, немного воображения. Любимая вещь начинается с простого «попробую».","2 700 ₽","2 часа · за кругом","Гончарный круг","https://keramikamsk.ru/goncharnie"]],"couple":[["Свидание за кругом","https://static.tildacdn.com/tila6533-3463-4537-a435-323565363139/studio-dec-581.webp","Только вы вдвоём","Прислушайтесь друг к другу и к глине. Создайте ваши первые общие воспоминания за кругом.","7 400 ₽","2 часа · за двоих","Свидание: гончарный круг","https://keramikamsk.ru/svidanie"],["Лепка для двоих","https://static.tildacdn.com/tila3639-6466-4338-b637-653634633839/studio-dec-582.webp","Только вы вдвоём","Уютный вечер, свет свечей и ваши руки в глине. У каждой истории будет своя форма.","7 000 ₽","2 часа · за двоих","Свидание: ручная лепка","https://keramikamsk.ru/svidanie"],["Свечи при свечах","candles-made.webp","Только вы вдвоём","Тёплый свет и новые впечатления. Создайте свечи, которые напомнят о вашем вечере.","6 400 ₽","1,5 часа · за двоих","Свидание: свечи","https://keramikamsk.ru/svidanie"]],"company":[["Праздник для взрослых","studio-table.webp","Соберите своих","День рождения или девичник с творчеством. Подберём занятие для вашей компании.","Ваш формат","Дата по согласованию","Праздник для взрослых","https://keramikamsk.ru/prazdniki"],["Встреча команды","studio-main.webp","Вместе за одним столом","Смените рабочие задачи на глину, краски и живое общение. Обсудим формат с администратором.","Ваш формат","Дата по согласованию","Праздник для взрослых","https://keramikamsk.ru/prazdniki"],["Детский праздник","https://static.tildacdn.com/tila3232-6462-4236-b836-646365336438/studio-dec-586-05.webp","Большие маленькие идеи","Лепка, круг, свечи или барельеф. Выбираем по возрасту участников и вашим пожеланиям.","Ваш формат","Возраст зависит от занятия","Детский праздник","https://keramikamsk.ru/detskie"]],"family":[["Семейное занятие","https://static.tildacdn.com/tila3735-6163-4432-b438-323331383333/studio-dec-586-02.webp","Для детей и семьи","Творческое время вместе. Формат семейного занятия — на странице гончарных мастер-классов.","Стоимость по запросу","Подробности на странице","Семейное занятие","https://keramikamsk.ru/goncharnie"],["Детское занятие","kids-studio.webp","Для детей","Знакомство с глиной и создание своей работы. Подходящий возраст и программу уточнит студия.","Стоимость по запросу","Подробности на странице","Детское занятие","https://keramikamsk.ru/detskie"]]};
for(const [group,originals] of Object.entries(catalog)){
  const rows=window.SpokiEditorCards.read(editorConfig['home-'+group]);
  if(rows===null)continue;
  nativeAudiences.add(group);
  catalog[group]=rows.map(row=>{
    const original=originals[row.key];
    return [row.title,editorImages.card(row.id,row.image),row.text[1]||'',row.text[0]||'',row.price,row.text[2]||'',original?.[6]||row.title,row.href];
  });
}
function renderCards(audience) {
  cards.replaceChildren(...catalog[audience].map(([name, image, tag, description, price, detail, booking, href]) => {
    const article = document.createElement('article'); article.className='class-card';article.dataset.magnetic='';
    const figure=document.createElement('div');figure.className='class-image';
    const img=document.createElement('img');const photo=safeImage(image)||embeddedImages[image];if(photo)img.src=photo;img.alt=({"https://static.tildacdn.com/tila3838-3566-4230-b137-643036616630/alisa-source-2232.webp": "Руки за гончарным кругом", "https://static.tildacdn.com/tila6134-3666-4439-b232-653232313534/alisa-source-29.webp": "Керамический боул для завтрака", "https://static.tildacdn.com/tila6333-6561-4235-a433-346266626633/keramika-basics-2.webp": "Чашка за гончарным кругом", "https://static.tildacdn.com/tila6437-3266-4034-b961-633137633239/alisa-source-1056.webp": "Совместная работа за гончарным кругом", "https://static.tildacdn.com/tila3265-3730-4266-b664-316238323934/alisa-source-1174.webp": "Работа с глиной в мастерской", "https://static.tildacdn.com/tila3737-3338-4233-b736-613235623734/alisa-source-1781.webp": "Гости за столом в мастерской", "https://static.tildacdn.com/tila3936-3865-4666-a365-616337653061/alisa-source-561.webp": "Рабочие столы и стеллажи студии", "https://static.tildacdn.com/tila3736-6232-4634-b264-353335396562/alisa-source-1914.webp": "Ручная лепка в студии", "https://static.tildacdn.com/tila6466-6539-4332-a336-366637663137/alisa-source-1864.webp": "Творческое занятие за общим столом", "https://static.tildacdn.com/tila6535-6333-4963-a138-353632353130/keramika-resin-12.webp": "Морская волна из эпоксидной смолы", "https://static.tildacdn.com/tila3562-3631-4264-a262-396531666438/alisa-course-source-.webp": "Три свечи в гипсовых ракушках", "https://static.tildacdn.com/tila3834-3337-4035-a266-343738393331/keramika-gips-1.webp": "Ботанический барельеф из гипса", "https://static.tildacdn.com/tila6366-3465-4561-b532-316166323965/keramika-winter-clay.webp": "Керамический подсвечник-ёлка", "https://static.tildacdn.com/tila6666-3035-4466-a566-653431363836/alisa-source-70.webp": "Баночка-жёлудь с фактурной крышкой", "https://static.tildacdn.com/tila3637-6538-4163-b532-336265396534/alisa-source-1475.webp": "Пара лепит за столом", "https://static.tildacdn.com/tila3334-3536-4863-a431-323062363435/alisa-source-25.webp": "Расписная керамическая тарелка", "https://static.tildacdn.com/tila3861-3238-4963-b036-636330333065/alisa-source-1023.webp": "Совместное занятие в мастерской", "https://static.tildacdn.com/tila3261-6266-4961-b263-363566313561/alisa-source-560.webp": "Взрослые и дети лепят за одним столом", "https://static.tildacdn.com/tila6330-6461-4634-b639-383637376364/alisa-source-17.webp": "Фигурка из глины для детской лепки", "https://static.tildacdn.com/tila3530-6362-4961-b763-363932623638/alisa-source-2170.webp": "Гости за гончарными кругами", "https://static.tildacdn.com/tila3137-3064-4164-a437-383930656230/keramika-thematic-25.webp": "Керамическая чашка с лимонами", "https://static.tildacdn.com/tila3537-3133-4531-b664-353733313630/keramika-winter-clay.webp": "Ёлочные игрушки из керамики", "https://static.tildacdn.com/tila6132-6163-4663-a632-313964373361/alisa-source-1645.webp": "Пара занимается творчеством при свечах", "https://static.tildacdn.com/tila3666-3830-4262-a239-643933656264/alisa-source-2059.webp": "Группа гостей за рабочим столом в мастерской"})[embeddedImages[image]]||name;img.loading='lazy';
    const badge=document.createElement('span');badge.className='class-tag';badge.textContent=tag;
    if(photo)figure.append(img);if(tag)figure.append(badge);
    const title=document.createElement('h3');title.textContent=name;
    const desc=document.createElement('p');desc.textContent=description;
    const bottom=document.createElement('div');bottom.className='class-card-bottom';
    const cost=document.createElement('span');cost.textContent=price;const duration=document.createElement('small');duration.textContent=detail;bottom.append(cost);if(detail && !/Подробности на странице/i.test(detail))bottom.append(duration);
    if(photo)article.append(figure);article.append(title,desc,bottom);
    if(href){article.dataset.spokiUrl=href;article.setAttribute('role','link');article.tabIndex=0;article.setAttribute('aria-label',name);}else{article.dataset.book=booking;article.setAttribute('role','button');article.tabIndex=0;}
    return article;
  }));
}
applyNativeSources(catalog, renderCards);
renderCards('self');
document.querySelectorAll('[data-audience]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('[data-audience]').forEach(other=>{other.setAttribute('aria-selected',String(other===button));other.tabIndex=other===button?0:-1;});
  cards.setAttribute('aria-labelledby',button.id);renderCards(button.dataset.audience);
}));
const tabButtons=[...document.querySelectorAll('[role=tab]')];
tabButtons.forEach(tab=>tab.tabIndex=tab.getAttribute('aria-selected')==='true'?0:-1);
tabButtons.forEach((tab,index)=>tab.addEventListener('keydown',event=>{
  if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
  event.preventDefault();const next=tabButtons[(index+(event.key==='ArrowRight'?1:-1)+tabButtons.length)%tabButtons.length];next.focus();next.click();
}));
const menuButton=document.querySelector('.menu-button');const menu=document.querySelector('.main-menu');
menuButton.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && menu.classList.contains('open')){
    menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.focus();
  }
});
menu.addEventListener('click',event=>{if(event.target.closest('a')){menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}});
document.querySelectorAll('[data-gallery]').forEach(button=>button.addEventListener('click',()=>{
  const gallery=document.querySelector('.gallery');gallery.scrollBy({left:gallery.clientWidth*.65*Number(button.dataset.gallery),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}));
const dialog=document.querySelector('#booking-dialog');const form=document.querySelector('#booking-form');const demoMessage=document.querySelector('#demo-message');let opener;
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-book]');if(!button)return;
  opener=button;form.hidden=false;demoMessage.hidden=true;form.reset();form.elements['Занятие'].value=button.dataset.book;form.elements['Количество гостей'].value=button.dataset.book.startsWith('Свидание')?'2':'1';dialog.showModal();
});
function closeDialog(){dialog.close();form.reset();opener?.focus();}
document.querySelectorAll('.dialog-close,.dialog-done').forEach(button=>button.addEventListener('click',closeDialog));
dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeDialog();}});
dialog.addEventListener('close',()=>{form.reset();opener?.focus();});
// Submission is handled once by the shared Tilda form integration.

// Scroll changes small visual details, never the visitor's scrolling or content.
(() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const inks = [...document.querySelectorAll('.classes h2 em,.dates-copy h2 em,.process h2 em,.studio-section h2 em,.gift-section h2 em')];
  const photos = document.querySelector('.date-collage');
  const process = document.querySelector('.process');
  const steps = [...document.querySelectorAll('.process .steps article')];
  const targets = [...inks, photos, process].filter(Boolean);
  const active = new Set();
  const clamp = value => Math.max(0, Math.min(1, value));
  let frame = 0, observer;
  inks.forEach(element => element.classList.add('scroll-ink'));

  function paint() {
    frame = 0;
    if (preference.matches || document.hidden) return;
    const height = innerHeight;
    // Read geometry before writing styles so every frame performs one layout pass.
    const measured = [...active].map(element => [element, element.getBoundingClientRect()]);
    const stepPositions = innerWidth <= 600 && active.has(process) ? steps.map(step => step.getBoundingClientRect().top) : null;
    measured.forEach(([element, rect]) => {
      if (element.classList.contains('scroll-ink')) {
        const fill = clamp((height * .86 - rect.top) / (height * .38));
        element.style.setProperty('--ink-fill', fill.toFixed(3));
      }
      if (element === photos) {
        const progress = clamp((height - rect.top) / (height + rect.height));
        element.style.setProperty('--photo-drift', `${((progress - .5) * 38).toFixed(1)}px`);
        element.style.setProperty('--detail-drift', `${((.5 - progress) * 24).toFixed(1)}px`);
      }
      if (element === process) {
        const progress = clamp((height * .78 - rect.top) / (height * .55));
        element.style.setProperty('--process-turn', `${(progress * 130).toFixed(1)}deg`);
        steps.forEach((step, index) => {
          const fill = stepPositions ? clamp((height * .85 - stepPositions[index]) / (height * .45)) : clamp(progress * 3 - index);
          step.style.setProperty('--step-fill', fill.toFixed(3));
          step.classList.toggle('is-process-active', fill > .15);
        });
      }
    });
  }

  function schedule() {
    if (!frame && active.size && !preference.matches && !document.hidden) frame = requestAnimationFrame(paint);
  }

  function syncMotion() {
    observer?.disconnect(); active.clear();
    cancelAnimationFrame(frame); frame = 0;
    const enabled = !preference.matches && 'IntersectionObserver' in window;
    document.documentElement.classList.toggle('v1-scroll-motion', enabled);
    if (!enabled) {
      steps.forEach(step => {
        step.style.setProperty('--step-fill', '1');
        step.classList.remove('is-process-active');
      });
      return;
    }
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) active.add(entry.target);
        else active.delete(entry.target);
      });
      schedule();
    }, { rootMargin: '100px 0px' });
    targets.forEach(element => observer.observe(element));
  }

  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(frame); frame = 0; }
    else schedule();
  });
  preference.addEventListener('change', syncMotion);
  syncMotion();
})();

}
// Original: v1-sculpt.js
{
/* A small, dependency-free pottery lathe. The profile is real geometry, not a video. */
(() => {
  const canvas = document.querySelector('#clay-canvas');
  if (!canvas) return;
  const station = canvas.closest('.clay-station');
  const feedback = document.querySelector('#clay-feedback');
  const sliders = [...document.querySelectorAll('[data-clay-level]')];
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const ctx = canvas.getContext('2d');
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const rows = 42;
  const coarsePointer = matchMedia('(pointer: coarse)').matches;
  const sides = coarsePointer ? 48 : 64;
  const frameInterval = coarsePointer ? 40 : 30;
  const height = 260;
  const pitch = .19;
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const shapes = {
    vase: [[0,64],[.08,70],[.25,91],[.45,99],[.62,90],[.78,59],[.91,45],[1,52]],
    round: [[0,62],[.12,88],[.32,111],[.48,115],[.65,103],[.8,68],[.9,42],[1,44]],
    wave: [[0,68],[.12,66],[.28,87],[.43,72],[.58,103],[.72,70],[.85,56],[1,78]],
  };
  const glazes = {
    raw: { rgb:[183,127,87], name:'Тёплая глина', shine:.14 },
    cream: { rgb:[220,210,181], name:'Молочная глазурь', shine:.26 },
    sage: { rgb:[121,141,99], name:'Шалфейная глазурь', shine:.3 },
  };
  let selectedShape = 'vase', selectedColor = 'raw';
  let profile = [], angle = .5, geometryDirty = false, repaint = 0, guideTimer = 0;
  let playing = !motionQuery.matches, visible = false, raf = 0, previousTime = 0;
  let width = 400, viewHeight = 440, scale = 1, originX = 200, originY = 345;
  let pointer = null, selectedLevel = .55, guideUntil = 0, changed = false;

  const vaseRenderer = ctx ? createVaseRenderer() : null;

  function radiusAt(t) {
    const position = clamp(t,0,1) * rows;
    const lower = Math.floor(position), upper = Math.min(rows,lower + 1);
    return profile[lower] + (profile[upper] - profile[lower]) * (position - lower);
  }
  function preset(name) {
    selectedShape = name;
    const points = shapes[name];
    profile = Array.from({length:rows+1}, (_, row) => {
      const t = row/rows;
      let segment = 0;
      while(segment < points.length-2 && points[segment+1][0] < t) segment++;
      const [a,ra] = points[segment], [b,rb] = points[segment+1];
      const blend = (1-Math.cos(Math.PI * (t-a)/(b-a))) / 2;
      return ra + (rb-ra)*blend;
    });
    document.querySelectorAll('[data-clay-shape]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.clayShape===name)));
    syncSliders(); rebuild(); draw();
  }
  function syncSliders() {
    sliders.forEach(input => { input.value = String(Math.round(radiusAt(Number(input.dataset.clayLevel)))); });
  }
  function setShape(t, delta, spread = .115) {
    profile = profile.map((radius,row) => {
      const influence = Math.exp(-Math.pow((row/rows - t)/spread,2)/2);
      return clamp(radius + delta*influence, 27, 126);
    });
    // Keep the base stable, then gently smooth sharp pointer changes.
    profile[0] = clamp(profile[0],38,107);
    const copy = [...profile];
    for (let row=1;row<rows;row++) profile[row] = copy[row]*.8 + (copy[row-1]+copy[row+1])*.1;
    changed = true; station.classList.add('sculpted');
    document.querySelectorAll('[data-clay-shape]').forEach(button => button.setAttribute('aria-pressed','false'));
    syncSliders(); geometryDirty = true; requestDraw();
  }
  function requestDraw() {
    if(playing && visible && !document.hidden && ctx)return;
    if(!repaint)repaint=requestAnimationFrame(()=>{repaint=0;draw();});
  }
  function showGuide(duration) {
    guideUntil=performance.now()+duration;
    clearTimeout(guideTimer);
    guideTimer=setTimeout(()=>{guideUntil=0;requestDraw();},duration);
  }
  // Catmull-Rom interpolation keeps the silhouette and its derivative continuous.
  function smoothRadius(t) {
    const q=clamp(t,0,1)*rows, i=Math.floor(q), f=q-i;
    const p0=profile[Math.max(0,i-1)],p1=profile[Math.min(rows,i)];
    const p2=profile[Math.min(rows,i+1)],p3=profile[Math.min(rows,i+2)];
    return clamp(.5*((2*p1)+(-p0+p2)*f+(2*p0-5*p1+4*p2-p3)*f*f+(-p0+3*p1-3*p2+p3)*f*f*f),26,127);
  }
  function rebuild() {
    geometryDirty=false;
    if(vaseRenderer)vaseRenderer.update();
  }
  function project(x,y,z) { return [originX+x*scale,originY+(-y*cp+z*sp)*scale,y*sp+z*cp]; }
  function color(light, shine=0) {
    const {rgb}=glazes[selectedColor];
    return `rgb(${rgb.map(channel => Math.round(clamp(channel*light+shine,0,255))).join(',')})`;
  }
  // WebGL interpolates vertex normals per pixel. No flat quad fills or CPU painter sorting.
  function createVaseRenderer() {
    const surface=document.createElement('canvas');
    const gl=surface.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,powerPreference:'low-power',preserveDrawingBuffer:false});
    if(!gl)return null;
    const vertexSource=`
      attribute vec3 aPosition; attribute vec3 aNormal; attribute float aMaterial;
      uniform vec2 uSize; uniform vec2 uOrigin; uniform float uScale; uniform float uAngle;
      varying vec3 vNormal; varying vec3 vModel; varying float vMaterial;
      void main(){
        float c=cos(uAngle),s=sin(uAngle);
        vec3 p=vec3(aPosition.x*c+aPosition.z*s,aPosition.y,-aPosition.x*s+aPosition.z*c);
        vNormal=vec3(aNormal.x*c+aNormal.z*s,aNormal.y,-aNormal.x*s+aNormal.z*c);
        vModel=aPosition;vMaterial=aMaterial;
        vec2 pixel=uOrigin+vec2(p.x,-p.y*0.982004+p.z*0.188859)*uScale;
        float depth=p.y*0.188859+p.z*0.982004;
        gl_Position=vec4(pixel.x/uSize.x*2.0-1.0,1.0-pixel.y/uSize.y*2.0,-depth/600.0,1.0);
      }`;
    const fragmentSource=`
      precision mediump float;
      uniform vec3 uColor; uniform float uShine;
      varying vec3 vNormal; varying vec3 vModel; varying float vMaterial;
      float grain(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*437.5854);}
      void main(){
        vec3 n=normalize(vNormal);
        float rings=sin(vModel.y*2.3+sin(vModel.x*.035)*.5);
        n=normalize(n+vec3(0.0,rings*.016,0.0));
        vec3 light=normalize(vec3(-.65,.85,.85)),view=normalize(vec3(0.0,.188859,.982004));
        float key=max(dot(n,light),0.0),fill=max(dot(n,normalize(vec3(.7,.3,-.4))),0.0);
        float spec=pow(max(dot(n,normalize(light+view)),0.0),36.0)*uShine;
        float edge=pow(1.0-max(dot(n,view),0.0),3.0)*.055;
        float texture=(grain(vModel*3.7)-.5)*.026+rings*.006;
        float occlusion=mix(.88,1.0,smoothstep(0.0,48.0,vModel.y));
        vec3 lit=uColor*(.48+key*.58+fill*.12+texture)*occlusion+vec3(spec*.65+edge);
        if(vMaterial>.5 && vMaterial<1.5)lit*=.55;
        if(vMaterial>1.5)lit*=1.06;
        gl_FragColor=vec4(lit,1.0);
      }`;
    function shader(type,source){
      const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){gl.deleteShader(shader);return null;}return shader;
    }
    const vs=shader(gl.VERTEX_SHADER,vertexSource),fs=shader(gl.FRAGMENT_SHADER,fragmentSource);
    if(!vs||!fs)return null;
    const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
    gl.deleteShader(vs);gl.deleteShader(fs);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
    const vertexBuffer=gl.createBuffer(),indexBuffer=gl.createBuffer();let count=0,lost=false;
    const attributes=['aPosition','aNormal','aMaterial'].map(name=>gl.getAttribLocation(program,name));
    const uniform=Object.fromEntries(['uSize','uOrigin','uScale','uAngle','uColor','uShine'].map(name=>[name,gl.getUniformLocation(program,name)]));
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
    surface.addEventListener('webglcontextlost',event=>{event.preventDefault();lost=true;requestDraw();});
    // The visible canvas keeps a complete smooth 2D fallback if the context disappears.
    function update(){
      if(lost)return;
      const vertices=[],indices=[],segments=96;
      function point(x,y,z,nx,ny,nz,material){vertices.push(x,y,z,nx,ny,nz,material);return vertices.length/7-1;}
      function quad(a,b,c,d){indices.push(a,b,c,a,c,d);}
      for(let row=0;row<=segments;row++){
        const t=row/segments,r=smoothRadius(t),delta=.002;
        const slope=(smoothRadius(Math.min(1,t+delta))-smoothRadius(Math.max(0,t-delta)))/(height*(Math.min(1,t+delta)-Math.max(0,t-delta)));
        for(let side=0;side<=sides;side++){
          const theta=side/sides*Math.PI*2,c=Math.cos(theta),s=Math.sin(theta);
          const irregular=1+.004*Math.sin(theta*3+t*2)+.002*Math.cos(theta*7-t*5);
          point(c*r*irregular,t*height,s*r*irregular,c,-slope,s,0);
        }
      }
      for(let row=0;row<segments;row++)for(let side=0;side<sides;side++){
        const a=row*(sides+1)+side;quad(a,a+1,a+sides+2,a+sides+1);
      }
      const rim=smoothRadius(1),inner=Math.max(16,rim-5.5),rimStart=vertices.length/7;
      for(let row=0;row<2;row++)for(let side=0;side<=sides;side++){
        const theta=side/sides*Math.PI*2,r=row?inner:rim;
        point(Math.cos(theta)*r,height,Math.sin(theta)*r,0,1,0,2);
      }
      for(let side=0;side<sides;side++){const a=rimStart+side;quad(a,a+1,a+sides+2,a+sides+1);}
      const innerStart=vertices.length/7,depth=38,innerRows=8;
      for(let row=0;row<=innerRows;row++)for(let side=0;side<=sides;side++){
        const t=row/innerRows,theta=side/sides*Math.PI*2,r=inner*(1-.13*t);
        point(Math.cos(theta)*r,height-depth*t,Math.sin(theta)*r,-Math.cos(theta),-.15,-Math.sin(theta),1);
      }
      for(let row=0;row<innerRows;row++)for(let side=0;side<sides;side++){
        const a=innerStart+row*(sides+1)+side;quad(a,a+1,a+sides+2,a+sides+1);
      }
      const floor=point(0,height-depth,0,0,1,0,1),last=innerStart+innerRows*(sides+1);
      for(let side=0;side<sides;side++)indices.push(floor,last+side,last+side+1);
      gl.bindBuffer(gl.ARRAY_BUFFER,vertexBuffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.DYNAMIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indexBuffer);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
      count=indices.length;
    }
    function render(){
      if(lost||gl.isContextLost())return false;
      if(surface.width!==canvas.width||surface.height!==canvas.height){surface.width=canvas.width;surface.height=canvas.height;}
      gl.viewport(0,0,surface.width,surface.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER,vertexBuffer);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indexBuffer);
      attributes.forEach((attribute,index)=>{gl.enableVertexAttribArray(attribute);gl.vertexAttribPointer(attribute,index===2?1:3,gl.FLOAT,false,28,index===0?0:index===1?12:24);});
      gl.uniform2f(uniform.uSize,width,viewHeight);gl.uniform2f(uniform.uOrigin,originX,originY);gl.uniform1f(uniform.uScale,scale);gl.uniform1f(uniform.uAngle,angle);
      gl.uniform3f(uniform.uColor,...glazes[selectedColor].rgb.map(channel=>channel/255));gl.uniform1f(uniform.uShine,glazes[selectedColor].shine);
      gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);ctx.drawImage(surface,0,0,width,viewHeight);return true;
    }
    return {update,render};
  }
  function drawSmoothFallback(){
    // A continuous silhouette clipped to a soft gradient avoids a faceted fallback.
    const outline=new Path2D(),samples=120;
    for(let row=0;row<=samples;row++){
      const t=row/samples,r=smoothRadius(t),p=project(-r,t*height,0);
      if(!row)outline.moveTo(p[0],p[1]);else outline.lineTo(p[0],p[1]);
    }
    for(let row=samples;row>=0;row--){const t=row/samples,p=project(smoothRadius(t),t*height,0);outline.lineTo(p[0],p[1]);}
    outline.closePath();ctx.save();ctx.clip(outline);
    const shading=ctx.createLinearGradient(originX-130*scale,0,originX+130*scale,0);
    [[0,.56],[.24,.98],[.43,1.12],[.63,.99],[.83,.72],[1,.48]].forEach(([stop,value])=>shading.addColorStop(stop,color(value)));
    ctx.fillStyle=shading;ctx.fillRect(0,0,width,viewHeight);
    for(let row=1;row<90;row++){
      const t=row/90,r=smoothRadius(t),p=project(0,t*height,0);
      ctx.strokeStyle=row%2?'#ffffff09':'#432a180a';ctx.lineWidth=.65;
      ctx.beginPath();ctx.ellipse(originX,p[1],r*scale,r*sp*scale,0,0,Math.PI);ctx.stroke();
    }
    // Flecks travel around the smooth body as the wheel rotates.
    ctx.fillStyle='#402a1b24';
    for(let n=0;n<70;n++){
      const t=.05+((n*.6180339)%1)*.9,theta=n*2.39996-angle;
      if(Math.sin(theta)<.25)continue;
      const r=smoothRadius(t),p=project(Math.cos(theta)*r,t*height,Math.sin(theta)*r);
      ctx.beginPath();ctx.ellipse(p[0],p[1],.55*scale,.5*scale,0,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
    const rim=smoothRadius(1),top=project(0,height,0);
    ctx.beginPath();ctx.ellipse(originX,top[1],rim*scale,rim*sp*scale,0,0,Math.PI*2);ctx.fillStyle=color(.46);ctx.fill();
    ctx.strokeStyle=color(1.09);ctx.lineWidth=5.5*scale;ctx.stroke();
  }
  function draw() {
    if(!ctx){
      const silhouette=document.querySelector('.clay-render-fallback svg path');
      if(silhouette && profile.length){
        const left=profile.map((r,row)=>`${110-r*.79},${280-row/rows*260}`).reverse();
        const right=profile.map((r,row)=>`${110+r*.79},${280-row/rows*260}`);
        silhouette.setAttribute('d',`M${left.join('L')}L${right.join('L')}Z`);
        silhouette.setAttribute('fill',`rgb(${glazes[selectedColor].rgb.join(',')})`);
      }
      return;
    }
    if(geometryDirty)rebuild();
    ctx.clearRect(0,0,width,viewHeight);
    const floorY=originY+15*scale;
    const shadow=ctx.createRadialGradient(originX,floorY,15*scale,originX,floorY,150*scale);
    shadow.addColorStop(0,'#5d452e32');shadow.addColorStop(.6,'#6b51351a');shadow.addColorStop(1,'#6b513500');
    ctx.save();ctx.translate(0,floorY);ctx.scale(1,.24);ctx.translate(0,-floorY);ctx.fillStyle=shadow;ctx.beginPath();ctx.arc(originX,floorY,150*scale,0,Math.PI*2);ctx.fill();ctx.restore();
    // Wheel and rotating throwing marks anchor the clay to a physical surface.
    ctx.fillStyle='#b9baa8';ctx.beginPath();ctx.ellipse(originX,originY+10*scale,133*scale,28*scale,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#d7d7c5';ctx.beginPath();ctx.ellipse(originX,originY+4*scale,133*scale,27*scale,0,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#b5b79e';ctx.lineWidth=.8;
    [101,115,126].forEach(radius=>{ctx.beginPath();ctx.ellipse(originX,originY+3*scale,radius*scale,radius*.19*scale,0,0,Math.PI*2);ctx.stroke();});
    for(let n=0;n<8;n++){
      const theta=angle+n*Math.PI/4;const a=project(Math.cos(theta)*115,-4,Math.sin(theta)*115);const b=project(Math.cos(theta)*125,-4,Math.sin(theta)*125);
      ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
    }
    if(!vaseRenderer || !vaseRenderer.render())drawSmoothFallback();
    if(pointer || performance.now()<guideUntil){
      const radius=radiusAt(selectedLevel), y=selectedLevel*height;
      const left=project(-radius,y,0),right=project(radius,y,0);
      ctx.save();ctx.strokeStyle='#fef9e4b3';ctx.lineWidth=1.5;ctx.setLineDash([4,4]);ctx.beginPath();ctx.ellipse(originX,(left[1]+right[1])/2,radius*scale,radius*sp*scale,0,0,Math.PI);ctx.stroke();ctx.setLineDash([]);
      [left,right].forEach(p=>{ctx.beginPath();ctx.arc(p[0],p[1],5,0,Math.PI*2);ctx.fillStyle='#fff9e8';ctx.fill();ctx.strokeStyle='#a97045';ctx.stroke();});
      ctx.restore();
    }
  }
  function frame(time) {
    raf=0;
    if(!visible || document.hidden || !playing || !ctx)return;
    if(!previousTime)previousTime=time;
    const delta=Math.min((time-previousTime)/1000,.06);
    if(time-previousTime>=frameInterval){angle+=delta*.48;previousTime=time;draw();}
    raf=requestAnimationFrame(frame);
  }
  function animate() {
    cancelAnimationFrame(raf);raf=0;previousTime=0;
    if(visible && !document.hidden && playing && ctx)raf=requestAnimationFrame(frame);
    else draw();
  }
  function resize() {
    const box=canvas.getBoundingClientRect();width=box.width;viewHeight=box.height;
    if(!width || !viewHeight)return;
    const dpr=Math.min(window.devicePixelRatio || 1,2);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(viewHeight*dpr);
    if(ctx)ctx.setTransform(dpr,0,0,dpr,0,0);
    scale=Math.min(width/420,viewHeight/440)*1.12;
    originX=width*.5;originY=viewHeight*.84;
    draw();
  }
  function point(event) {
    const box=canvas.getBoundingClientRect();return {x:event.clientX-box.left,y:event.clientY-box.top};
  }
  canvas.addEventListener('pointerdown',event=>{
    if(pointer || event.isPrimary===false || event.button!==0 || !ctx)return;
    const p=point(event), level=clamp((originY-p.y)/(height*scale*cp),0,1);
    if(p.y<originY-height*scale*cp-20 || p.y>originY+20 || Math.abs(p.x-originX)>radiusAt(level)*scale+35)return;
    event.preventDefault();canvas.dataset.focusMode="pointer";canvas.focus({preventScroll:true});canvas.setPointerCapture(event.pointerId);
    selectedLevel=level;pointer={id:event.pointerId,x:p.x,side:p.x<originX?-1:1};
    station.classList.add('sculpted');draw();
  });
  canvas.addEventListener('pointermove',event=>{
    if(!pointer || event.pointerId!==pointer.id)return;
    event.preventDefault();const p=point(event);
    const delta=(p.x-pointer.x)*pointer.side/scale;
    selectedLevel=clamp((originY-p.y)/(height*scale*cp),0,1);
    pointer.x=p.x;setShape(selectedLevel,clamp(delta,-14,14));
  });
  function finishPointer(event) {
    if(!pointer || event.pointerId!==pointer.id)return;
    if(canvas.hasPointerCapture(event.pointerId))canvas.releasePointerCapture(event.pointerId);
    pointer=null;showGuide(800);
    if(changed)feedback.textContent='Вот теперь это ваша форма. В студии попробуем с настоящей глиной.';
    draw();
  }
  canvas.addEventListener('pointerup',finishPointer);canvas.addEventListener('pointercancel',finishPointer);
  canvas.addEventListener('lostpointercapture',()=>{pointer=null;draw();});
  canvas.addEventListener('keydown',event=>{
    canvas.dataset.focusMode='keyboard';
    if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();showGuide(1800);
    if(event.key==='ArrowUp')selectedLevel=clamp(selectedLevel+.06,.03,.98);
    else if(event.key==='ArrowDown')selectedLevel=clamp(selectedLevel-.06,.03,.98);
    else setShape(selectedLevel,event.key==='ArrowRight'?5:-5);
    draw();
  });
  document.querySelectorAll('[data-clay-shape]').forEach(button=>button.addEventListener('click',()=>{
    changed=false;station.classList.remove('sculpted');preset(button.dataset.clayShape);feedback.textContent='Начните с этой формы. Дальше всё в ваших руках.';
  }));
  document.querySelectorAll('[data-clay-color]').forEach(button=>button.addEventListener('click',()=>{
    selectedColor=button.dataset.clayColor;
    document.querySelectorAll('[data-clay-color]').forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
    document.querySelector('.clay-color-name').textContent=glazes[selectedColor].name;
    draw();feedback.textContent=glazes[selectedColor].name+'. Посмотрите, как меняется характер вашей вазы.';
  }));
  sliders.forEach(input=>input.addEventListener('input',()=>{
    selectedLevel=Number(input.dataset.clayLevel);showGuide(1500);
    setShape(selectedLevel,Number(input.value)-radiusAt(selectedLevel),.14);
  }));
  document.querySelector('#clay-reset').addEventListener('click',()=>{
    changed=false;station.classList.remove('sculpted');preset(selectedShape);feedback.textContent='Свежий кусочек глины. Попробуем ещё раз?';
  });
  motionQuery.addEventListener('change',()=>{playing=!motionQuery.matches;animate();});
  document.addEventListener('visibilitychange',animate);
  document.addEventListener('keydown',event=>{if(event.key==='Tab')canvas.dataset.focusMode='keyboard';});
  canvas.addEventListener('blur',()=>{delete canvas.dataset.focusMode;});
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;animate();},{threshold:0,rootMargin:'40px'}).observe(canvas);
  preset('vase');resize();
  if(!ctx){canvas.hidden=true;document.querySelector('.clay-render-fallback').hidden=false;}
})();

}
// Original: enhancements.js
{
(() => {
  'use strict';
  const concept = '1';
  document.documentElement.dataset.concept = concept;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const arrowSVG = '<svg class="motion-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg>';
  const magnets = new Set();
  let dirty=true;
  const reveals = new WeakSet();
  const observer = new IntersectionObserver(entries => entries.forEach(({target,isIntersecting}) => {
    if (isIntersecting) { target.classList.remove('motion-pending'); target.classList.add('motion-visible'); observer.unobserve(target); }
  }), {threshold:0.07,rootMargin:'0px 0px 20px 0px'});
  const primarySelector = '.header-book,.header-cta,.button[data-book],.button[type="submit"],.hero-actions .button,.intent-book,[data-primary]';
  const magneticSelector = '[data-port-no-magnets]';
  function enhance(root) {
    const nodes = root.nodeType === 1 ? [root,...root.querySelectorAll('a,button')] : [...document.querySelectorAll('a,button')];
    nodes.forEach(el => {
      if (!el.matches?.('a,button')) return;
      if (el.closest('.t-map-lazyload,.spoki-cookie-notice')) return;
      if (el.matches(primarySelector)) el.dataset.primary = '';
      if (el.matches('[role="tab"]')) return;
      if (el.matches(magneticSelector) && !el.closest('dialog')) { if(!magnets.has(el)) dirty=true; magnets.add(el); el.classList.add('motion-magnet'); }
      if (el.classList.contains('arrow-only')) return;
      const onlyArrow = el.textContent.trim() === '↗' && !el.querySelector('svg');
      if (onlyArrow) { el.classList.add('arrow-only','action-disc','motion-action'); el.innerHTML = arrowSVG; return; }
      let found = false;
      el.querySelectorAll('span,b,i').forEach(icon => {
        if (icon.textContent.trim() === '↗' && !icon.querySelector('svg') && !icon.closest('.action-disc')) {
          icon.classList.add('action-disc'); icon.setAttribute('aria-hidden','true'); icon.innerHTML = arrowSVG; found = true;
        }
      });
      if (!found && el.matches('[data-primary],.choice-tabs button') && !el.querySelector('.action-disc')) {
        const decorative = el.querySelector(':scope > span:last-child');
        if (decorative && ['♡','✳'].includes(decorative.textContent.trim())) { decorative.classList.add('action-disc'); decorative.setAttribute('aria-hidden','true'); decorative.innerHTML = arrowSVG; }
        else { const disc = document.createElement('span'); disc.className = 'action-disc'; disc.setAttribute('aria-hidden','true'); disc.innerHTML = arrowSVG; el.append(disc); }
      }
      if (el.querySelector('.action-disc')) el.classList.add('motion-action');
    });
    document.querySelectorAll('.section-heading,.section-heading+div,.steps article,.process-grid article,.format-card,.class-card,.occasion,.occasion-card,.gift-card,.direction').forEach(el => {
      if (!reveals.has(el)) { reveals.add(el); el.classList.add('motion-enter'); if (!reduced.matches && el.getBoundingClientRect().top > innerHeight) el.classList.add('motion-pending'); observer.observe(el); }
    });
    document.querySelectorAll('.class-image,.card-image,.format-image,.gallery-photo,.hero-photo').forEach(el=>el.classList.add('motion-depth'));
  }
  enhance(document);
  let mutationQueued = false;
  new MutationObserver(records => {
    if (!records.some(r=>!r.target.closest?.('.t-map-lazyload') && [...r.addedNodes].some(n=>n.nodeType===1 && !n.classList?.contains('action-disc') && n.tagName!=='svg' && n.tagName!=='path'))) return;
    if (!mutationQueued) { mutationQueued = true; queueMicrotask(()=>{ mutationQueued=false; enhance(document); }); }
  }).observe(document.body,{childList:true,subtree:true});
  let frame=0, pointer={x:-9999,y:-9999}, active=false, geometry=[];
  function measure(){ geometry=[...magnets].filter(el=>el.isConnected).map(el=>{
    const rect=el.getBoundingClientRect(); const x=parseFloat(el.style.getPropertyValue('--magnet-x'))||0,y=parseFloat(el.style.getPropertyValue('--magnet-y'))||0;
    return {el,rect:{left:rect.left-x,top:rect.top-y,width:rect.width,height:rect.height},x,y};
  }).filter(o=>o.rect.top<innerHeight+100&&o.rect.top+o.rect.height>-100); dirty=false; }
  function tick(){
    frame=0;
    if (!fine.matches || reduced.matches) return reset();
    if(dirty)measure();
    let moving=false;
    geometry.forEach(o=>{
      const {left,top,width,height}=o.rect; const dx=pointer.x-(left+width/2),dy=pointer.y-(top+height/2);
      const edgeX=Math.max(0,Math.abs(dx)-width/2),edgeY=Math.max(0,Math.abs(dy)-height/2),distance=Math.hypot(edgeX,edgeY);
      const near=active&&distance<75&&!o.el.matches(':disabled');
      const strength=near?1-distance/75:0;
      const cap=width>400?4:8;
      const tx=near?Math.max(-cap,Math.min(cap,dx*.08))*strength:0,ty=near?Math.max(-cap,Math.min(cap,dy*.1))*strength:0;
      o.x+=(tx-o.x)*.18; o.y+=(ty-o.y)*.18;
      if(Math.abs(tx-o.x)+Math.abs(ty-o.y)>.035)moving=true;
      o.el.style.setProperty('--magnet-x',o.x.toFixed(2)+'px');o.el.style.setProperty('--magnet-y',o.y.toFixed(2)+'px');
    });
    if(moving)frame=requestAnimationFrame(tick);
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(tick);}
  function reset(){cancelAnimationFrame(frame);frame=0;magnets.forEach(el=>{el.style.removeProperty('--magnet-x');el.style.removeProperty('--magnet-y');});geometry=[];dirty=true;}
  addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!fine.matches||reduced.matches)return;pointer={x:e.clientX,y:e.clientY};active=true;schedule();},{passive:true});
  document.addEventListener('pointerleave',()=>{active=false;schedule();});
  addEventListener('scroll',()=>{dirty=true;active=false;schedule();},{passive:true});
  addEventListener('resize',()=>{dirty=true;});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
  reduced.addEventListener('change',()=>{reset();if(reduced.matches)document.querySelectorAll('.motion-pending').forEach(el=>el.classList.remove('motion-pending'));});
  fine.addEventListener('change',reset);
})();

// Small, independent scenes share one pointer clock. No idle animation loop.
(() => {
  'use strict';
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const scenes = [...document.querySelectorAll('[data-pointer-scene]')].map(el => ({el,x:0,y:0,tx:0,ty:0,active:false,rect:null}));
  const moving = new Set();
  let frame = 0;
  const enabled = () => fine.matches && !reduced.matches && !document.hidden;
  const bound = n => Math.max(-1,Math.min(1,n));
  function paint() {
    frame = 0;
    if (!enabled()) return reset();
    moving.forEach(scene => {
      scene.x += (scene.tx-scene.x)*.16;
      scene.y += (scene.ty-scene.y)*.16;
      const settled = Math.abs(scene.tx-scene.x)+Math.abs(scene.ty-scene.y)<.001;
      if (settled) { scene.x=scene.tx;scene.y=scene.ty;moving.delete(scene); }
      scene.el.style.setProperty('--pointer-x',scene.x.toFixed(4));
      scene.el.style.setProperty('--pointer-y',scene.y.toFixed(4));
    });
    if (moving.size) frame=requestAnimationFrame(paint);
  }
  function queue(scene) { moving.add(scene); if(!frame)frame=requestAnimationFrame(paint); }
  function release(scene) {
    scene.active=false;scene.tx=0;scene.ty=0;scene.rect=null;
    scene.el.style.setProperty('--pointer-active','0');
    if(enabled())queue(scene);
  }
  function reset() {
    cancelAnimationFrame(frame);frame=0;moving.clear();
    scenes.forEach(scene=>{scene.x=scene.y=scene.tx=scene.ty=0;scene.active=false;scene.rect=null;['--pointer-x','--pointer-y','--pointer-active'].forEach(name=>scene.el.style.removeProperty(name));});
  }
  scenes.forEach(scene=>{
    scene.el.addEventListener('pointermove',event=>{
      if(!enabled()||event.pointerType==='touch')return;
      if(!scene.rect)scene.rect=scene.el.getBoundingClientRect();
      const {left,top,width,height}=scene.rect;
      scene.tx=bound((event.clientX-left)/Math.max(width,1)*2-1);
      scene.ty=bound((event.clientY-top)/Math.max(height,1)*2-1);
      scene.active=true;scene.el.style.setProperty('--pointer-active','1');queue(scene);
    },{passive:true});
    scene.el.addEventListener('pointerleave',()=>release(scene));
    scene.el.addEventListener('pointercancel',()=>release(scene));
  });
  addEventListener('scroll',()=>scenes.forEach(scene=>{if(scene.active)release(scene);else scene.rect=null;}),{passive:true});
  addEventListener('resize',reset,{passive:true});
  document.addEventListener('visibilitychange',reset);
  fine.addEventListener('change',reset);reduced.addEventListener('change',reset);
})();

}
// The single studio vase scene is mounted by site-experience.js.
// Original: original-refresh.js
{
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const header = document.querySelector('header.header,header.site-header');
  if (header) {
    const sizeHeader = () => document.documentElement.style.setProperty('--studio-header-height', `${Math.ceil(header.getBoundingClientRect().height)}px`);
    new ResizeObserver(sizeHeader).observe(header); sizeHeader();
    const link = header.querySelector('.header-contact');
    if (link) {
      link.addEventListener('click', () => {
        header.querySelector('.main-menu,.main-nav')?.classList.remove('open','is-open');
        header.querySelector('.menu-button,.menu-toggle')?.setAttribute('aria-expanded','false');
      });
    }
  }

  const paths = {
    arrow:'M4 12h15M13 5l7 7-7 7', close:'m6 6 12 12M18 6 6 18',
    menu:'M4 6h16M4 12h16M4 18h16', rotate:'M20 7V3l-4 4a8 8 0 1 0 3 9M16 7h4',
    copy:'M9 8h11v12H9zM15 8V4H4v11h5', waves:'M3 6q3-4 6 0t6 0t6 0M3 12q3-4 6 0t6 0t6 0M3 18q3-4 6 0t6 0t6 0',
    grid:'M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18',
    dots:'M5 5h.01M12 4h.01M19 7h.01M7 13h.01M16 14h.01M4 20h.01M13 21h.01M21 20h.01',
    stamp:'M7 14h10l3 6H4zM9 14V9a4 4 0 1 1 6 0v5',
    plus:'M5 12h14M12 5v14', minus:'M5 12h14', heart:'M12 20C3 14 1 9 5 5c3-2 6 0 7 2 2-3 5-4 8-1 4 5-1 10-8 14Z'
  };
  const glyphs = {'↗':'arrow','↑':'arrow','↓':'arrow','→':'arrow','←':'arrow','↖':'arrow','×':'close','☰':'menu','↻':'rotate','⧉':'copy','≋':'waves','▦':'grid','⁙':'dots','✳':'stamp','♡':'heart'};
  function icon(type) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24'); svg.setAttribute('aria-hidden','true'); svg.setAttribute('focusable','false');
    svg.setAttribute('class',`ui-icon${type==='arrow'?' ui-arrow':''}`);
    const path = document.createElementNS(svg.namespaceURI,'path'); path.setAttribute('d',paths[type]);
    if(type==='dots')path.setAttribute('stroke-width','3');svg.append(path);return svg;
  }
  function convertIcons(root) {
    const walk = document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const texts=[]; while(walk.nextNode())texts.push(walk.currentNode);
    for(const text of texts) {
      if(!text.parentElement?.closest('a,button') || text.parentElement.closest('svg,script,style,select'))continue;
      const value=text.textContent;
      if(!/[↗↑↓→←↖×☰↻⧉≋▦⁙✳♡]/u.test(value))continue;
      const fragment=document.createDocumentFragment();let buffer='';
      for(const char of value){if(glyphs[char]){if(buffer){fragment.append(document.createTextNode(buffer));buffer='';}fragment.append(icon(glyphs[char]));}else buffer+=char;}
      if(buffer)fragment.append(document.createTextNode(buffer));text.replaceWith(fragment);
    }
    root.querySelectorAll?.('.catalog-toggle>span').forEach(span=>{if(['+','−'].includes(span.textContent.trim()))span.replaceChildren(icon(span.textContent.trim()==='+'?'plus':'minus'));});
  }
  convertIcons(document.body);
  let iconQueued=false;
  new MutationObserver(records=>{
    if(!records.some(r=>[...r.addedNodes].some(n=>n.nodeType===Node.TEXT_NODE || (n.nodeType===Node.ELEMENT_NODE && n.namespaceURI!=='http://www.w3.org/2000/svg'))))return;
    if(!iconQueued){iconQueued=true;queueMicrotask(()=>{iconQueued=false;convertIcons(document.body);});}
  }).observe(document.body,{subtree:true,childList:true});

  document.querySelectorAll('select').forEach((select,index) => {
    if(select.multiple || select.hidden)return;
    const labels=[...select.labels||[]];
    const labelText=labels.map(label=>{const clone=label.cloneNode(true);clone.querySelectorAll('select,input,button').forEach(x=>x.remove());return clone.textContent.trim();}).join(' ') || select.getAttribute('aria-label') || 'Выберите вариант';
    const wrapper=document.createElement('div');wrapper.className='studio-select';select.before(wrapper);wrapper.append(select);
    select.classList.add('studio-select-native');select.tabIndex=-1;select.setAttribute('aria-hidden','true');
    const trigger=document.createElement('button');trigger.type='button';trigger.className='studio-select-trigger';trigger.setAttribute('role','combobox');trigger.setAttribute('aria-haspopup','listbox');trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-label',labelText);
    const text=document.createElement('span');trigger.append(text);
    const chevron=icon('arrow');chevron.classList.remove('ui-arrow');chevron.querySelector('path').setAttribute('d','m5 9 7 7 7-7');trigger.append(chevron);wrapper.append(trigger);
    const list=document.createElement('div');list.className='studio-select-menu';list.setAttribute('role','listbox');list.setAttribute('aria-label',labelText);list.id=`studio-select-options-${index}`;list.hidden=true;trigger.setAttribute('aria-controls',list.id);
    const dialog=select.closest('dialog');(dialog||document.body).append(list);
    let options=[],active=0;
    const refresh=()=>{text.textContent=select.selectedOptions[0]?.textContent || 'Выберите';trigger.disabled=select.disabled;options.forEach((b,i)=>b.setAttribute('aria-selected',String(select.selectedIndex===i)));};
    const close=(focus=false)=>{list.hidden=true;trigger.setAttribute('aria-expanded','false');if(focus)trigger.focus({preventScroll:true});};
    function position(){
      const rect=trigger.getBoundingClientRect(),topLimit=dialog?12:header?.getBoundingClientRect().bottom+8||12;
      const below=innerHeight-rect.bottom-12,above=rect.top-topLimit;
      const down=below>=180 || below>=above;
      const available=Math.max(70,Math.min(300,down?below:above-6));
      list.style.width=`${Math.min(rect.width,innerWidth-24)}px`;
      list.style.left=`${Math.max(12,Math.min(rect.left,innerWidth-list.offsetWidth-12))}px`;
      list.style.maxHeight=`${available}px`;
      list.style.top=`${down?rect.bottom+5:Math.max(topLimit,rect.top-Math.min(available,list.scrollHeight)-5)}px`;
    }
    function choose(i){if(select.options[i]?.disabled)return;select.selectedIndex=i;select.dispatchEvent(new Event('input',{bubbles:true}));select.dispatchEvent(new Event('change',{bubbles:true}));trigger.removeAttribute('aria-invalid');refresh();close(true);}
    function open(){
      refresh();list.replaceChildren();options=[...select.options].map((option,i)=>{const button=document.createElement('button');button.type='button';button.className='studio-select-option';button.setAttribute('role','option');button.setAttribute('aria-selected',String(select.selectedIndex===i));button.tabIndex=-1;button.textContent=option.textContent;button.disabled=option.disabled;button.addEventListener('click',()=>choose(i));list.append(button);return button;});
      list.hidden=false;position();trigger.setAttribute('aria-expanded','true');active=Math.max(0,select.selectedIndex);options[active]?.focus({preventScroll:true});options[active]?.scrollIntoView({block:'nearest'});
    }
    trigger.addEventListener('click',()=>list.hidden?open():close());
    trigger.addEventListener('keydown',event=>{if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){event.preventDefault();open();}});
    list.addEventListener('keydown',event=>{
      if(event.key==='Escape'){event.preventDefault();event.stopPropagation();close(true);return;}
      if(event.key==='Tab'){
        event.preventDefault();close();
        const focusable=[...(dialog||document).querySelectorAll('a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex="0"]')].filter(node=>node.tabIndex>=0 && node.getClientRects().length && !node.closest('[hidden]'));
        const current=focusable.indexOf(trigger),next=focusable[current+(event.shiftKey?-1:1)];
        (next||trigger).focus({preventScroll:true});return;
      }
      if(!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;
      event.preventDefault();const direction=event.key==='ArrowUp'?-1:1;
      active=event.key==='Home'?0:event.key==='End'?options.length-1:(active+direction+options.length)%options.length;
      let tries=0;while(options[active]?.disabled && tries++<options.length)active=(active+direction+options.length)%options.length;
      options[active]?.focus({preventScroll:true});options[active]?.scrollIntoView({block:'nearest'});
    });
    document.addEventListener('pointerdown',event=>{if(!wrapper.contains(event.target)&&!list.contains(event.target))close();});
    addEventListener('resize',()=>close());addEventListener('scroll',()=>close(),{passive:true});
    dialog?.addEventListener('close',()=>close());
    if(dialog)new MutationObserver(()=>{if(dialog.open)refresh();else close();}).observe(dialog,{attributes:true,attributeFilter:['open']});
    select.addEventListener('change',refresh);select.addEventListener('invalid',event=>{event.preventDefault();trigger.setAttribute('aria-invalid','true');trigger.focus();});
    select.form?.addEventListener('reset',()=>{close();queueMicrotask(()=>{trigger.removeAttribute('aria-invalid');refresh();});});
    new MutationObserver(refresh).observe(select,{attributes:true,attributeFilter:['disabled'],childList:true});
    labels.forEach(label=>label.addEventListener('click',event=>{if(!event.target.closest('button'))trigger.focus();}));refresh();
  });
  document.querySelectorAll('dialog input[name="phone"],dialog input[name="contact"]').forEach(input=>{
    input.required=true;
    if(input.name==='phone')input.placeholder='+7 (___) ___-__-__';
    const validate=()=>{
      const value=input.value.trim(),digits=value.replace(/\D/g,'');
      const phone=/^[+\d\s().-]+$/.test(value) && digits.length>=10 && digits.length<=15;
      const telegram=input.name==='contact' && /^(?:@|https?:\/\/t\.me\/)[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(value);
      input.setCustomValidity(!value||phone||telegram?'':input.name==='contact'?'Укажите телефон или Telegram в формате @username.':'Укажите номер телефона целиком.');
    };
    input.addEventListener('input',validate);
    input.form?.addEventListener('reset',()=>input.setCustomValidity(''));
  });
})();

}
}
function ready(){bootstrap();const root=document.getElementById('allrecords');if(!root||root.dataset.spokiV1Started)return;const observer=new MutationObserver(()=>{bootstrap();if(root.dataset.spokiV1Started)observer.disconnect();});observer.observe(root,{childList:true,subtree:true});setTimeout(()=>observer.disconnect(),15000);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();

(() => {
  const scenes = [...document.querySelectorAll('.alisa-seasonal')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  function paint() {
    frame = 0;
    const values = scenes.map(el => reduced.matches ? 1 : Math.max(0, Math.min(1, (innerHeight - el.getBoundingClientRect().top) / (innerHeight * .7))));
    scenes.forEach((el, i) => el.style.setProperty('--season-enter', values[i]));
  }
  function queue() { if (!frame) frame = requestAnimationFrame(paint); }
  addEventListener('scroll', queue, {passive:true});
  addEventListener('resize', queue, {passive:true});
  reduced.addEventListener('change', queue);
  queue();
})();



(() => {
  'use strict';

  const config = {"routes":{"/":"/","/page117281506.html":"/","/goncharnie":"/goncharnie","/page118956596.html":"/goncharnie","/tematicheskie":"/tematicheskie","/page118972356.html":"/tematicheskie","/epoksidnaya-smola":"/epoksidnaya-smola","/page118972416.html":"/epoksidnaya-smola","/svechevarenie":"/svechevarenie","/page118972456.html":"/svechevarenie","/gips":"/gips","/page118972596.html":"/gips","/svidanie":"/svidanie","/page118956626.html":"/svidanie","/detskie":"/detskie","/page119002176.html":"/detskie","/prazdniki":"/prazdniki","/page119002236.html":"/prazdniki","/abonementy":"/abonementy","/page119002246.html":"/abonementy","/kak-nas-iskat":"/kak-nas-iskat","/page119002276.html":"/kak-nas-iskat","/page120062046.html":"/feedback","/blog":"/blog","/page120832416.html":"/blog","/spasibo":"/spasibo","/page121073276.html":"/spasibo","/private-policy":"/private-policy","/page119191176.html":"/private-policy","/page119191226.html":"/not-found","/soglasie":"/soglasie","/page139753306.html":"/soglasie","/epoksicourse":"/epoksicourse","/page143696276.html":"/epoksicourse","/goncharniycourse":"/goncharniycourse","/page143815416.html":"/goncharniycourse","/courselepka":"/courselepka","/page182358009.html":"/courselepka","/sertifikati":"/sertifikati","/page183060909.html":"/sertifikati","/index.html":"/","/footer":"/#contacts","/page118772286.html":"/","/courses":"/courses","/page441744609.html":"/courses","/spoki-v1-draft":"/","/":"/","/spoki-test-goncharnie":"/goncharnie","/goncharnie":"/goncharnie","/spoki-thematic-draft":"/tematicheskie","/tematicheskie":"/tematicheskie","/spoki-test-epoksidnaya-smola":"/epoksidnaya-smola","/epoksidnaya-smola":"/epoksidnaya-smola","/spoki-test-svechevarenie":"/svechevarenie","/svechevarenie":"/svechevarenie","/spoki-test-gips":"/gips","/gips":"/gips","/spoki-test-svidanie":"/svidanie","/svidanie":"/svidanie","/spoki-test-detskie":"/detskie","/detskie":"/detskie","/spoki-test-prazdniki":"/prazdniki","/prazdniki":"/prazdniki","/spoki-test-abonementy":"/abonementy","/abonementy":"/abonementy","/spoki-test-kak-nas-iskat":"/kak-nas-iskat","/kak-nas-iskat":"/kak-nas-iskat","/spoki-test-feedback":"/feedback","/feedback":"/feedback","/spoki-test-blog":"/blog","/blog":"/blog","/spoki-test-spasibo":"/spasibo","/spasibo":"/spasibo","/spoki-test-private-policy":"/private-policy","/private-policy":"/private-policy","/spoki-test-404":"/not-found","/not-found":"/not-found","/spoki-test-soglasie":"/soglasie","/soglasie":"/soglasie","/spoki-test-epoksicourse":"/epoksicourse","/epoksicourse":"/epoksicourse","/spoki-test-goncharniycourse":"/goncharniycourse","/goncharniycourse":"/goncharniycourse","/spoki-test-courselepka":"/courselepka","/courselepka":"/courselepka","/spoki-test-sertifikati":"/sertifikati","/sertifikati":"/sertifikati","/spoki-v1-draft#contacts":"/#contacts","/#contacts":"/#contacts","/spoki-test-courses":"/courses","/courses":"/courses"},"recordAnchors":{},"hosts":["keramikamsk.ru","www.keramikamsk.ru"],"demoForms":false,"productSections":{"892454569412-beremennaya-vaza":"/goncharnie","996096362872-chashka-za-goncharnim-krugom-vzroslii-14":"/goncharnie","120406874783-chashka-za-goncharnim-krugom-detskii-8-1":"/goncharnie","438662567182-boulsalatnik-za-krugom-vzroslii-14":"/goncharnie","165018491032-glubokaya-tarelka-za-krugom-detskii-8-13":"/goncharnie","447755652642-vazochka-za-krugom-vzroslii-14":"/goncharnie","738663025692-vazochka-za-krugom-detskii-8-13-let":"/goncharnie","420795941902-ruchnaya-lepka-vzroslii-klass-14":"/goncharnie","945853542562-detskaya-lepka-15-chasa":"/goncharnie","897092633312-pokritie-tsvetnoi-glazuryu-12":"/goncharnie","830333355882-romantik-za-goncharnim-krugom":"/svidanie","667105420412-romantik-ruchnaya-lepka":"/svidanie","604500840352-svechi-pri-svechah-dlya-dvoih":"/svidanie","773042563322-ruchnaya-lepka-iz-glini-do-18-uchastniko":"/detskie","194732987252-lepka-za-goncharnim-krugom-do-5-uchastni":"/detskie","680613786442-svechevarenie-9-13-let":"/detskie","495852997442-botanicheskii-barelef-9-13-let":"/detskie","550350510672-lepka-iz-glini-ruchnaya-kompaniya-do-18":"/prazdniki","705886926562-lepka-iz-glini-za-goncharnim-krugom-do-5":"/prazdniki","560363521022-botanicheskii-barelef-do-10-uchastnikov":"/prazdniki","613560996652-sozdanie-svechei-do-10-uchastnikov":"/prazdniki","723673728652-detskii-master-klass-do-8-gostei":"/detskie","270617114022-detskii-master-klass-ot-8-gostei":"/detskie","505339739232-abonement-detskii-goncharnii":"/abonementy","632218882892-abonement-detskii-goncharnii":"/abonementy","321367412482-abonement-vzroslii-goncharnii":"/abonementy","803088666922-abonement-vzroslii-goncharnii":"/abonementy","179157504332-botanicheskii-barelef":"/gips","gips-02-vaza-s-fruktami":"/gips","gips-03-tsitrus":"/gips","744987023592-kartina-s-limonchikamimalinkami":"/gips","gips-05-zvezdnaya-galaktika":"/gips","gips-06-affirmatsiya":"/gips","476876580022-luna-s-podsvetkoi-222733-sm":"/gips","gips-08-shkatulka-nevalyashka":"/gips","gips-09-shkatulka-tykovka":"/gips","492347953212-teksturnaya-kartina-gori":"/gips","791007542462-teksturnaya-kartina-more":"/gips","gips-12-tsvety":"/gips","gips-13-vkusnaya-tarelka":"/gips","148095038612-chainaya-para":"/tematicheskie","753553842912-tarelka-s-nadpisyami":"/tematicheskie","653808842462-tarelka-dlya-pelmeshek":"/tematicheskie","674676661822-boul-dlya-zavtraka":"/tematicheskie","780701451052-kruzhka-podruzhka":"/tematicheskie","815424038179-thematic-06":"/tematicheskie","391589875332-vaza-sumka":"/tematicheskie","843084692498-thematic-08":"/tematicheskie","845038101292-thematic-09":"/tematicheskie","847111495216-thematic-10":"/tematicheskie","876629509572-vaza-kotik":"/tematicheskie","865500005383-thematic-12":"/tematicheskie","872462953747-thematic-13":"/tematicheskie","804800563683-thematic-14":"/tematicheskie","810496708397-thematic-15":"/tematicheskie","738947653342-boul-kit":"/tematicheskie","719168711858-thematic-17":"/tematicheskie","727402508387-thematic-18":"/tematicheskie","867945559102-thematic-19":"/tematicheskie","488662925382-boul-more-vnutri":"/tematicheskie","841575240411-thematic-21":"/tematicheskie","313586472512-blyudo-dlya-servirovki":"/tematicheskie","888786807538-thematic-23":"/tematicheskie","778800741744-thematic-24":"/tematicheskie","852365925313-chashka-limoni":"/tematicheskie","792064081559-thematic-26":"/tematicheskie","454532946202-maslyonka":"/tematicheskie","830406304862-mayak-podsvechnik":"/tematicheskie","383058647232-fakturnaya-vaza":"/tematicheskie","975637745422-tarelka-s-rospisyu":"/tematicheskie","422401136352-novogodnee-blyudo":"/tematicheskie","365395483522-novogodnie-chashechki":"/tematicheskie","728250065422-yolochnie-igrushki":"/tematicheskie","845180547713-winter-clay-04":"/tematicheskie","104342105042-krestiki-noliki":"/tematicheskie","544351253172-podsvechnik-yolochka-angel":"/tematicheskie","756908171603-winter-clay-07":"/tematicheskie","710532068325-winter-clay-08":"/tematicheskie","719001508941-winter-clay-09":"/tematicheskie","715246689672-winter-clay-10":"/tematicheskie","874518564867-winter-clay-11":"/tematicheskie","792383529266-winter-clay-12":"/tematicheskie","220076145473-banochka-zhelud":"/tematicheskie","911170818523-misochka-yozh":"/tematicheskie","481563834492-banochka-tikva":"/tematicheskie","112194765863-blyudo-zhelud":"/tematicheskie","845870888883-banochka-grib":"/tematicheskie","760005394515-autumn-clay-06":"/tematicheskie","739262870685-autumn-clay-07":"/tematicheskie","286411542623-maslenka-tikva":"/tematicheskie","706063185182-autumn-clay-09":"/tematicheskie","944835900153-podsvechnik-prizrak":"/tematicheskie","351487207313-chashka-muhomor":"/tematicheskie","839238365293-candles-01":"/svechevarenie","633764758172-svecha-v-kokose":"/svechevarenie","877143301182-candles-03":"/svechevarenie","728365798945-candles-04":"/svechevarenie","803005161951-candles-05":"/svechevarenie","789849688522-nabor-svechei-more":"/svechevarenie","472935090022-novogodnyaya-svecha":"/svechevarenie","792515846246-winter-candles-02":"/svechevarenie","873637919176-winter-candles-03":"/svechevarenie","734566337961-winter-candles-04":"/svechevarenie","842579243439-winter-candles-05":"/svechevarenie","788072682897-winter-candles-06":"/svechevarenie","994244045812-yolochnie-igrushki-iz-epoksidnoi-smoli":"/epoksidnaya-smola","787200988802-bloknot-ruchka":"/epoksidnaya-smola","719333268048-resin-03":"/epoksidnaya-smola","277448547122-nabor-podnos-2-podstakannika":"/epoksidnaya-smola","170267776882-nabor-shkatulka-i-podnos-dlya-ukrashenii":"/epoksidnaya-smola","521087805382-avtorskii-chehol-dlya-telefona":"/epoksidnaya-smola","856505939842-podstavka-dlya-telefona":"/epoksidnaya-smola","968389361742-razdelochnaya-doska":"/epoksidnaya-smola","813759703232-resin-09":"/epoksidnaya-smola","913805839132-ukrasheniya-iz-smoli":"/epoksidnaya-smola","732092757562-chasi-iz-epoksidnoi-smoli":"/epoksidnaya-smola","883330240972-kartina-more":"/epoksidnaya-smola","558220890112-zerkalo":"/epoksidnaya-smola","685355773472-podstavka-pod-yaitsa":"/epoksidnaya-smola","746401156181-resin-15":"/epoksidnaya-smola","960820316512-podnos":"/epoksidnaya-smola","633260898982-stolik-dlya-zavtraka":"/epoksidnaya-smola","805960651375-resin-18":"/epoksidnaya-smola"}};
  const origin = window.location.origin;
  const cleanPath = (path) => path.replace(/\/+$/, '') || '/';
  const asPath = (value) => cleanPath(new URL(String(value), origin + '/').pathname);
  const publicPaths = new Set(["/","/goncharnie","/tematicheskie","/epoksidnaya-smola","/svechevarenie","/gips","/svidanie","/detskie","/prazdniki","/abonementy","/kak-nas-iskat","/feedback","/blog","/spasibo","/private-policy","/not-found","/soglasie","/epoksicourse","/goncharniycourse","/courselepka","/sertifikati","/courses"]);
  const routes = new Map();
  for (const [source, destination] of Object.entries(config.routes || {})) {
    const target = asPath(destination);
    if (publicPaths.has(target)) routes.set(asPath(source), target);
  }

  const targets = new Set(routes.values());
  const mounted = cleanPath(location.pathname);
  if (!targets.has(mounted)) return;
  const hosts = new Set([location.hostname, ...(config.hosts || []).map((host) => host.toLowerCase())]);
  const anchors = new Map(
    Object.entries(config.recordAnchors || {}).map(([path, table]) => [asPath(path), table])
  );
  const products = config.productSections || {};
  const nativeForm = 'form.js-form-proccess,form.js-form-process,form[data-formactiontype],.t706 form';
  const submitControl = 'button:not([type]),button[type="submit"],input[type="submit"],input[type="image"]';
  const urlAttributes = ['href', 'action', 'formaction', 'data-success-url', 'data-form-success-url', 'data-redirect-url', 'data-href', 'data-link', 'data-url'];
  const urlElements = 'a[href],area[href],form[action],button[formaction],input[formaction],'
    + urlAttributes.slice(3).map((name) => '[' + name + ']').join(',');

  const destinationFor = (path) => routes.get(path) || (targets.has(path) ? path : null);

  function copiedHash(hash, destination) {
    if (!/^#rec\d+$/.test(hash)) return hash;
    const name = hash.slice(1);
    const table = anchors.get(destination);
    const replacement = table?.[name] ?? table?.[name.slice(3)];
    if (replacement == null || !/^(?:#?rec)?\d+$/.test(String(replacement))) return hash;
    return '#rec' + String(replacement).replace(/^#?rec/, '');
  }

  function nativeItemRoute(path, url) {
    const item = path.match(/^(.*)\/(tproduct|tpost)\/([a-z0-9_-]+)$/i);
    if (!item) return null;
    const [, parent, kind, suffix] = item;
    const section = kind === 'tpost'
      ? (parent || '/blog')
      : (products[suffix] || products[suffix.split('-')[0]] || parent || mounted);
    const destination = destinationFor(asPath(section));
    if (!destination) return null;
    const params = new URLSearchParams(url.search);
    params.set(kind === 'tproduct' ? 'test-product' : 'test-post', suffix);
    return {destination, search: '?' + params.toString()};
  }

  function rewritten(value) {
    const input = value.trim();
    if (!input || input === '#') return value;
    if (input[0] === '#') return copiedHash(input, mounted);
    let url;
    try {
      // Bare item paths are resolved relative to the active catalog, not a parent folder.
      const bareItem = input.match(/^(?:\.\/)?(tproduct|tpost)\//i);
      url = new URL(bareItem ? '/' + input.replace(/^\.\//, '') : input, location.href);
    } catch {
      return value;
    }
    if (!/^https?:$/.test(url.protocol) || !hosts.has(url.hostname) || url.username || url.password) return value;
    const path = cleanPath(url.pathname);
    const item = nativeItemRoute(path, url);
    const destination = item?.destination || destinationFor(path);
    if (!destination) return value;
    const testUrl = destination + (item?.search ?? url.search) + copiedHash(url.hash, destination);
    return new URL(document.baseURI).origin === origin ? testUrl : origin + testUrl;
  }

  function writeLinks(element) {
    if (!element.matches(urlElements)) return;
    for (const attribute of urlAttributes) {
      const original = element.getAttribute(attribute);
      if (original == null) continue;
      const update = rewritten(original);
      if (update !== original) element.setAttribute(attribute, update);
    }
  }

  function formNote(form) {
    let notice = form.querySelector(':scope > [data-spoki-test-form-note]');
    if (!notice) {
      notice = document.createElement('p');
      notice.dataset.spokiTestFormNote = '';
      notice.setAttribute('role', 'status');
      notice.style.cssText = 'margin:0 0 16px;padding:12px 16px;border-radius:8px;background:#eee9dc;color:#443729;font:inherit;font-size:15px;line-height:1.45';
      notice.textContent = 'Тестовый режим. Заявки не отправляются.';
      form.prepend(notice);
    }
    return notice;
  }

  function stop(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }

  function demoSubmit(event, form) {
    stop(event);
    if (!form.reportValidity()) return;
    formNote(form).textContent = 'Демонстрация пройдена. Заявка не отправлена.';
  }

  function demoCart(event) {
    stop(event);
    let notice = document.querySelector('[data-spoki-test-cart-note]');
    if (!notice) {
      notice = document.createElement('p');
      notice.dataset.spokiTestCartNote = '';
      notice.setAttribute('role', 'status');
      notice.style.cssText = 'position:fixed;inset:auto 16px 24px;z-index:2147483640;width:min(460px,calc(100% - 32px));box-sizing:border-box;margin:auto;padding:14px 18px;border-radius:8px;background:#414935;color:#fff9ef;text-align:center;font:600 16px/1.45 system-ui,sans-serif';
      document.body.append(notice);
    }
    notice.textContent = 'Тестовый режим. Заказ и оплата не создаются.';
    clearTimeout(demoCart.timer);
    demoCart.timer = setTimeout(() => notice.remove(), 6000);
  }

  function patch(element) {
    writeLinks(element);
    if (config.demoForms && element.matches(nativeForm)) formNote(element);
  }

  function scan(root) {
    if (root instanceof Element) patch(root);
    for (const element of root.querySelectorAll(urlElements + ',' + nativeForm)) patch(element);
  }

  function captureNavigation(event) {
    if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
    for (const element of event.composedPath()) {
      if (!(element instanceof Element)) continue;
      writeLinks(element);
      if (event.type !== 'click') continue;
      if (config.demoForms && element.matches(submitControl) && element.form?.matches(nativeForm)) {
        demoSubmit(event, element.form);
        return;
      }
      if (config.demoForms && element.matches('a[href="#order"],a[href^="#order:"],[data-store-action="add"],[data-product-add-to-cart]')) {
        demoCart(event);
        return;
      }
    }
  }

  function captureSubmit(event) {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    writeLinks(form);
    if (event.submitter) writeLinks(event.submitter);
    if (config.demoForms && form.matches(nativeForm)) demoSubmit(event, form);
  }

  window.addEventListener('pointerdown', captureNavigation, true);
  window.addEventListener('click', captureNavigation, true);
  window.addEventListener('auxclick', captureNavigation, true);
  window.addEventListener('keydown', captureNavigation, true);
  window.addEventListener('submit', captureSubmit, true);
  scan(document);
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === 'attributes') patch(mutation.target);
      else for (const node of mutation.addedNodes) if (node instanceof Element) scan(node);
    }
  }).observe(document.documentElement, {childList: true, subtree: true, attributes: true, attributeFilter: urlAttributes});
})();

(() => {
  'use strict';
  function mount() {
    const root = document.getElementById('allrecords');
    if (!root || root.matches('[data-tilda-mode="edit"]') || document.querySelector('.t-records-editor') || document.body.classList.contains('t-body_edit')) return;
    if (root.dataset.spokiExperience) return;
    root.dataset.spokiExperience = '2026-11-14-map-cookie';
    const documents = {"privacy": {"title": "Политика конфиденциальности", "paragraphs": ["ПОЛИТИКА ОБРАБОТКИ ПЕРСОНАЛЬНЫХ ДАННЫХ И ИСПОЛЬЗОВАНИЯ COOKIES", "1. Общие положения", "Настоящая Политика обработки персональных данных и использования cookies определяет порядок обработки и защиты персональных данных пользователей сайта https://keramikamsk.ru/.", "Оператор персональных данных:", "Индивидуальный предприниматель Яновская Алиса Андреевна", "ИНН: 501817616096", "ОГРНИП: 324508100253762", "Email для обращений по вопросам обработки персональных данных: keramika.msk08@yandex.ru", "Сайт: https://keramikamsk.ru/", "Настоящая Политика применяется ко всем персональным данным, которые Оператор получает от пользователей сайта, в том числе через формы обратной связи, формы записи на мастер-классы, формы заявки на свидание, детский мастер-класс, праздник, корпоратив, абонемент или подарочный сертификат.", "2. Какие персональные данные обрабатываются", "Оператор может обрабатывать следующие персональные данные пользователей:", "— имя;", "— номер телефона;", "— сведения о выбранной услуге, мастер-классе или формате посещения, если пользователь указывает их при обращении;", "— технические данные, автоматически передаваемые сайтом: IP-адрес, сведения о браузере, устройстве, операционной системе, источнике перехода, действиях на сайте, данные cookies.", "3. Цели обработки персональных данных", "Персональные данные обрабатываются в следующих целях:", "— приём и обработка заявок пользователей;", "— связь с пользователем по указанному номеру телефона;", "— запись на мастер-классы, свидания, детские мастер-классы, праздники, корпоративы, абонементы и оформление подарочных сертификатов;", "— предоставление консультаций об услугах студии;", "— исполнение договорённостей с пользователем;", "— улучшение качества работы сайта и сервиса;", "— аналитика посещаемости сайта;", "— настройка, показ и оценка эффективности рекламы, включая рекламу в Яндекс Директе;", "— обеспечение корректной работы сайта и форм обратной связи.", "4. Правовые основания обработки", "Оператор обрабатывает персональные данные на основании:", "— согласия пользователя на обработку персональных данных;", "— необходимости обработки данных для подготовки к заключению договора или исполнения договорённостей с пользователем;", "— требований законодательства Российской Федерации.", "5. Действия с персональными данными", "Оператор вправе совершать с персональными данными следующие действия:", "сбор, запись, систематизация, накопление, хранение, уточнение, обновление, изменение, использование, передача в рамках поручения обработки, обезличивание, блокирование, удаление и уничтожение персональных данных.", "Обработка персональных данных осуществляется как с использованием средств автоматизации, так и без использования таких средств.", "6. Передача персональных данных третьим лицам", "Оператор может поручать обработку персональных данных третьим лицам и сервисам, если это необходимо для работы сайта, обработки заявок, связи с пользователями, аналитики и рекламы.", "К таким сервисам относятся:", "— Tilda Publishing;", "— Яндекс Метрика;", "— Яндекс Директ;", "— сервисы электронной почты.", "Оператор не продаёт персональные данные пользователей третьим лицам.", "7. Использование cookies", "Сайт https://keramikamsk.ru/ использует файлы cookies и аналогичные технологии.", "Cookies — это небольшие фрагменты данных, которые сохраняются на устройстве пользователя и помогают сайту корректно работать, анализировать посещаемость и улучшать рекламные кампании.", "На сайте могут использоваться:", "— технические cookies, необходимые для работы сайта;", "— аналитические cookies, используемые для оценки посещаемости и поведения пользователей;", "— рекламные cookies, используемые для настройки и оценки эффективности рекламы.", "С помощью cookies и аналогичных технологий могут обрабатываться:", "— IP-адрес;", "— тип устройства;", "— тип браузера;", "— операционная система;", "— источник перехода на сайт;", "— страницы, которые посещает пользователь;", "— действия пользователя на сайте;", "— дата и время посещения;", "— идентификаторы cookies.", "8. Яндекс Метрика и Яндекс Директ", "На сайте используются сервисы Яндекс Метрика и Яндекс Директ.", "Эти сервисы могут собирать технические данные о посещениях сайта, действиях пользователей, источниках перехода и эффективности рекламных кампаний. Данные используются для аналитики, улучшения сайта и настройки рекламы.", "Пользователь может ограничить или отключить cookies в настройках своего браузера. В этом случае отдельные функции сайта могут работать некорректно.", "9. Отсутствие рекламных рассылок", "Оператор не осуществляет рекламные email-, SMS- или мессенджер-рассылки на основании данных, собранных через формы сайта.", "10. Онлайн-оплата", "На сайте не используется онлайн-оплата. Платёжные данные пользователей через сайт не собираются и не обрабатываются.", "11. Сроки обработки и хранения персональных данных", "Персональные данные обрабатываются до достижения целей обработки либо до отзыва согласия пользователем, если иной срок не установлен законодательством Российской Федерации.", "12. Защита персональных данных", "Оператор принимает необходимые организационные и технические меры для защиты персональных данных от неправомерного доступа, изменения, раскрытия, блокирования, копирования, распространения, уничтожения и иных неправомерных действий.", "13. Права пользователя", "Пользователь имеет право:", "— получать информацию об обработке своих персональных данных;", "— требовать уточнения, блокирования или уничтожения персональных данных;", "— отзывать согласие на обработку персональных данных;", "— направлять обращения Оператору по вопросам обработки персональных данных.", "14. Отзыв согласия", "Пользователь может отозвать согласие на обработку персональных данных, направив обращение на email:", "keramika.msk08@yandex.ru", "15. Актуализация Политики", "Оператор вправе изменять настоящую Политику. Актуальная редакция Политики размещается на сайте:", "https://keramikamsk.ru/private-policy"]}, "consent": {"title": "Согласие на обработку персональных данных", "paragraphs": ["СОГЛАСИЕ НА ОБРАБОТКУ ПЕРСОНАЛЬНЫХ ДАННЫХ", "Настоящим я, пользователь сайта https://keramikamsk.ru/, свободно, своей волей и в своём интересе даю согласие Индивидуальному предпринимателю Яновской Алисе Андреевне, ИНН 501817616096, ОГРНИП 324508100253762, далее — Оператор, на обработку моих персональных данных.", "1. Оператор", "Индивидуальный предприниматель Яновская Алиса Андреевна", "ИНН: 501817616096", "ОГРНИП: 324508100253762", "Email для обращений по вопросам обработки персональных данных: keramika.msk08@yandex.ru", "Сайт: https://keramikamsk.ru/", "2. Персональные данные, на обработку которых даётся согласие", "Я даю согласие на обработку следующих персональных данных:", "— имя;", "— номер телефона;", "— сведения о выбранной услуге, мастер-классе или формате посещения, если я указываю их при обращении;", "— технические данные: IP-адрес, cookies, сведения о браузере, устройстве, источнике перехода и действиях на сайте.", "3. Цели обработки персональных данных", "Персональные данные обрабатываются в целях:", "— обработки моей заявки;", "— связи со мной по указанному номеру телефона;", "— записи на мастер-класс, свидание, детский мастер-класс, праздник, корпоратив, абонемент или оформления подарочного сертификата;", "— предоставления консультации об услугах студии;", "— исполнения договорённостей;", "— улучшения работы сайта;", "— аналитики посещаемости сайта;", "— настройки и оценки эффективности рекламы, включая рекламу в Яндекс Директе.", "4. Действия с персональными данными", "Оператор вправе совершать с моими персональными данными следующие действия:", "сбор, запись, систематизация, накопление, хранение, уточнение, обновление, изменение, использование, передача сервисам, используемым для работы сайта, обработки заявок, аналитики, рекламы и связи с пользователями, обезличивание, блокирование, удаление и уничтожение.", "5. Способы обработки", "Обработка персональных данных может осуществляться с использованием средств автоматизации и без использования таких средств.", "6. Передача третьим лицам", "Я согласен(на), что Оператор может поручать обработку персональных данных сервисам, используемым для работы сайта, обработки заявок, аналитики, рекламы и связи с пользователями, включая:", "— Tilda Publishing;", "— Яндекс Метрика;", "— Яндекс Директ;", "— сервисы электронной почты.", "7. Использование cookies", "Я уведомлён(а), что сайт https://keramikamsk.ru/ использует cookies и аналогичные технологии для корректной работы сайта, аналитики, улучшения сервиса и настройки рекламы.", "Подробнее об использовании cookies указано в Политике обработки персональных данных и использования cookies:", "https://keramikamsk.ru/private-policy", "8. Отсутствие рекламных рассылок", "Я уведомлён(а), что Оператор не использует мои персональные данные для рекламных email-, SMS- или мессенджер-рассылок.", "9. Онлайн-оплата", "Я уведомлён(а), что на сайте не используется онлайн-оплата, а платёжные данные через сайт не собираются и не обрабатываются.", "10. Срок действия согласия", "Настоящее согласие действует с момента его предоставления и до момента его отзыва либо до достижения целей обработки персональных данных.", "11. Отзыв согласия", "Я могу отозвать настоящее согласие, направив обращение на email:", "keramika.msk08@yandex.ru", "12. Подтверждение согласия", "Нажатие кнопки отправки формы на сайте либо проставление отметки в чекбоксе согласия означает, что я ознакомлен(а) с настоящим согласием и Политикой обработки персональных данных и использования cookies, понимаю их содержание и даю согласие на обработку персональных данных."]}};
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let legalOpener;
    const legal = document.createElement('dialog');
    legal.className = 'spoki-ui spoki-legal-dialog';
    legal.setAttribute('aria-labelledby','spoki-legal-title');
    const legalBar = document.createElement('div');legalBar.className='spoki-legal-bar';
    const close = document.createElement('button');close.type='button';close.textContent='Закрыть';
    const legalBody = document.createElement('div');legalBody.className='spoki-legal-body';
    const legalTitle = document.createElement('h2');legalTitle.id='spoki-legal-title';legalTitle.tabIndex=-1;
    legalBar.append(close);legal.append(legalBar,legalBody);root.append(legal);
    function openLegal(kind,opener) {
      const data=documents[kind];if(!data)return;
      legalOpener=opener;legalTitle.textContent=data.title;legalBody.replaceChildren(legalTitle);
      for(const line of data.paragraphs){const p=document.createElement(/^\d+\. [А-ЯЁA-Z]/.test(line)&&line.length<110?'h3':'p');p.textContent=line;legalBody.append(p);}
      legal.showModal();legal.scrollTop=0;legalTitle.focus({preventScroll:true});
    }
    close.addEventListener('click',()=>legal.close());
    legal.addEventListener('close',()=>legalOpener?.focus({preventScroll:true}));
    legal.addEventListener('click',e=>{if(e.target===legal){const r=legal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)legal.close();}});
    // Native T143 blocks keep the site's existing Yandex API configuration.
    // Place them in the designed slots without changing the map's own UI or links.
    root.querySelectorAll('[data-native-map-slot]').forEach(slot=>{
      const record=document.getElementById(slot.dataset.nativeMapSlot);
      if(record){slot.append(record);slot.dataset.mapMounted='true';}
    });
    // This is a remembered notice, separate from the existing analytics setup.
    const noticeKey='keramika_cookie_notice_v1',noticeLifetime=180*86400;
    const notice=document.createElement('aside');
    notice.className='spoki-ui spoki-cookie-notice';notice.hidden=true;
    notice.setAttribute('aria-labelledby','spoki-cookie-title');
    notice.innerHTML='<div class="spoki-cookie-heading"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M27 15a7 7 0 0 1-8-9A12 12 0 1 0 28 20a7 7 0 0 1-1-5Z"/><circle cx="10" cy="13" r="1"/><circle cx="12" cy="22" r="1"/><circle cx="21" cy="23" r="1"/><circle cx="17" cy="16" r="1"/></svg><h2 id="spoki-cookie-title">Мы используем cookies</h2></div><div class="spoki-cookie-actions"><button type="button" data-legal="privacy" class="spoki-cookie-more">Подробнее</button><button type="button" class="spoki-cookie-accept">Хорошо</button></div>';
    root.append(notice);
    function noticeAccepted(){
      let expiry=0;try{expiry=Number(localStorage.getItem(noticeKey));}catch{}
      if(expiry>Date.now())return true;
      return document.cookie.split(';').some(c=>c.trim()===noticeKey+'=1');
    }
    function syncNotice(){notice.hidden=true;}
    notice.querySelector('.spoki-cookie-accept').addEventListener('click',()=>{
      try{localStorage.setItem(noticeKey,String(Date.now()+noticeLifetime*1000));}catch{}
      document.cookie=noticeKey+'=1; Path=/; Max-Age='+noticeLifetime+'; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'');
      notice.hidden=true;
    });
    addEventListener('storage',e=>{if(e.key===noticeKey)syncNotice();});
    addEventListener('pageshow',syncNotice);
    syncNotice();
    function prepare(link) {
      if(link.closest('.studio-credit,.spoki-legal-dialog,.t-map-lazyload'))return;
      const href=link.getAttribute('href');if(!href || href==='#')return;
      let url;try{url=new URL(href,location.href);}catch{return;}
      if(!['http:','https:','tel:','mailto:'].includes(url.protocol))return;
      if (url.protocol === 'tel:' && link.classList.contains('studio-phone') &&
          window.matchMedia('(any-pointer: coarse)').matches) return;
      const legalKind=/(?:^|\/)(?:spoki-test-)?private-policy(?:_final)?$/.test(url.pathname)?'privacy':/(?:^|\/)(?:spoki-test-)?soglasie(?:_final)?$/.test(url.pathname)?'consent':null;
      /* Keep links available to crawlers, share menus and browser fallbacks. */
      if(legalKind){
        link.dataset.legal=legalKind;
        if(!link.closest('.spoki-form-consent')) link.classList.add('spoki-legal-trigger');
        return;
      }
      link.dataset.spokiUrl=href;
      if(href[0]!=='#' && (url.protocol==='https:' || url.protocol==='http:')){
        link.target='_blank';
        link.rel='noopener noreferrer';
      }
    }
    function scan(node){if(node.nodeType!==1||node.closest('.t-map-lazyload'))return;if(node.matches('a[href]'))prepare(node);node.querySelectorAll('a[href]').forEach(prepare);}
    scan(root);
    const observer=new MutationObserver(items=>{for(const item of items){if(item.type==='attributes')scan(item.target);else for(const node of item.addedNodes)scan(node);}});
    observer.observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
    function activate(event){
      if(event.type==='keydown'&&!['Enter',' '].includes(event.key))return;
      if(event.type==='auxclick'&&event.button!==1)return;
      let control=event.target.closest('[data-legal],[data-spoki-url],[role="button"][data-book]');
      if (!control && event.type !== 'keydown' && !event.target.closest('a,button,input,textarea,select,label,summary')) {
        const card=event.target.closest('.in-course-preview,.in-tile,.spoki-test-card');
        control=card?.querySelector('a[data-spoki-url]');
      }
      if(!control||!root.contains(control))return;
      if(event.type==='keydown'&&control.tagName==='BUTTON')return;
      if(event.type==='click'&&window.getSelection()?.toString())return;
      if(control.dataset.book){if(event.type==='keydown'){event.preventDefault();control.click();}return;}
      event.preventDefault();event.stopImmediatePropagation();
      if(control.dataset.legal){openLegal(control.dataset.legal,control);return;}
      const raw=control.dataset.spokiUrl;
      if(raw[0]==='#'){
        const target=document.getElementById(raw.slice(1));if(target){target.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});}
        root.querySelector('.main-menu')?.classList.remove('open');root.querySelector('.menu-button')?.setAttribute('aria-expanded','false');root.querySelector('.in-nav')?.removeAttribute('data-open');root.querySelector('.in-menu')?.setAttribute('aria-expanded','false');
        return;
      }
      const url=new URL(window.previewLink(raw),location.href);
      if(['tel:','mailto:'].includes(url.protocol)){location.href=url.href;return;}
      if(!['http:','https:'].includes(url.protocol))return;
      if(url.origin===location.origin){location.assign(url.href);return;}window.open(url.href,'_blank','noopener,noreferrer');
      root.querySelector('.main-menu')?.classList.remove('open');root.querySelector('.menu-button')?.setAttribute('aria-expanded','false');root.querySelector('.in-nav')?.removeAttribute('data-open');root.querySelector('.in-menu')?.setAttribute('aria-expanded','false');
    }
    root.addEventListener('click',activate,true);root.addEventListener('auxclick',activate,true);root.addEventListener('keydown',activate,true);
    for(const form of root.querySelectorAll('form[data-live-booking]')){
      form.addEventListener('submit',event=>{
        event.preventDefault();
        const submit=form.querySelector('[type="submit"]');
        if(typeof window.t_forms__initBtnClick==='function'){
          window.t_forms__initBtnClick({target:submit,srcElement:submit,preventDefault(){}});
        }else{
          const box=form.querySelector('.js-errorbox-all');box.style.display='block';box.textContent='Форма пока не загрузилась. Обновите страницу или позвоните: +7 926 206-08-80.';
        }
      });
      form.addEventListener('tildaform:aftersuccess',()=>form.reset());
    }
    document.addEventListener('spoki-test-book',event=>{
      const form=root.querySelector('.in-form');if(!form)return;
      form.elements['Выбранное занятие'].value=event.detail.title||'';
      form.elements['Стоимость'].value=event.detail.total||'';
      form.elements['Дополнительные услуги'].value=event.detail.options||'';
    });
    const marquee=root.querySelector('[data-scroll-marquee]');
    let marqueeFrame=0;
    const paintMarquee=()=>{marqueeFrame=0;if(!marquee)return;const width=marquee.firstElementChild.getBoundingClientRect().width;marquee.style.transform=reduced.matches?'none':`translate3d(${-(scrollY*.36)%width}px,0,0)`;};
    const queueMarquee=()=>{if(!marqueeFrame)marqueeFrame=requestAnimationFrame(paintMarquee);};
    addEventListener('scroll',queueMarquee,{passive:true});addEventListener('resize',queueMarquee,{passive:true});reduced.addEventListener('change',queueMarquee);queueMarquee();
    const scene=root.querySelector('[data-atelier-scene]');if(scene)atelier(scene,reduced);
  }
  function atelier(scene,reduced){
    const figure=scene.querySelector('.alisa-atelier-art'),canvas=scene.querySelector('canvas');
    const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});if(!gl)return;
    const vertex=`attribute vec3 p;attribute vec3 n;attribute vec2 uv;uniform vec2 size;uniform vec2 turn;varying vec3 N;varying vec3 P;varying vec2 U;
    void main(){float a=turn.x,b=turn.y;mat3 ry=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));mat3 rx=mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));vec3 pos=rx*ry*p;N=rx*ry*n;P=pos;U=uv;float scale=.82;gl_Position=vec4(pos.x*scale/(size.x/size.y),pos.y*scale+.12,-pos.z*.1,1.);}`;
    const fragment=`precision mediump float;varying vec3 N;varying vec3 P;varying vec2 U;uniform vec2 light;
    float grain(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
    void main(){vec3 n=normalize(N);vec3 l=normalize(vec3(-1.8+light.x*1.1,2.7-light.y,3.0));float d=max(dot(n,l),0.);float v=U.y;vec3 clay=vec3(.64,.39,.24);vec3 glaze=vec3(.43,.50,.33);float edge=.12+.013*sin(U.x*35.)+.009*cos(U.x*71.);vec3 color=mix(clay,glaze,smoothstep(edge,edge+.008,v));float g=grain(U*vec2(950.,1400.));color+=(g-.5)*.045;
    float stem=.38+.025*sin(v*5.);float ink=1.-smoothstep(.002,.006,abs(U.x-stem));ink*=smoothstep(.24,.30,v)*(1.-smoothstep(.75,.8,v));
    for(int i=0;i<4;i++){float k=float(i);float sy=.35+k*.105;float side=mod(k,2.)<.5?1.:-1.;vec2 q=vec2((U.x-(.38+.025*sin(sy*5.)+side*.027))*26.,(v-sy)*20.);float c=.65,s=.76*side;vec2 r=vec2(q.x*c-q.y*s,q.x*s+q.y*c);float leaf=1.-smoothstep(.90,1.,dot(r*vec2(1.8,.85),r*vec2(1.8,.85)));ink=max(ink,leaf);}
    color=mix(color,vec3(.82,.81,.61),ink*.8);float ridge=sin(v*490.+sin(U.x*15.)*.6)*.009;color+=ridge;
    float spec=pow(max(dot(reflect(-l,n),normalize(vec3(0.,.3,4.))),0.),42.);color=color*(.43+.63*d)+vec3(1.,.93,.77)*spec*.20;gl_FragColor=vec4(color,1.);}`;
    function shader(type,source){const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error('ceramic shader');return sh;}
    let program;try{program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;}catch{return;}
    gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
    const profile=[[-.72,.20],[-.68,.28],[-.59,.38],[-.44,.47],[-.22,.51],[.02,.48],[.23,.38],[.39,.25],[.50,.19],[.66,.18],[.76,.21]];
    function radius(y){let j=0;while(j<profile.length-2&&y>profile[j+1][0])j++;const a=profile[j],b=profile[j+1],t=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0])));const m0=(b[1]-profile[Math.max(0,j-1)][1])/(b[0]-profile[Math.max(0,j-1)][0]);const m1=(profile[Math.min(profile.length-1,j+2)][1]-a[1])/(profile[Math.min(profile.length-1,j+2)][0]-a[0]);return (2*t*t*t-3*t*t+1)*a[1]+(t*t*t-2*t*t+t)*(b[0]-a[0])*m0+(-2*t*t*t+3*t*t)*b[1]+(t*t*t-t*t)*(b[0]-a[0])*m1;}
    const values=[];
    function point(y,a,inner=false){const r=radius(y)-(inner?.033:0),dr=(radius(Math.min(.76,y+.002))-radius(Math.max(-.72,y-.002)))/.004;const n=inner?-1:1;return [Math.cos(a)*r,y,Math.sin(a)*r,Math.cos(a)*n,-dr*n,Math.sin(a)*n,a/(Math.PI*2),(y+.72)/1.48];}
    function quad(a,b,c,d){values.push(...a,...b,...c,...a,...c,...d);}
    for(let j=0;j<78;j++){const y=-.72+j*1.48/78,yn=y+1.48/78;for(let i=0;i<128;i++){const a=i*Math.PI*2/128,an=(i+1)*Math.PI*2/128;quad(point(y,a),point(y,an),point(yn,an),point(yn,a));}}
    for(let j=0;j<22;j++){const y=.42+j*.34/22,yn=y+.34/22;for(let i=0;i<128;i++){const a=i*Math.PI*2/128,an=(i+1)*Math.PI*2/128;quad(point(y,a,true),point(yn,a,true),point(yn,an,true),point(y,an,true));}}
    for(let i=0;i<128;i++){const a=i*Math.PI*2/128,an=(i+1)*Math.PI*2/128;quad(point(.76,a),point(.76,an),point(.76,an,true),point(.76,a,true));}
    const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(values),gl.STATIC_DRAW);
    for(const [name,count,offset] of [['p',3,0],['n',3,12],['uv',2,24]]){const loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,count,gl.FLOAT,false,32,offset);}
    const size=gl.getUniformLocation(program,'size'),turn=gl.getUniformLocation(program,'turn'),light=gl.getUniformLocation(program,'light');
    let x=0,y=0,frame=0,visible=true,px=0,py=0;
    function paint(){frame=0;if(!visible||document.hidden)return;const box=figure.getBoundingClientRect();const ratio=Math.min(devicePixelRatio||1,1.75);const w=Math.round(box.width*ratio),h=Math.round(box.height*ratio);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);}const progress=reduced.matches?1:Math.max(0,Math.min(1,(innerHeight-box.top)/(innerHeight*.7+box.height*.4)));const scroll=reduced.matches?0:Math.max(-.5,Math.min(1,-box.top/innerHeight));px+=(x-px)*.12;py+=(y-py)*.12;
      scene.style.setProperty('--atelier-x',px.toFixed(3));scene.style.setProperty('--atelier-y',py.toFixed(3));scene.style.setProperty('--atelier-progress',progress.toFixed(3));gl.uniform2f(size,w,h);gl.uniform2f(turn,1.2+(reduced.matches?0:px*.30+scroll*.8),.13+(reduced.matches?0:py*.07+scroll*.05));gl.uniform2f(light,px,py);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,values.length/8);figure.dataset.rendered='true';if(Math.abs(x-px)+Math.abs(y-py)>.002)queue();}
    function queue(){if(!frame)frame=requestAnimationFrame(paint);}
    figure.addEventListener('pointermove',e=>{if(reduced.matches||e.pointerType==='touch')return;const r=figure.getBoundingClientRect();x=(e.clientX-r.left)/r.width*2-1;y=(e.clientY-r.top)/r.height*2-1;queue();},{passive:true});figure.addEventListener('pointerleave',()=>{x=y=0;queue();});
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)queue();}).observe(figure);
    addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});reduced.addEventListener('change',()=>{x=y=0;queue();});document.addEventListener('visibilitychange',queue);canvas.addEventListener('webglcontextlost',()=>{delete figure.dataset.rendered;cancelAnimationFrame(frame);});queue();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();