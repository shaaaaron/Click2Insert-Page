(()=>{
 const zh=document.documentElement.lang==='zh-CN';
 const bar=document.querySelector('#top > header .navlinks');
 const items=Array.from(bar.querySelectorAll('a[href^="#"]'));
 const paper=bar.lastElementChild;
 const rail=document.createElement('nav');
 rail.className='chapter-index';
 rail.setAttribute('aria-label',zh?'章节目录':'On this page');
 const home=document.createElement('a');
 home.href='#top';
 home.textContent=zh?'首页':'Home';
 rail.append(home);
 document.body.append(rail);
 const layout=matchMedia('(min-width:1001px) and (min-height:480px)');
 function current(){
   if(!items.some(a=>a.hasAttribute('aria-current')))home.setAttribute('aria-current','location');
   else home.removeAttribute('aria-current');
 }
 function arrange(){
   if(layout.matches)rail.append(...items);
   else for(const item of items)bar.insertBefore(item,paper);
   current();
 }
 const monitor=new MutationObserver(current);
 for(const item of items)monitor.observe(item,{attributes:true,attributeFilter:['aria-current']});
 layout.addEventListener('change',arrange);
 arrange();
})();