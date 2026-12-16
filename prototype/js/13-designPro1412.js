;(function designPro1412(){
/* Дизайн-шар рівня великих маркетплейсів у стилі BELES (рожевий + жовтий), 14.12.2026 */
const css=document.createElement('style');css.textContent=`
:root{--cardB:#ecebe6;--softB:#f7f6f3}
/* картки товарів */
#app .pc{border:1px solid var(--cardB)!important;border-radius:16px!important;box-shadow:none!important;background:#fff;transition:transform .18s ease,box-shadow .18s ease,border-color .18s}
#app .pc.incart{border-color:var(--pink)!important;box-shadow:0 0 0 1px var(--pink)!important}
#app .pc .ph{background:var(--softB);border-radius:12px;overflow:hidden}
#app .pc .ph img{object-fit:contain;mix-blend-mode:multiply}
#app .pc .pr:has(s) b{color:var(--pink)}
#app .pc .pr s{color:var(--ink3);font-size:13px}
#app .pc .avail.in::before{background:#17914f}
@media(min-width:1024px){
 #app .pc:hover{transform:translateY(-3px);box-shadow:0 14px 34px rgba(29,29,27,.12)!important;border-color:transparent!important;z-index:2}
 #app .pc .nm{font-size:15px;line-height:20px;font-weight:600;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;min-height:60px}
 #app .pc .fn{font-size:13px;line-height:18px;color:var(--ink2);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
 #app .pc .pr b{font-size:22px;font-weight:800;letter-spacing:-.01em}
 #app .pc .buy .btn{height:44px;border-radius:12px}
 #app .pc .buy .qty{border-radius:12px}
 /* заголовки секцій */
 #app .sec .h2,#app .sech .h2,#app .brandHeading .h2{font-size:26px;line-height:32px;font-weight:800;letter-spacing:-.01em}
 #app .sech a,#app .brandHeading>a{border:0!important;box-shadow:none!important;background:none!important;color:var(--pink)!important;font-weight:700}
 /* шапка */
 #hdr header.main .bar{gap:14px}
 #hdr #srch .box{height:50px;border-radius:14px;box-shadow:inset 0 0 0 2px var(--pink)!important}
 #hdr #srch .box .btn{height:40px;border-radius:10px;padding:0 22px}
 #hdr header.main .bar>.ibtn.desk{width:auto;min-width:64px;height:54px;padding:4px 8px 0;display:inline-flex;flex-direction:column;justify-content:center;gap:2px;box-shadow:none;border-radius:12px;font-size:12px;font-weight:600;color:var(--ink2)}
 #hdr header.main .bar>.ibtn.desk:hover{background:var(--surface);box-shadow:none}
 #hdr header.main .bar>a.ibtn.desk::after{content:'Обране'}
 #hdr header.main .bar>button.ibtn.desk::after{content:'Кабінет'}
 #hdr header.main .bar>.ibtn.desk .dot{top:2px;right:10px}
 #hdr nav.cats a{font-weight:600}
 #hdr nav.cats a:hover{color:var(--pink)}
 /* герой */
 #app .hero .slide,#app .hero .bn{border-radius:20px!important;overflow:hidden}
 /* картка товару: блок купівлі липне */
 #app .pinfo{position:sticky;top:calc(var(--hdrD,90px) + 16px);align-self:start}
}
/* смуга переваг під банером */
.perksB{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:18px 0 8px}
.perksB a,.perksB div{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:16px;background:#fff;border:1px solid var(--cardB);color:inherit;text-decoration:none;min-width:0}
.perksB a:hover{border-color:var(--pink)}
.perksB .ic{flex:none;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:var(--pinkL);color:var(--pink)}
.perksB .y .ic,.perksB .y.ic{background:var(--yellowL);color:#8a6a00}
.perksB b{display:block;font-size:14px;line-height:18px}
.perksB span.t{display:block;font-size:12.5px;line-height:16px;color:var(--ink2);margin-top:2px}
.perksB .hl{background:linear-gradient(135deg,#fff6cc,#fde8ef);border-color:transparent}
@media(max-width:1023px){.perksB{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){.perksB{display:flex;overflow-x:auto;scrollbar-width:none;margin:12px -12px 4px;padding:0 12px!important;scroll-padding-inline:12px;gap:8px;scroll-snap-type:x mandatory}.perksB::-webkit-scrollbar{display:none}.perksB>*{flex:0 0 78%;scroll-snap-align:start;padding:10px 12px}.perksB .ic{width:38px;height:38px}}
/* «Ви переглядали» */
.viewedB{position:relative;background:linear-gradient(180deg,#fff7fa 0%,#fff 100%);border:0;border-radius:20px;padding:20px 20px 18px}
.viewedB .sech{display:flex;align-items:center;gap:12px;margin-bottom:14px}
.viewedB .sech .h2{display:flex;align-items:center;gap:10px}
/* плашка-лічильник у висоту літер заголовка (масштабується разом із ним) */
.viewedB .sech .h2 .cnt{display:inline-grid;place-items:center;box-sizing:border-box;font-size:.55em;font-weight:700;height:1.6em;min-width:1.6em;line-height:1;padding:0 .55em;border-radius:999px;background:var(--pink);color:#fff;font-variant-numeric:tabular-nums}
.viewedB .sech .sp{flex:1}
.viewedB .sech .clr{font-size:13px;color:var(--ink3);padding:6px 8px;border-radius:8px}
.viewedB .sech .clr:hover{color:var(--ink);background:#fff}
.viewedB .sech .all{font-size:14px;font-weight:600;color:var(--pink);text-decoration:none}
.viewedB .nav{display:flex;gap:8px}
.viewedB .nav button{width:42px;height:42px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.08),inset 0 0 0 1px var(--cardB);display:grid;place-items:center;font-size:22px;line-height:1;color:var(--ink);transition:.15s}
.viewedB .nav button{padding:0}.viewedB .nav button svg{width:18px;height:18px;display:block}
.viewedB .nav button:hover:not(:disabled){box-shadow:inset 0 0 0 1px var(--pink);color:var(--pink)}
.viewedB .nav button:disabled{opacity:.35;cursor:default}
.viewedB .gridV{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 5*14px)/6);gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none;padding:2px 2px 6px;margin:-2px}
.viewedB .gridV::-webkit-scrollbar{display:none}
.viewedB .gridV>.pc{scroll-snap-align:start;min-width:0;height:100%}
.viewedB .v{position:relative;display:flex;flex-direction:column;gap:6px;padding:10px 10px 12px;border:1px solid var(--cardB);border-radius:16px;background:#fff;scroll-snap-align:start;transition:transform .18s,box-shadow .18s,border-color .18s;min-width:0}
.viewedB .v:hover{transform:translateY(-2px);box-shadow:0 10px 24px -12px rgba(29,29,27,.25);border-color:#f3c4d4}
.viewedB .v .im{display:grid;place-items:center;aspect-ratio:1;background:#fff;border-radius:12px;overflow:hidden;margin-bottom:2px}
.viewedB .v .im img{max-width:88%;max-height:88%;object-fit:contain;transition:transform .25s}
.viewedB .v:hover .im img{transform:scale(1.05)}
.viewedB .v .br{font-size:11px;letter-spacing:.04em;text-transform:uppercase;color:var(--ink3);font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.viewedB .v .n{font-size:13px;line-height:17px;min-height:34px;color:var(--ink);text-decoration:none;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.viewedB .v .n:hover{color:var(--pink)}
.viewedB .v .ft{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:auto}
.viewedB .v .ft b{font-size:16px;white-space:nowrap}
.viewedB .v .add{width:34px;height:34px;border-radius:10px;background:var(--pink);color:#fff;display:grid;place-items:center;flex:none;transition:.15s}
.viewedB .v .add:hover{background:var(--pinkD)}
.viewedB .v .add.in{background:var(--greenL);color:var(--green)}
.viewedB .v .add svg{width:18px;height:18px}
.viewedB .v .fv{position:absolute;top:8px;right:8px;width:36px;height:36px;border-radius:50%;background:transparent;box-shadow:none;display:grid;place-items:center;color:#25282c;transition:.15s}
.viewedB .v .fv:hover{background:#fff3f7}
.viewedB .v .fv.on{color:#cf2d60}.viewedB .v .fv.on svg{fill:#cf2d60}
.viewedB .v .fv svg{width:20px;height:20px}
@media(max-width:1023px){.viewedB .gridV{grid-auto-columns:calc((100% - 3*12px)/4);gap:12px}}
@media(max-width:760px){.viewedB{border-radius:16px;padding:14px 12px;margin-left:-4px;margin-right:-4px}.viewedB .nav{display:none}.viewedB .gridV{grid-auto-columns:46%;gap:8px}.viewedB .v{padding:8px 8px 10px;border-radius:14px}.viewedB .v .fv{top:6px;right:6px}.viewedB .v .ft b{font-size:14px}.viewedB .sech .clr{display:none}}
/* ТОП бренди: вужчі плитки без порожніх полів — більше брендів в один ряд */
@media(min-width:1024px){html body #app #brandRail.allB{grid-auto-columns:calc((100% - 11*10px)/12);gap:10px}html body #app #brandRail{grid-template-rows:none!important}html body #app #brandRail.allB .brandTile{height:92px!important;padding:4px!important;overflow:hidden}html body #app #brandRail.allB .brandTile img{width:100%;height:100%;max-height:none;object-fit:contain}}
@media(min-width:1024px) and (max-width:1279px){html body #app #brandRail.allB{grid-auto-columns:calc((100% - 9*10px)/10)}}
@media(max-width:1023px){html body #app #brandRail.allB{grid-auto-columns:calc((100% - 16px)/3)!important;grid-template-rows:repeat(2,72px)!important}html body #app #brandRail.allB .brandTile{height:72px!important;padding:4px!important;overflow:hidden}html body #app #brandRail.allB .brandTile img{width:100%!important;height:100%!important;max-height:none!important;object-fit:contain}}
@media(min-width:600px) and (max-width:1023px){html body #app #brandRail.allB{grid-auto-columns:calc((100% - 40px)/6)!important}}
/* логотип вписується в плитку цілком, без обрізання */
html body #app #brandRail.allB .brandTile{display:flex!important;align-items:center;justify-content:center;box-sizing:border-box}html body #app #brandRail.allB .brandTile img{display:block;width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;min-height:0;object-fit:contain!important;transform:scale(1.22)}html body #app #brandRail.allB .brandTile{overflow:hidden}
/* підвал: способи оплати й доставки */
.payRowB{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:14px}
.payRowB span{height:28px;padding:0 10px;border-radius:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);font-size:12px;font-weight:700;display:inline-flex;align-items:center;color:#fff}
`;document.head.appendChild(css);

function perks(){const r=S.role,w=isW();
 const it=(icn,b,t,href,cls)=>(href?'<a href="'+href+'"':'<div')+' class="'+(cls||'')+'"><span class="ic">'+ic(icn,22)+'</span><span><b>'+b+'</b><span class="t">'+t+'</span></span>'+(href?'</a>':'</div>');
 if(w)return [kyivClient()?it('wh','Склад Київ','Усе в наявності, відвантаження зі складу Київ','#catalog/all'):it('wh','Склад '+S.wh+' + Київ','Ваш склад і додатковий склад Київ, доставка 1–2 тижні','#catalog/all'),
  it('tag','Ціни з 1С у ₴ або $','Курс 1С: 1 $ = '+RATE.toFixed(2).replace('.',',')+' ₴',null,'y'),
  it('upload','Швидке замовлення','Вставте артикули або завантажте Excel','#cab/quick'),
  it('user','Ваш менеджер','Орест Ілясевич · +38 (099) 942-85-79','tel:+380999428579','hl')].join('');
 if(r==='pending')return [it('clock','Заявку на гурт отримано','Менеджер підтвердить її в 1С','#pending','hl'),it('truck','Доставка Новою поштою','До підтвердження — роздрібні умови'),it('tag','Роздрібні ціни','Гуртові відкриються після підтвердження',null,'y'),it('heart','Відкладені товари','Збережуться після підтвердження','#cab/fav')].join('');
 return [it('truck','Нова пошта 1–2 дні','Відділення, поштомат або кур’єр'),
  it('tag','Оплата онлайн або при отриманні','Карткою на сайті чи накладеним платежем',null,'y'),
  it('box','350 000+ товарів','Іграшки, творчість, транспорт, сезонне','#catalog/all'),
  it('star','Стати гуртовим клієнтом','Гуртові ціни після підтвердження менеджером','#register','hl')].join('')}

const VKEY='belesViewedB';
const vRead=()=>{try{return JSON.parse(localStorage.getItem(VKEY)||'[]').filter(id=>P[id])}catch(e){return[]}};
const vTrack=()=>{const m=/^#product\/(\d+)/.exec(location.hash);if(!m||!P[+m[1]])return;const id=+m[1];const l=[id,...vRead().filter(x=>x!==id)].slice(0,24);try{localStorage.setItem(VKEY,JSON.stringify(l))}catch(e){}};
addEventListener('hashchange',vTrack);vTrack();
window.viewedClearB=()=>{try{localStorage.removeItem(VKEY)}catch(e){}document.querySelectorAll('.viewedB').forEach(x=>x.remove());toast('Історію переглядів очищено','info')};
window.viewedNavB=(b,d)=>{const g=b.closest('.viewedB').querySelector('.gridV');g.scrollBy({left:d*g.clientWidth*.9})};
window.viewedAddB=(id,b)=>{addCart(id);b.classList.add('in');b.innerHTML=ic('check',18)};
const vSync=g=>{const sec=g.closest('.viewedB');const [l,r]=sec.querySelectorAll('.nav button');if(!l)return;l.disabled=g.scrollLeft<4;r.disabled=g.scrollLeft+g.clientWidth>=g.scrollWidth-4};
function viewed(){let ids=vRead();const own=ids.length>0;
 let list=own?ids.map(id=>P[id]).filter(p=>p&&visible(p)):P.filter(p=>visible(p)).filter((p,i)=>i%7===3).slice(0,8);
 if(!list.length)return '';
 /* картки як у решті сайту — спільна card() (FR-02.18: степер, «У кошик») */
 return '<section class="sec viewedB"><div class="sech"><div class="h2">Ви переглядали'+(own?'<span class="cnt">'+list.length+'</span>':'')+'</div><span class="sp"></span>'
  +(own?'<button type="button" class="clr" onclick="viewedClearB()">Очистити</button>':'')
  +'<a class="all" href="#cab/viewed">Усі ›</a><div class="nav"><button type="button" aria-label="Назад" onclick="viewedNavB(this,-1)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" aria-label="Далі" onclick="viewedNavB(this,1)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button></div></div>'
  +'<div class="gridV" onscroll="this._s||(this._s=requestAnimationFrame(()=>{this._s=0;viewedSyncB(this)}))">'+list.map(p=>card(p)).join('')+'</div></section>'}
window.viewedSyncB=vSync;

function post(){const h=(location.hash||'#home').slice(1);const app=document.getElementById('app');if(!app)return;
 if(/^home/.test(h)||h===''){const wrap=app.querySelector('.wrap');const hero=wrap&&wrap.querySelector(':scope>.hero');
  if(wrap&&!wrap.querySelector('.viewedB')){const news=wrap.querySelector(':scope>.homeNews');const spec=[...wrap.querySelectorAll(':scope>.sec.selection')].find(x=>x.querySelector('a[href="#catalog/sale"]'));const t=document.createElement('div');t.innerHTML=viewed();const sec=t.firstElementChild;if(sec){/* «Ви переглядали» — одразу після «Спеціальних пропозицій» */spec?spec.after(sec):news?news.before(sec):wrap.appendChild(sec);requestAnimationFrame(()=>vSync(sec.querySelector('.gridV')))}}}
}
let raf=0;const sched=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;post()})};
['app','foot'].forEach(id=>{const el=document.getElementById(id);el&&new MutationObserver(sched).observe(el,{childList:true})});
addEventListener('hashchange',()=>setTimeout(sched,80));setTimeout(sched,300);
})();
