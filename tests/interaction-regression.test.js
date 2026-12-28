const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

test('legal page works without local storage and retains language and document on reload', () => {
  let url = new URL('https://example.test/legal.html?doc=terms');
  let current;
  const button = {dataset:{language:'ru'},classList:{toggle(){}},addEventListener(_, cb){this.click=cb;}};
  function load() {
    const document = { documentElement:{}, querySelectorAll:s=>s==='[data-language]'?[button]:[], getElementById:()=>({}) };
    vm.runInNewContext(read('legal.js'), { document, URL, URLSearchParams, location:url,
      localStorage:{ getItem(){throw Error()}, setItem(){throw Error()} },
      history:{replaceState(a,b,next){url=new URL(next,url)}} });
    current=document.documentElement;
  }
  load(); assert.equal(current.lang,'nl');
  button.click(); assert.equal(current.lang,'ru');
  assert.equal(url.searchParams.get('lang'),'ru'); assert.equal(url.searchParams.get('doc'),'terms');
  load(); assert.equal(current.lang,'ru');
});

for (const success of [true,false]) test('OTP send locks back and verify until '+(success?'success':'failure'), async () => {
  const src=read('auth-gate.js');
  const send=src.slice(src.indexOf('function sendCode()'),src.indexOf('function clearOtp()'));
  let settle; const pending=new Promise(resolve=>{settle=resolve});
  const back={}, err={}, verifyBtn={disabled:false}, continueBtn={disabled:false};
  let sends=0;
  const ctx={ emailInput:{value:'parent@example.test'}, stepCode:{hidden:false}, verifyBtn, continueBtn,
    mailEcho:{}, validEmail:()=>true, words:()=>[], tr:k=>k, q:s=>s==='#agBack'?back:err,
    clearOtp:()=>{verifyBtn.disabled=false}, showStep(){}, authError:()=> 'retry',
    isNativeApp:()=>true, client:()=>({auth:{signInWithOtp(){sends++;return pending}}}) };
  vm.runInNewContext(send+';sendCode();sendCode()',ctx);
  assert.equal(sends,1); assert.equal(back.disabled,true); assert.equal(verifyBtn.disabled,true);
  settle(success?{}:{error:new Error()}); await pending; await Promise.resolve();
  assert.equal(back.disabled,false); assert.equal(verifyBtn.disabled,false); assert.equal(continueBtn.disabled,false);
  if(!success) assert.equal(err.textContent,'retry');
});
