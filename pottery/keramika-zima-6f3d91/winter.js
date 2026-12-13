(() => {
  const festive=document.documentElement.dataset.winter==='night';
  const visible=new IntersectionObserver(items=>items.forEach(e=>e.target.classList.toggle('is-visible',e.isIntersecting)),{rootMargin:'0px 0px 30px'});

  // Different planes of snow share the same clock, never the pointer.
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const light=!festive;
  const element = (cls,parent,tag='div') => {
    const node=document.createElement(tag);
    node.className=cls;node.setAttribute('aria-hidden','true');parent.append(node);return node;
  };
  const fields=new Map();
  const onScreen=new IntersectionObserver(items=>{
    for(const entry of items) {
      const layer=fields.get(entry.target);
      layer.live=entry.isIntersecting;
      if(layer.live)layer.size();
      else layer.canvas.width=layer.canvas.height=1;
      entry.target.classList.toggle('is-paused',!layer.live);
    }
    play();
  },{rootMargin:'120px 0px'});
  function randomizer(seed) {
    return ()=>((seed=seed*16807%2147483647)/2147483647);
  }
  const crystal=document.createElement('canvas');
  crystal.width=crystal.height=96;
  const pen=crystal.getContext('2d');
  pen.translate(48,48);
  pen.strokeStyle='white';pen.lineWidth=4.3;pen.lineJoin=pen.lineCap='round';
  for(let ray=0;ray<6;ray++){
    pen.rotate(Math.PI/3);pen.beginPath();
    pen.moveTo(0,0);pen.lineTo(0,-43);
    for(const d of [-1,1]){
      pen.moveTo(0,-24);pen.lineTo(11*d,-34);
      pen.moveTo(0,-14);pen.lineTo(8*d,-19);
      pen.moveTo(0,-8);pen.lineTo(7*d,-4);
    }
    pen.stroke();
  }
  const frost=document.createElement('canvas');
  frost.width=frost.height=96;
  const ice=frost.getContext('2d');
  ice.shadowColor='#39777b';ice.shadowBlur=5;
  ice.drawImage(crystal,0,0);
  ice.drawImage(crystal,0,0);
  const pearl=document.createElement('canvas');
  pearl.width=pearl.height=32;
  const dot=pearl.getContext('2d');
  dot.fillStyle='white';dot.shadowColor='#347c86c9';dot.shadowBlur=4;
  dot.beginPath();dot.arc(16,16,11,0,Math.PI*2);dot.fill();
  let raf=0,last=0,t=0,animateToys=null;
  function play(){
    if(raf||motion.matches||document.hidden)return;
    if([...fields.values()].some(v=>v.live))raf=requestAnimationFrame(run);
  }
  function run(now){
    raf=0;
    if(document.hidden||motion.matches)return;
    if(now-last>31){
      const dt=Math.min(.055,(now-last)*.001);
      t+=dt;last=now;
      for(const f of fields.values())if(f.live){
        f.paint();
        if(f.hero&&animateToys)animateToys(dt,t,f.w,f.h);
      }
    }
    play();
  }
  function flurry(host,hero=false,pale=false){
    const isFoot=!!host.closest('.ny-bottom');
    const canvas=element(hero?'ny-snow':'ny-fall',host,'canvas');
    const c=canvas.getContext('2d');
    const flakes=[];
    const f={canvas,hero,live:false,w:0,h:0,
      size(){
        if(!f.live)return;
        const w=f.w=host.clientWidth,h=f.h=host.clientHeight;
        if(!w||!h)return;
        const d=Math.min(1.65,devicePixelRatio||1,Math.sqrt(3450000/(w*h)));
        canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
        c.setTransform(d,0,0,d,0,0);
        const r=randomizer(1583+w+h);
        flakes.length=0;
        const density=isFoot?(light?1870:1970):hero?(light?1850:1650):(light?2530:2220);
        const count=Math.min(hero||isFoot?750:520,Math.max(64,Math.round(w*h/density)));
        for(let i=0;i<count;i++){
          const depth=r(),star=i%(hero?(light?21:29):25)===0;
          flakes.push({x:r()*(w+40),y:r()*(h+48),star,rad:star?6+r()*10:.57+2.64*depth**2,
            speed:star?14+10*r():14+depth*37,phase:r()*6.28,alpha:.42+r()*.57,depth});
        }
        f.paint();
      },
      paint(){
        const {w,h}=f;
        if(!w||!h)return;
        c.clearRect(0,0,w,h);
        for(const p of flakes){
          const y=(p.y+t*p.speed)%(h+48)-24;
          const x=(p.x+Math.sin(t*.61+p.phase)*14+t*(4+p.depth*6))%(w+40)-20;
          const r=p.rad;
          const behindText=hero&&x>22&&x<(w<740?w-46:w*.46)&&y<h*.88;
          c.globalAlpha=p.alpha*(behindText?(pale?.88:p.star?.34:.55):1)*(.87+.13*Math.cos(p.phase+t));
          if(p.star){
            c.save();c.translate(x,y);c.rotate(p.phase+t*.22);
            c.drawImage(pale?frost:crystal,-r,-r,2*r,2*r);
            c.restore();
          }else if(pale&&r>1.1){
            c.drawImage(pearl,x-1.55*r,y-1.55*r,3.1*r,3.1*r);
          }else{
            c.fillStyle=pale&&p.depth<.38?'#77a29e':'#fff';
            c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
          }
        }
        c.globalAlpha=1;
      }
    };
    fields.set(host,f);
    onScreen.observe(host);new ResizeObserver(f.size).observe(host);
  }
  document.addEventListener('visibilitychange',play);
  motion.addEventListener('change',()=>{if(motion.matches)animateToys?.(0,0,0,0);else play()});
  // A paper-cut woodland. Draw at a fixed scale so the trees keep their proportions on phones.
  function grove(host,mini=false){
    const land=element('ny-land'+(mini?' ny-horizon':''),host);
    const id=mini?'ny-hill':'ny-drift';
    let box='';
    visible.observe(land);
    new ResizeObserver(()=>{
      const h=land.clientHeight,w=land.clientWidth;
      if(!h||!w||box===w+'x'+h)return;
      box=w+'x'+h;
      const W=Math.round(200*w/h),rand=randomizer(225);
      const cold=!mini&&festive;
      const fir=mini?['#b3cfc9','#8eb6af','#548e81']:cold?['#4b8191','#245568','#0d3942']:['#86afc0','#568b9a','#275e65'];
      const lines=mini?[
        'M-5 121 Q'+W*.13+' 90 '+W*.35+' 131 T'+W*.77+' 114 T'+(W+5)+' 100',
        'M-5 130 C'+W*.15+' 135 '+W*.24+' 174 '+W*.43+' 140 S'+W*.71+' 114 '+(W+5)+' 148',
        'M-5 174 Q'+W*.2+' 128 '+W*.42+' 164 T'+W*.82+' 157 T'+(W+5)+' 146'
      ]:[
        'M-5 99 Q'+W*.15+' 65 '+W*.34+' 97 T'+W*.77+' 101 Q'+W*.89+' 71 '+(W+5)+' 84',
        'M-5 101 C'+W*.18+' 70 '+W*.28+' 158 '+W*.56+' 117 S'+W*.86+' 121 '+(W+5)+' 114',
        'M-5 151 Q'+W*.2+' 110 '+W*.42+' 148 T'+W*.82+' 129 Q'+W*.93+' 108 '+(W+5)+' 139'
      ];
      let body='<defs><linearGradient id="'+id+'h" x2="0" y2="1"><stop stop-color="#f0f8f9"/><stop offset="1" stop-color="#97b9c1"/></linearGradient>'+
        '<linearGradient id="'+id+'f" x2="0" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#d5e6ea"/></linearGradient>'+
        '<g id="'+id+'tree"><path fill="currentColor" d="M0 -100Q-4 -77 -14 -66L-7 -67Q-12 -54 -20 -48L-12 -49Q-16 -39 -25 -32L-16 -32Q-22 -20 -30 -14Q-19 -8 -3 -10V0H3V-10Q22 -9 29 -13Q20 -21 16 -32L25 -31Q15 -41 11 -50L19 -48Q11 -57 7 -68L14 -65Q4 -78 0 -100Z"/>'+
        '<path fill="#fff" opacity=".86" d="M0 -101Q-4 -77 -14 -66L-6 -70L-4 -68L1 -75L7 -69L6 -72L14 -65Q3 -80 0 -101M-7 -67Q-12 -54 -20 -48L-10 -51L-8 -49L0 -57L-5 -61L-9 -58ZM9 -58L7 -64L12 -59L19 -48L11 -53L9 -51L3 -56ZM-12 -49Q-16 -39 -25 -32L-11 -37L-9 -35L-4 -43L-12 -40ZM11 -49L10 -39L5 -42L12 -34L14 -36L25 -31Q15 -41 11 -49M-16 -32Q-22 -20 -30 -14L-20 -17L-15 -16L-7 -24L-15 -21ZM16 -32L13 -23L9 -25L19 -17L29 -13Z"/></g>'+
        '<radialGradient id="'+id+'lit"><stop stop-color="#fff6bc"/><stop offset=".3" stop-color="#ffcf65" stop-opacity=".85"/><stop offset="1" stop-color="#ffbd56" stop-opacity="0"/></radialGradient></defs>';
      if(!mini){
        // Keep the sky illustration in the reserved area below the contact links.
        const x=W*(cold?.33:.68),y=cold?47:77;
        const halo=cold?'#b1e8fa':'#fff8db';
        body+='<defs><radialGradient id="ny-skyglow"><stop stop-color="'+halo+'" stop-opacity="'+(cold?.27:.98)+'"/><stop offset="1" stop-color="'+halo+'" stop-opacity="0"/></radialGradient></defs>';
        body+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(cold?112:Math.min(370,W*.45))+'" ry="'+(cold?46:76)+'" fill="url(#ny-skyglow)"/>';
        if(cold){
          body+='<path transform="translate('+x+' '+y+') rotate(-24)" fill="#fff6d6" d="M6 -21A22 22 0 1 0 22 10A21 21 0 0 1 6 -21Z"/>';
          const skyRand=randomizer(894);
          for(let k=0;k<Math.min(54,W/27);k++){
            const u=skyRand()*W,v=8+skyRand()*69;
            if(Math.hypot(u-x,v-y)<35)continue;
            body+='<path class="ny-window" style="--delay:-'+(skyRand()*6).toFixed(1)+'s" transform="translate('+u.toFixed(1)+' '+v.toFixed(1)+') scale('+(skyRand()*.56+.28).toFixed(2)+')" fill="#ffdb9b" d="M0 -8Q1 -1 6 0Q1 1 0 8Q-1 1 -6 0Q-1 -1 0 -8Z"/>';
          }
        }else{
          body+='<circle cx="'+x+'" cy="'+y+'" r="31" fill="#fff6d5"/>';
          for(const [dx,dy,s] of [[-109,-19,.92],[-82,-31,.7],[-62,-14,.54]]){
            body+='<path transform="translate('+(x+dx)+' '+(y+dy)+') scale('+s+')" fill="none" stroke="#467481" stroke-width="2.1" stroke-linecap="round" d="M-12 -4Q-4 -5 0 1Q4 -5 12 -4"/>';
          }
        }
      }
      function tree(x,y,s,k,lit){
        body+='<g transform="translate('+x+' '+y+') scale('+s.toFixed(2)+')" color="'+fir[k]+'"><use href="#'+id+'tree"/>';
        if(lit){
          body+='<path fill="#ffe09a" d="M0 -111L1.7 -104L8 -102L1.7 -100L0 -93L-1.7 -100L-8 -102L-1.7 -104Z"/>';
          for(const [a,b] of [[0,-102],[-2,-70],[4,-64],[-6,-54],[4,-47],[9,-43],[-11,-34],[-4,-29],[8,-26],[16,-21],[-16,-17]]){
            body+='<g class="ny-window" style="--delay:-'+((b+114)%17*.29)+'s" transform="translate('+a+' '+b+')"><circle r="6.5" fill="url(#'+id+'lit)"/><circle r="1.45" fill="#fff4af"/></g>';
          }
        }
        body+='</g>';
      }
      for(let i=-7;i<W+20;i+=9+rand()*18){
        const e=Math.abs(.5-i/W)*2;
        tree(i|0,mini?138:117,.19+rand()*(cold?.46:.32)+e**4*.42,0,false);
      }
      const bank=(k,paint)=>body+='<path d="'+lines[k]+'V204H-5Z" fill="'+paint+'" stroke="#fff" stroke-width="2.4"/>';
      bank(0,'url(#'+id+'h)');
      for(let i=0;i<W;i+=20+rand()*(cold?34:48)){
        if(i>W*.22&&i<W*.74)continue;
        tree(i|0,mini?151:134,.46+rand()*.68,1,false);
      }
      bank(1,'url(#'+id+'f)');
      const close=mini?[[16,180,1.23],[60,176,.84],[W-111,165,.83],[W-23,160,1.12],[W-68,163,1.4]]:
        cold?[[8,163,.9],[90,158,.86],[48,162,1.36,1],[W-132,156,.78],[W-110,154,.94,1],[W-16,151,1.01],[W-61,153,1.31,1]]:
             [[15,161,1.28],[59,164,.98],[92,162,.72],[W-85,149,.76],[W-26,156,1.12]];
      for(const [x,y,s,lit] of close)tree(x,y,s,2,lit);
      bank(2,mini?'#fffaf0':'url(#'+id+'f)');
      body+='<path d="M-2 176Q'+W*.28+' 207 '+W*.55+' 181T'+(W+4)+' 179V202H-2Z" fill="white" opacity=".68"/>';
      if(!mini){
        // Soft reflected light across the foreground snowbanks.
        const glints=randomizer(2027);
        for(let k=0;k<W/17;k++){
          const x=(glints()*W)|0,y=(171+glints()*28)|0;
          body+='<circle cx="'+x+'" cy="'+y+'" r="'+(.52+glints()*.84).toFixed(2)+'" fill="'+(k%4?'#fff':'#9fbfcc')+'" opacity=".66"/>';
        }
      }
      land.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 '+W+' 200" preserveAspectRatio="none">'+body+'</svg>';
    }).observe(land);
  }
  for(const section of document.querySelectorAll('[data-spoki-part="14-footer"],footer.in-footer,#contacts.contacts-section,#dates,.in-section#form,#studio')){
    section.classList.add('ny-weather');
    const backdrop=element('ny-backdrop',section);
    const bottom=section.matches('[data-spoki-part="14-footer"],footer.in-footer');
    if(bottom){
      section.classList.add('ny-bottom');
      grove(backdrop);
    }
    flurry(backdrop,false,bottom?light:section.matches('#form,#studio'));
  }
  for(const section of document.querySelectorAll('#try-clay,#studio,#gifts,.in-section#form,.in-section#format,.in-section#programma')){
    section.classList.add('ny-corner');
    const edge=element('ny-edge',section);
    element('ny-twig',edge);visible.observe(section);
  }

  for (const section of document.querySelectorAll('#dates,#contacts.contacts-section,footer.in-footer')){
    section.classList.add('ny-has-lights');
    const lights=document.createElement('div');lights.className='ny-lights';lights.setAttribute('aria-hidden','true');
    section.append(lights);visible.observe(lights);
    let segments=0;
    new ResizeObserver(()=>{
      const count=Math.max(2,Math.round(section.clientWidth/265));
      if(count===segments)return;
      segments=count;lights.replaceChildren();
      for(let i=0;i<count;i++){
        const strand=document.createElementNS('http://www.w3.org/2000/svg','svg');
        strand.setAttribute('viewBox','0 0 100 100');strand.setAttribute('preserveAspectRatio','none');
        strand.innerHTML='<path d="M0 -2Q50 115 100 -2" fill="none" stroke="#d9b37d" stroke-width="1.25" vector-effect="non-scaling-stroke"/>';
        lights.append(strand);
        for(let k=0;k<7;k++){
          const t=(k+.5)/7;
          const bulb=document.createElement('i');bulb.className='ny-lamp';
          bulb.style.cssText='left:'+((i+t)*100/count)+'%;top:'+(-2+234*t*(1-t))+'%;--rot:'+(34*t-17)+'deg;--lag:-'+((k*2+i*4)%12*.31)+'s';
          lights.append(bulb);
        }
      }
    }).observe(section);
  }

  const hero=document.querySelector('#top.hero, .spoki-inner .in-hero')||document.querySelector('.spoki-inner h1')?.closest('.in-section');
  if(!hero||hero.querySelector('.ny-field'))return;
  const home=hero.id==='top';
  if(!home&&!hero.matches('.in-hero'))hero.classList.add('ny-route');
  const field=element('ny-field',hero);
  if(light)grove(field,true);
  flurry(field,true,light);
  const front=element('ny-front',hero), stage=element('ny-stage',front);
  const wheel=hero.querySelector('.wheel-film');
  const movement=wheel?.querySelector('.wheel-movement');
  if(movement){
    const show=()=>{if(movement.naturalWidth)movement.classList.add('ny-ready')};
    movement.addEventListener('load',show,{once:true});
    if(movement.complete)show();
  }
  const frame=wheel && element('ny-frame',wheel);
  element('ny-pine',front);
  const toys=(home?(light?['star','bird']:['star','bird','bell']):['star']).map((shape,j)=>{
    const node=element('ny-toy ny-'+shape,stage);
    element('ny-art',node);
    return {node,rot:[4,-3,1][j],period:[1.83,1.45,1.95][j],impulse:0};
  });
  const sparks=home?[[45,9,14],[48,54,25],[46.5,58,10],[96,74,20],[89,85,11],[4,90,12],[94,55,19]]:[[48,19,16],[96,64,18],[95,60,8],[92,84,15]];
  sparks.forEach(([x,y,size],i)=>{
    const s=element('ny-spark',stage,'i');
    s.style.cssText='--x:'+x+'%;--y:'+y+'%;--size:'+size+'px;--wait:-'+(i*.78)+'s';
  });
  let pressure=0,current=0;
  animateToys=(dt,t,w,h)=>{
    if(motion.matches){
      for(const item of toys)item.node.style.removeProperty('transform');
      if(frame)frame.style.removeProperty('transform');
      pressure=current=0;return;
    }
    const scroll=Math.min(1,Math.max(0,scrollY/Math.max(h,1)));
    current+=(pressure-current)*(1-Math.exp(-5*dt));
    for(const [i,item] of toys.entries()){
      item.impulse*=Math.exp(-1.32*dt);
      const angle=item.rot+Math.sin(t*item.period+i*2.4)*(1.9+.35*i)+current*(i===2?-6:4)+Math.sin(t*5)*item.impulse;
      item.node.style.transform='translateX(-50%) translateY('+(-scroll*10*(i+1))+'px) rotate('+angle.toFixed(2)+'deg)';
    }
    if(frame)frame.style.transform=w>900?'rotate('+(-8+current*4+scroll*13)+'deg)':'';
  };
  hero.addEventListener('pointermove',e=>{
    if(motion.matches||e.pointerType==='touch')return;
    pressure=e.clientX/innerWidth-.5;
  },{passive:true});
  for(const type of ['pointerleave','pointercancel'])hero.addEventListener(type,()=>{pressure=0});
  hero.addEventListener('pointerdown',e=>{
    if(motion.matches||e.target.closest('a,button,input'))return;
    for(const item of toys)item.impulse=9;
  },{passive:true});
})();
