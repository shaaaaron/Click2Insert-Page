(()=>{
 const root=document.documentElement;
 const q=s=>document.querySelector(s),list=s=>Array.from(document.querySelectorAll(s));
 const hero=q('.hero'),intro=q('.intro'),demo=q('.demo'),bar=q('#top>header');
 const live=matchMedia('(min-width:1001px) and (min-height:560px) and (prefers-reduced-motion:no-preference)');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const initialHash=location.hash;
 const clamp=x=>Math.max(0,Math.min(1,x));
 let frame=0;
 bar.insertAdjacentHTML('beforeend','<div class="line-meter" aria-hidden="true"></div>');
 const motionItems=[];
 function reveal(selector,grouped=false){
   for(const el of list(selector)){
     const order=grouped?Math.min(3,[...el.parentElement.children].indexOf(el)):0;
     motionItems.push({el,delay:order*22,side:null,animations:[]});
   }
 }
 reveal('#motivation .ohead,#overview .ohead,#overview #mount,#results .rhead,#cite h2');
 reveal('#motivation .compare3 article,#overview .contrib article',true);
 reveal('#results .batch,#cite .paper-reference,#data .data-scale,#data .data-copy,#data figure');

 function stop(item){
   item.animations.forEach(animation=>animation.cancel());
   item.animations=[];
 }
 function enter(item,side){
   stop(item);
   const {el,delay,animations}=item;
   const run=(from,to,duration)=>animations.push(el.animate([from,to],{
     duration,delay,easing:'cubic-bezier(.22,.72,.16,1)',fill:'backwards'
   }));
   run({opacity:.12},{opacity:1},575);
   run({translate:'0 '+side*23+'px'},{translate:'0 0'},615);
   if(el.matches('#data figure')){
     const edge=side>0?'3% 0 0 0':'0 0 3% 0';
     run({clipPath:'inset('+edge+' round 5px)'},{clipPath:'inset(0 round 0)'},655);
   }
   animations[animations.length-1].onfinish=()=>{
     if(item.animations===animations)item.animations=[];
   };
 }
 function updateEntries(top,bottom){
   if(reduced.matches)return;
   const rects=motionItems.map(({el})=>el.getBoundingClientRect());
   motionItems.forEach((item,index)=>{
     const rect=rects[index];
     if(!rect.height||item.el.matches(':focus-within')){
       if(item.animations.length)stop(item);
       item.side=0;
       return;
     }
     // Rearm only after full exit. Ignore the entrance translation near either edge.
     const side=rect.top>=bottom?1:rect.bottom<=top?-1:0;
     if(item.side===null){item.side=side;return}
     if(side){
       if(item.animations.length&&rect.top<bottom+50&&rect.bottom>top-50)return;
       if(item.animations.length)stop(item);
       item.side=side;
     }else if(item.side){
       enter(item,item.side);
       item.side=0;
     }
   });
 }
 let prevRead=-1;
 function draw(){
   frame=0;
   const h=innerHeight,bh=bar.offsetHeight;
   updateEntries(bh,h);
   const ratio=clamp(scrollY/Math.max(1,root.scrollHeight-h));
   if(ratio!==prevRead){root.style.setProperty('--read',ratio);prevRead=ratio}
   root.classList.toggle('moved',scrollY>8);

   const u=live.matches ? clamp(scrollY/Math.max(1,hero.offsetHeight)) : 0;
   intro.style.transform=u?'translateY('+u*75+'px)':'';
   demo.style.transform=u?'translateY('+u*39+'px) scale('+(1-.05*u)+')':'';
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 draw();
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 live.addEventListener('change',schedule);
 addEventListener('pageshow',schedule);

 reduced.addEventListener('change',()=>{
   motionItems.forEach(item=>{stop(item);item.side=null});
   schedule();
 });
 document.addEventListener('focusin',schedule);
 document.addEventListener('focusout',schedule);
 document.fonts.ready.then(schedule);
 if(initialHash&&!initialHash.startsWith('#read=')){
   const target=document.getElementById(initialHash.slice(1));
   if(target)requestAnimationFrame(()=>{target.scrollIntoView({behavior:'instant'});draw()});
 }

})();
