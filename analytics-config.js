// Force the current launch consent screen once for existing installations.
// After the user confirms it, the gate will not repeat on every app open.
(function refreshLaunchConsentOnce() {
  const refreshKey = 'child_astrology_consent_refresh_20260902_v1';
  const parentKey = 'child_astrology_parent_confirmed_v1';
  try {
    if (!localStorage.getItem(refreshKey)) {
      localStorage.removeItem(parentKey);
      localStorage.setItem(refreshKey, '1');
    }
  } catch (_) {}
})();

// Production GA4 stream for childastrologyapp.com
window.CHILD_ASTROLOGY_ANALYTICS = Object.freeze({
  measurementId: 'G-SZHFB9KVM4',
  dashboardUrl: 'https://analytics.google.com/analytics/web/'
});

(function addTomaKristiogloCredit(){
  'use strict';
  function installStyle(){
    if(document.getElementById('tomaKristiogloCreditStyle'))return;
    const style=document.createElement('style');
    style.id='tomaKristiogloCreditStyle';
    style.textContent='.toma-kristioglo-credit{margin:22px 0 8px;text-align:center;color:rgba(255,255,255,.82);font-size:13px;font-weight:600;letter-spacing:.06em}.toma-kristioglo-credit::before{content:"✦ ";color:#d4af37}.toma-kristioglo-credit::after{content:" ✦";color:#d4af37}';
    document.head.appendChild(style);
  }
  function renderCredit(){
    const root=document.getElementById('familyScentApp');
    if(!root)return;
    installStyle();
    let credit=root.querySelector('.toma-kristioglo-credit');
    if(!credit){
      credit=document.createElement('div');
      credit.className='toma-kristioglo-credit';
      root.appendChild(credit);
    }
    credit.textContent='Scent concept by Toma Kristioglo';
  }
  window.addEventListener('load',()=>{
    const root=document.getElementById('familyScentApp');
    if(!root)return;
    renderCredit();
    new MutationObserver(()=>renderCredit()).observe(root,{childList:true,subtree:false});
  },{once:true});
})();

(function loadPostConsentGuide(){
  if(document.querySelector('script[data-post-consent-guide]'))return;
  const script=document.createElement('script');
  script.src='onboarding-guide.js?v=20261005a';
  script.dataset.postConsentGuide='1';
  document.head.appendChild(script);
})();

(function makeAllConsultationChipsAnswer(){
  'use strict';
  document.addEventListener('click',function(event){
    const chip=event.target.closest('.consultant-chip[data-topic]');
    if(!chip||chip.disabled)return;
    window.setTimeout(function(){
      const input=document.getElementById('consultantQuestion');
      const send=document.getElementById('consultantSend');
      if(!input||!send||send.disabled)return;
      if(!input.value.trim())input.value=chip.textContent.trim();
      if(!input.value.trim())return;
      send.click();
    },0);
  });
})();

(function loadConsultationMethodFix(){
  if(document.querySelector('script[data-consultation-method-fix]'))return;
  const script=document.createElement('script');
  script.src='consultation-method-fix.js?v=20260902c';
  script.dataset.consultationMethodFix='1';
  document.head.appendChild(script);
})();

(function loadConsultationLanguageSync(){
  if(document.querySelector('script[data-consultation-language-sync]'))return;
  const script=document.createElement('script');
  script.src='consultation-language-sync.js?v=20260902a';
  script.dataset.consultationLanguageSync='1';
  document.head.appendChild(script);
})();
