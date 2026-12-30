const namesZh={"Sunglasses": "太阳镜", "Santa hat": "圣诞帽", "Tropical fish": "热带鱼", "Cruise ship": "邮轮", "Red apple": "红苹果", "Dog in the snow": "雪地里的狗", "Red carpet": "红毯", "Hot air balloon": "热气球", "Waterbird": "水鸟", "Wool hat": "毛线帽", "Clouds": "云朵", "Baseball cap": "棒球帽"};for(const clip of Object.values(clips))clip.name=namesZh[clip.name]||clip.name;
const V='B', D=V==='D', C=V==='C', split=V==='A'||V==='B';
document.body.className=V;
const $=(q,e=document)=>e.querySelector(q), all=(q,e=document)=>Array.from(e.querySelectorAll(q));
const art={
 mouse:'M3 2.5 20 12l-7 1.7L9 21Z',paper:'M5 3H15L19 7V21H5Z M14 3V8H19 M9 12H15M9 16H14',
 data:'M3 6C3 1 21 1 21 6S3 11 3 6Z M3 6V18C3 23 21 23 21 18V6M3 12C3 17 21 17 21 12',
 ext:'M6 18 18 6M6 6H18V18',play:'M6 4 20 12 6 20Z', pause:'M8 5V19M16 5V19', 
 cross:'M5 5 19 19 M5 19 19 5',next:'M8 5 15 12 8 19',prev:'M16 5 9 12 16 19',
 expand:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',menu:'M4 6H20 M4 12H20 M4 18H20',
 grid:'M3 3H10V10H3Z M14 3H21V10H14Z M3 14H10V21H3Z M14 14H21V21H14Z'
};
const ic=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+art[i]+'"/></svg>';
const links={paper:'https://doi.org/10.1145/3767308.3835332',arxiv:'https://arxiv.org/abs/2602.04167',dataset:'https://huggingface.co/datasets/shaaaaron/Click2Insert'};
const link=(k,s)=>'<a href="'+links[k]+'" target="_blank" rel="noopener">'+s+'</a>';
const authors=[['Yu Zhou','1,2*†'],['Xiaoyan Yang','1*'],['Lihan Zhang','1'],['Wei-Shi Zheng','2‡'],['Haibin Huang','1'],['Chi Zhang','1'],['Xuelong Li','1‡']];
const byline='<div class="credits"><div class="names">'+authors.map(([name,id])=>'<span>'+name+'<sup>'+id+'</sup></span>').join('')+'</div><div class="aff"><span><sup>1</sup> 中国电信人工智能研究院</span><span><sup>2</sup> 中山大学</span></div><div class="notes"><span><sup>*</sup> 共同第一作者</span><span><sup>†</sup> 在 TeleAI 实习期间完成</span><span><sup>‡</sup> 通讯作者</span></div></div>';
const branding=D?'<i class="dot"></i>':ic('mouse');
const header='<header><nav><a class="brand" href="#top">'+branding+'Click2Insert</a><div class="navlinks"><a href="#overview">方法概览</a><a href="#results">效果</a>'+link('dataset','数据')+'<a href="#cite">引用</a>'+(!D?link('arxiv','论文 '+ic('ext')):'')+'</div></nav></header>';
const actions='<div class="actions">'+(split?'<a class="primary" href="#results">'+ic('play')+' 效果</a>':link('paper',ic('paper')+' ACM DL'))+link('arxiv',ic(D?'menu':'paper')+' arXiv')+link('dataset',ic('data')+' Hugging Face')+'</div>';
const logo='<h1>'+(D?'Click<span class="two">2</span>Inser<span class="end">t</span>':'<img alt="Click2Insert" src="assets/click2insert.gif">')+'</h1>';
const head='<div class="headline"><em>稀疏点击引导的</em>视频物体插入</div>';
const venue='<div class="kicker"><i class="dot"></i>'+(D?'Video Object Insertion &nbsp;·&nbsp; ':'')+'ACM Multimedia 2026</div>';
const intro='<div class="intro">'+(C?logo+head+venue:venue+logo+head)+byline+(split?'<p class="summary">用文字描述物体，在几个关键帧上点出位置，<br>看看它出现在视频中的效果。</p>':'')+actions+'</div>';
const media=(i,k='vid')=>'media/'+i+'_'+k+'.mp4';
const film=(i,k='vid',cls='')=>'<video class="'+cls+'" muted loop playsinline preload="auto" src="'+media(i,k)+'"></video>';
const gridIds=[23,34,62,50,17,61,21,6,44,56,60,16];
function tile(i,num){
 const caption=num!=null?String(num+1).padStart(2,'0'):clips[i].name;
 return '<button data-open="'+i+'" class="tile" aria-label="View '+clips[i].name+'">'+film(i,'vid','auto')+'<span>'+caption+'</span><b>'+ic('expand')+'</b></button>';
}
const wall='<div class="wall">'+[[23,50,62],[34,17,61]].map(col=>'<div>'+col.map(i=>tile(i)).join('')+'</div>').join('')+'</div>';
const choices=[23,34,50,17,62,21];
const demo='<div class="demo"><div class="stage"></div><div class="tools"><div class="modes">'+['输入视频','点击提示','输出结果'].map((v,i)=>'<button data-mode="'+i+'">'+v+'</button>').join('')+'</div><button class="expand" aria-label="对比视频">'+ic('expand')+'</button></div><div class="thumbs">'+choices.map(i=>'<button aria-label="'+clips[i].name+'" title="'+clips[i].name+'" data-select="'+i+'">'+film(i)+'</button>').join('')+'</div></div>';
const reels=[62,23,34,50,17,61,21,6].map((i,n)=>tile(i,n)).join('');
const band='<div class="marquee"><div class="track"><div>'+reels+'</div><div>'+reels+'</div></div></div><div class="hint">Hover to pause &nbsp;·&nbsp; Click a clip to view fullscreen</div>';
const overview='<section id="overview"><h2>方法概览</h2><p>Click2Insert inserts an object into an existing video using a text description and a few clicks on selected frames. Positive clicks mark where the object should appear. Negative clicks mark areas to keep clear. The method also accepts masks for denser control.</p></section>';
const resultsOriginal='<section id="results"><h2>生成效果</h2><p>Select a clip to compare the input and the generated video.</p><div class="grid">'+gridIds.map(i=>tile(i)).join('')+'</div></section>';
const results='<section id="results"></section>';const cite='<section id="cite"><h2>论文引用</h2><p>Yu Zhou, Xiaoyan Yang, Lihan Zhang, Wei-Shi Zheng, Haibin Huang, Chi Zhang, and Xuelong Li. <b>Click2Insert: Video Object Insertion via Sparse Click Guidance.</b> ACM Multimedia 2026. '+link('paper','DOI ↗')+'</p><a href="#top">返回顶部 ↑</a></section>';

