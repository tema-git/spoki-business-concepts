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
      if(legalKind){
        if (link.closest('.spoki-form-consent')) {
          link.removeAttribute('href');
          link.dataset.legal = legalKind;
          link.setAttribute('role','button');
          link.tabIndex = 0;
          return;
        }
        const button=document.createElement('button');button.type='button';button.className=link.className+' spoki-legal-trigger';button.dataset.legal=legalKind;
        button.append(...link.childNodes);link.replaceWith(button);return;
      }
      link.dataset.spokiUrl=href;
      link.setAttribute('role',href[0]==='#'?'button':'link');link.tabIndex=0;
      link.removeAttribute('target');link.removeAttribute('rel');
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