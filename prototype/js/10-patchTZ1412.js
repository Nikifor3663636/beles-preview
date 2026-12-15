;(function patchTZ1412(){
/* Правки 14.12.2026: звірка мобільного макета з ТЗ v1.3.7 і зауваження замовника */
const phone=()=>matchMedia('(max-width:760px)').matches;
const css=document.createElement('style');css.textContent=`
.rateM{display:none;font-size:12px;font-weight:600;color:inherit;opacity:.85;white-space:nowrap}
.langB{display:inline-flex;gap:2px}.langB button{padding:0 4px;font-size:12px;font-weight:700;opacity:.55;color:inherit}.langB button.on{opacity:1;text-decoration:underline}
.mgrCardB{display:none}
@media(max-width:760px){
 #hdr .topbar .rateM{display:inline!important;font-size:11.5px}
 #hdr .topbar .langB{display:inline-flex!important}
 #hdr .topbar .langB button{font-size:11.5px;padding:0 3px}
 .mgrCardB{display:grid;grid-template-columns:44px 1fr;gap:4px 12px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:0 0 14px}
 .mgrCardB .ava{width:44px;height:44px;border-radius:50%;background:var(--yellow);display:grid;place-items:center;font-weight:800;grid-row:span 2}
 .mgrCardB .acts{grid-column:1/-1;display:flex;gap:8px;margin-top:8px}.mgrCardB .acts a{flex:1;height:40px;display:grid;place-items:center;border-radius:10px;border:1px solid var(--lineS);font-weight:700;font-size:14px}
}
.mobileStock select.kyivB{background:var(--yellowL)!important;border-color:var(--yellow)!important}
.priceGrpB label{display:flex;align-items:center;gap:10px;min-height:36px;cursor:pointer}.priceGrpB input{accent-color:var(--pink);width:18px;height:18px}
.cartsB table{width:100%;border-collapse:collapse;font-size:14px}.cartsB td:nth-child(n+2),.cartsB th{white-space:nowrap}.cartsB td,.cartsB th{padding:10px 6px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}.cartsB tr.cl3{cursor:pointer}.cartsB tr.cl3:hover{background:var(--surface)}
.fixListB li{margin:6px 0 6px 18px}
body[data-role=retail] #ordT tr>:nth-child(3),body[data-role=pending] #ordT tr>:nth-child(3),body[data-role=guest] #ordT tr>:nth-child(3){display:none!important}
@media(max-width:760px){
 #app table.t:has(tr.cl2){width:100%!important;min-width:0!important;display:block}
 #app table.t:has(tr.cl2) tbody{display:block}
 #app table.t:has(tr.cl2) tr:has(>th){display:none}
 #app table.t tr.cl2{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;padding:12px 4px;border-bottom:1px solid var(--line)}
 #app table.t tr.cl2>td{display:block;padding:0!important;border:0!important;text-align:left!important;white-space:nowrap;font-size:14px}
 #app table.t tr.cl2>td:first-child{flex:1 1 100%;white-space:normal}
 #app table.t tr.cl2>td:last-child{margin-left:auto}
 #app .tcard{overflow:visible}
 #ordT tr.cl2>td:nth-child(4)::after{content:' поз.'}
}
`;document.head.appendChild(css);

/* 1. Повідомлення в режимі «Додатковий склад: Київ» — текст із 7.5.2 */
const toast0=toast;toast=(t,i)=>toast0(/додаткового складу Київ/i.test(String(t))?'Ви переглядаєте залишки складу: Київ. Доставка протягом 1–2 тижнів':t,i);

/* 2. Мова UA/RU (п. 4.3, FR-06.5) */
S.lang=S.lang||'UA';
window.setLangB=l=>{S.lang=l;header();toast(l==='RU'?'Російська версія відкривається за окремою адресою /ru/ (FR-06.5)':'Українська версія','info')};

/* 3. Сортування «За популярністю» і фільтри «Категорія А», «Наявність», ціна групами (FR-02.5) */
S.f.catA=S.f.catA||false;S.f.pg=S.f.pg??-1;
const PGR=[[0,200,'до 200 ₴'],[200,500,'200–500 ₴'],[500,1000,'500–1 000 ₴'],[1000,3000,'1 000–3 000 ₴'],[3000,1e9,'від 3 000 ₴']];
window.priceGrpB=i=>{S.f.pg=i;S.f.price=i<0?[0,6000]:[PGR[i][0],Math.min(PGR[i][1],1e9)];S.page=1;render()};
window.catAB=v=>{S.f.catA=v;S.page=1;render()};
const filtered0=filtered;filtered=()=>{const r=filtered0();if(S.f.catA){r.list=r.list.filter(p=>p.catA)}
 if(S.f.pg>=0){const [a,b]=PGR[S.f.pg];r.list=r.list.filter(p=>unitPrice(p)>=a&&unitPrice(p)<b)}
 if(S.sort==='pop')r.list.sort((a,b)=>(b.top-a.top)||(!!b.sale-!!a.sale)||(b.isNew-a.isNew)||a.id-b.id);return r};
const resetF0=resetF;resetF=(...a)=>{S.f.catA=false;S.f.pg=-1;return resetF0(...a)};
const filterHTML0=filterHTML;filterHTML=brands=>{const t=document.createElement('template');t.innerHTML=filterHTML0(brands);
 const groups=[...t.content.querySelectorAll('.fg')];const price=groups.find(g=>/Ціна/.test(g.querySelector('button')?.textContent||''));
 if(price){price.querySelector('button').firstChild.textContent='Ціна за шт ';price.querySelector('.body').innerHTML='<div class="priceGrpB">'+[[-1,0,'Усі ціни']].concat(PGR.map((g,i)=>[i,0,g[2]])).map(([i,,l])=>`<label><input type="radio" name="pgB" ${S.f.pg===i?'checked':''} onchange="priceGrpB(${i})">${l}</label>`).join('')+'</div><div class="cap faint" style="margin-top:6px">Межі груп налаштовує адміністратор</div>'}
 const mk=(title,body)=>{const d=document.createElement('div');d.className='fg';d.innerHTML=`<button onclick="this.parentNode.classList.toggle('closed')">${title} ${ic('down',16)}</button><div class="body">${body}</div>`;return d};
 const anchor=price||groups.at(-1);
 if(isW()&&!kyivClient()){anchor?.after(mk('Наявність',[['in','В наявності · '+S.wh],['order','Під замовлення'],['kyiv','Додатковий склад: Київ']].map(([k,l])=>`<label class="chk"><input type="radio" name="avB" ${S.mode===k?'checked':''} onchange="setMode('${k}')"><span class="bx"></span><span class="sp">${l}</span></label>`).join('')))}
 anchor?.after(mk('Категорія «А»',`<label class="chk"><input type="checkbox" ${S.f.catA?'checked':''} onchange="catAB(this.checked)"><span class="bx"></span><span class="sp">Лише товари категорії «А»</span><span class="cap faint">${P.filter(p=>visible(p)&&p.catA).length}</span></label>`));
 return t.innerHTML};

/* 4. Кабінет менеджера: «Кошики клієнтів» (лише перегляд, FR-03.4) замість «Ціни та ліміти» */
const CARTS=[['ФОП Іваненко О. П.','Оптовий · Львів','сьогодні, 10:42',[1,2,5,8,13]],['ТОВ «Дитячий світ»','Інтернет-магазин · Львів','вчора, 18:05',[3,7,21]],['ФОП Мельник Р. В.','Оптовий · Хмельницький','12.12.2026',[4,9,10,11,15,17]],['ФОП Ткачук І. М.','Оптовий · Мукачево','09.12.2026',[6,12]]];
const cartSumB=ids=>ids.reduce((a,id,i)=>a+(P[id]?P[id].price*(i%3+1)*(P[id].pack||1):0),0);
window.clientCartB=i=>{const [n,t,d,ids]=CARTS[i];openDrawer(`<div class="row"><div class="h2 sp">Кошик клієнта</div><button class="ibtn" onclick="closeDrawer()">${ic('close')}</button></div><div class="small muted" style="margin:4px 0 12px">${n} · ${t} · змінено ${d}</div><div class="cartsB"><table><tr><th>Товар</th><th>К-сть</th><th>Сума</th></tr>${ids.filter(id=>P[id]).map((id,k)=>{const p=P[id],q=(k%3+1)*(p.pack||1);return `<tr><td><div class="cap faint">Арт. ${p.art}</div>${p.name}</td><td>${q} шт</td><td>${money(p.price*q,true)}</td></tr>`}).join('')}</table></div><div class="row" style="margin-top:12px"><b class="sp">Разом</b><b>${money(cartSumB(ids),true)}</b></div><p class="small muted" style="margin-top:12px">Лише перегляд. Змінити кошик чи ціни клієнта на сайті не можна: умови змінюються в 1С (FR-03.4).</p>`)};
window.clientCartsB=()=>openDrawer(`<div class="row"><div class="h2 sp">Кошики клієнтів</div><button class="ibtn" onclick="closeDrawer()">${ic('close')}</button></div><p class="small muted" style="margin:4px 0 12px">Поточні кошики закріплених клієнтів. Лише перегляд.</p><div class="cartsB"><table><tr><th>Клієнт</th><th>Поз.</th><th>Сума</th></tr>${CARTS.map(([n,t,d,ids],i)=>`<tr class="cl3" onclick="clientCartB(${i})"><td><b>${n}</b><div class="cap faint">${t} · змінено ${d}</div></td><td>${ids.length}</td><td>${money(cartSumB(ids),true)}</td></tr>`).join('')}</table></div>`);

/* 5. Пост-обробка після кожного рендера */
let busy=false;
function post(){if(busy)return;busy=true;try{
 const h=(location.hash||'#home').slice(1);const w=isW();document.body.dataset.role=S.role;
 // шапка: курс 1С на телефоні + UA/RU
 const top=document.querySelector('#hdr .topbar .wrap');
 if(top&&!top.querySelector('.langB')){const ua=[...top.children].find(e=>e.tagName==='SPAN'&&e.textContent.trim()==='UA');const l=document.createElement('span');l.className='langB';l.innerHTML=['UA','RU'].map(x=>`<button class="${S.lang===x?'on':''}" onclick="setLangB('${x}')">${x}</button>`).join('');ua?ua.replaceWith(l):top.appendChild(l)}
 const cur=document.querySelector('#hdr .topbar .cur');
 if(cur&&w&&!top.querySelector('.rateM')){const r=document.createElement('span');r.className='rateM';r.textContent='1 $ = '+RATE.toFixed(2).replace('.',',')+' ₴';cur.before(r)}
 // перемикач складу на телефоні: також у картці товару, пошуку й кошику (7.5.2)
 const ms=document.querySelector('#hdr .mobileStock select');const app=document.getElementById('app');
 if(ms&&app&&phone()&&w&&!kyivClient()&&/^(product|search|cart|demoCatalog)/.test(h)&&!app.querySelector('.mobileStockB')){const d=document.createElement('div');d.className='mobileStock mobileStockB';const s2=ms.cloneNode(true);s2.value=S.mode;s2.onchange=()=>setMode(s2.value);d.appendChild(s2);app.prepend(d)}
 document.querySelectorAll('.mobileStock select').forEach(s=>s.classList.toggle('kyivB',S.mode==='kyiv'));
 // головна (усі ролі, як у гурта): спочатку новинки й пропозиції, категорії та бренди — внизу
 const wrap=app&&app.querySelector('.wrap.homePage, .wrap');
 if(/^home/.test(h)&&wrap){const cats=wrap.querySelector(':scope>.openCategoriesB'),brands=wrap.querySelector(':scope>.brandStrip');
  if(!wrap.dataset.reB){wrap.dataset.reB=1;const news=wrap.querySelector(':scope>.homeNews');[cats,brands].forEach(x=>{if(x){news?news.before(x):wrap.appendChild(x)}})}}
 // ярлик ★ замість «Хіт» (FR-02.3); при розкритті — «Хіт»
 app&&app.querySelectorAll('.badge, .productBadgeB, .productBadgeB *').forEach(b=>{if(!b.children.length&&b.textContent.trim()==='Хіт'&&!b.classList.contains('productBadgeLabelB'))b.textContent='★'});
 // сортування «За популярністю»
 const dd=document.getElementById('sortdd');
 if(dd&&!dd.querySelector('.popB')){const m=dd.querySelector('.menu');if(m){const b=document.createElement('button');b.className='popB'+(S.sort==='pop'?' on':'');b.textContent='За популярністю';b.onclick=()=>{S.sort='pop';render()};m.prepend(b)}
  if(S.sort==='pop'){const btn=dd.querySelector(':scope>button');if(btn&&btn.firstChild)btn.firstChild.textContent='За популярністю '}}
 // кабінет
 if(/^cab/.test(h)){const main=document.getElementById('cabMain')||app.querySelector('.cab>div:last-child');
  if(w&&main&&!main.querySelector('.mgrCardB')){const c=document.createElement('div');c.className='mgrCardB';c.innerHTML='<span class="ava">ОІ</span><span class="cap faint">Ваш менеджер</span><b>Орест Ілясевич</b><div class="acts"><a href="tel:+380999428579">Подзвонити</a><a href="mailto:manager@beles.com.ua">Написати</a></div>';main.prepend(c)}
  if(!w){// роздріб: без складів і швидкого замовлення (FR-03.13)
   app.querySelectorAll('select').forEach(s=>{if([...s.options].some(o=>/^Склад/.test(o.text)))s.style.display='none'});
   app.querySelectorAll('#app .btn, #app a.btn').forEach(b=>{if(/Швидке замовлення/.test(b.textContent))b.style.display='none'});
   const exit=[...app.querySelectorAll('a')].find(a=>a.textContent.trim()==='Вихід'||/^#?logout/.test(a.getAttribute('href')||''));const nav=exit&&exit.parentNode;if(nav&&!nav.querySelector('.toWB')){const a=document.createElement('a');a.className='toWB';a.href='#register';a.innerHTML=ic('star',18)+' Стати гуртовим клієнтом';a.className=(exit.className||'')+' toWB';a.style.cssText='background:var(--yellowL);border-radius:10px';exit?exit.before(a):nav.appendChild(a)}}}
 // кабінет менеджера: кошики клієнтів замість «Ціни та ліміти», без «Розсилки»
 if(/^manager/.test(h)){app.querySelectorAll('nav.cmenu a').forEach(a=>{const t=a.textContent.trim();if(t==='Ціни та ліміти'){const n=a.cloneNode(true);const tn=[...n.childNodes].reverse().find(x=>x.nodeType===3&&x.textContent.trim());if(tn)tn.textContent=' Кошики клієнтів';else n.textContent='Кошики клієнтів';const sv=n.querySelector('svg');if(sv)sv.innerHTML='<path d="M3 4h2l2.4 11.2a2 2 0 002 1.6h7.7a2 2 0 002-1.5L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="17" cy="20" r="1"/>';n.href='javascript:void 0';n.onclick=e=>{e.preventDefault();clientCartsB()};a.replaceWith(n)}if(t==='Розсилки')a.style.display='none'})}
 // сторінка відповідності ТЗ: що виправлено
 if(h==='tz'&&app&&!app.querySelector('.fixListB')){const box=document.createElement('div');box.className='card fixListB';box.style.cssText='margin:20px 0;padding:20px';box.innerHTML='<div class="h3">Виправлено 14.12.2026 за звіркою з ТЗ v1.3.7</div><ul>'+[
  'Курс 1С видно й на телефоні поруч із перемикачем ₴/$ (FR-03.14, AC-03.9)',
  'Перемикач складу на телефоні також у картці товару, пошуку й кошику; у режимі Київ — жовтий і повідомлення з 7.5.2',
  'Картка «Ваш менеджер» у кабінеті гурта на телефоні (FR-03.4)',
  'Кабінет роздрібу без складів і швидкого замовлення; пункт «Стати гуртовим клієнтом» (FR-03.13)',
  'Кабінет менеджера: «Кошики клієнтів» лише для перегляду замість «Ціни та ліміти» (FR-03.4)',
  'Фільтри: ціна групами, «Категорія «А»», «Наявність»; сортування «За популярністю» (FR-02.5)',
  'Головна гурта: новинки й пропозиції зверху, категорії та бренди внизу (зауваження замовника)',
  'Ярлик TOP замість «Хіт» (FR-02.3); перемикач мови UA/RU (п. 4.3)',
  'Картка товару: «Попередній товар / Повернутись у каталог / Наступний товар» (FR-02.15)',
  'Листинг: «Авто (4–5) / 3 / 2 стовпці / Перелік» (FR-02.15)',
  'Неактивний клієнт: повідомлення з контактами менеджера при вході (FR-03.15, логін із «block»)',
  'Checkout гурта: попередження про перевищення кредитного ліміту без блокування (FR-07.6)',
  'Десктоп: липка компактна шапка, липкі фільтри; мобільна: пошук на весь екран, фільтри й сортування шторками'
 ].map(x=>'<li>'+x+'</li>').join('')+'</ul>';(app.querySelector('.wrap')||app).appendChild(box)}
}catch(e){console.warn('patchTZ',e)}finally{busy=false}}
let raf=0;const sched=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;post()})};
new MutationObserver(sched).observe(document.getElementById('app'),{childList:true});
new MutationObserver(sched).observe(document.getElementById('hdr'),{childList:true});
addEventListener('hashchange',()=>setTimeout(sched,60));addEventListener('resize',sched);
const render0=render;render=(...a)=>{const r=render0(...a);sched();return r};
setTimeout(()=>{render()},0);
})();
