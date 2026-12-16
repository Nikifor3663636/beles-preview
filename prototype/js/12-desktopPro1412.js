;(function desktopPro1412(){
/* Десктоп: доведення за ТЗ і зручність (≥1024 px), 14.12.2026 */
const desk=()=>matchMedia('(min-width:1024px)').matches;
const css=document.createElement('style');css.textContent=`
/* навігація в картці товару (FR-02.15) */
.pdpNavB{display:flex;align-items:center;gap:8px;margin:0 0 14px;flex-wrap:wrap}
.pdpNavB a{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px;border-radius:10px;box-shadow:inset 0 0 0 1px var(--line);font-size:14px;font-weight:600;background:#fff}
.pdpNavB a:hover{box-shadow:inset 0 0 0 1px var(--ink)}
.pdpNavB .sp{flex:1}
.pdpNavB a.dis{opacity:.4;pointer-events:none}
@media(max-width:760px){.pdpNavB{display:grid;grid-template-columns:1fr 1fr;margin-top:8px}.pdpNavB .sp,.pdpNavB .backB{display:none}.pdpNavB a{justify-content:center;height:40px}}
/* вигляд листингу «2 / 3 стовпці / Перелік» + авто (FR-02.15, ≥4 у ряд на широких) */
.colsB{display:inline-flex;gap:2px;background:var(--surface);border-radius:10px;padding:3px}
.colsB button{height:32px;min-width:36px;padding:0 10px;border-radius:8px;font-size:13px;font-weight:700;color:var(--ink2)}
.colsB button.on{background:#fff;color:var(--ink);box-shadow:0 1px 2px rgba(0,0,0,.08)}
@media(min-width:1024px){
 #app .grid.c3[data-cols="3"]:not(.list){grid-template-columns:repeat(3,minmax(0,1fr))!important}
 #app .grid.c3[data-cols="2"]:not(.list){grid-template-columns:repeat(2,minmax(0,1fr))!important}
 #app .grid.c3[data-cols="auto"]:not(.list){grid-template-columns:repeat(auto-fill,minmax(210px,1fr))!important}
 #app .toolbar .seg.desk{display:none!important}
 /* фільтри липнуть при прокрутці */
 #app .cat>aside.filters{position:sticky;top:calc(var(--hdrD,90px) + 12px);max-height:calc(100vh - var(--hdrD,90px) - 24px);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}
 /* липка компактна шапка */
 #hdr{position:sticky;top:calc(-1 * var(--topD,40px));z-index:80;background:#fff}
 body.deskCompactB #hdr .whrow,body.deskCompactB #hdr nav.cats{display:none!important}
 body.deskCompactB #hdr{box-shadow:0 6px 20px rgba(0,0,0,.08)}
 /* режим «Додатковий склад: Київ» — перемикач змінює колір (7.5.2) */
 #hdr .whrow .seg button.kyivOnB{background:var(--yellow)!important;color:var(--ink)!important}
 #app .tabs button.kyivOnB{color:#8a6a00!important;border-color:var(--yellow)!important}
}
/* попередження про кредитний ліміт (FR-07.6) */
.limitWarnB{display:flex;gap:10px;align-items:flex-start;background:var(--yellowL);border:1px solid var(--yellow);border-radius:12px;padding:12px 14px;margin:10px 0;font-size:14px}
.blockedB{display:grid;gap:12px;text-align:center;justify-items:center}
.blockedB .ava{width:56px;height:56px;border-radius:50%;background:var(--yellow);display:grid;place-items:center;font-weight:800}

/* «Новини» на головній — компактно: мініатюра + заголовок */
html body #app .homeNews .officialNewsGridB{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-flow:row!important;grid-auto-columns:auto!important;gap:12px!important;overflow:visible!important;margin:0!important;padding:0!important}
html body #app .homeNews .officialNewsB{padding:0!important;min-height:0!important;height:auto!important}
html body #app .homeNews .officialNewsB>a{display:grid!important;grid-template-columns:172px minmax(0,1fr);gap:18px;align-items:center;padding:12px!important;height:100%}
html body #app .homeNews .officialNewsB img{width:172px!important;height:110px!important;object-fit:cover;border-radius:10px;margin:0!important;aspect-ratio:auto!important}
html body #app .homeNews .officialNewsBodyB{padding:0!important;display:grid;gap:6px}
html body #app .homeNews .officialNewsBodyB h2{font-size:17px!important;line-height:24px!important;margin:0!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
html body #app .homeNews .officialNewsBodyB time{font-size:13px;color:var(--ink3)}
html body #app .homeNews .officialNewsBodyB .lnk{display:none!important}
html body #app .homeNews .officialNewsB:nth-child(n+5){display:none!important}
@media(max-width:760px){
 html body #app .homeNews .officialNewsGridB{grid-template-columns:1fr!important;gap:8px!important}
 html body #app .homeNews .officialNewsB>a{grid-template-columns:96px minmax(0,1fr);gap:12px;padding:8px!important}
 html body #app .homeNews .officialNewsB img{width:96px!important;height:64px!important}
 html body #app .homeNews .officialNewsB:nth-child(n+4){display:none!important}
}
`;document.head.appendChild(css);
S.colsB=S.colsB||'auto';
window.setColsB=c=>{if(c==='list'){S.view='list'}else{S.view='grid';S.colsB=c}render()};

/* FR-03.15: неактивний клієнт */
const doLogin0=doLogin;doLogin=from=>{const v=(document.getElementById('lg')?.value||'').toLowerCase();if(v.includes('block')){openModal('<div class="blockedB"><div class="h2">Доступ призупинено</div><p class="muted">Ви не входили на сайт понад 30 днів. Для повторної активації зверніться до вашого менеджера.</p><span class="ava">ОІ</span><b>Орест Ілясевич</b><a class="btn pri" href="tel:+380999428579">'+ic('phone',18)+' +38 (099) 942-85-79</a><button class="btn sec" onclick="closeModal()">Зрозуміло</button></div>');return}return doLogin0(from)};

/* панель «Попередній / Повернутись у каталог / Наступний товар» прибрано на прохання замовника */
function pdpNav(h){return;const id=+h.split('/')[1];const p=P[id];if(!p)return;const app=document.getElementById('app');if(app.querySelector('.pdpNavB'))return;
 const list=P.filter(x=>visible(x)&&x.cat===p.cat);const i=list.findIndex(x=>x.id===id);const prev=list[i-1],next=list[i+1];
 const nav=document.createElement('div');nav.className='pdpNavB';nav.innerHTML=(prev?'<a href="#product/'+prev.id+'">'+ic('left',16)+' Попередній товар</a>':'<a class="dis">'+ic('left',16)+' Попередній товар</a>')+'<a class="backB" href="#catalog/'+p.cat+'">Повернутись у каталог</a><span class="sp"></span>'+(next?'<a href="#product/'+next.id+'">Наступний товар '+ic('right',16)+'</a>':'<a class="dis">Наступний товар '+ic('right',16)+'</a>');
 const pin=app.querySelector('.pinfo');if(matchMedia('(max-width:760px)').matches&&pin){pin.appendChild(nav);return}const cr=app.querySelector('.crumbs');if(cr)cr.after(nav);else{const w=app.querySelector('.wrap')||app;w.prepend(nav)}}

let lastY=0;
function onScroll(){if(!desk()){document.body.classList.remove('deskCompactB');return}const y=scrollY,b=document.body;
 if(!b.classList.contains('deskCompactB')&&y>320){const h=document.getElementById('hdr');const before=h.offsetHeight;b.classList.add('deskCompactB');const diff=before-h.offsetHeight;if(diff>0)scrollBy(0,-diff);}
 else if(b.classList.contains('deskCompactB')&&y<60){b.classList.remove('deskCompactB')}setVars()}
function setVars(){const h=document.getElementById('hdr');if(!h)return;const top=h.querySelector('.topbar');const t=top?top.offsetHeight:40;document.documentElement.style.setProperty('--topD',t+'px');document.documentElement.style.setProperty('--hdrD',(h.offsetHeight-t)+'px')}

function post(){const h=(location.hash||'#home').slice(1);const app=document.getElementById('app');if(!app)return;
 if(/^product\//.test(h))pdpNav(h);
 // стовпці
 const tb=app.querySelector('.toolbar');const grid=tb&&tb.parentNode.querySelector('.grid.c3');if(grid)grid.dataset.cols=S.colsB;
if(tb&&!tb.querySelector('.colsB')){const c=document.createElement('div');c.className='colsB desk';c.setAttribute('aria-label','Вигляд');c.innerHTML=[['auto','Авто'],['3','3'],['2','2'],['list','Перелік']].map(([k,l])=>'<button type="button" class="'+((k==='list'?S.view==='list':S.view!=='list'&&S.colsB===k)?'on':'')+'" onclick="setColsB(\''+k+'\')" title="'+(k==='auto'?'Авто: 4–5 у ряд':k==='list'?'Перелік':k+' стовпці')+'">'+l+'</button>').join('');tb.appendChild(c)}
 // Київ: колір перемикача
 document.querySelectorAll('[onclick="setMode(\'kyiv\')"]').forEach(b=>b.classList.toggle('kyivOnB',S.mode==='kyiv'));
 // підказка у вікні входу
 const lg=document.getElementById('lg');const mbox=document.getElementById('mbox');if(lg&&mbox&&!mbox.querySelector('.blkHintB')){const hint=[...mbox.querySelectorAll('.cap')].find(x=>/gurt/.test(x.textContent));if(hint){const d=document.createElement('div');d.className='cap faint blkHintB';d.textContent='Логін із «block» — неактивний клієнт (FR-03.15)';hint.after(d)}}
 // checkout гурта: попередження про ліміт
 if(/^checkout/.test(h)&&isW()&&!app.querySelector('.limitWarnB')){const avail=750*RATE;const sum=cartSum();const pay=[...app.querySelectorAll('.card, section')].find(x=>/Спосіб оплати обирати не потрібно/.test(x.textContent)&&x.querySelectorAll('.card').length===0);if(pay){const d=document.createElement('div');d.className='limitWarnB';d.innerHTML=sum>avail?ic('info',18)+'<span><b>Сума замовлення перевищує доступний кредитний ліміт на '+money(sum-avail)+'.</b> Замовлення буде оформлено, менеджер зв’яжеться з вами щодо оплати.</span>':ic('info',18)+'<span>Якщо сума перевищить доступний ліміт або буде прострочка, сайт попередить, але оформлення не блокується (FR-07.6).</span>';pay.appendChild(d)}}
 setVars()}
let raf=0;const sched=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;post()})};
['app','hdr','mbox'].forEach(id=>{const el=document.getElementById(id);el&&new MutationObserver(sched).observe(el,{childList:true})});
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',()=>{sched();onScroll()});addEventListener('hashchange',()=>setTimeout(sched,80));
setTimeout(sched,300);
})();
