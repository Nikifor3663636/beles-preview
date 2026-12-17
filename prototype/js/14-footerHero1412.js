;(function footerHero1412(){
/* Новий футер і мобільний банер-слайдер, 14.12.2026 */
const phone=()=>matchMedia('(max-width:760px)').matches;
const css=document.createElement('style');css.textContent=`
/* ---------- футер ---------- */
#foot .ftB{background:#1d1d1b;color:#d8d6d0;margin-top:56px;font-size:14px;line-height:20px}
#foot .ftB a{color:inherit;text-decoration:none}
#foot .ftB a:hover{color:#fff}
#foot .ftTop{display:grid;grid-template-columns:1.25fr .9fr .9fr .9fr 1.2fr;gap:32px;padding:48px 20px 36px}
#foot .ftLogo{display:inline-flex;background:#fff;border-radius:16px;padding:12px 18px}
#foot .ftLogo img{height:52px;width:auto;display:block}
#foot .ftAbout{margin:16px 0 14px;color:#a9a69e;max-width:300px}
#foot .ftWh{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;max-width:300px}
#foot .ftWh span{height:30px;padding:0 10px;white-space:nowrap;border-radius:14px;background:rgba(255,255,255,.07);display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:#e9e7e1}
#foot .ftWh svg{width:14px;height:14px}
#foot .ftSoc{display:flex;gap:8px;margin-top:18px}
#foot .ftSoc a{width:40px;height:40px;border-radius:12px;background:rgba(255,255,255,.08);display:grid;place-items:center;font-weight:800;font-size:13px}
#foot .ftSoc a:hover{background:var(--pink)}#foot .ftSoc a[aria-label=Telegram]:hover{background:#229ed9}#foot .ftSoc a[aria-label=Facebook]:hover{background:#1877f2}#foot .ftSoc svg{display:block}
#foot .ftCol h4,#foot .ftContact h4{font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#fff;margin:0 0 14px;font-weight:800}
#foot .ftCol a{display:block;padding:5px 0}
#foot .ftCol a.hlF{color:var(--yellow);font-weight:700}
#foot .ftContact .ph{display:block;font-size:22px;line-height:28px;font-weight:800;color:#fff}
#foot .ftContact .mt{color:#a9a69e;margin:4px 0 12px}
#foot .ftContact .ln{display:flex;align-items:center;gap:8px;padding:4px 0}
#foot .ftContact .ln svg{width:16px;height:16px;flex:none;opacity:.8}
#foot .ftCall{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 18px;border-radius:12px;background:var(--pink);color:#fff!important;font-weight:700;margin-top:12px}
#foot .ftMgr{margin-top:14px;padding:12px;border-radius:12px;background:rgba(255,204,3,.1);border:1px solid rgba(255,204,3,.3)}
#foot .ftMgr b{color:#fff;display:block}
#foot .ftBar{border-top:1px solid rgba(255,255,255,.1)}
#foot .ftBar .wrap{display:flex;align-items:center;gap:18px;flex-wrap:wrap;padding:16px 20px;font-size:13px;color:#a9a69e}
#foot .ftBar .wrap>*{line-height:24px}#foot .ftBar .lg a{display:inline-flex;align-items:center;height:24px}
#foot .ftLang{display:inline-flex;align-items:center;gap:2px}#foot .ftLang button{height:24px;line-height:24px}
#foot .ftBar .lg{display:flex;gap:6px 16px;flex-wrap:wrap}
#foot .ftBar .sp{flex:1}
#foot .ftPay{display:flex;gap:6px}
#foot .ftPay span{height:26px;padding:0 9px;border-radius:6px;background:#fff;color:#1d1d1b;font-size:11.5px;font-weight:800;display:inline-flex;align-items:center}
#foot .ftLang button{color:#a9a69e;font-weight:700;padding:0 4px}#foot .ftLang button.on{color:#fff}
#foot details{border:0}
@media(min-width:761px){#foot details>summary{pointer-events:none;list-style:none}#foot details>summary::-webkit-details-marker{display:none}#foot details>summary .chev{display:none}}
@media(max-width:1100px) and (min-width:761px){#foot .ftTop{grid-template-columns:1fr 1fr 1fr}#foot .ftBrand,#foot .ftContact{grid-column:span 3}}
/* футер: рівна сітка й групи (десктоп) */
@media(min-width:761px){
 #foot .ftTop{grid-template-columns:minmax(240px,1.25fr) repeat(3,minmax(0,1fr)) minmax(280px,1.3fr);gap:40px;padding:56px 20px 44px;align-items:start}
 #foot .ftCol h4,#foot .ftContact h4{font-size:12px;line-height:20px;letter-spacing:.08em;color:#fff;margin:0 0 14px}
 #foot .ftCol details>div{display:flex;flex-direction:column;gap:2px}
 #foot .ftCol a{padding:6px 0;line-height:20px;color:#c9c6be;transition:color .15s}
 #foot .ftCol a:hover{color:#fff}
 #foot .ftBrand{display:flex;flex-direction:column;align-items:flex-start}
 #foot .ftLogo{padding:10px 14px}#foot .ftLogo img{height:44px}
 #foot .ftAbout{margin:18px 0 0;line-height:21px}
 #foot .ftSoc{margin-top:20px}
 #foot .ftContact{margin-top:-24px;padding:24px;border-radius:18px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08)}
 #foot .ftContact .ph{font-size:22px;line-height:28px}
 #foot .ftContact .mt{margin:4px 0 14px;font-size:13px}
 #foot .ftContact .ln{padding:6px 0;color:#c9c6be}#foot .ftContact .ln:hover{color:#fff}
 #foot .ftCall{display:flex;width:100%;margin-top:16px}
 #foot .ftBar .wrap{gap:16px 24px;padding:18px 20px}
 #foot .ftBar .lg{gap:6px 20px;align-items:center}
 #foot .ftBar .lg a{margin:0}
 #foot .ftBar .lg a:hover{color:#fff}
 #foot .ftLang{gap:0;padding:2px;border-radius:10px;background:rgba(255,255,255,.07)}
 #foot .ftLang button{height:26px;line-height:26px;padding:0 10px;border-radius:8px;font-size:12px}
 #foot .ftLang button.on{background:rgba(255,255,255,.14)}
}
@media(max-width:1100px) and (min-width:761px){
 #foot .ftTop{grid-template-columns:repeat(3,minmax(0,1fr));gap:32px}
 #foot .ftContact{margin-top:0}
 #foot .ftCall{width:auto;display:inline-flex}
}
@media(max-width:760px){
 #foot .ftB{margin-top:28px}
 #foot .ftTop{display:flex;flex-direction:column;gap:0;padding:24px 16px 8px}
 html body #foot .ftTop>.ftBrand,html body #foot .ftTop>.ftCol,html body #foot .ftTop>.ftContact{display:block!important}
 #foot .ftContact{order:-1;background:rgba(255,255,255,.06);border-radius:16px;padding:16px;margin-bottom:18px}
 #foot .ftContact h4{display:none}
 #foot .ftCall{width:100%}
 #foot .ftBrand{order:5;padding-top:18px}
 #foot .ftAbout{max-width:none}
 #foot .ftCol{border-bottom:1px solid rgba(255,255,255,.1)}
 #foot .ftCol summary{display:flex;align-items:center;justify-content:space-between;min-height:52px;cursor:pointer;list-style:none}
 #foot .ftCol summary::-webkit-details-marker{display:none}
 #foot .ftCol summary h4{margin:0}
 #foot .ftCol .chev{transition:transform .2s;color:#a9a69e}
 #foot .ftCol details[open] .chev{transform:rotate(180deg)}
 #foot .ftCol a{padding:10px 0}
 #foot .ftCol details>div{padding-bottom:10px}
 #foot .ftBar .wrap{flex-direction:column;align-items:flex-start;gap:12px;padding:16px 16px 20px}
 #foot .ftBar .sp{display:none}
}
/* ---------- мобільний банер-слайдер ---------- */
.mHeroB{display:none}
@media(max-width:760px){
 #app .hero{display:none!important}
 .mHeroB{display:block;position:relative;margin:12px -12px 6px}
 .mHeroB .tr{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;border-radius:0;gap:0}
 .mHeroB .tr::-webkit-scrollbar{display:none}
 .mHeroB .tr a{flex:0 0 100%;scroll-snap-align:start;aspect-ratio:3/1;display:block;background:#fff}
 .mHeroB .tr img{width:100%;height:100%;object-fit:contain;display:block}
 .mHeroB .mArr{position:absolute;top:50%;transform:translateY(-50%);z-index:2;width:36px;height:36px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;background:rgba(255,255,255,.14);color:#fff;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);-webkit-tap-highlight-color:transparent}
 .mHeroB .mArr:active{background:rgba(255,255,255,.28)}
 .mHeroB .mArr.prev{left:20px}.mHeroB .mArr.next{right:20px}
}
`;document.head.appendChild(css);

/* футер */
const I=(n,s)=>ic(n,s||16);
function footHTML(){const r=S.role,w=isW();
 const logo=(document.querySelector('#hdr .logo img')||{}).src||'';
 const cab=r==='manager'?[['manager','Кабінет менеджера'],['manager','Заявки на доступ'],['manager','Кошики клієнтів']]
  :w?[['cab/overview','Огляд кабінету'],['cab/orders','Мої замовлення'],['cab/balance','Взаєморозрахунки'],['cab/quick','Швидке замовлення'],['cab/bonus','Мої бонуси'],['cab/feeds','Експорт для Prom']]
  :r==='guest'?[['login','Увійти'],['register','Реєстрація'],['register','Стати гуртовим клієнтом',1]]
  :[['cab/orders','Мої замовлення'],['cab/fav','Відкладені товари'],['cab/viewed','Переглянуті товари'],['cab/profile','Персональні дані'],['register','Стати гуртовим клієнтом',1]];
 const col=(t,items,open)=>'<div class="ftCol"><details'+(open?' open':'')+'><summary><h4>'+t+'</h4><span class="chev">'+I('down',18)+'</span></summary><div>'+items.map(([h,l,hl])=>'<a href="'+(h.startsWith('javascript')?h:'#'+h)+'"'+(hl?' class="hlF"':'')+(h==='login'?' onclick="event.preventDefault();loginModal()"':'')+'>'+l+'</a>').join('')+'</div></details></div>';
 const pay=(r==='guest'||r==='retail'||r==='pending')?'<div class="ftPay"><span>VISA</span><span>Mastercard</span><span>Нова пошта</span></div>':'';
 return '<footer class="ftB"><div class="wrap ftTop">'+
  '<div class="ftBrand"><a href="#home" class="ftLogo"><img src="'+logo+'" alt="БЕЛЕС — дитячі товари"></a><p class="ftAbout">Дитячі іграшки та товари гуртом і в роздріб. Понад 350 000 товарів, власна доставка по Україні.</p><div class="ftSoc"><a href="https://t.me/beles_ukraine" target="_blank" rel="noopener" aria-label="Telegram"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M21.9 4.3 18.6 19.9c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L5.9 13.4 1 11.9c-1.1-.3-1.1-1.1.2-1.6L20.5 2.9c.9-.3 1.7.2 1.4 1.4z"/></svg></a><a href="https://www.facebook.com/beles.com.ua" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V13h2.7v8h3.3z"/></svg></a></div></div>'+
  col('Покупцям',[['page/about','Про компанію'],['info','Доставка і оплата'],['info','Умови співпраці'],['info','Питання та відповіді'],['news','Новини'],['contacts','Контакти']])+
  col('Каталог',[['catalog/new','Новинки за 7 днів'],['catalog/sale','Спецпропозиції'],['catalog/brands','Бренди'],['catalog/konstr','Конструктори'],['catalog/lyalky','Ляльки'],['hub','Усі категорії']])+
  col(r==='guest'?'Вхід':'Кабінет',cab)+
  '<div class="ftContact"><h4>Контакти</h4><a class="ph" href="tel:+380680027776">+38 (068) 002-77-76</a><div class="mt">Пн–Пт 9:00–18:00 · Сб–Нд вихідні</div><a class="ln" href="mailto:info@beles.com.ua">'+I('mail')+'info@beles.com.ua</a><a class="ln" href="#contacts">'+I('wh')+'Адреси складів і самовивозу</a>'+
  (w?'<a class="ftCall" href="#cab/overview">'+I('user',18)+' Кабінет</a>':'<a class="ftCall" href="tel:+380680027776">'+I('phone',18)+' Зателефонувати</a>')+'</div>'+
  '</div><div class="ftBar"><div class="wrap"><span>© 2026 ТОВ «Белес Україна»</span><span class="lg"><a href="#info">Публічна оферта</a><a href="#info">Політика конфіденційності</a><a href="javascript:void 0" onclick="typeof displayB===\'function\'?displayB(\'MD12\'):toast(\'Налаштування cookies\',\'info\')">Налаштування cookies</a><a href="#hub">Карта сайту</a></span><span class="sp"></span>'+pay+'<span class="ftLang notranslate"><button class="'+(S.lang!=='RU'?'on':'')+'" onclick="setLangB&&setLangB(\'UA\')">UA</button><button class="'+(S.lang==='RU'?'on':'')+'" onclick="setLangB&&setLangB(\'RU\')">RU</button></span></div></div></footer>'}
footer=()=>{const f=document.getElementById('foot');if(f)f.innerHTML=footHTML()};
/* на мобільному розділи футера згорнуті, на десктопі відкриті */
function syncDetails(){document.querySelectorAll('#foot .ftCol details').forEach(d=>{if(!phone())d.open=true;else if(!d.dataset.touched)d.open=false})}
document.addEventListener('toggle',e=>{if(e.target.closest&&e.target.closest('#foot'))e.target.dataset.touched=1},true);

/* мобільний слайдер: усі банери головної по черзі */
let timer=0;
function buildHero(){const app=document.getElementById('app');const wrap=app&&app.querySelector('.wrap');const hero=wrap&&wrap.querySelector(':scope>.hero');if(!hero||wrap.querySelector('.mHeroB'))return;
 const seen=new Set();const items=[...hero.querySelectorAll(document.body.classList.contains('realBanB')?'a.slide':'a.slide, .side a.bn')].map(a=>{const im=a.querySelector('img');return im&&{href:a.getAttribute('href'),src:im.getAttribute('src'),alt:im.alt}}).filter(x=>x&&!seen.has(x.src)&&seen.add(x.src));
 const box=document.createElement('div');box.className='mHeroB';box.innerHTML='<div class="tr">'+items.map(x=>'<a href="'+x.href+'"><img src="'+x.src+'" alt="'+x.alt+'"></a>').join('')+'</div>'+(items.length>1?'<button type="button" class="mArr prev" aria-label="Попередній банер"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button><button type="button" class="mArr next" aria-label="Наступний банер"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg></button>':'');
 hero.before(box);const tr=box.querySelector('.tr');let cur=0;
 const show=i=>{cur=(i+items.length)%items.length;tr.scrollTo({left:cur*tr.clientWidth,behavior:'smooth'})};
 tr.addEventListener('scroll',()=>{const i=Math.round(tr.scrollLeft/Math.max(1,tr.clientWidth));if(i!==cur){cur=i}},{passive:true});
 box.querySelectorAll('.mArr').forEach(b=>b.onclick=e=>{e.preventDefault();show(cur+(b.classList.contains('prev')?-1:1));restart()});
 const restart=()=>{clearInterval(timer);timer=setInterval(()=>{if(!document.body.contains(tr)){clearInterval(timer);return}if(phone()&&!document.hidden)show(cur+1)},4500)};
 tr.addEventListener('touchstart',()=>clearInterval(timer),{passive:true});tr.addEventListener('touchend',restart,{passive:true});restart()}

function post(){buildHero();const f=document.getElementById('foot');if(f&&!f.querySelector('.ftB'))footer();syncDetails()}
let raf=0;const sched=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;post()})};
['app','foot'].forEach(id=>{const el=document.getElementById(id);el&&new MutationObserver(sched).observe(el,{childList:true})});
addEventListener('hashchange',()=>setTimeout(sched,80));addEventListener('resize',sched);
setTimeout(()=>{footer();sched()},350);
})();
