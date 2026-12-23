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
var D={vokal:'вокал',gitara:'гитара',fortepiano:'фортепиано',pianino:'фортепиано',barabany:'барабаны',baraban:'барабаны',skripka:'скрипка',ukulele:'укулеле',saksofon:'саксофон',violonchel:'виолончель','akterskoe-masterstvo':'актёрское мастерство','aktyorlik-mahorati':'актёрское мастерство',trinity:'Trinity',deti:'дети',bolalar:'дети',vzroslym:'взрослые',kattalar:'взрослые','dnevnye-zanyatiya':'дневные занятия','kunduzgi-darslar':'дневные занятия',
'singing-lessons':'вокал','guitar-lessons':'гитара','piano-lessons':'фортепиано','drum-lessons':'барабаны','violin-lessons':'скрипка','ukulele-lessons':'укулеле','saxophone-lessons':'саксофон','cello-lessons':'виолончель','acting-classes':'актёрское мастерство','trinity-exams':'Trinity','kids-music-lessons':'дети','adult-music-lessons':'взрослые'};
var K={'arenda-zala':'hall','zal-ijarasi':'hall','hall-rental':'hall','repeticionnaya-baza':'rehearsal','repetitsiya-bazasi':'rehearsal','rehearsal-rooms':'rehearsal',kovorking:'cabinet',instrumenty:'store',cholgular:'store','musical-instruments':'store','dlya-biznesa':'b2b','biznes-uchun':'b2b','for-business':'b2b',vakansii:'job',stati:'article',maqolalar:'article'};
var dir=D[seg]||'',kind=K[seg]||(dir?'lesson':'general');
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
document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
var place=a.closest('.sticky')?'sticky':(a.closest('header')?'header':(a.closest('footer')?'footer':(a.closest('.cta')?'cta':(a.closest('.hero')?'hero':'body'))));
if(h.indexOf('tel:')===0)__goal('call','phone',place);
else if(h.indexOf('alteg.io')>-1)__goal('booking','altegio',place);
else if(h.indexOf('t.me/')>-1)__goal('telegram','telegram',place);
else if(h.indexOf('wa.me/')>-1||h.indexOf('whatsapp')>-1)__goal('whatsapp','whatsapp',place);
else if(h.indexOf('instagram.com')>-1)__goal('instagram','instagram',place);},true);
})();
