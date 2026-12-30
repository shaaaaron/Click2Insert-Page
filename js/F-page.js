(() => {
 const zh = document.documentElement.lang === 'zh-CN';
 const el = q => document.querySelector(q);
 const header = el('#top > header');
 const sections = [...header.querySelectorAll('.navlinks a[href^="#"]')]
   .map(a=>[a, document.getElementById(a.hash.slice(1))]).filter(([,section])=>section);
 let active, pending=false;
 function syncNav() {
   pending=false;
   const edge=header.offsetHeight + Math.min(120,innerHeight*.15);
   const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-2;
   let current=null;
   for(const [a,section] of sections) {
     if(atEnd || section.getBoundingClientRect().top<=edge) current=a;
   }
   if(current===active)return;
   active?.removeAttribute('aria-current');
   current?.setAttribute('aria-current','location');
   active=current;
 }
 function measureNav(){
   document.documentElement.style.setProperty('--bar-height',header.offsetHeight+'px');
   syncNav();
 }
 measureNav();
 new ResizeObserver(measureNav).observe(header);
 window.addEventListener('scroll',()=>{
   if(!pending){pending=true;requestAnimationFrame(syncNav)}
 },{passive:true});
 window.addEventListener('resize',measureNav);
 window.addEventListener('pageshow',syncNav);
 const venue = el('.intro .kicker');
 el('.intro .headline').after(venue);
 el('.intro .summary')?.remove();
 const paper = el('.navlinks a[href="'+links.arxiv+'"]');
 if (paper) paper.href = links.paper;
 el('#overview .contrib').querySelectorAll('article > b').forEach(n => n.remove());
 const pointer = matchMedia('(hover: hover) and (pointer: fine)');
 function updateHint(){
   el('#results .rhead p').textContent = pointer.matches
     ? (zh ? '移动鼠标，对比插入前后的效果。' : 'Move your cursor over any clip to compare all videos.')
     : (zh ? '左右滑动，对比插入前后的效果。' : 'Swipe across any clip to compare all videos.');
 }
 updateHint();
 pointer.addEventListener('change',updateHint);
 const cite = el('#cite');
 const papers = [
  {name:'Click2Insert', title:'Click2Insert: Video Object Insertion via Sparse Click Guidance',
   authors:'Yu Zhou, Xiaoyan Yang, Lihan Zhang, Wei-Shi Zheng, Haibin Huang, Chi Zhang, and Xuelong Li.',
   url:links.paper,venue:'ACM Multimedia 2026',bib:`@inproceedings{zhou2026click2insert,
  title     = {{Click2Insert}: Video Object Insertion via Sparse Click Guidance},
  author    = {Zhou, Yu and Yang, Xiaoyan and Zhang, Lihan and Zheng, Wei-Shi and
               Huang, Haibin and Zhang, Chi and Li, Xuelong},
  booktitle = {Proceedings of the 34th ACM International Conference on Multimedia},
  pages     = {16085--16094},
  year      = {2026},
  doi       = {10.1145/3767308.3835332}
}`},
  {name:'RefVideo-6M',title:'RefVideo-6M: A Reliable Reference-Based Dataset for Instructional Video Editing',
   authors:'Bojia Zi, Xiaoyan Yang, Yu Zhou, Ruijie Sun, Lihan Zhang, Bin Liang, Kam-Fai Wong, Haibin Huang, Chi Zhang, and Xuelong Li.',
   url:'https://arxiv.org/abs/2608.26101',venue:'arXiv 2026',bib:`@article{zi2026refvideo6m,
  title   = {{RefVideo-6M}: A Reliable Reference-Based Dataset for
             Instructional Video Editing},
  author  = {Zi, Bojia and Yang, Xiaoyan and Zhou, Yu and Sun, Ruijie and
             Zhang, Lihan and Liang, Bin and Wong, Kam-Fai and Huang, Haibin and
             Zhang, Chi and Li, Xuelong},
  journal = {arXiv preprint arXiv:2608.26101},
  year    = {2026}
}`}
 ];
 const heading=cite.querySelector('h2'), back=cite.querySelector('a[href="#top"]');
 heading.textContent=zh?'论文引用':'Citations';
 cite.replaceChildren(heading,back);
 for (const {name,title,authors,url,venue,bib} of papers) {
  const entry=document.createElement('article');
  entry.className='paper-reference';
  entry.innerHTML=`<div><h3><a href="${url}" target="_blank" rel="noopener">${title} ${ic('ext')}</a></h3><p>${authors} <span>${venue}.</span></p></div>`;
  back.before(entry);
 const label = zh ? '复制 BibTeX' : 'Copy BibTeX';
 const button = document.createElement('button');
 button.className = 'bib-copy';
 button.type = 'button';
 button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/></svg><span aria-live="polite"></span>';
 const status = button.querySelector('span');
 status.textContent = label;
 button.setAttribute('aria-label',label+' · '+name);
 entry.append(button);
 const fallback = document.createElement('textarea');
 fallback.readOnly = true;
 fallback.value = bib;
 fallback.hidden = true;
 fallback.setAttribute('aria-label','BibTeX');
 entry.append(fallback);
 let timeout;
 button.addEventListener('click',async () => {
   clearTimeout(timeout);
   let ok = false;
   try {
     await navigator.clipboard.writeText(bib);
     ok = true;
   } catch {
     fallback.hidden = false;
     fallback.focus({preventScroll:true});
     fallback.select();
     try { ok = document.execCommand('copy'); } catch {}
     if (ok) button.focus({preventScroll:true});
   }
   fallback.hidden = ok;
   if (!ok) {
     status.textContent = zh ? '请手动复制' : 'Copy manually';
     return;
   }
   status.textContent = zh ? '已复制' : 'Copied';
   button.classList.add('copied');
   timeout = setTimeout(()=>{status.textContent=label;button.classList.remove('copied')},1900);
 });
 }
})();
