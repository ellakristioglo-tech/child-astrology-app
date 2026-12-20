/* ================================================================
   Child Astrology — e-mail sign-in gate
   Shows AFTER the compliance launch gate, BEFORE the app.
   Layout matches the reference mockup: centered, minimal.
   No build step, no inline script (CSP-safe). Load order in
   index.html:  vendor/supabase.js  ->  auth-gate.js (defer)
   ================================================================ */
(function () {
  'use strict';

  /* ==== CONFIG — Supabase project (Project Settings -> API) ====
     The publishable/anon key is safe in client code. */
  var SUPABASE_URL = 'https://hcxwzsvicihnkmlrsftv.supabase.co';
  var SUPABASE_ANON_KEY = 'sb_publishable_2bOBvAgrLzuhfPH7LVA0nQ_qqxRJakF';
  /* ============================================================= */

  var AUTHED_KEY  = 'ca_authed';
  var LANG_KEY    = 'language';
  var PARENT_KEY  = 'child_astrology_parent_confirmed_v1';   // set by the compliance gate
  var DEFAULT_LANG = 'nl';
  var LANGS = ['nl', 'ru', 'ua', 'en'];

  var I18N = {
    nl: {
      h1:'Maak kennis met de wereld van je kind',
      sub:'Maak een profiel voor je kind en ontdek de geboortehoroscoop, karaktereigenschappen, emoties en talenten.',
      emailPh:'Je e-mailadres', continue:'Doorgaan',
      codeH1:'Controleer je e-mail', sentTo:'We hebben een e-mail gestuurd naar',
      codeHint:'Open de link in de e-mail — of vul de 6-cijferige code hieronder in.',
      noMail:'Geen e-mail ontvangen?', resend:'Opnieuw versturen', verify:'Bevestigen',
      errEmail:'Vul een geldig e-mailadres in', errCode:'Code onjuist — probeer het opnieuw',
      errSend:'Versturen mislukt — probeer het later opnieuw', sending:'Versturen…', checking:'Controleren…'
    },
    ru: {
      h1:'Познакомьтесь с миром вашего ребёнка',
      sub:'Создайте профиль ребёнка и откройте его натальную карту, особенности характера, эмоций и потенциала.',
      emailPh:'Ваш e-mail', continue:'Продолжить',
      codeH1:'Проверьте почту', sentTo:'Мы отправили письмо на',
      codeHint:'Откройте ссылку из письма — или введите 6-значный код ниже.',
      noMail:'Не получили письмо?', resend:'Отправить ещё раз', verify:'Подтвердить',
      errEmail:'Введите корректный e-mail', errCode:'Код неверный — попробуйте ещё раз',
      errSend:'Не удалось отправить — попробуйте позже', sending:'Отправляем…', checking:'Проверяем…'
    },
    ua: {
      h1:'Пізнайте світ вашої дитини',
      sub:'Створіть профіль дитини й відкрийте її натальну карту, особливості характеру, емоцій і потенціалу.',
      emailPh:'Ваш e-mail', continue:'Продовжити',
      codeH1:'Перевірте пошту', sentTo:'Ми надіслали лист на',
      codeHint:'Відкрийте посилання з листа — або введіть 6-значний код нижче.',
      noMail:'Не отримали лист?', resend:'Надіслати ще раз', verify:'Підтвердити',
      errEmail:'Введіть коректний e-mail', errCode:'Код невірний — спробуйте ще раз',
      errSend:'Не вдалося надіслати — спробуйте пізніше', sending:'Надсилаємо…', checking:'Перевіряємо…'
    },
    en: {
      h1:'Meet the world of your child',
      sub:'Create your child’s profile and discover their birth chart, character traits, emotions and potential.',
      emailPh:'Your e-mail', continue:'Continue',
      codeH1:'Check your e-mail', sentTo:'We’ve sent an e-mail to',
      codeHint:'Open the link in the e-mail — or enter the 6-digit code below.',
      noMail:'Didn’t get the e-mail?', resend:'Resend', verify:'Confirm',
      errEmail:'Enter a valid e-mail', errCode:'Wrong code — try again',
      errSend:'Could not send — try again later', sending:'Sending…', checking:'Checking…'
    }
  };

  var MARKUP =
    '<div class="ag-sky" aria-hidden="true">' +
      '<svg class="ag-stars" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">' +
        '<g stroke="#e6c9a0" stroke-width="0.6" stroke-opacity="0.2" fill="none" stroke-linejoin="round">' +
          '<polyline points="52,120 140,110 165,175 120,225 52,120"/>' +
          '<polyline points="250,60 288,104 340,120 315,150"/>' +
          '<polyline points="210,300 248,332 292,312 322,358"/>' +
        '</g>' +
        '<g fill="#ffffff">' +
          '<circle cx="28" cy="60" r="1" opacity=".5"/><circle cx="95" cy="150" r="1.1" opacity=".7"/>' +
          '<circle cx="165" cy="175" r="1" opacity=".6" style="animation:ag-tw 2.8s ease-in-out infinite"/>' +
          '<circle cx="72" cy="255" r=".9" opacity=".45"/><circle cx="200" cy="80" r="1" opacity=".55"/>' +
          '<circle cx="315" cy="150" r="1" opacity=".6"/><circle cx="360" cy="90" r=".9" opacity=".5"/>' +
          '<circle cx="40" cy="340" r=".8" opacity=".4"/><circle cx="90" cy="400" r="1" opacity=".5"/>' +
          '<circle cx="150" cy="360" r=".9" opacity=".45"/><circle cx="300" cy="420" r="1" opacity=".55"/>' +
          '<circle cx="350" cy="380" r=".8" opacity=".4"/><circle cx="180" cy="440" r=".9" opacity=".45"/>' +
          '<circle cx="60" cy="470" r="1" opacity=".5"/><circle cx="250" cy="480" r=".85" opacity=".4"/>' +
          '<circle cx="120" cy="500" r=".9" opacity=".45"/><circle cx="330" cy="510" r="1" opacity=".5"/>' +
          '<circle cx="20" cy="180" r=".9" opacity=".5"/><circle cx="370" cy="240" r="1" opacity=".55"/>' +
          '<circle cx="190" cy="210" r="1" opacity=".6"/><circle cx="270" cy="180" r=".9" opacity=".5"/>' +
        '</g>' +
        '<g fill="#e6c9a0">' +
          '<circle cx="52" cy="120" r="1.6" opacity=".9" style="animation:ag-tw 3.2s ease-in-out infinite"/>' +
          '<circle cx="140" cy="110" r="1.4" opacity=".85"/><circle cx="120" cy="225" r="1.3" opacity=".8"/>' +
          '<circle cx="250" cy="60" r="1.5" opacity=".85" style="animation:ag-tw 4s ease-in-out infinite .5s"/>' +
          '<circle cx="288" cy="104" r="1.2" opacity=".72"/>' +
          '<circle cx="340" cy="120" r="1.4" opacity=".8" style="animation:ag-tw 4.4s ease-in-out infinite .2s"/>' +
          '<circle cx="210" cy="300" r="1.3" opacity=".8"/><circle cx="248" cy="332" r="1.1" opacity=".7"/>' +
          '<circle cx="292" cy="312" r="1.4" opacity=".85" style="animation:ag-tw 3.6s ease-in-out infinite .8s"/>' +
        '</g>' +
        '<g><circle cx="330" cy="76" r="13" fill="#f0dcc0" fill-opacity=".9"/><circle cx="324" cy="71" r="12" fill="#0c0d2c"/></g>' +
      '</svg>' +
      '<div class="ag-scene"></div>' +
    '</div>' +

    '<div class="ag-language" aria-label="Language">' +
      '<button type="button" data-auth-lang="ru">RU</button>' +
      '<button type="button" data-auth-lang="ua">UA</button>' +
      '<button type="button" data-auth-lang="en">EN</button>' +
      '<button type="button" data-auth-lang="nl">NL</button>' +
    '</div>' +

    '<section class="ag-step" data-step="email">' +
      '<img class="ag-logo" src="assets/auth-logo.jpg" alt="Child Astrology" width="188" height="157">' +
      '<h1 class="ag-h1" data-i18n="h1"></h1>' +
      '<p class="ag-sub" data-i18n="sub"></p>' +
      '<div class="ag-input"><input id="agEmail" type="email" inputmode="email" autocomplete="email" spellcheck="false"></div>' +
      '<p class="ag-err" id="agEmailErr" role="alert"></p>' +
      '<button class="ag-cta" id="agContinue" type="button" data-i18n="continue"></button>' +
    '</section>' +

    '<section class="ag-step" data-step="code" hidden>' +
      '<button class="ag-back" id="agBack" type="button" aria-label="Back">' +
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#e6c9a0" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>' +
      '</button>' +
      '<div class="ag-mid">' +
        '<span class="ag-emblem"><svg width="76" height="76" viewBox="0 0 76 76" fill="none">' +
          '<circle cx="38" cy="38" r="35" stroke="#e6c9a0" stroke-opacity=".32" stroke-width="1"/>' +
          '<g stroke="#e6c9a0" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><rect x="20" y="25" width="36" height="26" rx="4"/><path d="M20 29l18 13 18-13"/></g>' +
          '<path d="M38 11l2.3 4.8 5.2.7-3.8 3.6.9 5.1-4.6-2.4-4.6 2.4.9-5.1-3.8-3.6 5.2-.7z" fill="#e6c9a0"/>' +
        '</svg></span>' +
        '<h1 class="ag-h1" data-i18n="codeH1"></h1>' +
        '<p class="ag-body"><span data-i18n="sentTo"></span><br><span class="ag-mail" id="agMailEcho"></span></p>' +
        '<p class="ag-codehint" data-i18n="codeHint"></p>' +
        '<div class="ag-otp" id="agOtp">' +
          '<input type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="0">' +
          '<input type="text" inputmode="numeric" maxlength="6" placeholder="0">' +
          '<input type="text" inputmode="numeric" maxlength="6" placeholder="0">' +
          '<input type="text" inputmode="numeric" maxlength="6" placeholder="0">' +
          '<input type="text" inputmode="numeric" maxlength="6" placeholder="0">' +
          '<input type="text" inputmode="numeric" maxlength="6" placeholder="0">' +
        '</div>' +
        '<p class="ag-err" id="agCodeErr" role="alert"></p>' +
        '<div class="ag-resend"><span data-i18n="noMail"></span><button id="agResend" type="button" data-i18n="resend"></button></div>' +
      '</div>' +
      '<button class="ag-cta" id="agVerify" type="button" data-i18n="verify"></button>' +
    '</section>';

  var CONFIGURED = !!(SUPABASE_URL && SUPABASE_ANON_KEY);
  var sb = null;
  function client() {
    if (sb) return sb;
    if (CONFIGURED && window.supabase && window.supabase.createClient) {
      sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit' }
      });
    }
    return sb;
  }

  var gate, stepEmail, stepCode, emailInput, otpInputs, resendBtn, verifyBtn, continueBtn, mailEcho;
  var opened = false, account = null, checking = null, deleting = false, leaving = false;
  var profileText = {
    ru:['Мой профиль','Ваше имя или псевдоним','Сохранить профиль','Выйти на этом устройстве','В аккаунте хранятся email, имя и сохранённый язык. Данные детей и заметки остаются на этом устройстве.','Профиль сохранён','Не удалось сохранить. Проверьте подключение и повторите.','Не удалось выйти. Попробуйте ещё раз.','Войти по email','Проверяем вход…'],
    ua:['Мій профіль','Ваше ім’я або псевдонім','Зберегти профіль','Вийти на цьому пристрої','В акаунті зберігаються email, ім’я та обрана мова. Дані дітей і нотатки залишаються на цьому пристрої.','Профіль збережено','Не вдалося зберегти. Перевірте з’єднання.','Не вдалося вийти. Спробуйте ще раз.','Увійти через email','Перевіряємо вхід…'],
    nl:['Mijn profiel','Naam of bijnaam','Profiel opslaan','Uitloggen op dit apparaat','Je account bewaart je e-mailadres, naam en opgeslagen taal. Kinderprofielen en notities blijven op dit apparaat.','Profiel opgeslagen','Opslaan mislukt. Controleer je verbinding.','Uitloggen mislukt. Probeer opnieuw.','Inloggen met e-mail','Aanmelding controleren…'],
    en:['My profile','Name or nickname','Save profile','Sign out on this device','Your account stores your email, name and saved language. Child profiles and notes stay on this device.','Profile saved','Could not save. Check your connection and retry.','Could not sign out. Try again.','Sign in with email','Checking sign-in…']
  };
  function words(){ return profileText[detectLang()] || profileText.nl; }
  function showProfile() {
    var card = document.querySelector('#settings > .card');
    if (!card || !account) return;
    var panel = document.getElementById('ve-account');
    if (!panel) {
      panel = document.createElement('form');
      panel.id = 've-account';
      panel.className = 'settings-group';
      panel.innerHTML = '<h3></h3><bdi dir="auto"></bdi><label for="ve-name"></label><input id="ve-name" type="text" autocomplete="nickname" maxlength="60"><p></p><button class="save" type="submit"></button><button type="button" class="logout"></button><output role="status"></output>';
      card.querySelector('.card-title').after(panel);
      var field = panel.querySelector('input');
      var stored = account.user_metadata?.vera_name;
      field.value = typeof stored === 'string' ? stored.slice(0,60) : '';
      var save = panel.querySelector('.save'), logout = panel.querySelector('.logout'), status = panel.querySelector('output');
      field.oninput = function(){ status.textContent = ''; };
      panel.onsubmit = async function(event) {
        event.preventDefault();
        if (!account || save.disabled) return;
        save.disabled = logout.disabled = true;
        status.textContent = '…';
        try {
          var name = field.value.trim(), language = detectLang();
          var result = await client().auth.updateUser({data:{vera_name:name,vera_language:language}});
          if (result.error || result.data?.user?.id !== account.id) throw Error();
          account = result.data.user;
          status.textContent = words()[5];
        } catch (_) { status.textContent = words()[6]; }
        finally { save.disabled = logout.disabled = false; }
      };
      logout.onclick = async function(){
        save.disabled = logout.disabled = true;
        try { await signOut(); }
        catch (_) { status.textContent = words()[7]; save.disabled = logout.disabled = false; }
      };
    }
    var t = words();
    panel.querySelector('h3').textContent = t[0];
    panel.querySelector('bdi').textContent = account.email;
    panel.querySelector('label').textContent = t[1];
    panel.querySelector('.save').textContent = t[2];
    panel.querySelector('.logout').textContent = t[3];
    panel.querySelector('p').textContent = t[4];
    panel.querySelector('output').textContent = '';
  }
  function lockAndReload() {
    if (leaving) return;
    leaving = true;
    account = null;
    safeDel(AUTHED_KEY);
    document.querySelector('.app').style.display = 'none';
    location.reload();
  }
  async function signOut(){
    var result = await client().auth.signOut({scope:'local'});
    if (result.error) throw result.error;
    lockAndReload();
  }
  var currentEmail = '';
  var lang = DEFAULT_LANG;

  function q(sel, root) { return (root || gate).querySelector(sel); }
  function qa(sel, root) { return Array.prototype.slice.call((root || gate).querySelectorAll(sel)); }
  function tr(k) { return (I18N[lang] && I18N[lang][k]) || I18N[DEFAULT_LANG][k] || k; }

  function detectLang() {
    var l = (window.currentLanguage || safeGet(LANG_KEY) || document.documentElement.lang || DEFAULT_LANG);
    l = String(l).slice(0, 2).toLowerCase();
    if (l === 'uk') l = 'ua';
    return LANGS.indexOf(l) >= 0 ? l : DEFAULT_LANG;
  }
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function safeDel(k) { try { localStorage.removeItem(k); } catch (e) {} }

  function applyI18n(forcedLang) {
    lang = LANGS.indexOf(forcedLang) >= 0 ? forcedLang : detectLang();
    qa('[data-i18n]').forEach(function (el) { el.textContent = el.id === 'agContinue' ? words()[8] : tr(el.getAttribute('data-i18n')); });
    if (emailInput) emailInput.setAttribute('placeholder', tr('emailPh'));
    qa('[data-auth-lang]').forEach(function (button) {
      var active = button.getAttribute('data-auth-lang') === lang;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function selectLanguage(code) {
    if (LANGS.indexOf(code) < 0) return;
    safeSet(LANG_KEY, code);
    if (typeof window.changeLanguage === 'function') {
      try { window.changeLanguage(code); } catch (e) {}
    }
    // Apply synchronously as well.  The app-level language function emits an
    // event, but the gate must not depend on wrapper/load ordering.
    applyI18n(code);
  }

  function setApplicationBlocked(blocked) {
    ['.app', '.mobile-bottom-nav', '#mobileMethodsMenu'].forEach(function (selector) {
      var element = document.querySelector(selector);
      if (element) element.toggleAttribute('inert', blocked);
    });
  }

  function showStep(step) {
    stepEmail.hidden = step !== 'email';
    stepCode.hidden = step !== 'code';
    gate.classList.toggle('step-code', step === 'code');
    if (step === 'code') setTimeout(function () { try { otpInputs[0].focus(); } catch (e) {} }, 50);
  }

  function openGate() {
    if (account) { finishAuth(); return; }
    if (!gate.hidden) return;
    gate.hidden = false;
    document.body.classList.add('ca-auth-open');
    setApplicationBlocked(true);
    showStep('email');
    setTimeout(function () { try { emailInput.focus(); } catch (e) {} }, 50);
  }
  var sessionWatch = null;
  function finishAuth() {
    if (!account || !complianceAccepted() || complianceGateVisible()) return;
    if (opened) { gate.hidden = true; return; }
    opened = true;
    if (sessionWatch) { clearInterval(sessionWatch); sessionWatch = null; }
    gate.hidden = true;
    document.body.classList.remove('ca-auth-open');
    setApplicationBlocked(false);
    safeSet(AUTHED_KEY, '1');
    // a magic-link return leaves #access_token=... in the URL — clean it
    try {
      if (/access_token=|[?&]code=/.test(location.hash + location.search)) {
        history.replaceState(null, document.title, location.pathname);
      }
    } catch (e) {}
    try { window.dispatchEvent(new CustomEvent('ca:authed', { detail: { email: currentEmail } })); } catch (e) {}
    if (window.CAApp && typeof window.CAApp.onAuthed === 'function') { try { window.CAApp.onAuthed(currentEmail); } catch (e) {} }
    if (typeof window.showSection === 'function') { try { window.showSection('home'); } catch (e) {} }
  }

  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }

  function sendCode() {
    var email = emailInput.value.trim().toLowerCase();
    var err = q('#agEmailErr');
    err.textContent = '';
    if (!validEmail(email)) { err.textContent = tr('errEmail'); emailInput.focus(); return; }
    currentEmail = email;
    mailEcho.textContent = email;

    var proceed = function () {
      clearOtp(); showStep('code');
      continueBtn.disabled = false; continueBtn.textContent = words()[8];
    };

    var fail = function (e) {
      continueBtn.disabled = false; continueBtn.textContent = words()[8];
      err.textContent = tr('errSend'); if (e) console.error('[auth-gate]', e);
    };

    continueBtn.disabled = true; continueBtn.textContent = tr('sending');
    var c = client();
    if (!c) { fail(new Error('Supabase authentication is not configured')); return; }
    c.auth.signInWithOtp({ email: email, options: { shouldCreateUser: true, emailRedirectTo: location.origin } })
      .then(function (r) { r && r.error ? fail(r.error) : proceed(); })
      .catch(fail);
  }

  function codeValue() { return otpInputs.map(function (i) { return i.value; }).join(''); }
  function firstEmpty() { for (var i = 0; i < otpInputs.length; i++) { if (!otpInputs[i].value) return otpInputs[i]; } return otpInputs[5]; }
  function clearOtp() {
    otpInputs.forEach(function (i) { i.value = ''; });
    q('#agOtp').classList.remove('err', 'ok');
    q('#agCodeErr').textContent = '';
  }

  function verifyCode() {
    var code = codeValue();
    var err = q('#agCodeErr');
    if (code.length < 6) { try { firstEmpty().focus(); } catch (e) {} return; }
    err.textContent = '';
    verifyBtn.disabled = true; verifyBtn.textContent = tr('checking');

    var ok = function () {
      verifyBtn.textContent = tr('verify');
      q('#agOtp').classList.add('ok');
      setTimeout(checkSession, 450);
    };
    var bad = function (e) {
      verifyBtn.disabled = false; verifyBtn.textContent = tr('verify');
      var box = q('#agOtp'); box.classList.add('err');
      if (e) console.error('[auth-gate]', e);
      setTimeout(function () {
        box.classList.remove('err', 'ok');
        otpInputs.forEach(function (i) { i.value = ''; });
        err.textContent = tr('errCode');   // keep the message visible after clearing the digits
        try { otpInputs[0].focus(); } catch (x) {}
      }, 450);
    };

    var c = client();
    if (!c) { bad(new Error('Supabase authentication is not configured')); return; }
    c.auth.verifyOtp({ email: currentEmail, token: code, type: 'email' })
      .then(function (r) { r && r.error ? bad(r.error) : ok(); })
      .catch(bad);
  }

  function wireOtp() {
    otpInputs.forEach(function (input, idx) {
      input.addEventListener('input', function () {
        q('#agCodeErr').textContent = '';
        q('#agOtp').classList.remove('err', 'ok');
        var digits = input.value.replace(/\D/g, '');
        if (digits.length > 1) {
          // iOS "one-time-code" autofill drops the whole code into one field;
          // a full-length code fills from the start, a shorter run from here.
          var start = digits.length >= otpInputs.length ? 0 : idx;
          otpInputs.forEach(function (b, k) {
            if (k >= start && k < start + digits.length) b.value = digits[k - start];
          });
          try { otpInputs[Math.min(start + digits.length, otpInputs.length) - 1].focus(); } catch (e) {}
        } else {
          input.value = digits;
          if (digits && idx < otpInputs.length - 1) otpInputs[idx + 1].focus();
        }
        if (codeValue().length === 6) verifyCode();
      });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !input.value && idx > 0) { otpInputs[idx - 1].focus(); otpInputs[idx - 1].value = ''; e.preventDefault(); }
        else if (e.key === 'ArrowLeft' && idx > 0) otpInputs[idx - 1].focus();
        else if (e.key === 'ArrowRight' && idx < 5) otpInputs[idx + 1].focus();
      });
      input.addEventListener('paste', function (e) {
        e.preventDefault();
        var raw = (e.clipboardData || window.clipboardData).getData('text') || '';
        var digits = raw.replace(/\D/g, '').slice(0, 6).split('');
        digits.forEach(function (d, i) { if (otpInputs[i]) otpInputs[i].value = d; });
        try { (otpInputs[digits.length] || otpInputs[5]).focus(); } catch (x) {}
        if (codeValue().length === 6) verifyCode();
      });
    });
  }

  function build() {
    if (document.getElementById('auth-gate')) return;
    gate = document.createElement('div');
    gate.id = 'auth-gate';
    gate.hidden = true;
    gate.innerHTML = MARKUP;
    document.body.appendChild(gate);

    stepEmail = q('.ag-step[data-step="email"]');
    stepCode = q('.ag-step[data-step="code"]');
    emailInput = q('#agEmail');
    otpInputs = qa('#agOtp input');
    resendBtn = q('#agResend');
    verifyBtn = q('#agVerify');
    continueBtn = q('#agContinue');
    mailEcho = q('#agMailEcho');

    applyI18n();
    wireOtp();

    qa('[data-auth-lang]').forEach(function (button) {
      button.addEventListener('click', function () { selectLanguage(button.getAttribute('data-auth-lang')); });
    });

    continueBtn.addEventListener('click', sendCode);
    emailInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); sendCode(); } });
    verifyBtn.addEventListener('click', verifyCode);
    q('#agBack').addEventListener('click', function () { showStep('email'); try { emailInput.focus(); } catch (e) {} });
    resendBtn.addEventListener('click', function () {
      resendBtn.disabled = true;
      setTimeout(function () { resendBtn.disabled = false; }, 20000);
      sendCode();
    });

    document.addEventListener('app:language-changed', function (event) {
      var next = event && event.detail && event.detail.language;
      if (LANGS.indexOf(next) >= 0) safeSet(LANG_KEY, next);
      applyI18n(next);
    });
    window.addEventListener('storage', function (e) { if (e.key === LANG_KEY) applyI18n(); });
  }

  function complianceAccepted() {
    try { var v = JSON.parse(safeGet(PARENT_KEY) || 'null'); return !!(v && v.launchGate === true); }
    catch (e) { return false; }
  }
  function complianceGateVisible() { return !!document.querySelector('.launch-gate'); }

  function maybeShow() {
    if (leaving) return true;
    if (!complianceAccepted() || complianceGateVisible()) return false;
    if (account) { finishAuth(); return true; }
    if (!checking) openGate();
    return !!checking || !gate.hidden;
  }
  function checkSession() {
    var c = client();
    if (!c || checking || leaving || deleting) return checking;
    checking = (async function(){
      try {
        var result = await c.auth.getSession();
        if (!result.data?.session?.user) {
          if (account) lockAndReload();
          return;
        }
        var response = await c.auth.getUser();
        var user = response.data?.user;
        if (response.error || !user?.id || !user.email || !user.email_confirmed_at) {
          if (account && response.error?.status === 401) lockAndReload();
          return;
        }
        if (leaving || deleting) return;
        if (user.id !== window.CAStore.uid) {
          if (window.CAStore.uid) safeDel(PARENT_KEY);
          // Recreate all in-memory views under the correct storage namespace.
          if (JSON.parse(safeGet('sb-hcxwzsvicihnkmlrsftv-auth-token') || 'null')?.user?.id !== user.id) return;
          lockAndReload();
          return;
        }
        if (!account) {
          account = user;
          currentEmail = user.email;
          var pref = user.user_metadata?.vera_language;
          if (LANGS.includes(pref) && pref !== detectLang()) selectLanguage(pref);
          showProfile();
        }
      } catch (_) {
        if (!account) q('#agEmailErr').textContent = tr('errSend');
      } finally {
        checking = null;
        if (!leaving && !deleting && !opened) maybeShow();
      }
    })();
    return checking;
  }
  function initSession() {
    var c = client();
    safeDel(AUTHED_KEY);
    if (!c) return;
    c.auth.onAuthStateChange(function (event, session) {
      if (deleting || leaving) return;
      if (event === 'SIGNED_OUT' && account) { safeDel(PARENT_KEY); lockAndReload(); return; }
      if (session?.user && (!account || session.user.id !== account.id || event === 'TOKEN_REFRESHED'))
        setTimeout(checkSession, 0);
    });
    window.addEventListener('storage', function (e) {
      if (e.key === 'sb-hcxwzsvicihnkmlrsftv-auth-token' || e.key === null) {
        if (account && (!e.newValue || JSON.parse(e.newValue)?.user?.id !== account.id)) { safeDel(PARENT_KEY); lockAndReload(); }
        else checkSession();
      }
    });
    window.addEventListener('pageshow', function(e){ if (e.persisted) checkSession(); });
    checkSession();
    sessionWatch = setInterval(function () { if (!gate.hidden && !account) checkSession(); }, 5000);
  }

  function init() {
    build();
    document.addEventListener("app:language-changed", showProfile);
    initSession();
    if (maybeShow()) return;
    var tries = 0;
    var poll = setInterval(function () {
      tries++;
      if (maybeShow() || tries > 900) clearInterval(poll); // ~6 min safety cap
    }, 400);
  }

  function wipeAuthLocal() {
    try {
      safeDel(AUTHED_KEY);
      Object.keys(localStorage).forEach(function (k) {
        if (k.indexOf('sb-') === 0 || k.indexOf('-auth-token') !== -1) {
          try { localStorage.removeItem(k); } catch (e) {}
        }
      });
    } catch (e) {}
  }

  /* App Store Guideline 5.1.1(v): in-app account deletion. Local data and the
     session are cleared only after the Edge Function confirms server deletion. */
  function deleteAccount() {
    var c = client();
    if (!c) return Promise.reject(new Error('Supabase authentication is not configured'));
    return c.auth.getSession()
      .then(function (r) {
        var s = r && r.data && r.data.session;
        if (!s || !s.user) throw new Error('No authenticated session');
        return c.functions.invoke('delete-user');
      })
      .then(function (r) {
        if (!r || r.error || !r.data || r.data.ok !== true) {
          var failure = (r && r.error) || new Error('Server did not confirm account deletion');
          throw failure;
        }
      })
      .then(function () { deleting = true; window.CAStore.clearFamily(); return c.auth.signOut().catch(function () {}); })
      .then(function () { wipeAuthLocal(); });
  }

  window.CAAuth = {
    open: function () { openGate(); },
    isAuthed: function () { return !!account && complianceAccepted() && !leaving; },
    setLang: function (code) { selectLanguage(code); },
    deleteAccount: function () { return deleteAccount(); },
    signOut: signOut
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
