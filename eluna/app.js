const langs=['ru','nl','en','uk'],slugs='aries taurus gemini cancer leo virgo libra scorpio sagittarius capricorn aquarius pisces'.split(' '),parts=['',new URLSearchParams(location.search).get('lang')||'nl'],l=Math.max(0,langs.indexOf(parts[1])),lang=langs[l],T=s=>s.split('|')[l],R=s=>s.trim().split('\n').map(T),root='/'+lang+'/',D=document.querySelector('dialog'),main=document.querySelector('main');
const [portrait,pair,book,about,enter,tag,first,last,desc,free,sample,choose,quick,story,save,full,who,child,parent,compare,idea,title,bookdesc,read,print,weekly,bio,note,privacy,example,close,more,rel,types,why,tryit]=R(`
Портрет|Portret|Portrait|Портрет
Совместимость|Samen|Compatibility|Сумісність
Книга|Boek|Book|Книга
Об авторе|Over mij|About|Про авторку
Войти|Inloggen|Sign in|Увійти
Детская астрология|Kinderastrologie|Child astrology|Дитяча астрологія
Каждый ребёнок —|Elk kind is|Every child is|Кожна дитина —
целая Вселенная|een heel universum|a whole universe|цілий Всесвіт
Откройте мир своего ребёнка через астрологию. Исследуйте его эмоции, таланты и то, что помогает вам стать ближе.|Ontdek de wereld van je kind door de ogen van de astrologie. Verken emoties, talenten en wat jullie dichter bij elkaar brengt.|Explore your child’s world through astrology. Discover emotions, talents and little ways to feel closer to each other.|Відкрийте світ своєї дитини через астрологію. Досліджуйте її емоції, таланти й те, що допомагає вам стати ближчими.
Получить бесплатный разбор|Gratis kinderhoroscoop|Get a free reading|Отримати безкоштовний розбір
Посмотреть пример|Bekijk een voorbeeld|See an example|Переглянути приклад
Выберите знак ребёнка|Kies het sterrenbeeld van je kind|Choose your child’s sign|Оберіть знак дитини
Без регистрации и даты рождения|Zonder account of geboortedatum|No sign-up or birth date needed|Без реєстрації та дати народження
Карточка для Stories|Kaart voor Stories|Story card|Картка для Stories
Скачать PNG|Download PNG|Download PNG|Завантажити PNG
Открыть приложение|Open de app|Open the app|Відкрити застосунок
Как вам стать ближе?|Wat brengt jullie dichter bij elkaar?|What brings you closer?|Як вам стати ближчими?
Знак ребёнка|Sterrenbeeld kind|Child’s sign|Знак дитини
Второй знак|Tweede sterrenbeeld|Second sign|Другий знак
Посмотреть совместимость|Ontdek jullie match|Explore your match|Переглянути сумісність
Попробуйте вместе|Probeer samen|Try together|Спробуйте разом
Моя маленькая Вселенная|Mijn kleine universum|My little universe|Мій маленький Всесвіт
Книга на память о детстве. Внутри — портрет по знаку, идеи для совместных игр и страницы для ваших семейных историй.|Een herinneringsboek met een sterrenbeeldportret, spelletjes en ruimte voor jullie familieverhalen.|A childhood keepsake with a zodiac portrait, games to play together and space for family stories.|Книга на згадку про дитинство. Усередині — портрет за знаком, ідеї для ігор та сторінки для сімейних історій.
Открыть книгу|Open het boek|Open the book|Відкрити книгу
Печать / PDF|Afdrukken / PDF|Print / PDF|Друк / PDF
Подсказка недели|Tip van de week|This week’s idea|Підказка тижня
Я мама двух дочерей, по образованию коррекционный педагог и логопед. Мои девочки такие разные, что мне часто приходится заново искать подход к каждой. Так появилась Vera Eluna. Здесь я делюсь вопросами и играми, которые помогают замечать маленькие открытия наших детей.|Ik ben moeder van twee dochters en opgeleid in speciaal onderwijs en logopedie. Mijn meiden zijn zo verschillend dat ik steeds opnieuw ontdek wat bij ieder van hen past. Zo ontstond Vera Eluna. Hier deel ik vragen en spelletjes die je helpen de kleine ontdekkingen van je kind op te merken.|I’m a mother of two daughters with a background in special education and speech therapy. My girls are so different that I keep learning what works for each one. That’s how Vera Eluna began. Here I share questions and games to help you notice your children’s little discoveries.|Я мама двох доньок, за освітою корекційна педагогиня та логопединя. Мої дівчатка такі різні, що я часто шукаю новий підхід до кожної. Так з’явилася Vera Eluna. Тут я ділюся запитаннями та іграми, які допомагають помічати маленькі відкриття наших дітей.
Астрология — символический способ размышления. Она не определяет характер, способности или будущее ребёнка.|Astrologie is een symbolische vorm van reflectie. Ze bepaalt het karakter, de talenten of de toekomst van je kind niet.|Astrology is symbolic. It cannot determine a child’s personality, abilities or future.|Астрологія є символічним способом роздумів. Вона не визначає характер, здібності чи майбутнє дитини.
Конфиденциальность|Privacy|Privacy|Конфіденційність
Пример разбора|Voorbeeldhoroscoop|Sample reading|Приклад розбору
Закрыть|Sluiten|Close|Закрити
Что можно заметить|Wat kun je opmerken?|What to notice|На що звернути увагу
Кто рядом|Wie doet mee?|Who’s joining?|Хто поруч
Мама,Папа,Брат,Сестра|Mama,Papa,Broer,Zus|Mum,Dad,Brother,Sister|Мама,Тато,Брат,Сестра
Образ знака|Thema van het teken|Symbolic theme|Образ знака
Что увлекло ребёнка? Повторите это завтра, оставив ему больше свободы.|Wat boeide je kind? Doe het morgen nog eens met meer ruimte voor eigen keuzes.|What caught your child’s interest? Try again tomorrow and let them lead.|Що захопило дитину? Повторіть це завтра, давши їй більше свободи.
`)
const signs=R(`
Овен|Ram|Aries|Овен
Телец|Stier|Taurus|Телець
Близнецы|Tweelingen|Gemini|Близнюки
Рак|Kreeft|Cancer|Рак
Лев|Leeuw|Leo|Лев
Дева|Maagd|Virgo|Діва
Весы|Weegschaal|Libra|Терези
Скорпион|Schorpioen|Scorpio|Скорпіон
Стрелец|Boogschutter|Sagittarius|Стрілець
Козерог|Steenbok|Capricorn|Козоріг
Водолей|Waterman|Aquarius|Водолій
Рыбы|Vissen|Pisces|Риби
`),traits=R(`
Смелость начать|Durven beginnen|Courage to start|Сміливість почати
Радость простых вещей|Klein geluk|Simple pleasures|Радість простих речей
Любопытство|Nieuwsgierigheid|Curiosity|Допитливість
Тепло и забота|Warmte en zorg|Warmth and care|Тепло й турбота
Творческая искра|Creativiteit|Creative spark|Творча іскра
Внимание к деталям|Oog voor detail|Eye for detail|Увага до деталей
Чувство гармонии|Harmonie|Harmony|Відчуття гармонії
Глубина чувств|Diepe gevoelens|Depth of feeling|Глибина почуттів
Жажда открытий|Ontdekkingslust|Love of discovery|Жага відкриттів
Настойчивость|Doorzettingsvermogen|Persistence|Наполегливість
Оригинальность|Originaliteit|Originality|Оригінальність
Воображение|Fantasie|Imagination|Уява
`),games=R(`
Пусть ребёнок придумает первое движение утренней зарядки, а вы повторите его.|Laat je kind de eerste beweging van de ochtendgym bedenken en doe die na.|Let your child invent the first morning stretch and copy it.|Нехай дитина вигадає перший рух ранкової зарядки, а ви повторіть.
Соберите корзинку мягких тканей. Какую хочется выбрать для одеяла мишки?|Verzamel zachte stoffen. Welke wordt het dekentje van de beer?|Collect soft fabrics. Which would make the best blanket for teddy?|Зберіть м’які тканини. Яку обрати для ковдри ведмедика?
По очереди озвучьте двух игрушечных зверей. О чём они поспорили?|Geef twee knuffels een stem. Waarover maken ze ruzie?|Give two toys a voice. What do they disagree about?|Озвучте двох іграшкових звірів. Про що вони сперечаються?
Постройте домик из подушек. Кого ребёнок захочет туда пригласить?|Bouw een hut van kussens. Wie mag er binnenkomen?|Build a cushion fort. Who will your child invite inside?|Збудуйте хатинку з подушок. Кого дитина запросить у гості?
Устройте театр на диване. Предложите ребёнку выбрать роль артиста, режиссёра или зрителя.|Maak van de bank een theater. Wil je kind spelen, regisseren of kijken?|Turn the sofa into a theatre. Would your child like to act, direct or watch?|Влаштуйте театр на дивані. Запропонуйте роль актора, режисера чи глядача.
Поменяйте местами две игрушки. Что ребёнок заметит первым?|Verwissel twee speeltjes. Wat valt je kind als eerste op?|Swap two toys. What does your child notice first?|Поміняйте місцями дві іграшки. Що дитина помітить першим?
Нарисуйте одну картину вдвоём, добавляя по одной линии по очереди.|Maak samen één tekening, om de beurt een lijn.|Draw one picture together, taking turns to add a line.|Створіть спільний малюнок, по черзі додаючи по одній лінії.
Выберите цвет сегодняшнего настроения и нарисуйте, как оно менялось.|Kies een kleur voor je stemming en teken hoe die veranderde.|Choose a colour for today’s mood and draw how it changed.|Оберіть колір сьогоднішнього настрою та намалюйте, як він змінювався.
Придумайте маршрут прогулки, где каждый поворот выбирает ребёнок.|Laat je kind bij elke afslag de wandelroute kiezen.|Let your child choose each turn on a walk.|Придумайте прогулянку, де кожен поворот обирає дитина.
Стройте башню по одному этажу. Сфотографируйте её на каждом этапе.|Bouw een toren, verdieping voor verdieping. Maak telkens een foto.|Build a tower one floor at a time. Take a picture at each stage.|Будуйте вежу поверх за поверхом. Фотографуйте кожен етап.
Придумайте три необычных применения обычной картонной коробке.|Bedenk drie bijzondere dingen die je met een doos kunt doen.|Invent three unusual uses for a cardboard box.|Вигадайте три незвичні способи використати картонну коробку.
Послушайте музыку с закрытыми глазами. Нарисуйте мир, который вы представили.|Luister met je ogen dicht naar muziek. Teken de wereld die je voor je zag.|Listen to music with eyes closed. Draw the world you imagined.|Послухайте музику із заплющеними очима. Намалюйте уявний світ.
`)
const prompts=R(`
Эмоции~В какой момент ребёнок улыбнулся или захотел сделать паузу?|Emoties~Wanneer glimlachte je kind of wilde het even stoppen?|Emotions~When did your child smile or want a break?|Емоції~Коли дитина усміхнулася чи захотіла перепочити?
Таланты~Что ребёнок решил изменить в игре по-своему?|Talenten~Wat veranderde je kind zelf aan het spel?|Talents~What did your child change about the game?|Таланти~Що дитина змінила у грі по-своєму?
Обучение~Что оказалось интереснее — смотреть, слушать или пробовать?|Leren~Wat was leuker, kijken, luisteren of doen?|Learning~Was it more fun to watch, listen or try?|Навчання~Що цікавіше — дивитися, слухати чи пробувати?
Близость~Когда ребёнок искал ваш взгляд или приглашал вас в игру?|Verbinding~Wanneer zocht je kind oogcontact of mocht je meedoen?|Connection~When did your child look for you or invite you to join in?|Близькість~Коли дитина шукала ваш погляд чи запрошувала до гри?
`).map(x=>x.split('~'))
let n=slugs.indexOf(parts[2]),idx=n<0?4:n
const logo='<a class="brand" href="'+root+'"><svg viewBox="0 0 48 48"><path d="M27 4A20 20 0 1 0 44 29A17 17 0 0 1 27 4Z"/><path d="M32 9 Q33 19 42 20 Q33 21 32 31 Q31 21 22 20 Q31 19 32 9Z" fill="currentColor"/><circle cx="40" cy="8" r="1"/></svg>Vera Eluna</a>',app='https://childastrologyapp.com/',symbol=i=>String.fromCodePoint(9800+i)+'︎',opts=(list,k)=>list.map((s,i)=>'<option value="'+i+'" '+(i===k?'selected':'')+'>'+s+'</option>').join(''),button=(s,f,c='btn')=>'<button class="'+c+'" data-fn="'+f+'">'+s+'</button>',tagline=s=>'<div class="tag">✦ &nbsp; '+s+'</div>',week=Math.floor((Date.now()+259200000)/604800000)%12;
document.documentElement.lang=lang
main.innerHTML=`<div class=sky><div class=wrap><header>${logo}<nav>${[portrait,pair,book,about].map((s,i)=>'<a data-fn="this.parentNode.classList.remove(\'open\')" href="#s'+i+'">'+s+'</a>').join('')}</nav><div class=row><select aria-label="Language">${opts(['RU','NL','EN','UA'],l)}</select><a class=line target="_blank" rel="noopener" href="${app}">${enter} ↗</a><button class=menu aria-label="Menu" data-fn="document.querySelector('nav').classList.toggle('open')">☰</button></div></header>
<div class=hero><div class=copy>${tagline(tag)}<h1>${first}<br><i>${last}</i></h1><p>${desc}</p><div class=row><a class=btn href="#s0">${free} →</a>${button(sample,'demo()','link')}</div></div><img class=art src="/eluna/welcome.jpg" alt=""></div></div></div>
<div class=wrap><section class="section center" id=s0>${tagline(quick)}<h2>${choose}</h2><div class=signs>${signs.map((s,i)=>`<a href="${root+slugs[i]}/#reading" class="${i===n?'on':''}"><b>${symbol(i)}</b>${s}</a>`).join('')}</div><div id=reading></div></section>
<section id=s1 class="panel dark split"><div>${tagline(pair)}<h2>${who}</h2><p>${T('Два знака, две идеи для игры. Выберите пару и найдите занятие, которое понравится обоим.|Twee tekens, twee spelideeën. Kies een duo en ontdek wat jullie graag samen doen.|Two signs, two ways to play. Pick a pair and find something you both enjoy.|Два знаки, дві ідеї для гри. Оберіть пару й знайдіть заняття для обох.')}</p></div><form><label>${child}<select id=kid>${opts(signs,idx)}</select></label><label>${rel}<select id=rolePick>${opts(types.split(','),0)}</select></label><label>${parent}<select id=adult>${opts(signs,3)}</select></label><button class=btn>${compare} →</button></form></section>
<section class="section split" id=s2><div class=book>${title}</div><div>${tagline(book+' · PDF')}<h2>${title}</h2><p>${bookdesc}</p><label>${child} <select id=bookSign>${opts(signs,idx)}</select></label><br><br>${button(read+' →','openBook()','btn ink')}</div></section>
<section class="panel center">${tagline(weekly)}<h3>${games[week]}</h3>${button(T('Ещё идея|Nog een idee|Another idea|Ще ідея'),'next(this)','link')}</section>
<section class="section center author" id=s3>${tagline(about)}<h2>Vera Eluna</h2><p>${bio}</p><a class="btn ink" target="_blank" rel="noopener" href="${app}">${full} ↗</a><div class=quote><small>${note}</small></div></section></div><footer>${logo}<a target="_blank" rel="noopener" href="${app}legal.html?lang=${lang==='uk'?'ua':lang}">${privacy} ↗</a><a target="_blank" rel="noopener" href="${app}">Tarot · Parent Scent · ${full} ↗</a></footer>`
let w=week;function next(b){w=(w+1)%12;b.previousElementSibling.textContent=games[w]}
function show(html){D.innerHTML=button('×','D.close()','x')+html;D.querySelector('.x').setAttribute('aria-label',close);D.showModal();D.scrollTop=0}
D.onclick=e=>{if(e.target===D && (e.clientX<D.getBoundingClientRect().left||e.clientX>D.getBoundingClientRect().right))D.close()}
function report(i){return `${tagline(portrait)}<h2>${symbol(i)} ${signs[i]}</h2><h3>${traits[i]}</h3><p>${games[i]}</p>${tagline(more)}<div class=topics>${prompts.map(([a,b])=>'<span>'+a+'<small>'+b+'</small></span>').join('')}</div><div class=row>${button(story,'card('+i+')','btn ink')}<a class=link target="_blank" rel="noopener" href="${app}">${full} ↗</a></div><p><small>${note}</small></p>`}
if(n>=0){document.title=signs[n]+' · '+tag+' | Vera Eluna';document.querySelector('#reading').innerHTML='<div class=panel>'+report(n)+'</div>';if(!location.hash)document.querySelector('#reading').scrollIntoView({behavior:'instant'})}
function demo(){show(tagline(example)+'<br>'+report(idx))}
const val=id=>+document.getElementById(id).value;
function match(){let i=val('kid'),j=val('adult'),a=types.split(',')[val('rolePick')];show('<div class="couple">'+skyImg(i)+skyImg(j)+'</div>'+tagline(pair)+'<h2>'+signs[i]+' × '+signs[j]+'</h2><h3>'+child+' · '+traits[i]+'</h3><p>'+games[i]+'</p><h3>'+a+' · '+traits[j]+'</h3><p>'+(i===j?T('Поменяйтесь ролями и повторите игру.|Wissel van rol en speel opnieuw.|Switch roles and play again.|Поміняйтеся ролями та повторіть гру.'):games[j])+'</p>'+tagline(idea)+'<p>'+T('Пусть каждый выберет одну деталь из своей игры. Соедините их в новую семейную традицию.|Kies elk één detail uit je eigen spel. Maak er samen een nieuwe traditie van.|Pick one detail each from your games and combine them into a family tradition.|Нехай кожен обере одну деталь зі своєї гри. Створіть із них сімейну традицію.')+'</p><small>'+note+'</small>')}
const memories=R(`
Первое воспоминание|Eerste herinnering|First memory|Перший спогад
Любимая сказка|Favoriete verhaal|Favourite story|Улюблена казка
Семейный ритуал|Gezinsritueel|Family ritual|Сімейний ритуал
Наши смешные слова|Onze grappige woorden|Our funny words|Наші кумедні слова
Письмо тебе|Een brief aan jou|A letter to you|Лист тобі
`)
function openBook(){let i=val('bookSign'),pages=[[signs[i],why+' · '+traits[i]+'. '+note],[idea,games[i]],...prompts,[weekly,tryit],...Array.from({length:8},(_,k)=>[idea+' · '+(k+1),games[(i+k+1)%12]]),...memories.map(s=>[s,'<div style="height:380px;background:repeating-linear-gradient(transparent 0 37px,#b7ad9c 38px)"></div>'])];show(skyImg(i,'coverSign')+tagline('Vera Eluna')+'<h2>'+title+'</h2><h3>'+symbol(i)+' '+signs[i]+'</h3>'+pdfActions(i)+pages.map(([s,p],k)=>'<section class=page>'+tagline('Vera Eluna · '+(k+1)+' / '+pages.length)+'<h3>'+s+'</h3><p>'+p+'</p></section>').join('')+pdfActions(i))}
function card(i){show(tagline(story)+'<canvas width=1080 height=1920></canvas><div class="center"><a download="Vera-Eluna-'+slugs[i]+'.png" class="btn ink">'+save+'</a></div>');let c=D.querySelector('canvas'),x=c.getContext('2d'),img=makePic(i,'storyArt');function draw(){x.fillStyle='#141634';x.fillRect(0,0,1080,1920);x.drawImage(img,0,0,1080,1080);let g=x.createLinearGradient(0,700,0,1080);g.addColorStop(0,'#14163400');g.addColorStop(1,'#141634');x.fillStyle=g;x.fillRect(0,700,1080,380);x.textAlign='center';x.fillStyle='#f9d697';for(let [s,y,f] of [[symbol(i),1110,150],[signs[i],1290,124],[traits[i],1420,64],['✦   Vera Eluna   ✦',1670,54],['childastrologyapp.com',1760,42]]){x.font=f+'px Georgia';x.fillText(s,540,y,990)}D.querySelector('a').href=c.toDataURL()}if(img.complete)draw();else img.onload=draw}
const copyText=T('Копировать ссылку|Link kopiëren|Copy link|Скопіювати посилання')
const hint=T('Если ссылка не открылась, скопируйте её и вставьте в Safari.|Niet geopend? Kopieer de link en plak hem in Safari.|Didn’t open? Copy the link and paste it into Safari.|Якщо посилання не відкривається, скопіюйте його й вставте в Safari.')
function backup(url){
 return '<div class="fallback"><small>'+hint+'</small><input readonly aria-label="URL" value="'+url+'"><button type="button" class="link">'+copyText+'</button></div>'
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('.fallback button')
 if(b){
  const field=b.previousElementSibling
  try{await navigator.clipboard.writeText(field.value)}
  catch{field.focus();field.select();field.setSelectionRange(0,field.value.length);if(!document.execCommand('copy')){b.textContent=T('Удерживайте адрес для копирования|Houd het adres ingedrukt|Press and hold the address|Утримуйте адресу для копіювання');return}}
  b.textContent=T('Скопировано ✓|Gekopieerd ✓|Copied ✓|Скопійовано ✓');return
 }
})
function pdfActions(i){
 const path='/eluna/books/'+lang+'-'+slugs[i]+'.pdf'
 return '<div class="pdf"><div class=row><a class="btn ink" target="_blank" rel="noopener" href="'+path+'">'+T('Открыть PDF|Open PDF|Open PDF|Відкрити PDF')+'</a><a class="link" download href="'+path+'">'+T('Скачать PDF|Download PDF|Download PDF|Завантажити PDF')+'</a></div><p>'+T('На iPhone откройте PDF и нажмите «Поделиться», затем «Сохранить в Файлы» или «Печать».|Open de pdf op je iPhone en kies Delen en daarna Bewaar in Bestanden of Druk af.|On iPhone, open the PDF and tap Share, then Save to Files or Print.|На iPhone відкрийте PDF і натисніть «Поширити», далі «Зберегти у Файли» або «Друк».')+'</p>'+backup(location.origin+path)+'</div>'
}
