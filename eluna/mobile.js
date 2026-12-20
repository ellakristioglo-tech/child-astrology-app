const $=q=>document.querySelector(q)
const tabs=R(`
Сегодня|Vandaag|Today|Сьогодні
Портрет|Portret|Portrait|Портрет
Семья|Gezin|Family|Родина
Книга|Boek|Book|Книга
Меню|Menu|Menu|Меню`)
const paths=['M3 10L12 3 21 10V21H15V14H9V21H3Z','M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z','M12 21C-8 9 6 -2 12 7C18 -2 32 9 12 21Z','M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21','M4 7H20M4 12H20M4 17H20']
const icon=k=>'<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const family=$('#s1'),volume=$('#s2'),author=$('#s3'),weeklyBox=$('.panel.center'),language=$('header select'),grid=$('.signs'),brand=$('.brand'),art=$('.art')
let current=n
const tabName=()=>location.hash.slice(1)
const keys=['today','portrait','family','book','more']
main.innerHTML='<header></header><article id="today"></article><article id="portrait"></article><article id="family"></article><article id="book"></article><article id="more"></article><nav class="dock">'+tabs.map((s,i)=>'<a href="#'+keys[i]+'">'+icon(i)+s+'</a>').join('')+'</nav>'
document.body.classList.add('inkLogo')
brand.innerHTML='<img class="signature" src="/eluna/Vera-Eluna-Rays.png" alt="Vera Eluna">'
author.querySelector('.tag')?.remove()
author.querySelector('h2').innerHTML='<img class="aboutLogo" src="/eluna/Vera-Eluna-Rays.png" alt="Vera Eluna">'
brand.href='#today';$('header').append(brand,language)
language.onchange=()=>{const code=langs[language.value];window.parent.postMessage({eluna:'language',code,tab:tabName()},location.origin)}
$('#today').append(weeklyBox);$('#family').append(family);$('#book').append(volume);$('#more').append(author)
$('#portrait').innerHTML='<h2>'+choose+'</h2><div id="reading"></div>'
$('#reading').before(grid)
;[...grid.children].forEach((a,i)=>{a.href='#portrait';a.onclick=e=>{e.preventDefault();selectSign(i);$('#reading').scrollIntoView({block:'start'})}})
function selectSign(i){
 current=i;idx=i
 $('#kid').value=$('#bookSign').value=i
 Array.from(grid.children).forEach((a,j)=>a.classList.toggle('on',j===i))
 $('#reading').innerHTML='<div class=panel>'+skyImg(i,'fullSign')+report(i)+'</div>'
 $('#reading .link').remove()
 $('#reading .row').insertAdjacentHTML('beforeend','<a href="#book" class=link>'+book+' →</a>')
 dashboard()
}
function skyImg(i,cls=''){return '<img class="'+cls+'" src="/eluna/sky/'+i+'.jpg" alt="">'}
function dashboard(){
 $('.dashboard')?.remove()
 const active=current<0?idx:current
 const title=current<0?choose:signs[current]
 const msg=current<0?tag:traits[current]
 const date=new Intl.DateTimeFormat(lang,{weekday:'long',day:'numeric',month:'long'}).format(new Date())
 const sections=[T('Натальная карта|Geboortehoroscoop|Birth chart|Натальна карта'),pair,book,T('Таро Тота|Thoth Tarot|Thoth Tarot|Таро Тота')]
 $('#today').insertAdjacentHTML('afterbegin','<section class="dashboard"><div class="date">'+date+'</div><div class="night">'+'<img class="art" src="/eluna/welcome.jpg" alt="">'+'<div>'+tagline(msg)+'<h1>'+title+'</h1><a class=btn href="#portrait">'+portrait+' →</a></div></div><div class="mini">'+signs.map((s,i)=>'<button data-sign="'+i+'" aria-pressed="'+(i===current)+'">'+skyImg(i)+s+'</button>').join('')+'</div><div class="shortcuts">'+sections.map((s,k)=>'<a href="#'+['birth','family','book','tarot'][k]+'">'+skyImg([12,13,14,15][k])+'<span>'+s+'</span></a>').join('')+'</div></section>')
 const bar=$('.mini')
 if(current>=0)bar.scrollLeft=Math.max(0,bar.children[current].offsetLeft-bar.offsetLeft-bar.clientWidth/2+34)
 $('#family img.portraitMini')?.remove()
 $('#family img.companion')?.remove()
 $('#kid').before(makePic(+$('#kid').value,'portraitMini'))
 $('#adult').before(makePic(+$('#adult').value,'companion'))
 $('#family .panel').style.display='';$('.book').style.backgroundImage='linear-gradient(#050f22e6,transparent 58%,#07102455),url(/eluna/sky/'+active+'.jpg)'
}
function makePic(i,cls){const pic=new Image();pic.src='/eluna/sky/'+i+'.jpg';pic.className=cls;pic.alt='';return pic}
$('#adult').onchange=()=>dashboard()
;[...grid.children].forEach((a,i)=>a.innerHTML=skyImg(i)+'<span>'+signs[i]+'</span>')
function navigate(){
 const section=tabName()
 let k=keys.indexOf(['about','logo'].includes(section)?'more':section);if(k<0)k=n>=0?1:0
 document.querySelectorAll('article').forEach((a,i)=>a.hidden=i!==k)
 document.querySelectorAll('.dock a').forEach((a,i)=>a.setAttribute('aria-current',i===k?'page':'false'))
 document.title=k===0&&location.pathname==='/'?'Vera Eluna · Детская астрология':tabs[k]+' · Vera Eluna';window.scrollTo({top:0,behavior:'instant'});if(k===0&&current>=0)dashboard()
 if(section==='about') {
   const panel=author.closest('details')
   if(panel){panel.open=true;requestAnimationFrame(()=>panel.scrollIntoView({block:'start',behavior:'instant'}))}
 }
}
if(current>=0)selectSign(current);else dashboard()
$('#kid').onchange=e=>selectSign(+e.target.value)
$('#bookSign').onchange=e=>selectSign(+e.target.value)
addEventListener('hashchange',navigate)
const sectionNames=[T('Натальная карта ребёнка|Geboortehoroscoop|Child Astrology|Натальна карта дитини'),T('Таро Тота|Thoth Tarot|Thoth Tarot|Таро Тота'),T('Аромат родителей|Parent Scent|Parent Scent|Аромат батьків')]
const sectionInfo=R(`
Карта по дате, времени и месту рождения|Datum, tijd en geboorteplaats|Birth date, time and place|Дата, час і місце народження
Карта дня и расклад на три карты|Dagkaart en drie kaarten|Daily card and three-card spread|Карта дня та розклад на три карти
Для себя или пары · 18+|Voor jezelf of samen · 18+|For you or a couple · 18+|Для себе або пари · 18+`)
author.querySelector('a').remove()
const menuBox=document.createElement('div')
menuBox.className='menuBox'
menuBox.innerHTML='<h2>'+tabs[4]+'</h2>'+sectionNames.map((name,i)=>'<button data-tool="'+i+'">'+icon([1,0,2][i])+'<span>'+name+'<small>'+sectionInfo[i]+'</small></span>›</button>').join('')+'<details><summary>'+about+'</summary></details>'
$('#more').append(menuBox)
menuBox.querySelector('details').append(author)
const routes=['children','tarot','family-scent','notes','consultation','methods-hub','learning','sports','tips','settings']
const extra=R(`
Заметки|Notities|Notes|Нотатки
Помощник для родителя|Ouderhulp|Parent helper|Помічник для батьків
Методы|Methoden|Methods|Методи
Обучение|Leren|Learning|Навчання
Спорт|Sport|Sport|Спорт
Советы|Tips|Tips|Поради
Настройки и конфиденциальность|Instellingen en privacy|Settings and privacy|Налаштування й конфіденційність`)
extra.forEach((name,i)=>{const b=document.createElement('button');b.dataset.tool=i+3;b.innerHTML=icon(i===0?3:1)+'<span>'+name+'</span>›';menuBox.insertBefore(b,menuBox.querySelector('details'))})
const profileButton = menuBox.querySelector('[data-tool="9"]')
profileButton.querySelector('span').textContent=T('Мой профиль|Mijn profiel|My profile|Мій профіль')
const profileInfo=document.createElement('small')
profileInfo.textContent=T('Email, настройки и конфиденциальность|E-mail, instellingen en privacy|Email, settings and privacy|Email, налаштування й конфіденційність')
profileButton.querySelector('span').append(profileInfo)
profileButton.querySelector('path').setAttribute('d','M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0')
menuBox.querySelector('h2').after(profileButton)
function openSection(index){window.parent.postMessage({eluna:'section',code:routes[index]},location.origin)}
menuBox.querySelectorAll('button[data-tool]').forEach(b=>b.onclick=()=>openSection(+b.dataset.tool))
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(a){const i=['#birth','#tarot','#scent'].indexOf(a.hash);if(i>=0){e.preventDefault();openSection(i)}}
 const b=e.target.closest('button');if(!b)return
 if(b.hasAttribute('data-sign'))selectSign(+b.dataset.sign)
 const action=b.dataset.fn
 if(action==='openBook()')openBook()
 if(action==='next(this)')next(b)
 if(action==='D.close()')D.close()
 if(action?.startsWith('card('))card(current)
})
family.querySelector('form').onsubmit=e=>{e.preventDefault();match()}
navigate()
if(window.parent===window)location.replace('/')
else window.parent.postMessage({eluna:'ready'},location.origin)
