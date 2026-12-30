(()=>{
const root=$('#results'),key='H2',info=['','','','Watch the objects appear. Hover to pause the sweep or drag to compare.'];
root.className='rH2';
const shell=(body,tools='')=>'<div class="rhead"><div><h2>Results</h2><p>'+info[3]+'</p></div>'+tools+'</div>'+body;
const vid=(i,kind='vid',cls='run')=>film(i,kind,cls);
const name=i=>clips[i].name;
const num=x=>String(x).padStart(2,'0');
const open=i=>'<button class="zoom" aria-label="Compare '+name(i)+'" data-pop="'+i+'">'+ic('expand')+'</button>';
const dual=i=>vid(i,'src')+vid(i);
const pager=n=>'<div class="pages"><button data-dir="-1" aria-label="Previous examples">'+ic('prev')+'</button><span>'+num(ix+1)+' &nbsp;/&nbsp; '+num(n)+'</span><button data-dir="1" aria-label="Next examples">'+ic('next')+'</button></div>';
const view=new Set();
function update(){all('#results .run').forEach(v=>{if(view.has(v)&&!document.hidden&&!dialog.open&&!v.closest('.halt')){if(v.paused)play(v)}else stop(v)})}
const io=new IntersectionObserver(items=>{for(const it of items)if(it.isIntersecting)view.add(it.target);else view.delete(it.target);update()});
new MutationObserver(update).observe(dialog,{attributes:true,attributeFilter:['open']});
document.addEventListener('visibilitychange',update);
window.addEventListener('resize',()=>all('.marks',root).forEach(m=>m.parentElement._stamp?.()));
function mount(html){
 io.disconnect();view.clear();
 root.innerHTML=html;
 all('.run',root).forEach(v=>io.observe(v));
 all('[data-pop]',root).forEach(b=>b.onclick=()=>expand(+b.dataset.pop));
 all('.twin',root).forEach(el=>{
 const [a,b]=all('video.run',el);
 if(!b)return;
 a.addEventListener('timeupdate',()=>{if(b.readyState>=2&&!a.paused&&Math.abs(a.currentTime-b.currentTime)>.066)b.currentTime=a.currentTime});
 });
}
function sweep(){
 const diagonal=key==='H2',tilt=diagonal?8:0;
 root.classList.add('rH','sweeping');
 const groups=[[34,62,23,50,17],[21,6,61,44,56],[16,60]];
 const tabs='<div class="pick" id="compare-mode"><button data-mode-h="input">Input</button><button data-mode-h="compare">Compare</button><button data-mode-h="result">Result</button></div>';
 const card=(i,big)=>'<div class="hybrid twin '+(big?'lead':'mini')+'">'+dual(i)+'<div class="edge"></div><div class="scrub" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="Reveal result on all clips · '+name(i)+'"><b>'+ic('prev')+ic('next')+'</b></div><span class="label">'+name(i)+'</span>'+open(i)+'</div>';
 mount(shell(groups.map((ids,g)=>'<div class="batch '+(g===2?'endpair':'')+'">'+ids.map((i,j)=>card(i,j===0||g===2)).join('')+'</div>').join(''),tabs));
 const cards=all('.hybrid',root),buttons=all('[data-mode-h]',root);
 const runs=[],duration=5600, hold=800, travel=2000, end=hold+travel;
 const effect={duration,iterations:Infinity,fill:'both'};
 const left=-tilt-.45,right=100+tilt+.45;
 function shape(x,edge){
   const top=x+tilt+'%',bottom=x-tilt+'%';
   return 'polygon('+(edge?'calc('+top+' - 1.7px)':'0%')+' 0%, '+top+' 0%, '+bottom+' 100%, '+(edge?'calc('+bottom+' - 1.7px)':'0%')+' 100%)';
 }
 const at=[[0,left],[hold,left],[end,right],[duration,right]];
 for(const card of cards){
   for(const edge of [false,true]){
     const layer=$(edge?'.edge':'video+video',card);
     const steps=at.map(([time,pos])=>({offset:time/duration,clipPath:shape(pos,edge)}));
     const anim=layer.animate(steps,effect);anim.pause();anim.currentTime=0;runs.push(anim);
   }
 }
 let mode='compare',ready=false,visible=true,hover=null,active=null,touchTimer,forced=false,running=false;
 const scrubs=all('.scrub',root);
 function pos(){
   return Math.min(100,Math.max(0,left+(right-left)*((runs[0].currentTime%duration)-hold)/travel));
 }
 function paintHandle(x){
   const n=Math.max(0,Math.min(100,x));
   root.style.setProperty('--cursor',Math.max(5,Math.min(95,n))+'%');
   for(const s of scrubs)s.setAttribute('aria-valuenow',Math.round(n));
 }
 // Prepare the hidden input before the cut. Keep the output opaque until the cut.
 const pairs=cards.map(c=>all('video',c));
 let prepared=false, lastRound=0, frame=0;
 function prepare(){
   prepared=true;
   for(const [src] of pairs){
     src.classList.add('halt');
     src.pause();
     src.currentTime=0;
   }
 }
 function release(cut){
   if(!prepared&&!cut)return;
   prepared=false;
   for(const [src,out] of pairs){
     src.classList.remove('halt');
     if(cut){
       if(src.currentTime>.025)src.currentTime=0;
       out.currentTime=0;
     }else src.currentTime=out.currentTime;
   }
   update();
 }
 function track(){
   if(!running)return;
   const now=runs[0].currentTime, round=Math.floor(now/duration);
   if(round!==lastRound){
     lastRound=round;
     release(true);
   }else if(!prepared&&now%duration>=duration-360)prepare();
   frame=requestAnimationFrame(track);
 }
 function jump(time){
   cancelAnimationFrame(frame);
   if(prepared)release(false);
   for(const a of runs){a.pause();a.currentTime=time}
   running=false;paintHandle(pos());
 }
 function shouldPlay(){
   return ready&&visible&&!document.hidden&&!dialog.open&&mode==='compare'&&!hover&&!active&&!forced;
 }
 function check(){
   const start=shouldPlay();
   if(start===running)return;
   if(start){
     const t=document.timeline.currentTime-runs[0].currentTime;
     runs.forEach(a=>{a.play();a.startTime=t});
     running=true;
     lastRound=Math.floor(runs[0].currentTime/duration);
     frame=requestAnimationFrame(track);
   }else jump(runs[0].currentTime);
 }
 function setMode(m){
   mode=m;forced=false;hover=null;active=null;clearTimeout(touchTimer);
   scrubs.forEach(s=>s.classList.remove('show'));
   root.dataset.sweep=m;
   for(const b of buttons){
     const on=b.dataset.modeH===m;
     b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
   }
   jump(m==='result'?end:0);
   if(m==='compare'&&ready)release(true);
   check();
 }
 function move(x){
   jump(hold+travel*(Math.max(0,Math.min(x,100))-left)/(right-left));
   if(x<=0)jump(hold);
   if(x>=100)jump(end);
 }
 buttons.forEach(b=>b.onclick=()=>setMode(b.dataset.modeH));
 for(const s of scrubs){
   // The diagonal intersects the pointer at its actual height on the card.
   function drag(e){
     const r=s.getBoundingClientRect();
     const x=(e.clientX-r.left)/r.width*100;
     if(x<=0||x>=100){move(x);return}
     const center=x+tilt*(2*(e.clientY-r.top)/r.height-1);
     jump(hold+travel*(center-left)/(right-left));
   }
   s.onpointermove=e=>{
     if(active===s&&s.hasPointerCapture(e.pointerId)){drag(e);return}
     if(!ready||mode!=='compare'||e.pointerType==='touch'||active||dialog.open)return;
     if(hover!==s){
       clearTimeout(touchTimer);
       forced=false;
       hover=s;
       s.classList.remove('show');
     }
     drag(e);
   };
   s.onpointerleave=()=>{
     if(active===s)return;
     s.classList.remove('show');if(hover===s)hover=null;check();
   };
   s.onpointerdown=e=>{
     if(e.button!==0||active)return;
     if(mode!=='compare')setMode('compare');
     clearTimeout(touchTimer);forced=false;
     hover=e.pointerType==='touch'?null:s;
     active=s;s.setPointerCapture(e.pointerId);s.classList.add('show');check();drag(e);
   };
   s.onlostpointercapture=e=>{
     if(active!==s)return;
     active=null;
     if(e.pointerType==='touch'){
       s.classList.remove('show');hover=null;forced=true;
       touchTimer=setTimeout(()=>{forced=false;check()},650);
     }else if(!s.matches(':hover')){s.classList.remove('show');hover=null}
     check();
   };
   s.onkeydown=e=>{
     if(!['ArrowLeft','ArrowRight','Home','End',' '].includes(e.key))return;
     e.preventDefault();
     if(mode!=='compare')setMode('compare');
     if(e.key===' '){forced=!forced;hover=null;s.classList.toggle('show',forced);check();return}
     forced=true;check();s.classList.add('show');
     move(e.key==='Home'?0:e.key==='End'?100:pos()+(e.key==='ArrowRight'?4:-4));
   };
   s.onblur=()=>{if(!active&&!hover){forced=false;s.classList.remove('show');check()}};
 }
 new IntersectionObserver(([item])=>{visible=item.isIntersecting;check()}).observe(root);
 document.addEventListener('visibilitychange',check);
 new MutationObserver(()=>{if(dialog.open){hover=null;scrubs.forEach(s=>s.classList.remove('show'))}check()}).observe(dialog,{attributes:true,attributeFilter:['open']});
 setMode(matchMedia('(prefers-reduced-motion: reduce)').matches?'result':'compare');
 if(mode==='compare')jump(0);
 const first=all('video',cards[0]).map(v=>v.readyState>=2?Promise.resolve():new Promise(ok=>v.addEventListener('loadeddata',ok,{once:true})));
 Promise.race([Promise.all(first),new Promise(ok=>setTimeout(ok,1600))]).then(()=>{ready=true;if(mode==='compare')release(true);check()});
}

sweep();
const heroMonitor=new IntersectionObserver(()=>resume());heroMonitor.observe($('.stage'));
})();
