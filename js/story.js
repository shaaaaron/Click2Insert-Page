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
     el.classList.add('story-rise');
     if(grouped)el.style.setProperty('--delay',Math.min(3,[...el.parentNode.children].indexOf(el))*.085+'s');
     if(el.getBoundingClientRect().top>innerHeight*.94)el.classList.add('waiting');
     motionItems.push(el);
   }
 }
 let prevRead=-1;
 function draw(){
   frame=0;
   const h=innerHeight,bh=bar.offsetHeight;
   const ratio=clamp(scrollY/Math.max(1,root.scrollHeight-h));
   if(ratio!==prevRead){root.style.setProperty('--read',ratio);prevRead=ratio}
   root.classList.toggle('moved',scrollY>8);

   const u=live.matches ? clamp(scrollY/Math.max(1,hero.offsetHeight)) : 0;
   intro.style.transform=u?'translateY('+u*75+'px)':'';
   demo.style.transform=u?'translateY('+u*39+'px) scale('+(1-.05*u)+')':'';
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 if(!reduced.matches){
   reveal('#motivation .ohead,#overview .ohead,#overview #mount,#results .rhead,#cite h2');
   reveal('#motivation .compare3 article,#overview .contrib article',true);
   reveal('#results .batch,#cite .paper-reference');
   reveal('#data .data-scale,#data .data-copy,#data figure');
   const observe=new IntersectionObserver(entries=>{
     for(const e of entries)if(e.isIntersecting){e.target.classList.remove('waiting');observe.unobserve(e.target)}
   },{rootMargin:'0px 0px -6% 0px'});
   motionItems.forEach(el=>observe.observe(el));
 }

 draw();
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 live.addEventListener('change',schedule);
 addEventListener('pageshow',schedule);

 document.addEventListener('focusin',e=>e.target.closest('.story-rise')?.classList.remove('waiting'));
 if(initialHash&&!initialHash.startsWith('#read=')){
   const target=document.getElementById(initialHash.slice(1));
   if(target)requestAnimationFrame(()=>{target.scrollIntoView({behavior:'instant'});draw()});
 }

})();
