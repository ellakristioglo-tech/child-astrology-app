(() => {
  const logo = 'eluna/Vera-Eluna-Rays.png';
  const sections = new Set(['children','family-scent','tarot','notes','consultation','method','learning','sports','tips','settings']);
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
    frame.src = 'eluna/index.html?lang=' + encodeURIComponent(loadedLanguage) + nextHash;
    nextHash = '';
    if (!frame.isConnected) home.prepend(frame);
  }
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow || !frame.isConnected || !window.CAAuth?.isAuthed()) return;
    const message = event.data || {};
    if (message.eluna === 'ready') home.classList.add('vera-ready');
    if (!home.classList.contains('active') || document.querySelector('.launch-gate, #auth-gate:not([hidden])')) return;
    if (message.eluna === 'section' && sections.has(message.code)) {
      window.showSection(message.code);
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
})();
