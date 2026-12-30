(() => {
  document.title = 'Click2Insert · Video Object Insertion via Sparse Click Guidance';
  const logo = new Image(1800,422);
  logo.alt = 'Click2Insert';
  logo.src = 'assets/wordmark.png';
  document.querySelector('#top > header a.brand').replaceChildren(logo);
  document.querySelector('.intro .kicker').innerHTML = 'ACM Multimedia <span>2026</span>';
  const zh = document.documentElement.lang === 'zh-CN';
  const nav = document.querySelector('#top > header nav');
  const language = document.createElement('div');
  language.className = 'language';
  language.setAttribute('role', 'group');
  language.setAttribute('aria-label', zh ? '切换语言' : 'Language');
  const variants = [
    ['zh-CN', '中', '中文', 'index-zh.html'],
    ['en', 'EN', 'English', 'index.html']
  ];
  for (const [lang, label, name, target] of variants) {
    const current = lang === document.documentElement.lang;
    const item = document.createElement(current ? 'strong' : 'a');
    item.lang = lang;
    item.textContent = label;
    item.setAttribute('aria-label', name);
    item.title = name;
    if (current) item.setAttribute('aria-current', 'true');
    else {
      item.hreflang = lang;
      item.href = target;
    }
    language.append(item);
  }
  nav.append(language);

  // Keep the same part of the page in view even when translations wrap differently.
  const other = language.querySelector('a');
  const sections = [...document.querySelectorAll('main > section, #data > article')];
  const bar = nav.parentElement;
  const selected = selector => document.querySelector(selector + '[aria-pressed="true"]');
  other.addEventListener('click', () => {
    const line = bar.offsetHeight + 8;
    let id = 'top', progress = 0;
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      id = 'cite';
    } else {
      const section = sections.filter(el => el.getBoundingClientRect().top <= line).at(-1);
      if (section) {
        const rect = section.getBoundingClientRect();
        id = section.id;
        progress = Math.max(0, (bar.offsetHeight - rect.top) / rect.height);
      }
    }
    const example = [...document.querySelectorAll('.example-picker button')].indexOf(selected('.example-picker button'));
    const clip = selected('.thumbs button')?.dataset.select;
    const mode = selected('.demo [data-mode]')?.dataset.mode;
    const sweep = selected('[data-mode-h]')?.dataset.modeH;
    other.hash = 'read=' + [id, progress.toFixed(5), example, clip, mode, sweep].join(',');
  });
  if (location.hash.startsWith('#read=')) {
    const [id, fraction, example, clip, mode, sweep] = location.hash.slice(6).split(',');
    const section = sections.find(el => el.id === id);
    function restore(selector, key, value) {
      const button = [...document.querySelectorAll(selector)].find(b => b.dataset[key] === value);
      if (button && button.getAttribute('aria-pressed') !== 'true') button.click();
    }
    if (+example > 0) document.querySelectorAll('.example-picker button')[+example]?.click();
    restore('.thumbs button', 'select', clip);
    restore('.demo [data-mode]', 'mode', mode);
    restore('[data-mode-h]', 'modeH', sweep);
    const progress = Math.min(1, Math.max(0, Number(fraction) || 0));
    requestAnimationFrame(() => {
      const rect = section?.getBoundingClientRect();
      const y = rect ? scrollY + rect.top - bar.offsetHeight + progress * rect.height : 0;
      window.scrollTo({top:y,behavior:'instant'});
      history.replaceState(null, '', section ? '#' + section.id : '#top');
    });
  }
})();