document.body.innerHTML='<div id="top">'+header+'<main><div class="hero">'+intro+({A:wall,B:demo,C:'<div class="wide"></div>',D:''}[V])+'</div>'+(D?band:'')+overview+results+cite+'</main></div><dialog aria-label="视频对比"><button class="close" aria-label="关闭">'+ic('cross')+'</button><div class="player"></div></dialog>';
const dialog=$('dialog');
const play=v=>v.play().catch(()=>{});
const stop=v=>v.pause();
const observed=new Set();
function resume(){
 all('video').forEach(v=>{
   if(v.closest('dialog'))return;
   if(dialog.open||document.hidden)stop(v);
   else if(v.matches('.auto')) (observed.has(v)&&!v.closest('.track .tile:hover')?play:stop)(v);
   else if(v.closest('.wide,.stage')&&!v.closest('.paused,.frozen')&&v.getBoundingClientRect().bottom>0)play(v);else if(v.closest('.stage'))stop(v);
 });
}
const watch=new IntersectionObserver(records=>{
 for(const r of records) r.isIntersecting?observed.add(r.target):observed.delete(r.target);
 resume();
});
all('.auto').forEach(v=>watch.observe(v));
all('.track .tile').forEach(t=>{t.onmouseenter=()=>stop($('video',t));t.onmouseleave=()=>{if(!dialog.open)play($('video',t))}});
document.addEventListener('visibilitychange',resume);
function sync(el){
 const [a,b]=all('video',el);
 a.ontimeupdate=()=>{
   if(!a.paused && b.readyState>=2 && Math.abs(b.currentTime-a.currentTime)>.085)b.currentTime=a.currentTime;
   const bar=$('input',el);
   if(bar&&a.duration)bar.value=a.currentTime/a.duration*1000;
 };
}
function pair(el,i){
 const j=gridIds.indexOf(i);
 el.classList.remove('paused');
 el.innerHTML='<div class="pair"><div>'+film(i,'src')+'<span>输入视频</span></div><div>'+film(i)+'<span>输出结果</span></div></div><div class="transport"><button class="prev" aria-label="上一个">'+ic('prev')+'</button><strong>'+clips[i].name+'</strong><button class="next" aria-label="下一个">'+ic('next')+'</button><input type="range" min="0" max="1000" value="0" aria-label="播放进度"><button class="toggle" aria-label="暂停">'+ic('pause')+'</button></div>';
 const vs=all('video',el);
 sync(el);vs.forEach(play);
 $('.prev',el).onclick=()=>pair(el,gridIds[(j+gridIds.length-1)%gridIds.length]);
 $('.next',el).onclick=()=>pair(el,gridIds[(j+1)%gridIds.length]);
 $('input',el).oninput=e=>vs.forEach(v=>{if(v.duration)v.currentTime=e.target.value*v.duration/1000});
 $('.toggle',el).onclick=$('.pair',el).onclick=()=>{
   const p=el.classList.toggle('paused');
   vs.forEach(p?stop:play);$('.toggle',el).innerHTML=ic(p?'play':'pause');
   $('.toggle',el).setAttribute('aria-label',p?'播放':'暂停');
 };
}
if(C)pair($('.wide'),34);
function expand(i){
 dialog.showModal();resume();pair($('.player'),i);
}
dialog.onclose=()=>{$('.player').replaceChildren();resume()};
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
all('[data-open]').forEach(b=>b.onclick=()=>expand(+b.dataset.open));
document.addEventListener('keydown',e=>{
 if(dialog.open){
   if(e.target.tagName!=='INPUT'&&['ArrowLeft','ArrowRight'].includes(e.key))$(e.key==='ArrowLeft'?'.prev':'.next',dialog).click();
 }
});
if(V==='B'){
 let current=23;
 const stage=$('.stage');
 function setMode(n){
   stage.className='stage mode'+n+(n===1?' frozen':'');
   all('[data-mode]').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
   all('video',stage).forEach(v=>{
     if(n===1){v.pause();v.currentTime=0}
     else play(v)
   });
 }
 function select(i){
   current=i;
   all('[data-select]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.select===i));
   stage.innerHTML=film(i,'src')+film(i)+'<div class="dots"></div><span class="tag">'+clips[i].name+'</span><button class="pause" aria-label="暂停">'+ic('pause')+'</button>';
   const v=$('video',stage);
   const plot=()=>{
     stage.style.aspectRatio=v.videoWidth+'/'+v.videoHeight;
     const f=clips[i].clicks[0];
     $('.dots',stage).innerHTML=['pos','neg'].flatMap(k=>f[k].map(([y,x])=>'<i class="'+k+'" style="left:'+100*x/v.videoWidth+'%;top:'+100*y/v.videoHeight+'%"></i>')).join('');
   };
   if(v.videoWidth)plot();else v.onloadedmetadata=plot;
   sync(stage);setMode(2);
   $('.pause').onclick=()=>{
     const p=stage.classList.toggle('paused');
     all('video',stage).forEach(p?stop:play);
     $('.pause').innerHTML=ic(p?'play':'pause');$('.pause').setAttribute('aria-label',p?'播放':'暂停');
   };
 }
 all('[data-select]').forEach(b=>b.onclick=()=>select(+b.dataset.select));
 all('[data-mode]').forEach(b=>b.onclick=()=>{setMode(+b.dataset.mode);$('.pause').innerHTML=ic('pause');$('.pause').setAttribute('aria-label','暂停')});
 $('.expand').onclick=()=>expand(current);
 select(current);
}



;(()=>{
const root=$('#results'),key='H2',info=['','','','斜线扫过时，插入的物体逐渐显现。悬停可暂停，拖动可对比。'];
root.className='rH2';
const shell=(body,tools='')=>'<div class="rhead"><div><h2>生成效果</h2><p>'+info[3]+'</p></div>'+tools+'</div>'+body;
const vid=(i,kind='vid',cls='run')=>film(i,kind,cls);
const name=i=>clips[i].name;
const num=x=>String(x).padStart(2,'0');
const open=i=>'<button class="zoom" aria-label="对比 '+name(i)+'" data-pop="'+i+'">'+ic('expand')+'</button>';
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
 const tabs='<div class="pick" id="compare-mode"><button data-mode-h="input">输入视频</button><button data-mode-h="compare">对比</button><button data-mode-h="result">输出结果</button></div>';
 const card=(i,big)=>'<div class="hybrid twin '+(big?'lead':'mini')+'">'+dual(i)+'<div class="edge"></div><div class="scrub" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="同步调整所有视频的对比位置 · '+name(i)+'"><b>'+ic('prev')+ic('next')+'</b></div><span class="label">'+name(i)+'</span>'+open(i)+'</div>';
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
;(()=>{
const entries=[['任务感知调制','模型为两种引导方式分别学习一组任务&nbsp;Token，一组用于稀疏点击，另一组用于稠密掩码。'],['空间感知损失','将稀疏点击映射为潜在空间中的权重图，仅在点引导训练时对流匹配损失加权。'],['块内时序注意力','模型根据标注帧在视频中的位置划分时间块。同一块内的帧通过注意力机制交换信息。']];
const copy=['模型架构','Click2Insert 根据物体描述和位置提示，在输入视频中插入物体。位置提示可以是点击或掩码。'];
const area=$('#overview');
area.className='ovD ovF';
const text={
 source:['输入视频','VAE 将待编辑的视频编码为潜在特征序列。','source concat'],
 condition:['引导条件','VAE 将点击图或掩码序列编码为空间引导信息。','condition concat task learn'],
 target:['训练目标','在流匹配训练中，模型先对目标视频编码，再向得到的潜在特征添加噪声。','target concat'],
 concat:['通道拼接','输入视频、引导条件和加噪后的目标视频各提供 16 个通道，沿通道维度拼接后输入 DiT。','source condition target concat dit'],
 text:['T5 文本编码器','T5 编码物体描述，视频 Token 通过交叉注意力读取这些文本特征。','text cross dit'],
 dit:['扩散 Transformer','多个依次堆叠的模块融合视频特征、空间引导和物体描述。','dit task cross temporal text concat output'],
 task:['任务感知调制','在浅层自注意力模块中，视频 Token 与当前引导方式对应的任务 Token 交互。','dit task tokens learn joint discard keep'],
 cross:['交叉注意力','视频 Token 通过交叉注意力读取 T5 编码的物体描述。','cross text dit'],
 temporal:['块内时序注意力','每一帧都能与同一时间块内的其他帧交换信息。','dit temporal chunks early late masked'],
 output:['输出视频','VAE 将去噪后的潜在特征解码为编辑后的视频。','dit output'],
 tokens:['视频 Token','旋转位置编码（RoPE）为视频 Token 提供位置信息。','task tokens joint keep'],
 learn:['任务 Token','模型根据点击或掩码两种引导方式，选取对应的一组可学习任务 Token。','task learn joint discard'],
 joint:['自注意力','任务 Token 和视频 Token 在同一序列中交互，只有更新后的视频 Token 进入下一步。','task tokens learn joint discard keep'],
 discard:['丢弃任务 Token','自注意力计算完成后，移除序列中与任务 Token 对应的输出。','task learn joint discard'],
 keep:['保留视频 Token','将更新后的视频 Token 传给 Transformer 的下一层。','task tokens joint keep'],
 chunks:['时间分块','将标注帧映射到潜在特征的时间轴上，按对应位置划分时间块。','temporal chunks early late masked'],
 early:['第 1 块','前两个位置属于同一个时间块，可以彼此关注。','temporal chunks early'],
 late:['第 2 块','后三个位置属于另一个时间块，可以彼此关注。','temporal chunks late'],
 masked:['已屏蔽','在这个时序注意力模块中，不同时间块的 Token 之间不计算注意力。','temporal masked']
};
const fig='<figure id="arch"><div class="panels">'+$('#panels').innerHTML+'</div><figcaption><i></i><div id="notice" aria-live="polite"></div><button id="clear" hidden>重置 '+ic('cross')+'</button></figcaption></figure>';
const base='<div class="ohead"><div><div class="overline"><i></i>方法概览</div><h2>'+copy[0]+'</h2><p>'+copy[1]+'</p></div></div>';
area.innerHTML=base+'<div id="mount">'+fig+'</div><div class="contrib">'+entries.map(([n,t],i)=>'<article><b>0'+(i+1)+'</b><h3>'+n+'</h3><p>'+t+'</p></article>').join('')+'</div>';
const box=$('#arch'),note=$('#notice'),units=all('[data-unit]',box),keys=new Set(),reset=$('#clear');
let pinned='',over='',focus='';
function paint(){
 const id=pinned||over||focus,x=text[id],selected=x?x[2].split(' '):[];
 const color=['task','learn','joint','discard'].includes(id)?'#bf6b09':['temporal','chunks','early','late','masked','tokens','keep'].includes(id)?'#255fc7':'#44526b';
 box.style.setProperty('--tone',color);
 for(const el of units){
  el.classList.toggle('dim',!!id&&!selected.includes(el.dataset.unit));
  el.classList.toggle('active',id===el.dataset.unit);
  if(el.hasAttribute('tabindex'))el.setAttribute('aria-pressed',String(pinned===el.dataset.unit));
 }
 if(box.dataset.show!==id){
  note.innerHTML=x?'<b>'+x[0]+'</b> '+x[1]:'悬停查看关联，点击固定说明。';
  box.dataset.show=id;
 }
 reset.hidden=!pinned;
}
function clear(){pinned=over=focus='';paint()}
function pin(k){pinned=pinned===k?'':k;paint()}
for(const g of units){
 const id=g.dataset.unit;g.setAttribute('aria-label',text[id][0]);
 if(!keys.has(id)){
  keys.add(id);g.setAttribute('tabindex','0');g.setAttribute('role','button');
  g.onfocus=()=>{if(g.matches(':focus-visible')){focus=id;paint()}};
  g.onblur=()=>{focus='';paint()};
  g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pin(id)}};
 }
 g.onpointerenter=e=>{if(e.pointerType!=='touch'){over=id;paint()}};
 g.onpointerleave=()=>{over='';paint()};
 g.onclick=()=>pin(id);
}
reset.onclick=clear;
const labels=all('text',box),vaes=all('path[fill="#fbe5d8"]',box);
const diff={"2": [[{"x": "350", "y": "121", "font-size": "16", "font-weight": "680", "fill": "#1b2637", "text-anchor": "middle"}, "DiT × N"], [{"x": "350", "y": "121", "font-size": "16", "font-weight": "680", "fill": "#1b2637", "text-anchor": "middle"}, "DiT (×N)"]], "11": [[{"x": "216", "y": "85", "font-size": "13", "font-weight": "550", "fill": "#5b697f", "text-anchor": "middle"}, "concat"], [{"x": "216", "y": "85", "font-size": "13", "font-weight": "550", "fill": "#5b697f", "text-anchor": "middle"}, "Concat"]], "12": [[{"x": "0", "y": "-3.5", "font-size": "14", "font-weight": "650", "fill": "#79420b", "text-anchor": "middle"}, "Self-attention"], [{"x": "0", "y": "-3.5", "font-size": "14", "font-weight": "650", "fill": "#79420b", "text-anchor": "middle"}, "Self Attn w/"]], "13": [[{"x": "0", "y": "13.5", "font-size": "14", "font-weight": "650", "fill": "#79420b", "text-anchor": "middle"}, "+ task modulation"], [{"x": "0", "y": "13.5", "font-size": "14", "font-weight": "650", "fill": "#79420b", "text-anchor": "middle"}, "Task Aware Mod"]], "14": [[{"x": "0", "y": "5.0", "font-size": "14", "font-weight": "650", "fill": "#713d2e", "text-anchor": "middle"}, "Cross-attention"], [{"x": "0", "y": "5.0", "font-size": "14", "font-weight": "650", "fill": "#713d2e", "text-anchor": "middle"}, "Cross Attn"]], "15": [[{"x": "0", "y": "-3.5", "font-size": "14", "font-weight": "650", "fill": "#194d9f", "text-anchor": "middle"}, "Intra-chunk"], [{"x": "0", "y": "-3.5", "font-size": "14", "font-weight": "650", "fill": "#194d9f", "text-anchor": "middle"}, "Intra-Chunk"]], "16": [[{"x": "0", "y": "13.5", "font-size": "14", "font-weight": "650", "fill": "#194d9f", "text-anchor": "middle"}, "temporal attention"], [{"x": "0", "y": "13.5", "font-size": "14", "font-weight": "650", "fill": "#194d9f", "text-anchor": "middle"}, "Tem Attn"]], "24": [[{"x": "202", "y": "70", "font-size": "14", "font-weight": "600", "fill": "#225dca", "text-anchor": "middle"}, "Video tokens"], [{"x": "202", "y": "70", "font-size": "14", "font-weight": "600", "fill": "#225dca", "text-anchor": "middle"}, "Video Token"]], "28": [[{"x": "65", "y": "118", "font-size": "14", "font-weight": "550", "fill": "#1b2637", "text-anchor": "middle"}, "Learnable"], [{"x": "68", "y": "128", "font-size": "14", "font-weight": "550", "fill": "#1b2637", "text-anchor": "middle"}, "Learnable"]], "29": [[{"x": "65", "y": "136", "font-size": "14", "font-weight": "650", "fill": "#b9650c", "text-anchor": "middle"}, "task tokens"], [{"x": "68", "y": "146", "font-size": "14", "font-weight": "650", "fill": "#b9650c", "text-anchor": "middle"}, "Task Token"]], "31": [[{"x": "139.5", "y": "242.0", "font-size": "15", "font-weight": "650", "fill": "#774509", "text-anchor": "middle"}, "Self-attention"], [{"x": "139.5", "y": "242.0", "font-size": "15", "font-weight": "650", "fill": "#774509", "text-anchor": "middle"}, "Attention"]], "33": [[{"x": "68", "y": "341", "font-size": "13", "font-weight": "550", "fill": "#b9650c", "text-anchor": "middle"}, "task tokens"], [{"x": "68", "y": "341", "font-size": "13", "font-weight": "550", "fill": "#b9650c", "text-anchor": "middle"}, "Task Token"]], "36": [[{"x": "202", "y": "341", "font-size": "13", "font-weight": "550", "fill": "#225dca", "text-anchor": "middle"}, "video tokens"], [{"x": "202", "y": "341", "font-size": "13", "font-weight": "600", "fill": "#225dca", "text-anchor": "middle"}, "Video Token"]], "39": [[{"x": "172", "y": "69", "font-size": "14", "font-weight": "550", "fill": "#1b2637", "text-anchor": "middle"}, "Video tokens grouped by annotation"], [{"x": "172", "y": "70", "font-size": "14", "font-weight": "600", "fill": "#225dca", "text-anchor": "middle"}, "Video Token Chunked by Annotation"]]};
const beforeZh=labels.slice(12,17).map(t=>t.parentNode.getAttribute('transform'));
const revised=true;
 box.classList.toggle('clean',revised);
 for(const [i,pair] of Object.entries(diff)){
  const [attrs,word]=pair[revised?1:0],el=labels[i];
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
  el.textContent=word;
 }
 if(revised){for(const [i,word] of Object.entries({"1": "模型总览", "3": "输入视频", "5": "引导条件", "7": "目标视频", "9": "+ 噪声", "10": "通道", "11": "拼接", "12": "任务感知调制", "13": "自注意力", "14": "交叉注意力", "15": "块内", "16": "时序注意力", "17": "“一位身穿", "18": "黑西装的男子”", "21": "输出视频", "23": "任务感知调制", "24": "视频 Token", "28": "可学习的", "29": "任务 Token", "31": "自注意力", "32": "丢弃", "33": "任务 Token", "35": "保留", "36": "视频 Token", "38": "块内时序注意力", "39": "按标注帧对视频 Token 分块", "41": "第 1 块", "42": "第 2 块", "43": "已屏蔽"}))labels[i].textContent=word;}else{const originalLabels=["a", "Model overview", "DiT (×N)", "Source", "VAE", "Condition", "VAE", "Target", "VAE", "+ Noise", "Channel", "Concat", "Self Attn w/", "Task Aware Mod", "Cross Attn", "Intra-Chunk", "Tem Attn", "“A man in a", "black suit…”", "T5", "VAE", "Output", "b", "Task-aware modulation", "Video Token", "···", "RoPE", "···", "Learnable", "Task Token", "+", "Attention", "Discard", "Task Token", "···", "Keep", "Video Token", "c", "Intra-chunk temporal attention", "Video Token Chunked by Annotation", "···", "Chunk 1", "Chunk 2", "Masked out", "···"];labels.forEach((el,i)=>{if(!diff[i])el.textContent=originalLabels[i]});}
 for(let i=12;i<=16;i++){
  const el=labels[i],attr=beforeZh[i-12];
  el.parentNode.setAttribute('transform',revised?attr.replace(' rotate(-90)',''):attr);
  if(revised){
    el.setAttribute('font-size','13');el.setAttribute('y',[-34,-16,-5,-5,14][i-12]);
    el.innerHTML=['任务感知','调制<tspan x="0" y="6">＋</tspan><tspan x="0" y="33">自注意力</tspan>','交叉<tspan x="0" y="14">注意力</tspan>','块内时序','注意力'][i-12];
  }
 }
 for(const v of vaes)v.setAttribute('stroke',revised?'none':'#f4c8b0');
 paint();
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape' && pinned && !dialog.open){e.preventDefault();clear()}
 });
 history.scrollRestoration='manual';
})();
