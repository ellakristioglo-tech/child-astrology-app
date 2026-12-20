(() => {
  const logo = 'eluna/Vera-Eluna-Rays.png';
  const sections = new Set(['methods-hub','children','family-scent','tarot','notes','consultation','method','learning','sports','tips','settings']);
  const home = document.getElementById('home');
  const frame = document.createElement('iframe');
  frame.title = 'Vera Eluna';
  frame.id = 'vera-dashboard';
  let loadedLanguage;
  let nextHash = '';
  const code = () => currentLanguage === 'ua' ? 'uk' : currentLanguage;
  function refresh() {
    const retry = document.getElementById('vera-retry');
    if (retry) retry.textContent = ({ru:'Загрузить снова', uk:'Завантажити знову', en:'Reload', nl:'Opnieuw laden'})[code()] || 'Reload';
    if (!window.CAAuth?.isAuthed() || document.querySelector('.launch-gate')) return;
    if (loadedLanguage === code()) return;
    loadedLanguage = code();
    home.classList.remove('vera-ready');
    frame.src = 'eluna/index.html?ui=4&lang=' + encodeURIComponent(loadedLanguage) + nextHash;
    nextHash = '';
    if (!frame.isConnected) home.prepend(frame);
  }
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow || !frame.isConnected || !window.CAAuth?.isAuthed()) return;
    const message = event.data || {};
    if (message.eluna === 'ready') {
      installNavigation();
      home.classList.add('vera-ready');
      requestAnimationFrame(() => document.body.classList.add('vera-mounted'));
    }
    if (!home.classList.contains('active') || document.querySelector('.launch-gate, #auth-gate:not([hidden])')) return;
    if (message.eluna === 'section' && sections.has(message.code)) {
      if (message.code === 'methods-hub') window.openMethodsHub();
      else window.showSection(message.code);
      window.scrollTo(0,0);
      document.querySelector('.main-content').scrollTop = 0;
    }
    if (message.eluna === 'language' && ['ru','uk','en','nl'].includes(message.code)) {
      nextHash = ['today','portrait','family','book','more','about','logo'].includes(message.tab) ? '#' + message.tab : '';
      window.changeLanguage(message.code === 'uk' ? 'ua' : message.code);
      refresh();
    }
  });
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.brand-logo, #auth-gate .ag-logo').forEach(img => {
      img.src = logo;
      img.alt = 'Vera Eluna · Child Astrology';
    });
    refresh();
  });
  window.addEventListener('ca:authed', refresh);
  document.addEventListener('app:language-changed', refresh);
  document.addEventListener('app:launch-gate-changed', () => requestAnimationFrame(refresh));

  const main = document.querySelector('.main-content');
  const app = main.closest('.app');
  const header = document.createElement('div');
  const dock = document.createElement('nav');
  header.className = 'vera-head';
  dock.className = 'vera-dock';
  function dashboard(hash) {
    frame.contentWindow.location.hash = hash;
    window.showSection('home');
    window.scrollTo(0,0);
  }
  function installNavigation() {
    const doc = frame.contentDocument;
    const links = [...doc.querySelectorAll('.dock a')];
    if (!links.length) return;
    dock.replaceChildren();
    for (const link of links) {
      const button = document.createElement('button');
      button.type = 'button';
      button.append(document.importNode(link.querySelector('svg'),true), link.textContent);
      if (link.hash === '#more') button.setAttribute('aria-current','page');
      button.onclick = () => dashboard(link.hash);
      dock.append(button);
    }
    const back = document.createElement('button');
    back.type = 'button';
    back.setAttribute('aria-label',({ru:'Назад',uk:'Назад',en:'Back',nl:'Terug'})[code()]);
    back.innerHTML = '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>';
    back.onclick = () => {
      const id = main.querySelector('.section.active')?.id;
      if (main.querySelector('#methods-hub button[data-section="'+id+'"]') && fromHub) window.openMethodsHub();
      else dashboard('#more');
    };
    const brand = document.createElement('button');
    brand.type = 'button';
    brand.append(document.importNode(doc.querySelector('header .signature'),true));
    brand.onclick = () => dashboard('#today');
    const select = document.importNode(doc.querySelector('header select'),true);
    select.value = doc.querySelector('header select').value;
    select.onchange = () => {
      const lang = ['ru','nl','en','ua'][select.value];
      document.querySelector('.lang-btn[data-language="'+lang+'"]')?.click();
    };
    header.replaceChildren(back,brand,select);
    if (!header.isConnected) {
      main.prepend(header);
      app.append(dock);
      app.classList.add('vera-shell');
    }
    decorate();
  }
  const drawings = {
    method:'M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z',
    sports:'M3 19L10 6L14 13L17 9L22 19ZM7 12L10 14L12 11M17 3v3M15.5 4.5h3',
    learning:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
    tips:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2',
    consultation:'M4 17C-2 8 7 1 15 4S24 20 11 20Q9 20 8 19L3 21Z M8 10h8M8 14h5',
    support:'M12 21C-8 9 6 -2 12 7C18 -2 32 9 12 21Z'
  };
  let fromHub = false;
  let previous;
  function decorate() {
    const section = main.querySelector('.section.active');
    if (!section) return;
    if (previous !== section.id) {
      fromHub = previous === 'methods-hub';
      previous = section.id;
      main.scrollTop = 0;
    }
    const empty = section.querySelector('#consultantChild:disabled');
    if (empty && !empty.options[0]?.value?.match(/^\d+$/) && !section.querySelector('.vera-profile')) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'vera-profile';
      button.dataset.section = 'children';
      button.textContent = ({ru:'Добавить ребёнка',uk:'Додати дитину',en:'Add a child',nl:'Kind toevoegen'})[code()] + ' →';
      empty.parentElement.after(button);
    }
    const title = section.querySelector('.card-title,.methods-hub-title')?.firstChild;
    if (title?.nodeType === 3 && /^\s*\p{Extended_Pictographic}/u.test(title.data))
      title.data = title.data.replace(/^\s*\p{Extended_Pictographic}\uFE0F?\s*/u,'');
    section.querySelectorAll('.methods-hub-icon:not(:has(svg))').forEach(el => {
      const path = drawings[el.parentElement.dataset.section];
      if (!path) return;
      el.setAttribute('aria-hidden','true');
      el.innerHTML = '<svg viewBox="0 0 24 24"><path d="'+path+'"/></svg>';
    });
  }
  new MutationObserver(decorate).observe(main,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
})();
