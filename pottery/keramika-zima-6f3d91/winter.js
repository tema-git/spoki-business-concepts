(() => {
  const festive=document.documentElement.dataset.winter==='night';
  const visible=new IntersectionObserver(items=>items.forEach(e=>e.target.classList.toggle('is-visible',e.isIntersecting)),{rootMargin:'0px 0px 30px'});
  for(const section of document.querySelectorAll(festive?'#try-clay,#studio,#gifts':'#gifts')){
    section.classList.add('ny-corner');
    const tip=document.createElement('div');
    tip.setAttribute('aria-hidden','true');tip.className='ny-twig';section.append(tip);visible.observe(section);
  }
  if(festive)for (const section of document.querySelectorAll('#dates,#contacts.contacts-section,footer.in-footer')){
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
  const hero=document.querySelector('#top.hero, .spoki-inner .in-hero');
  if(!hero||hero.querySelector('.ny-field'))return;
  const light=document.documentElement.dataset.winter==='light';
  const home=hero.id==='top', motion=matchMedia('(prefers-reduced-motion: reduce)');
  const element = (cls,parent,tag='div') => {
    const node=document.createElement(tag);
    node.className=cls;node.setAttribute('aria-hidden','true');parent.append(node);return node;
  };
  const field=element('ny-field',hero);
  const canvas=element('ny-snow',field,'canvas');
  const ctx=canvas.getContext('2d');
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
  const house=home && !light && element('ny-art ny-house',stage);
  function spark(x,y,size,i) {
    const s=element('ny-spark',stage,'i');
    s.style.cssText='--x:'+x+'%;--y:'+y+'%;--size:'+size+'px;--wait:-'+(i*.78)+'s';
  }
  if(home && !light) [[45,9,14],[48,54,25],[46.5,58,10],[96,74,20],[89,85,11],[4,90,12],[94,55,19]].forEach((s,i)=>spark(...s,i));
  const flakes=[];
  let W=1,H=1,active=true,raf=0,time=0,last=0,focusX=0,focusY=0,pressure=0,current=0,scroll=0;
  let seed=7521;
  function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
  function size(){
    const d=Math.min(devicePixelRatio||1,1.7);
    W=field.clientWidth;H=field.clientHeight;
    if(!W||!H)return;
    canvas.width=W*d;canvas.height=H*d;
    ctx.setTransform(d,0,0,d,0,0);
    seed=7521;flakes.length=0;
    const count=Math.min(235,Math.round(W*H/(light?9500:3400)));
    for(let i=0;i<count;i++){
      const depth=rand();
      flakes.push({x:rand()*W,y:rand()*(H+36),r:.46+1.48*depth**2,v:9+depth*22,phase:rand()*6.28,strength:.2+rand()*.59});
    }
    draw(0);
  }
  function draw(dt){
    if(!W||!H)return;
    const t=motion.matches?0:time;
    if(!motion.matches) {
      current+=(pressure-current)*(1-Math.exp(-5*dt));
      for(const [i,item] of toys.entries()){
        item.impulse*=Math.exp(-1.32*dt);
        const angle=item.rot+Math.sin(t*item.period+i*2.4)*(1.9+0.35*i)+current*(i===2?-6:4)+Math.sin(t*5)*item.impulse;
        item.node.style.transform='translateX(-50%) translateY('+(-scroll*10*(i+1))+'px) rotate('+angle.toFixed(2)+'deg)';
      }
      if(frame&&W>900)frame.style.transform='rotate('+(-8+current*4+scroll*13)+'deg)';
      if(house)house.style.translate=(current*5).toFixed(1)+'px '+(scroll*-15).toFixed(1)+'px';
    }
    ctx.clearRect(0,0,W,H);
    for (const p of flakes) {
      let x=p.x+Math.sin(t*.6+p.phase)*11+current*13*p.r;
      let y=(p.y+p.v*t*(light?.76:1.55))%(H+36)-18;
      if(current){
        const dx=x-focusX,dy=y-focusY;
        const f=Math.max(0,1-Math.hypot(dx,dy)/128)*.32;
        x+=f*dx;y+=f*dy;
      }
      ctx.globalAlpha=p.strength*(.84+.16*Math.sin(t+p.phase))*(x<W*.46&&x>W*.04&&y<H*.85?.37:1);
      ctx.beginPath();ctx.fillStyle=light?(p.r>1.6?'#c69c58':'#ffffff'):(p.r>1.86?'#fff2d3':'#ffffff');ctx.arc(x,y,p.r*(light?1:1.12),0,Math.PI*2);ctx.fill();
    }
  }
  function tick(ts){
    if(!active||document.hidden||motion.matches){raf=0;return}
    if(ts-last>31){const dt=Math.min((ts-last)/1000,.055);time+=dt;last=ts;draw(dt)}
    raf=requestAnimationFrame(tick);
  }
  function sync(){
    const pause=motion.matches||!active||document.hidden;
    field.classList.toggle('is-paused',pause);
    if(motion.matches){
      for(const t of toys)t.node.style.removeProperty('transform');
      if(frame)frame.style.removeProperty('transform');
      if(house)house.style.removeProperty('translate');
      current=0;draw(0);
    }
    if(!pause&&!raf)raf=requestAnimationFrame(tick);
  }
  hero.addEventListener('pointermove',e=>{
    if(motion.matches||e.pointerType==='touch')return;
    const b=field.getBoundingClientRect();
    focusX=e.clientX-b.x;focusY=e.clientY-b.y;pressure=focusX/W-.5;
  },{passive:true});
  for(const type of ['pointerleave','pointercancel'])hero.addEventListener(type,()=>{pressure=0});
  hero.addEventListener('pointerdown',e=>{
    if(motion.matches||e.target.closest('a,button,input'))return;
    for(const item of toys)item.impulse=9;
  },{passive:true});
  addEventListener('scroll',()=>{if(active&&!motion.matches)scroll=Math.min(1,Math.max(0,scrollY/Math.max(H,1)))},{passive:true});
  new ResizeObserver(size).observe(field);
  new IntersectionObserver(([e])=>{active=e.isIntersecting;sync()}).observe(hero);
  motion.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  size();sync();
})();
