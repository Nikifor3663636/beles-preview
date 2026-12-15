;(function mobileComfort1412(){
/* Зручна мобільна версія (≤760 px), 14.12.2026 */
const phone=()=>matchMedia('(max-width:760px)').matches;
const css=document.createElement('style');css.textContent=`
@media(max-width:760px){
 /* шапка: логотип і пошук в один рядок */
 html body #hdr header.main .wrap.bar{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;gap:10px!important;padding-top:8px!important;padding-bottom:8px!important}
 html body #hdr header.main .wrap.bar>.logo{flex:0 0 auto!important;flex-basis:auto!important;order:0!important;width:auto!important;margin:0!important;justify-content:flex-start!important}
 #hdr header.main .bar>.logo img{height:30px!important;width:auto!important;max-width:96px}
 html body #hdr header.main .wrap.bar>#srch{flex:1 1 0!important;flex-basis:0!important;order:1!important;min-width:0!important;width:auto!important;margin:0!important}
 #hdr #srch .box{height:42px!important}
 #hdr #srch input{min-width:0;font-size:15px}
 #hdr .topbar .wrap{gap:10px}
 /* вибір складу: компактна плашка зліва */
 #app .mobileStockB{display:flex;justify-content:flex-start}
 #app .mobileStockB select{width:100%;text-align:left;padding:0 34px 0 14px}
 /* менше «шуму» над товарами */
 #app .crumbs{display:none}
 #app .h1{font-size:24px!important;line-height:30px!important}
 body[data-role=wholesale] #app .wrap>.tabs{display:none}
 #app .catalogBrandsB{display:none}
 /* панель каталогу: «Фільтри» і «Сортування» поруч, липка під шапкою */
 #app .toolbar{position:sticky;top:var(--hdrB,64px);z-index:30;background:#f5f4f1;display:flex!important;flex-wrap:wrap!important;gap:8px!important;padding:8px 0!important;margin-inline:-12px;padding-inline:12px!important;box-shadow:0 6px 10px -10px rgba(0,0,0,.25)}
 #app .toolbar>.btn.mob{order:1;flex:1 1 calc(50% - 4px)!important;height:44px!important;justify-content:center}
 #app .toolbar>#sortdd{order:2;flex:1 1 calc(50% - 4px)}
 #app .toolbar>#sortdd>.btn{width:100%;height:44px!important;justify-content:center}
 #app .toolbar>.chip{order:3;flex:none;height:36px}
 #app .toolbar>#perdd,#app .toolbar>.sp,#app .toolbar>.seg{display:none!important}
 #app .toolbar #sortdd .menu{left:auto;right:0;min-width:220px}
 #app .toolbar #sortdd .menu button{min-height:44px}
 .filtCntB{display:inline-grid;place-items:center;min-width:20px;height:20px;border-radius:10px;background:var(--pink);color:#fff;font-size:12px;font-weight:700;padding:0 6px;margin-left:4px}
 /* фільтри: шторка на весь екран з кнопкою «Показати» внизу */
 #drawer.on.filtB .pane{top:0!important;left:0!important;right:0!important;bottom:0!important;width:100%!important;max-width:none!important;height:100dvh!important;max-height:none!important;background:#fff!important;border-radius:0!important;padding-bottom:96px!important;overflow:auto}
 #drawer.on.filtB .fg>button{min-height:48px;font-size:16px}
 #drawer.on.filtB .chk{min-height:44px}
 .applyB{position:fixed;left:0;right:0;bottom:0;z-index:200;display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid var(--line)}
 .applyB .btn{height:48px;flex:1}.applyB .btn.sec{flex:0 0 38%}
 /* склад у каталозі без фото: поля в дві колонки */
 html body #app .inventoryTools{display:grid!important;grid-template-columns:1fr 1fr;gap:8px}
 html body #app .inventoryTools>#stockQuery,html body #app .inventoryTools>#stockGroup{grid-column:1/-1}
 html body #app .inventoryTools>*{width:100%!important;min-width:0!important;flex:none!important}
 #app .inventoryTools>*{height:44px!important}
 /* кабінет менеджера: заголовок і період одне під одним */
 #app .row:has(>#mgrPeriod){flex-wrap:wrap;gap:10px}
 #app .row:has(>#mgrPeriod)>.sp{flex:1 1 100%}
 #app #mgrPeriod{width:100%;display:grid;grid-template-columns:repeat(3,1fr)}
 #app #mgrPeriod button{height:40px}
 #app .cab .card .row:has(>input.inp){flex-wrap:wrap}
 #app .cab .card .row>input.inp{max-width:none!important;width:100%}
 /* кабінет: меню-вкладки прокручуються, активна видна */
 #app .cab nav.cmenu,#app .cab .cmenu{scroll-snap-type:x proximity}
 /* зручні цілі для пальця */
 #app .btn,#app .chip{min-height:40px}
 #app input.inp,#app select{min-height:44px;font-size:16px}
 #app .pc .qty button{min-width:40px}
 /* модальні вікна — знизу, як на телефоні */
 #modal .box{position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;transform:none!important;width:100%!important;max-width:none!important;max-height:88dvh;overflow:auto;border-radius:20px 20px 0 0!important;padding-bottom:calc(20px + env(safe-area-inset-bottom))!important}

 /* пошук на весь екран */
 body.searchOnB{overflow:hidden}
 html body.searchOnB #hdr .wrap.bar{align-items:flex-start!important;position:relative!important;padding-right:58px!important}
 body.searchOnB #hdr #srch .box{height:48px!important}
 body.searchOnB #hdr #srch input{font-size:16px}
 body.searchOnB #hdr{position:fixed!important;inset:0!important;top:0!important;z-index:300!important;background:#fff!important;overflow:auto;box-shadow:none!important}
 body.searchOnB #hdr .topbar,body.searchOnB #hdr .mobileStock,body.searchOnB #hdr header.main .bar>.logo{display:none!important}
 body.searchOnB #tabbarB{display:none!important}
 .srchCancelB{display:none}
 html body.searchOnB #hdr .wrap.bar>.srchCancelB{display:block!important;position:absolute!important;right:10px;top:8px;flex:none;width:44px;height:48px;padding:0;display:grid!important;place-items:center;color:var(--ink);font-size:30px;line-height:1;font-weight:400}
 body.searchOnB #sugg.on{display:block!important;position:static!important;box-shadow:none!important;border:0!important;margin:6px -12px 0;padding:0 12px;max-height:none!important}
 body.searchOnB #sugg .it{min-height:56px}
 .srchHintB{display:none}
 body.searchOnB .srchHintB{display:block;padding:8px 0 24px}
 .srchHintB h4{font-size:13px;color:var(--ink3);font-weight:700;text-transform:uppercase;letter-spacing:.04em;margin:16px 0 10px}
 .srchHintB .chips{display:flex;flex-wrap:wrap;gap:8px}
 .srchHintB .chips button,.srchHintB .chips a{height:38px;padding:0 14px;border-radius:19px;background:#f2f0eb;font-size:14px;font-weight:600;display:inline-flex;align-items:center;gap:6px}
 body.searchOnB #sugg.on~.srchHintB{display:none}
 /* сортування — шторка знизу */
 .sortSheetB{display:grid;gap:2px}
 .sortSheetB button{display:flex;align-items:center;justify-content:space-between;min-height:52px;padding:0 6px;font-size:16px;border-bottom:1px solid var(--line);text-align:left}
 .sortSheetB button.on{font-weight:700;color:var(--pink)}
 .sheetGrabB{width:40px;height:4px;border-radius:2px;background:#d9d5cc;margin:0 auto 12px}
 /* швидкі чипи каталогу — один рядок зі свайпом */
 #app .toolbar{row-gap:8px!important}
 #app .toolbar>.chip{scroll-snap-align:start}
}`;document.head.appendChild(css);


/* сортування як шторка */
const SORTS=[['pop','За популярністю'],['new','Спочатку новинки'],['asc','Від дешевших'],['desc','Від дорожчих'],['name','За назвою']];
window.sortSheetB=()=>openModal('<div class="sheetGrabB"></div><div class="row" style="margin-bottom:6px"><div class="h3 sp">Сортування</div><button class="ibtn" onclick="closeModal()">'+ic('close')+'</button></div><div class="sortSheetB">'+SORTS.map(([k,l])=>'<button class="'+(S.sort===k?'on':'')+'" onclick="S.sort=\''+k+'\';S.page=1;closeModal();render()">'+l+(S.sort===k?ic('check',18):'')+'</button>').join('')+'</div>');
document.addEventListener('click',e=>{if(!phone())return;const b=e.target.closest&&e.target.closest('#sortdd>button');if(b){e.preventDefault();e.stopPropagation();sortSheetB()}},true);
/* пошук на весь екран */
const RECENT=['конструктор','лялька','біговел','слайм','машинка на радіокеруванні'];
function hintHTML(){return '<div class="srchHintB"><h4>Часто шукають</h4><div class="chips">'+RECENT.map(r=>'<button type="button" data-q="'+r+'">'+ic('search',14)+r+'</button>').join('')+'</div><h4>Категорії</h4><div class="chips">'+Object.entries(CATS).slice(0,8).map(([k,c])=>'<a href="#catalog/'+k+'">'+c[0]+'</a>').join('')+'</div><h4>Шукайте за артикулом або штрихкодом</h4><div class="small muted">Наприклад: ELab-01-04 або 4820…</div></div>'}
function openSearchB(){if(!phone()||document.body.classList.contains('searchOnB'))return;document.body.classList.add('searchOnB');const srch=document.getElementById('srch');if(!srch)return;
 const bar=srch.parentNode;if(!bar.querySelector('.srchCancelB')){const c=document.createElement('button');c.type='button';c.className='srchCancelB';c.textContent='×';c.setAttribute('aria-label','Закрити пошук');c.onclick=closeSearchB;srch.after(c)}
 if(!srch.querySelector('.srchHintB')){srch.insertAdjacentHTML('beforeend',hintHTML());srch.querySelectorAll('.srchHintB [data-q]').forEach(b=>b.onclick=()=>{const q=document.getElementById('q');q.value=b.dataset.q;closeSearchB();doSearch()})}}
function closeSearchB(){document.body.classList.remove('searchOnB');const q=document.getElementById('q');q&&q.blur()}
window.closeSearchB=closeSearchB;
document.addEventListener('focusin',e=>{if(e.target&&e.target.id==='q')openSearchB()});
addEventListener('hashchange',()=>document.body.classList.remove('searchOnB'));

const activeFilters=()=>S.f.brand.size+S.f.cn.size+S.f.age.size+S.f.pk.size+(S.f.catA?1:0)+((S.f.pg??-1)>=0?1:0);
const countNow=()=>{try{return filtered().list.length}catch(e){return null}};
function applyBar(){const d=document.getElementById('drawer');if(!d)return;const isF=d.classList.contains('on')&&!!document.querySelector('#dpane .fg');d.classList.toggle('filtB',isF&&phone());let bar=document.querySelector('.applyB');
 if(!(isF&&phone())){bar&&bar.remove();return}
 const rows=[...document.querySelectorAll('#dpane > .row')];if(rows.length>1){const h=rows[1].querySelector('.h3');if(h)h.style.display='none'}
 if(!bar){bar=document.createElement('div');bar.className='applyB';bar.innerHTML='<button class="btn sec" type="button">Скинути</button><button class="btn pri" type="button"></button>';bar.children[0].onclick=()=>{resetF();setTimeout(()=>{if(typeof openFilters==='function')openFilters()},60)};bar.children[1].onclick=()=>{closeDrawer();scrollTo({top:0,behavior:'smooth'})};document.body.appendChild(bar)}
 const n=countNow();bar.children[1].textContent=n===null?'Показати товари':'Показати '+n+' '+plural(n,'товар','товари','товарів')}
function post(){if(!phone())return;
 if(document.body.classList.contains('searchOnB')){const srch=document.getElementById('srch');if(srch&&!srch.querySelector('.srchHintB')){document.body.classList.remove('searchOnB');}}
 const hdr=document.getElementById('hdr');if(hdr){const vis=Math.max(48,hdr.offsetHeight-28);document.documentElement.style.setProperty('--hdrB',vis+'px')}
 const q=document.getElementById('q');if(q&&q.placeholder!=='Назва або артикул')q.placeholder='Назва або артикул';
 const fb=document.querySelector('#app .toolbar>.btn.mob');if(fb){const n=activeFilters();let c=fb.querySelector('.filtCntB');if(n){if(!c){c=document.createElement('span');c.className='filtCntB';fb.appendChild(c)}c.textContent=n}else c&&c.remove()}
 applyBar()}
let raf=0;const sched=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;post()})};
['app','hdr','dpane'].forEach(id=>{const el=document.getElementById(id);el&&new MutationObserver(sched).observe(el,{childList:true,subtree:id==='dpane'})});
const dr=document.getElementById('drawer');dr&&new MutationObserver(sched).observe(dr,{attributes:true,attributeFilter:['class']});
addEventListener('resize',sched);addEventListener('hashchange',()=>setTimeout(sched,80));
document.addEventListener('change',e=>{if(e.target.closest&&e.target.closest('#dpane'))setTimeout(sched,60)},true);
setTimeout(sched,300);
})();
