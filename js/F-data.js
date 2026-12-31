(() => {
  const zh = document.documentElement.lang === 'zh-CN';
  const examples = [
    ['pairs', 878, 506],
    ['construction', 1020, 386],
    ['motion-and-lighting', 932, 474]
  ];
  const rows = zh ? [
    ['数据集内容', '数据集内容',
     '每个样本包含一对视频、实例掩码和文本描述。以帆船为例，移除帆船后的背景视频是输入，保留帆船的原视频是训练目标。',
     '每组示例左上是背景视频，左下是物体掩码，右侧是原视频和对应的插入指令。',
     '六组视频配对示例，包括草莓、鹦鹉、身穿黄衣的人、帆船、玻璃球和热气球。'],
    ['数据构建', '数据构建',
     '以热气球为例，先在原视频中定位气球，再逐帧跟踪它的轮廓，得到实例掩码。根据掩码移除气球，生成背景视频。',
     '文本描述记录物体的外观。训练时，还可以从掩码中采样点击位置。',
     '热气球示例展示如何生成实例掩码、背景视频和物体描述。'],
    ['场景示例', '运动与光影',
     '镜头移动时，物体在画面中的位置会改变。水面的倒影、地上的影子，也可能随物体一起变化。',
     '斜线扫过时，原视频逐渐覆盖移除物体后的背景。每行展示同一类场景的五组样本。',
     '五行示例依次展示刚体运动、非刚体运动、相机运动、反射与折射、光与影。']
  ] : [
    ['Video pairs', 'What’s in a video pair?',
     'How would a sailboat look on an empty stretch of water? We start with a clip that already contains the boat. Removing it gives us the input video. The original clip is the training target.',
     'In each example, the background and object mask are on the left. The original video and insertion prompt are on the right.',
     'Six pairs featuring a strawberry, a macaw, a person in yellow, a sailboat, a glass sphere and a hot air balloon.'],
    ['Construction', 'From footage to pairs',
     'Take the hot air balloon. We locate it in the original footage and trace its outline across frames to build an instance mask. We then use the mask to remove the balloon and create the background video.',
     'A caption describes the object. During training, we can also sample clicks from the mask.',
     'The hot air balloon example shows how to obtain an instance mask, a background video and an object caption.'],
    ['Scenes', 'Across motion and light',
     'Camera motion can shift an object’s position in the frame. Shadows and reflections can move with the object.',
     'As the line sweeps across each pair, the original footage replaces the background. Each row shows five examples of the same type of motion or lighting.',
     'Five rows show rigid motion, non-rigid motion, camera movement, reflection and refraction, and light and shadow.']
  ];
  const data = document.createElement('section');
  data.id = 'data';
  data.setAttribute('aria-label', zh ? '数据集' : 'Dataset');
  data.innerHTML = rows.map(([name, title, intro, note, alt], i) => {
    const [file, w, h] = examples[i];
    const link = i === rows.length-1 ? `<a class="obtn" href="${links.dataset}" target="_blank" rel="noopener">${ic('data')}${zh?'查看数据集':'Explore the dataset'}${ic('ext')}</a>` : '';
    return `<article id="data-${file}" aria-label="${name}">
      <div class="data-copy">
        <h2>${title}</h2>
        <p>${intro}</p><p>${note}</p>
      </div>
      <figure><img width="${w}" height="${h}" loading="lazy" decoding="async" src="assets/${file}.gif" alt="${alt}"></figure>
      ${link}
    </article>`;
  }).join('');
  const stats = document.createElement('header');
  stats.className='data-scale';
  stats.innerHTML=`<h2>${zh?'数据集':'Dataset'}</h2><p class="release-line"><span><b>1M+</b> ${zh?'视频':'videos'}</span><i>·</i><span><b>810K+</b> ${zh?'物体实例':'object instances'}</span></p>`;
  data.prepend(stats);

  const cases=data.querySelector('#data-motion-and-lighting');
  const categories=[
    ['motion-and-lighting',zh?'运动与光影':'Motion & light',rows[2][2],rows[2][4]],
    ['object-categories',zh?'物体类别':'Objects',
     zh?'从树枝上的鹦鹉到桌上的牛油果，看看不同物体在画面中占据的位置和大小。':'The examples range from a close-up of a strawberry to a sailboat in the distance.',
     zh?'五行分别为动物、人物、配饰、食物和景物。':'Animals, people, accessories, food and scenery.'],
    ['object-settings',zh?'场景与尺度':'Settings',
     zh?'同样是添加一个物体，室内餐桌上的盘子和远处天空中的热气球，在画面里需要的空间各不相同。':'A plate fills much of a tabletop shot, while a distant hot air balloon takes up only a small patch of sky.',
     zh?'五行分别为室外物体、室内物体、静止物体、微小物体和图形装饰。':'Outdoor, indoor, static and tiny objects, followed by graphic decorations.']
  ];
  const title=cases.querySelector('h2');
  title.textContent=zh?'场景示例':'Scene Gallery';
  const pick=document.createElement('div');
  pick.className='pick example-picker';
  pick.setAttribute('role','group');
  pick.setAttribute('aria-label',zh?'示例类别':'Example category');
  const media=cases.querySelector('figure');
  media.id='examples-media';
  const desc=cases.querySelector('p');
  desc.setAttribute('aria-live','polite');
  desc.setAttribute('aria-atomic','true');
  desc.className='scene-description';
  // Stack all summaries so the longest one sets the height at each viewport width.
  const summaries=categories.map(([, ,text])=>{
    const span=document.createElement('span');
    span.textContent=text;
    return span;
  });
  desc.replaceChildren(...summaries);
  desc.nextElementSibling.textContent=zh?'斜线从左向右扫过，逐渐显现移除物体前的原视频。':'The diagonal wipe reveals the original video over the background clip.';
  title.after(pick);
  const images=[media.querySelector('img')];
  function choose(i){
    const [file,,,alt]=categories[i];
    if(!images[i]){
      const img=new Image(932,474);
      img.alt=alt;
      img.src='assets/'+file+'.gif';
      images[i]=img;
    }
    media.replaceChildren(images[i]);
    summaries.forEach((span,k)=>span.setAttribute('aria-hidden',String(k!==i)));
    Array.from(pick.children).forEach((btn,k)=>{
      btn.classList.toggle('on',k===i);
      btn.setAttribute('aria-pressed',String(k===i));
    });
  }
  categories.forEach((row,i)=>{
    const btn=document.createElement('button');
    btn.type='button';
    btn.textContent=row[1];
    btn.setAttribute('aria-controls','examples-media');
    btn.onclick=()=>choose(i);
    pick.append(btn);
  });
  choose(0);
  const method = document.querySelector('#overview');
  const methodLink = document.querySelector('.navlinks a[href="#overview"]');
  const methodLabel = zh ? '方法' : 'Method';
  methodLink.textContent = methodLabel;
  method.querySelector('.overline').lastChild.textContent = methodLabel;
  method.before(data);
  const nav = document.querySelector('.navlinks a[href="'+links.dataset+'"]');
  if (nav) {
    methodLink.before(nav);
    nav.href = '#data';
    nav.removeAttribute('target');
    nav.removeAttribute('rel');
  }
  if (location.hash.startsWith('#data')) {
    const target = document.getElementById(location.hash.slice(1));
    if(target) requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant'}));
  }
})();
