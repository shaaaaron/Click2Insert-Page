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
const byline='<div class="credits"><div class="names">'+authors.map(([name,id])=>'<span>'+name+'<sup>'+id+'</sup></span>').join('')+'</div><div class="aff"><span><sup>1</sup> TeleAI, China Telecom</span><span><sup>2</sup> Sun Yat-sen University</span></div><div class="notes"><span><sup>*</sup> Equal contribution</span><span><sup>†</sup> Intern at TeleAI</span><span><sup>‡</sup> Corresponding authors</span></div></div>';
const branding=D?'<i class="dot"></i>':ic('mouse');
const header='<header><nav><a class="brand" href="#top">'+branding+'Click2Insert</a><div class="navlinks"><a href="#overview">Overview</a><a href="#results">Results</a>'+link('dataset','Dataset')+'<a href="#cite">Cite</a>'+(!D?link('arxiv','Paper '+ic('ext')):'')+'</div></nav></header>';
const actions='<div class="actions">'+(split?'<a class="primary" href="#results">'+ic('play')+' Explore results</a>':link('paper',ic('paper')+' ACM DL'))+link('arxiv',ic(D?'menu':'paper')+' arXiv')+link('dataset',ic('data')+' Dataset')+'</div>';
const logo='<h1>'+(D?'Click<span class="two">2</span>Inser<span class="end">t</span>':'<img alt="Click2Insert" src="assets/click2insert.gif">')+'</h1>';
const head='<div class="headline">Video Object Insertion <em>via Sparse Click Guidance</em></div>';
const venue='<div class="kicker"><i class="dot"></i>'+(D?'Video Object Insertion &nbsp;·&nbsp; ':'')+'ACM Multimedia 2026</div>';
const intro='<div class="intro">'+(C?logo+head+venue:venue+logo+head)+byline+(split?'<p class="summary">Describe an object. Mark its location on a few keyframes.<br>See it appear in the video.</p>':'')+actions+'</div>';
const media=(i,k='vid')=>'media/'+i+'_'+k+'.mp4';
const film=(i,k='vid',cls='')=>'<video class="'+cls+'" muted loop playsinline preload="auto" src="'+media(i,k)+'"></video>';
const gridIds=[23,34,62,50,17,61,21,6,44,56,60,16];
function tile(i,num){
 const caption=num!=null?String(num+1).padStart(2,'0'):clips[i].name;
 return '<button data-open="'+i+'" class="tile" aria-label="View '+clips[i].name+'">'+film(i,'vid','auto')+'<span>'+caption+'</span><b>'+ic('expand')+'</b></button>';
}
const wall='<div class="wall">'+[[23,50,62],[34,17,61]].map(col=>'<div>'+col.map(i=>tile(i)).join('')+'</div>').join('')+'</div>';
const choices=[23,34,50,17,62,21];
const demo='<div class="demo"><div class="stage"></div><div class="tools"><div class="modes">'+['Original','Clicks','Result'].map((v,i)=>'<button data-mode="'+i+'">'+v+'</button>').join('')+'</div><button class="expand" aria-label="Compare videos">'+ic('expand')+'</button></div><div class="thumbs">'+choices.map(i=>'<button aria-label="'+clips[i].name+'" title="'+clips[i].name+'" data-select="'+i+'">'+film(i)+'</button>').join('')+'</div></div>';
const reels=[62,23,34,50,17,61,21,6].map((i,n)=>tile(i,n)).join('');
const band='<div class="marquee"><div class="track"><div>'+reels+'</div><div>'+reels+'</div></div></div><div class="hint">Hover to pause &nbsp;·&nbsp; Click a clip to view fullscreen</div>';
const overview='<section id="overview"><h2>Overview</h2><p>Click2Insert inserts an object into an existing video using a text description and a few clicks on selected frames. Positive clicks mark where the object should appear. Negative clicks mark areas to keep clear. The method also accepts masks for denser control.</p></section>';
const resultsOriginal='<section id="results"><h2>Results</h2><p>Select a clip to compare the input and the generated video.</p><div class="grid">'+gridIds.map(i=>tile(i)).join('')+'</div></section>';
const results='<section id="results"></section>';const cite='<section id="cite"><h2>Citation</h2><p>Yu Zhou, Xiaoyan Yang, Lihan Zhang, Wei-Shi Zheng, Haibin Huang, Chi Zhang, and Xuelong Li. <b>Click2Insert: Video Object Insertion via Sparse Click Guidance.</b> ACM Multimedia 2026. '+link('paper','DOI ↗')+'</p><a href="#top">Back to top ↑</a></section>';

document.body.innerHTML='<div id="top">'+header+'<main><div class="hero">'+intro+({A:wall,B:demo,C:'<div class="wide"></div>',D:''}[V])+'</div>'+(D?band:'')+overview+results+cite+'</main></div><dialog aria-label="Video comparison"><button class="close" aria-label="Close">'+ic('cross')+'</button><div class="player"></div></dialog>';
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
 el.innerHTML='<div class="pair"><div>'+film(i,'src')+'<span>Input</span></div><div>'+film(i)+'<span>Click2Insert</span></div></div><div class="transport"><button class="prev" aria-label="Previous">'+ic('prev')+'</button><strong>'+clips[i].name+'</strong><button class="next" aria-label="Next">'+ic('next')+'</button><input type="range" min="0" max="1000" value="0" aria-label="Playback position"><button class="toggle" aria-label="Pause">'+ic('pause')+'</button></div>';
 const vs=all('video',el);
 sync(el);vs.forEach(play);
 $('.prev',el).onclick=()=>pair(el,gridIds[(j+gridIds.length-1)%gridIds.length]);
 $('.next',el).onclick=()=>pair(el,gridIds[(j+1)%gridIds.length]);
 $('input',el).oninput=e=>vs.forEach(v=>{if(v.duration)v.currentTime=e.target.value*v.duration/1000});
 $('.toggle',el).onclick=$('.pair',el).onclick=()=>{
   const p=el.classList.toggle('paused');
   vs.forEach(p?stop:play);$('.toggle',el).innerHTML=ic(p?'play':'pause');
   $('.toggle',el).setAttribute('aria-label',p?'Play':'Pause');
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
   stage.innerHTML=film(i,'src')+film(i)+'<div class="dots"></div><span class="tag">'+clips[i].name+'</span><button class="pause" aria-label="Pause">'+ic('pause')+'</button>';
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
     $('.pause').innerHTML=ic(p?'play':'pause');$('.pause').setAttribute('aria-label',p?'Play':'Pause');
   };
 }
 all('[data-select]').forEach(b=>b.onclick=()=>select(+b.dataset.select));
 all('[data-mode]').forEach(b=>b.onclick=()=>{setMode(+b.dataset.mode);$('.pause').innerHTML=ic('pause');$('.pause').setAttribute('aria-label','Pause')});
 $('.expand').onclick=()=>expand(current);
 select(current);
}
