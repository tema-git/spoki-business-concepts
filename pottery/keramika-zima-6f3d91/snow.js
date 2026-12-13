/* Snow settles on the upper contours of the wordmark, without replacing the selectable type. */
(()=>{
 const night=document.documentElement.dataset.winter==='night';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const wordmark=document.querySelector('#studio-header-bar :is(.brand,.in-brand)>span');
 const heading=night&&document.querySelector('#top.hero h1');
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 function coat(el,logo){
   let node=Array.from(el.childNodes).find(n=>n.nodeType===3&&n.nodeValue.trim());
   if(!node||el.querySelector('canvas.ny-caps'))return;
   const canvas=document.createElement('canvas');
   canvas.className='ny-caps';canvas.setAttribute('aria-hidden','true');
   if(getComputedStyle(el).position==='static')el.style.position='relative';
   const host=logo?el:el.parentElement;
   host.append(canvas);
   const c=canvas.getContext('2d');
   let width=0,height=0,gravity=0,last=0,visible=true,request=0,surfaces=[],drift=[],drops=[],layer,paint,scale,depth,top,seed;
   function random(){seed=(seed*48271)%2147483647;return seed/2147483647}
   function layout(){
     node=Array.from(el.childNodes).find(n=>n.nodeType===3&&n.nodeValue.trim());
     if(!node)return;
     const hostBox=host.getBoundingClientRect();
     const r=el.getBoundingClientRect(),style=getComputedStyle(el),font=parseFloat(style.fontSize);
     if(!r.width||font<10)return;
     const probe=document.createElement('span');
     probe.setAttribute('aria-hidden','true');
     probe.style.cssText='display:inline-block!important;vertical-align:baseline!important;width:0!important;height:0!important;line-height:0!important;padding:0!important;border:0!important;margin:0!important';
     node.before(probe);
     const baseline=probe.getBoundingClientRect().top-r.top;
     probe.remove();
     const text=style.textTransform==='uppercase'?node.data.toUpperCase():node.data;
     const range=document.createRange();
     range.selectNodeContents(node);
     const left=range.getBoundingClientRect().left-r.left-6;
     width=Math.ceil(range.getBoundingClientRect().width+12);
     const start=logo ? Math.max(0,r.top-(document.querySelector('#studio-header-bar')?.getBoundingClientRect().top||0)) : font*.33;
     height=Math.ceil(baseline+start+3);
     if(height<=0||width<=0)return;
     top=baseline+start;scale=Math.min(3,Math.max(2,window.devicePixelRatio||1));
     canvas.style.cssText='width:'+width+'px!important;height:'+height+'px!important;left:'+(r.left-hostBox.left+left)+'px!important;top:'+(r.top-hostBox.top-start)+'px!important';
     canvas.width=Math.ceil(width*scale);canvas.height=Math.ceil(height*scale);
     c.setTransform(scale,0,0,scale,0,0);
     const mask=document.createElement('canvas');mask.width=canvas.width;mask.height=canvas.height;
     const m=mask.getContext('2d',{willReadFrequently:true});
     m.scale(scale,scale);m.font=style.fontStyle+' '+style.fontWeight+' '+style.fontSize+' '+style.fontFamily;
     m.fillStyle='black';
     const glyphs=[];
     for(let i=0;i<text.length;i++){
       if(!text[i].trim()) continue;
       range.setStart(node,i);range.setEnd(node,i+1);
       const box=range.getBoundingClientRect(),x=box.x-r.x-left;
       if(box.top-r.top>font*.65)continue;
       m.fillText(text[i],x,top);
       glyphs.push([Math.round(x),Math.round(x+box.width)]);
     }
     const alpha=m.getImageData(0,0,mask.width,mask.height).data;
     surfaces=[];drift=[];drops=[];seed=945;
     depth=logo?clamp(font*(night?.128:.106),2.6,6.2):clamp(font*.077,3.1,6.5);
     for(const [x0,x1] of glyphs){
       let min=height,profile=[];
       for(let x=x0;x<=x1;x++){
         let y=0;
         while(y<mask.height&&alpha[4*(y*mask.width+Math.round(x*scale))+3]<90)y++;
         min=Math.min(min,y/scale);profile.push(y/scale);
       }
       if(min>height-4)continue;
       let group=[];
       const end=()=>{
         if(group.length>=2){
           const a=group[0].x-1.1,b=group.at(-1).x+1.2,k=.76+random()*.36;
           const pts=[];
           for(let x=a;x<=b;x+=.5){
             const t=(x-a)/(b-a),idx=Math.round(clamp(x-group[0].x,0,group.length-1));
             const y=group[idx].y;
             const bottom=y+Math.min(depth*.32,1.35)+Math.sin(x*.87)*.35;
             const h=(k+Math.sin(x*.65)*.105+Math.sin(x*.312)*.13)*Math.pow(Math.sin(Math.PI*t),.36)*depth;
             pts.push({x,bottom,edge:y-h+.48});
           }
           surfaces.push(pts);
         }
         group=[];
       };
       for(let j=0;j<profile.length;j++){
         const y=profile[j];
         if(y-min>font*.105||y>top-3){end();continue}
         if(group.length && Math.abs(y-group.at(-1).y)>1.35)end();
         group.push({x:x0+j,y});
       }
       end();
     }
     layer=document.createElement('canvas');layer.width=canvas.width;layer.height=canvas.height;
     paint=layer.getContext('2d');paint.scale(scale,scale);
     gravity=logo?14:23;
     for(let i=0;i<Math.round(width/(logo?11:24));i++)make(true);
     redraw();display(0);
   }
   function make(initial){
     let x=random()*(width-6)+3;
     const v=gravity*(.72+random()*.69);
     const rad=(.5+random()*.95)*(logo?.91:1.14);
     const y=initial?random()*(top*.55):-rad;
     drops.push({x,y,v,r:rad,a:random()*6.28});
   }
   function redraw(){
     if(!paint)return;
     paint.clearRect(0,0,width,height);
     for(const strip of surfaces){
       const roof=strip.map(p=>[p.x,p.edge-drift.reduce((h,b)=>h+b.h*Math.exp(-((b.x-p.x)**2)/6),0)]);
       const bottom=strip.map(p=>[p.x,p.bottom]).reverse();
       paint.beginPath();
       const trace=pts=>{for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];paint.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}};
       paint.moveTo(roof[0][0],roof[0][1]);trace(roof);
       paint.lineTo(...bottom[0]);trace(bottom);paint.closePath();
       const base=strip[Math.floor(strip.length/2)].bottom;
       const snow=paint.createLinearGradient(0,base-depth,0,base);
       snow.addColorStop(0,'#ffffff');snow.addColorStop(.55,'#f5fcff');snow.addColorStop(1,logo?'#bed7e0':'#cbebf7');
       paint.fillStyle=snow;
       paint.shadowColor=logo?'rgba(15,57,72,.52)':'rgba(16,48,55,.44)';
       paint.shadowBlur=logo?1.8:2.3;paint.shadowOffsetY=1;paint.fill();
       paint.shadowColor='transparent';
       paint.lineWidth=.4;paint.strokeStyle=logo?'#87abb58f':'#f3ffffbf';paint.stroke();
     }
   }
   function display(dt){
     if(!layer)return;
     c.clearRect(0,0,width,height);
     if(!reduced.matches){
       let changed=false;
       for(const d of drops){
         d.a+=dt*1.4;d.y+=dt*d.v;d.x+=dt*Math.sin(d.a)*5;
         const strip=surfaces.find(s=>d.x>s[0].x && d.x<s.at(-1).x);
         const pt=strip?.[Math.round((d.x-strip[0].x)*2)];
         if(pt&&d.y+d.r>=pt.edge){
           if(d.y<pt.bottom&&drift.length<18){drift.push({x:d.x,h:d.r});changed=true}
           d.y=height+1;
         }
         if(d.y>top-2){d.y=-2;d.x=random()*width;continue}
         c.fillStyle=logo?'rgba(253,255,255,.95)':'rgba(255,255,255,.88)';
         c.beginPath();c.arc(d.x,d.y,d.r,0,Math.PI*2);c.fill();
         if(logo){c.lineWidth=.35;c.strokeStyle='#64929b88';c.stroke()}
       }
       if(drift.length){
         for(const b of drift)b.h*=Math.exp(-dt*.56);
         const n=drift.length;drift=drift.filter(b=>b.h>.13);
         changed=changed||drift.length!==n||Math.floor(last/180)!==Math.floor((last-dt*1000)/180);
       }
       if(changed)redraw();
     }
     c.drawImage(layer,0,0,canvas.width,canvas.height,0,0,canvas.width/scale,canvas.height/scale);
   }
   function tick(now){
     if(!visible||reduced.matches||document.hidden){request=0;return}
     if(now-last>=40){const delta=Math.min(.07,(now-last)/1000);last=now;display(delta)}
     request=requestAnimationFrame(tick);
   }
   function sync(){
     if(reduced.matches){drift=[];redraw();display(0)}
     else if(visible&&!document.hidden&&!request)request=requestAnimationFrame(tick);
   }
   new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(el);
   new ResizeObserver(layout).observe(el);
   if(!logo)new MutationObserver(records=>{
     if(records.some(record=>[...record.addedNodes].some(n=>n.nodeType===3)))requestAnimationFrame(layout);
   }).observe(el,{childList:true});
   document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
   layout();sync();document.fonts.ready.then(layout);document.fonts.addEventListener('loadingdone',layout);
 }
 if(wordmark)coat(wordmark,true);
 if(heading)coat(heading,false);
})();
