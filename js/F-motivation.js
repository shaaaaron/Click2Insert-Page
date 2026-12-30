(() => {
 const zh=document.documentElement.lang==='zh-CN';
 const name=zh?'研究动机':'Motivation';
 const area=document.createElement('section');
 area.id='motivation';
 area.setAttribute('aria-labelledby','motivation-title');
 document.querySelector('#data').before(area);
 const nav=document.createElement('a');
 nav.href='#motivation';
 nav.textContent=zh?'动机':name;
 document.querySelector('.navlinks').prepend(nav);
 const here=q=>area.querySelector(q),many=q=>Array.from(area.querySelectorAll(q));
 const vids=id=>film(id,'src');
 const top=(title,blurb)=>'<div class="ohead"><div><div class="overline"><i></i>'+name+'</div><h2 id="motivation-title">'+title+'</h2><p>'+blurb+'</p></div></div>';
function showPoints(el,i,n){
 const v=$('video',el),l=$('.points',el);
 const f=clips[i].clicks[n];
 function plot(){
  if(!l.isConnected||!v.videoWidth)return;
  l.innerHTML=f?['pos','neg'].flatMap(c=>f[c].map(([y,x])=>'<i class="'+c+'" style="top:'+100*y/v.videoHeight+'%;left:'+100*x/v.videoWidth+'%"></i>')).join(''):'';
 }
 if(v.videoWidth)plot();else v.addEventListener('loadedmetadata',plot,{once:true})
}
function A(){
 const data=[
 [(zh?'仅用文字':'Text only'),'',(zh?'仅凭文字难以确定苹果在台面上的具体位置。':'A prompt describes the object, but its exact position can be ambiguous.'),'<div class="quote">'+(zh?'“台面上的一个红苹果”':'“A red apple on the counter”')+'</div>'],
 [(zh?'逐帧掩码':'Dense masks'),'',(zh?'逐帧绘制掩码可以精确控制物体轮廓，但标注成本较高。':'A mask outlines the intended region in each frame. Creating the full sequence takes work.'),'<svg class="mask-example" viewBox="0 0 832 480"><path d="M439 357C416 351 379 363 370 397Q361 441 397 471Q415 484 436 477Q473 487 495 448C519 397 492 351 451 357L460 343L452 341Z"/></svg>'],
 [(zh?'稀疏点击':'Sparse clicks'),ic('mouse'),(zh?'仅需在少量关键帧上标记正负点，指定物体的插入区域。':'A few clicks on selected frames indicate where the apple belongs and which areas to avoid.'),'<div class="points"></div>']];
 area.innerHTML=top((zh?'苹果应该放在哪里？':'Where should the apple go?'),(zh?'通过文本描述物体，通过点击或掩码指定插入位置。':'Click2Insert combines a text description with spatial guidance. You can mark a few frames with clicks or supply masks for finer control.'))+
 '<div class="compare3">'+data.map(([label,icon,desc,art],i)=>'<article><h3>'+icon+label+'</h3><div class="shot">'+vids(17)+art+'</div><p>'+desc+'</p></article>').join('')+'</div>';
 const shot=many('.shot')[2];
 showPoints(shot,17,0);
 const label=zh?'放大对比输入视频和输出结果':'Compare the input and the apple insertion result';
 shot.insertAdjacentHTML('beforeend',film(17,'vid','apple-result'));
 const result=here('.apple-result');
 result.loop=false;
 result.muted=true;
 const open=document.createElement('button');
 open.type='button';
 open.className='apple-compare';
 open.setAttribute('aria-label',label);
 open.onclick=()=>expand(17);
 shot.append(open);

 // Keep all three source frames still. Only the generated clip plays.
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let inView=false, waiting=false, timer, generation=0;
 function reset(){
   waiting=false;
   generation++;
   clearTimeout(timer);
   result.pause();
   shot.classList.remove('revealing','returning');
   if(result.currentTime>0)result.currentTime=0;
 }
 function schedule(){
   reset();
   if(!inView || document.hidden || dialog.open || reduced.matches)return;
   // Seeking to the first frame can temporarily drop readyState after playback.
   if(result.seeking || result.readyState<2){waiting=true;return}
   const id=generation;
   timer=setTimeout(()=>{
     shot.classList.add('revealing');
     timer=setTimeout(()=>{
       result.play().catch(()=>{if(generation===id)reset()});
     },470);
   },3000);
 }
 result.addEventListener('ended',()=>{
   timer=setTimeout(()=>{
     shot.classList.add('returning');
     shot.classList.remove('revealing');
     timer=setTimeout(schedule,460);
   },350);
 });
 for(const event of ['loadeddata','seeked','canplay']){
   result.addEventListener(event,()=>{if(waiting)schedule()});
 }
 new IntersectionObserver(([entry])=>{
   const visible=entry.intersectionRatio>=0.5;
   if(visible!==inView){inView=visible;schedule()}
 },{threshold:[0,0.5]}).observe(shot);
 document.addEventListener('visibilitychange',schedule);
 reduced.addEventListener('change',schedule);
 new MutationObserver(schedule).observe(dialog,{attributes:true,attributeFilter:['open']});
 window.addEventListener('pagehide',reset);
 window.addEventListener('pageshow',e=>{if(e.persisted)schedule()});

}

 A();
 if(location.hash==='#motivation')requestAnimationFrame(()=>area.scrollIntoView({behavior:'instant'}));
})();
