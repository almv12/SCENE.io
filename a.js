(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();
for(var j=0;j<e.scripts.length;j++){if(e.scripts[j].src===r){return;}}
k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=114914140','ym');
ym(114914140,'init',{ssr:true,webvisor:true,clickmap:true,referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());
(function(){var g=document.createElement('script');g.async=1;g.src='https://www.googletagmanager.com/gtm.js?id=GTM-MR7S2746';document.head.appendChild(g);})();
(function(){
var P=location.pathname,parts=P.split('/').filter(Boolean),lang=parts[0]==='uz'?'uz':(parts[0]==='en'?'en':'ru');
var seg=(lang==='ru'?parts[0]:parts[1])||'home';
var D={sintezator:'синтезатор',vokal:'вокал',gitara:'гитара',fortepiano:'фортепиано',pianino:'фортепиано',barabany:'барабаны',baraban:'барабаны',skripka:'скрипка',ukulele:'укулеле',saksofon:'саксофон',violonchel:'виолончель','akterskoe-masterstvo':'актёрское мастерство','aktyorlik-mahorati':'актёрское мастерство',trinity:'Trinity',deti:'дети',bolalar:'дети',vzroslym:'взрослые',kattalar:'взрослые','dnevnye-zanyatiya':'дневные занятия','kunduzgi-darslar':'дневные занятия',
'singing-lessons':'вокал','guitar-lessons':'гитара','piano-lessons':'фортепиано','drum-lessons':'барабаны','violin-lessons':'скрипка','ukulele-lessons':'укулеле','saxophone-lessons':'саксофон','cello-lessons':'виолончель','acting-classes':'актёрское мастерство','trinity-exams':'Trinity','kids-music-lessons':'дети','adult-music-lessons':'взрослые'};
var K={'arenda-zala':'hall','zal-ijarasi':'hall','hall-rental':'hall','repeticionnaya-baza':'rehearsal','repetitsiya-bazasi':'rehearsal','rehearsal-rooms':'rehearsal',kovorking:'cabinet','podarochnyy-sertifikat':'gift','sovga-sertifikati':'gift','arenda-kabineta-dlya-repetitora':'cabinet','arenda-klassa-dlya-zanyatiy-muzykoy':'cabinet','arenda-pomeshcheniya-dlya-zanyatiy':'cabinet','repetitor-uchun-xona-ijarasi':'cabinet','room-rental':'cabinet','music-teacher-jobs':'job',instrumenty:'store',cholgular:'store','musical-instruments':'store','dlya-biznesa':'b2b','biznes-uchun':'b2b','for-business':'b2b',vakansii:'job',vakansiyalar:'job',stati:'article',maqolalar:'article'};
var dir=D[seg]||D[seg.replace(/-dlya-.*$/,'')]||(seg.indexOf('akterskogo')>=0?'актёрское мастерство':''),kind=K[seg]||(dir?'lesson':'general');
var where=' (сайт scena.uz'+P+')';
var T={ru:{lesson:'Здравствуйте! Хочу записаться на бесплатный пробный урок'+(dir?': '+dir:'')+'.',general:'Здравствуйте! Хочу записаться на бесплатный пробный урок.',article:'Здравствуйте! Хочу записаться на бесплатный пробный урок.',hall:'Здравствуйте! Интересует аренда зала. Дата и время: ',rehearsal:'Здравствуйте! Хочу забронировать репетиционную базу. Дата и время: ',cabinet:'Здравствуйте! Интересует почасовая аренда кабинета.',store:'Здравствуйте! Интересует покупка инструмента: ',b2b:'Здравствуйте! Хочу обсудить сотрудничество.',job:'Здравствуйте! Я педагог, инструмент: '},
uz:{lesson:'Assalomu alaykum! Bepul sinov darsiga yozilmoqchiman'+(dir?': '+dir:'')+'.',general:'Assalomu alaykum! Bepul sinov darsiga yozilmoqchiman.',article:'Assalomu alaykum! Bepul sinov darsiga yozilmoqchiman.',hall:'Assalomu alaykum! Zal ijarasi qiziqtiradi. Sana va vaqt: ',rehearsal:'Assalomu alaykum! Repetitsiya bazasini band qilmoqchiman. Sana va vaqt: ',cabinet:'Assalomu alaykum! Soatbay xona ijarasi qiziqtiradi.',store:'Assalomu alaykum! Cholg\'u sotib olmoqchiman: ',b2b:'Assalomu alaykum! Hamkorlik bo\'yicha.',job:'Assalomu alaykum! Men o\'qituvchiman, cholg\'u: '},
en:{lesson:'Hello! I would like to book a free trial lesson'+(dir?' ('+dir+')':'')+'.',general:'Hello! I would like to book a free trial lesson.',article:'Hello! I would like to book a free trial lesson.',hall:'Hello! I am interested in renting the hall. Date and time: ',rehearsal:'Hello! I want to book a rehearsal room. Date and time: ',cabinet:'Hello! I am interested in hourly room rental.',store:'Hello! I want to buy an instrument: ',b2b:'Hello! I would like to discuss a partnership.',job:'Hello! I am a teacher, instrument: '}};
var msg=(T[lang][kind]||T[lang].general)+where;
function fix(){var L=document.querySelectorAll('a[href]');for(var n=0;n<L.length;n++){var h=L[n].getAttribute('href');if(/^https:\/\/t\.me\/Scene_uz\/?$/.test(h)){L[n].setAttribute('href','https://t.me/Scene_uz?text='+encodeURIComponent(msg));}}}
if(document.readyState!=='loading')fix();else document.addEventListener('DOMContentLoaded',fix);
var prm={page:P,lang:lang,direction:dir||'-',kind:kind};
try{ym(114914140,'params',{page_kind:kind,page_direction:dir||'-'});}catch(x){}
window.__goal=function(n,m,place){var p={page:P,lang:lang,direction:dir||'-',kind:kind,place:place||'-'};try{ym(114914140,'reachGoal',n,p);}catch(x){}try{gtag('event',n==='booking'||n==='call'?'generate_lead':'contact',{method:m||n,page_path:P,direction:dir||'-',page_kind:kind,place:place||'-'});}catch(x){}try{ym(114914140,'reachGoal',n+'_'+kind);}catch(x){}};

function leadMsg(f){var L=f.getAttribute('data-lang')||lang,g=function(n){var x=f.querySelector('[name='+n+']');return x?String(x.value||'').trim():''};
var kid=g('who')==='kid',age=g('age'),nm=g('name');
var W={ru:['Здравствуйте! Хочу на бесплатный пробный урок.','Направление: ','Для: ',kid?'ребёнка'+(age?', '+age+' лет':''):'себя (взрослый)','Удобное время: ','Имя: '],
uz:['Assalomu alaykum! Bepul sinov darsiga yozilmoqchiman.',"Yo'nalish: ",'Kim uchun: ',kid?'bola'+(age?', '+age+' yosh':''):"o'zim (katta)",'Qulay vaqt: ','Ism: '],
en:['Hello! I would like a free trial lesson.','Lesson: ','For: ',kid?'a child'+(age?', '+age+' y.o.':''):'myself (adult)','Preferred time: ','Name: ']}[L]||[];
var t=W[0]+'\n'+W[1]+g('dir')+(g('who')?'\n'+W[2]+W[3]:'')+(g('time')?'\n'+W[4]+g('time'):'')+(nm?'\n'+W[5]+nm:'')+'\n(scena.uz'+P+')';return t}
try{if(!sessionStorage.getItem('src')){var q=new URLSearchParams(location.search);sessionStorage.setItem('src',(q.get('utm_source')?q.get('utm_source')+(q.get('utm_medium')?'/'+q.get('utm_medium'):''):(document.referrer?new URL(document.referrer).hostname:'прямой заход'))+' → '+location.pathname)}}catch(x){}
document.addEventListener('submit',function(ev){var f=ev.target;if(!f.classList||!f.classList.contains('job-form'))return;ev.preventDefault();
var g=function(n){var x=f.querySelector('[name='+n+']');return x?String(x.value||'').trim():''};var ph=g('phone'),dg=ph.replace(/\D/g,''),er=f.querySelector('.lf-err');
if(dg.length<9||(dg.indexOf('998')===0&&dg.length<12)){if(er)er.hidden=false;var pi=f.querySelector('[name=phone]');if(pi)pi.focus();return}if(er)er.hidden=true;
var btn=f.querySelector('button[type=submit]');if(btn){btn.disabled=true;btn.style.opacity=.6}var src='';try{src=sessionStorage.getItem('src')||''}catch(x){}
var tg='https://t.me/Scene_uz?text='+encodeURIComponent('Здравствуйте! Я педагог, хочу работать в «Сцене».\nИнструмент: '+g('instr')+'\nФормат: '+g('fmt')+(g('exp')?'\nОпыт: '+g('exp'):'')+(g('name')?'\nИмя: '+g('name'):'')+'\nТел: '+ph);
var data={_subject:'Отклик педагога: '+g('instr')+' — '+(g('name')||'без имени')+' '+ph,_template:'table',_captcha:'false','Имя':g('name')||'—','Телефон':ph,'Инструмент':g('instr'),'Формат':g('fmt'),'Опыт':g('exp')||'—','Страница':'scena.uz'+P,'Откуда пришёл':src||'—','Язык':f.getAttribute('data-lang')||lang};
var fin=false,done=function(ok){if(fin)return;fin=true;try{ym(114914140,'reachGoal',ok?'job_apply':'job_apply_fallback',{page:P,instr:g('instr')})}catch(x){}try{gtag('event','job_apply',{page_path:P,instr:g('instr')})}catch(x){}
if(ok){[].forEach.call(f.children,function(c){if(!c.classList.contains('lf-ok'))c.style.display='none'});var o=f.querySelector('.lf-ok');if(o){o.hidden=false;var a=o.querySelector('a');if(a)a.href=tg}}
else{var w=window.open(tg,'_blank');if(!w)location.href=tg;if(btn){btn.disabled=false;btn.style.opacity=1}}},tmr=setTimeout(function(){done(false)},10000);
fetch('https://formsubmit.co/ajax/ecd414cfa1018c61a0552f787f755735',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data),keepalive:true}).then(function(r){return r.json()}).then(function(j){clearTimeout(tmr);done(j&&String(j.success)==='true')}).catch(function(){clearTimeout(tmr);done(false)});},true);
document.addEventListener('submit',function(ev){var f=ev.target;if(!f.classList||!f.classList.contains('kv-form'))return;ev.preventDefault();
var g=function(n){var x=f.querySelector('[name='+n+']');return x?String(x.value||'').trim():''};var ph=g('phone'),dg=ph.replace(/\D/g,''),er=f.querySelector('.lf-err');
if(dg.length<9||(dg.indexOf('998')===0&&dg.length<12)){if(er)er.hidden=false;var pi=f.querySelector('[name=phone]');if(pi)pi.focus();return}if(er)er.hidden=true;
var btn=f.querySelector('button[type=submit]');if(btn){btn.disabled=true;btn.style.opacity=.6}var src='';try{src=sessionStorage.getItem('src')||''}catch(x){}
var data={_subject:(f.getAttribute('data-subject')||'Заявка')+': '+(g('kind')||'')+' — '+(g('name')||'без имени')+' '+ph,_template:'table',_captcha:'false'};
[].forEach.call(f.querySelectorAll('[name]'),function(x){var l=x.getAttribute('data-label')||x.name;data[l]=String(x.value||'').trim()||'—'});
data['Страница']='scena.uz'+P;data['Откуда пришёл']=src||'—';data['Язык']=f.getAttribute('data-lang')||lang;
var goal=f.getAttribute('data-goal')||'kv_lead';
var fin=false,done=function(ok){if(fin)return;fin=true;try{ym(114914140,'reachGoal',ok?goal:goal+'_fail',{page:P,kind:g('kind')})}catch(x){}try{gtag('event',goal,{page_path:P})}catch(x){}
if(ok){try{sessionStorage.setItem('lead','1')}catch(x){}[].forEach.call(f.children,function(c){if(!c.classList.contains('lf-ok'))c.style.display='none'});var o=f.querySelector('.lf-ok');if(o){o.hidden=false;if(ok==='slow'){var a=f.querySelector('.lf-alt');if(a){var q=document.createElement('p');q.className='mini';q.innerHTML=a.innerHTML;o.appendChild(q)}}}}
else{var fl=f.querySelector('.lf-fail');if(fl)fl.hidden=false;if(btn){btn.disabled=false;btn.style.opacity=1}}},tmr=setTimeout(function(){done('slow')},12000);
fetch('https://formsubmit.co/ajax/ecd414cfa1018c61a0552f787f755735',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data),keepalive:true}).then(function(r){return r.json()}).then(function(j){clearTimeout(tmr);done(j&&String(j.success)==='true')}).catch(function(){clearTimeout(tmr);done(false)});},true);
document.addEventListener('submit',function(ev){var f=ev.target;if(!f.classList||!f.classList.contains('rent-form'))return;ev.preventDefault();
var g=function(n){var x=f.querySelector('[name='+n+']');return x?String(x.value||'').trim():''};var ph=g('phone'),dg=ph.replace(/\D/g,''),er=f.querySelector('.lf-err');
if(dg.length<9||(dg.indexOf('998')===0&&dg.length<12)){if(er)er.hidden=false;var pi=f.querySelector('[name=phone]');if(pi)pi.focus();return}if(er)er.hidden=true;
var btn=f.querySelector('button[type=submit]');if(btn){btn.disabled=true;btn.style.opacity=.6}var src='';try{src=sessionStorage.getItem('src')||''}catch(x){}
var data={_subject:'Аренда кабинета: '+g('goal')+' — '+(g('name')||'без имени')+' '+ph,_template:'table',_captcha:'false','Имя':g('name')||'—','Телефон':ph,'Для чего':g('goal'),'Когда':g('when'),'Как часто':g('freq'),'Страница':'scena.uz'+P,'Откуда пришёл':src||'—','Язык':f.getAttribute('data-lang')||lang,'Блок':f.getAttribute('data-place')||'-'};
var fin=false,done=function(ok){if(fin)return;fin=true;try{ym(114914140,'reachGoal',ok?'rent_lead':'rent_lead_fail',{page:P,goal:g('goal'),slow:ok==='slow'?1:0})}catch(x){}try{gtag('event','rent_lead',{page_path:P,goal:g('goal')})}catch(x){}
if(ok){try{sessionStorage.setItem('lead','1')}catch(x){}[].forEach.call(f.children,function(c){if(!c.classList.contains('lf-ok'))c.style.display='none'});var o=f.querySelector('.lf-ok');if(o){o.hidden=false;if(ok==='slow'){var a=f.querySelector('.lf-alt');if(a){var q=document.createElement('p');q.className='mini';q.innerHTML=a.innerHTML;o.appendChild(q)}}}}
else{var fl=f.querySelector('.lf-fail');if(fl)fl.hidden=false;if(btn){btn.disabled=false;btn.style.opacity=1}}},tmr=setTimeout(function(){done('slow')},12000);
fetch('https://formsubmit.co/ajax/ecd414cfa1018c61a0552f787f755735',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data),keepalive:true}).then(function(r){return r.json()}).then(function(j){clearTimeout(tmr);done(j&&String(j.success)==='true')}).catch(function(){clearTimeout(tmr);done(false)});},true);
document.addEventListener('submit',function(ev){var f=ev.target;if(!f.classList||!f.classList.contains('lead-form')||f.classList.contains('job-form')||f.classList.contains('rent-form')||f.classList.contains('kv-form'))return;ev.preventDefault();
var g=function(n){var x=f.querySelector('[name='+n+']');return x?String(x.value||'').trim():''};var ph=g('phone'),dg=ph.replace(/\D/g,''),er=f.querySelector('.lf-err');
if(dg.length<9||(dg.indexOf('998')===0&&dg.length<12)){if(er)er.hidden=false;var pi=f.querySelector('[name=phone]');if(pi)pi.focus();return}if(er)er.hidden=true;
var msg=leadMsg(f),tg='https://t.me/Scene_uz?text='+encodeURIComponent(msg+'\nТел: '+ph),btn=f.querySelector('button[type=submit]');if(btn){btn.disabled=true;btn.style.opacity=.6}
var kid=g('who')==='kid',src='';try{src=sessionStorage.getItem('src')||''}catch(x){}
var data={_subject:'Заявка с сайта: '+g('dir')+' — '+(g('name')||'без имени')+' '+ph,_template:'table',_captcha:'false','Имя':g('name')||'—','Телефон':ph,'Направление':g('dir'),'Для кого':g('who')?(kid?'ребёнок'+(g('age')?', '+g('age')+' лет':''):'взрослый'):'—','Удобное время':g('time'),'Страница':'scena.uz'+P,'Откуда пришёл':src||'—','Язык':f.getAttribute('data-lang')||lang,'Блок':f.getAttribute('data-place')||'-'};
var done=function(ok){try{sessionStorage.setItem('lead','1')}catch(x){}try{__goal('booking','lead_form',f.getAttribute('data-place')||'form');ym(114914140,'reachGoal',ok?'lead_sent':'lead_fallback',{page:P,direction:dir||'-'})}catch(x){}
if(ok){[].forEach.call(f.children,function(c){if(!c.classList.contains('lf-ok'))c.style.display='none'});var o=f.querySelector('.lf-ok');if(o){o.hidden=false;var a=o.querySelector('a');if(a)a.href=tg}}
else{var w=window.open(tg,'_blank');if(!w)location.href=tg;if(btn){btn.disabled=false;btn.style.opacity=1}}};
var fin=false,once=function(ok){if(fin)return;fin=true;done(ok)},tmr=setTimeout(function(){once(false)},10000);
fetch('https://formsubmit.co/ajax/ecd414cfa1018c61a0552f787f755735',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data),keepalive:true}).then(function(r){return r.json()}).then(function(j){clearTimeout(tmr);once(j&&String(j.success)==='true')}).catch(function(){clearTimeout(tmr);once(false)});},true);
(function(){var ls=function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(x){return null}},ss=function(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(x){return null}};
try{ss('pv',String((+ss('pv')||0)+1))}catch(x){}
if(['lesson','general','article'].indexOf(kind)<0)return;
var PT={ru:['Подберём удобное время для бесплатного урока','Оставьте номер — администратор перезвонит и запишет. Первый урок бесплатный и ни к чему не обязывает.','Перезвоните мне','Закрыть'],uz:["Bepul dars uchun qulay vaqtni tanlaymiz","Raqamingizni qoldiring — administrator qo'ng'iroq qilib yozib qo'yadi. Birinchi dars bepul.","Qo'ng'iroq qiling","Yopish"],en:['Let us find a time for your free lesson','Leave your number — our administrator will call you back. The first lesson is free, no obligation.','Call me back','Close']}[lang]||[];
var shown=false;function show(why){if(shown||ss('lead')||ss('pp'))return;var last=+ls('pp_t')||0;if(Date.now()-last<3*864e5)return;var src=document.querySelector('form.lead-form:not(.job-form)');if(!src)return;shown=true;ss('pp','1');ls('pp_t',String(Date.now()));
var f=src.cloneNode(true);try{f.querySelector('[name=dir]').value=src.querySelector('[name=dir]').value}catch(x){}f.removeAttribute('id');f.setAttribute('data-place','popup');['who','age','time'].forEach(function(n){var x=f.querySelector('[name='+n+']');if(x){var l=x.closest('label');if(l)l.remove()}});[].forEach.call(f.querySelectorAll('.lf-row'),function(r){if(!r.querySelector('input,select'))r.remove()});
var h=f.querySelector('.lf-h'),s=f.querySelector('.lf-sub'),b=f.querySelector('button[type=submit]'),nt=f.querySelector('.lf-note'),al=f.querySelector('.lf-alt');if(h)h.textContent=PT[0];if(s)s.textContent=PT[1];if(b)b.textContent=PT[2];if(nt)nt.remove();
var ov=document.createElement('div');ov.className='pp-ov';ov.innerHTML='<div class="pp-box" role="dialog" aria-modal="true"><button type="button" class="pp-x" aria-label="'+PT[3]+'">×</button></div>';ov.firstChild.appendChild(f);document.body.appendChild(ov);
var close=function(){ov.remove();try{ym(114914140,'reachGoal','popup_close',{page:P,trigger:why})}catch(x){}};ov.addEventListener('click',function(e){if(e.target===ov||e.target.classList.contains('pp-x'))close()});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.body.contains(ov))close()});
try{ym(114914140,'reachGoal','popup_show',{page:P,trigger:why})}catch(x){}var ph=f.querySelector('[name=phone]');if(ph&&window.innerWidth>700)setTimeout(function(){ph.focus()},200)}
var t0=Date.now(),mob=window.matchMedia&&matchMedia('(max-width:820px)').matches;
if(!mob){document.addEventListener('mouseout',function(e){if(!e.relatedTarget&&e.clientY<8&&Date.now()-t0>12000)show('exit')})}
setTimeout(function(){if((+ss('pv')||0)>=2||mob)show('time')},mob?45000:60000);
var sc=false;window.addEventListener('scroll',function(){if(sc||!mob)return;var d=document.documentElement;if((window.scrollY+window.innerHeight)/d.scrollHeight>0.7&&Date.now()-t0>20000){sc=true;show('scroll')}},{passive:true});
document.addEventListener('focusin',function(e){if(e.target.closest&&e.target.closest('form.lead-form')&&!e.target.closest('.pp-ov'))ss('pp','1')});
})();
(function(){var n=Date.now();if(n>Date.UTC(2027,0,2,19,0))return;var T={ru:['31 декабря – 2 января школа отдыхает. Заявки принимаем и в праздники — оставьте номер, перезвоним 3 января.','Оставить заявку'],uz:["31-dekabr – 2-yanvar maktab dam oladi. Arizalarni bayramda ham qabul qilamiz — raqamingizni qoldiring, 3-yanvar kuni qo'ng'iroq qilamiz.",'Ariza qoldirish'],en:['Closed Dec 31 – Jan 2. We still accept requests — leave your number and we will call you back on Jan 3.','Leave a request']}[lang];if(!T)return;
var d=document.createElement('div');d.className='hol-bar';d.setAttribute('style','background:#FFD400;color:#111;font-size:14px;font-weight:500;line-height:1.4;text-align:center;padding:9px 14px;position:relative;z-index:50');d.innerHTML=T[0]+' <a href="#zapis" style="color:#111;font-weight:700;text-decoration:underline;white-space:nowrap">'+T[1]+'</a>';var put=function(){document.body.insertBefore(d,document.body.firstChild)};if(document.body)put();else document.addEventListener('DOMContentLoaded',put)})();
document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a[href="#zapis"]');if(!a)return;var f=document.querySelector('.lead-form:not(.job-form)');ev.preventDefault();
if(f){f.scrollIntoView({behavior:'smooth',block:'center'});var s=f.querySelector('select');if(s)setTimeout(function(){s.focus()},400)}else{location.href='https://t.me/Scene_uz?text='+encodeURIComponent(msg)}},true);
function presel(){if(!dir)return;var F=document.querySelectorAll('.lead-form select[name=dir]');var M={'вокал':0,'гитара':1,'фортепиано':2,'барабаны':3,'скрипка':4,'укулеле':5,'саксофон':6,'виолончель':7,'актёрское мастерство':8,'синтезатор':9};
if(dir==='взрослые'){document.querySelectorAll('.lead-form select[name=who]').forEach(function(s){s.value='me'})}
if(dir==='дети'){}
var i=M[dir];if(i===undefined)return;F.forEach(function(s){s.selectedIndex=i})}
document.addEventListener('change',function(ev){var t=ev.target;if(t.name==='who'){var f=t.closest('.lead-form');var a=f&&f.querySelector('.lf-age');if(a)a.style.display=t.value==='kid'?'':'none'}});
if(document.readyState!=='loading')presel();else document.addEventListener('DOMContentLoaded',presel);
document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
var place=a.closest('.sticky')?'sticky':(a.closest('header')?'header':(a.closest('footer')?'footer':(a.closest('.cta')?'cta':(a.closest('.hero')?'hero':'body'))));
if(h.indexOf('tel:')===0)__goal('call','phone',place);
else if(h==='#zapis')__goal('booking','form_open',place);
else if(h.indexOf('t.me/')>-1)__goal('telegram','telegram',place);
else if(h.indexOf('wa.me/')>-1||h.indexOf('whatsapp')>-1)__goal('whatsapp','whatsapp',place);
else if(h.indexOf('instagram.com')>-1)__goal('instagram','instagram',place);},true);
})();
