;(function perf1412(){
/* Швидкодія: ExcelJS (≈950 КБ) вантажиться лише коли потрібен — експорт/імпорт xlsx */
let xl=null;
const needXL=()=>window.ExcelJS?Promise.resolve():(xl||(xl=new Promise((ok,fail)=>{
 const s=document.createElement('script');s.src='js/03.js';s.async=true;
 s.onload=ok;s.onerror=()=>{xl=null;fail(Error('ExcelJS'))};document.head.appendChild(s);
})));
window.needXL=needXL;
['exportBook','loadQuick','networkImportB','networkReportXlsxB'].forEach(name=>{
 const fn=window[name];if(typeof fn!=='function')return;
 window[name]=function(...args){
  if(window.ExcelJS)return fn.apply(this,args);
  return needXL().then(()=>fn.apply(this,args),()=>{typeof toast==='function'&&toast('Не вдалося завантажити модуль Excel')});
 };
});
/* підвантажити заздалегідь у простої, щоб кнопки спрацьовували миттєво */
const idle=window.requestIdleCallback||(cb=>setTimeout(cb,2500));
addEventListener('load',()=>idle(()=>needXL().catch(()=>{}),{timeout:8000}));
})();
;(function figmaMode1412(){
/* Підготовка до макетів Figma: ?role=guest|retail|pending|wholesale|manager &lang=UA|RU &figma=1 (без демо-панелі, тостів і анімацій) */
const q=new URLSearchParams(location.search);
const role=q.get('role'),lang=q.get('lang');
const ROLES=['guest','retail','pending','wholesale','manager'];
const apply=()=>{
 if(role&&ROLES.includes(role)&&typeof setRole==='function'&&S.role!==role){const h=location.hash,cart=S.cart;setRole(role);if(role!=='guest'&&role!=='manager')S.cart=cart;if(location.hash!==h)location.hash=h;else if(typeof route==='function'){header();footer();route(true)}}
 if(lang&&typeof setLangB==='function')setLangB(lang.toUpperCase());
};
if(q.get('figma')==='1'){
 document.documentElement.classList.add('figmaB');
 const s=document.createElement('style');s.textContent=`html.figmaB #demobar,html.figmaB .pageScrollB,html.figmaB #toasts{display:none!important}
 html.figmaB *,html.figmaB *::before,html.figmaB *::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important;scroll-behavior:auto!important}
 html.figmaB img{content-visibility:visible}
 html.figmaB #tabbarB{position:static!important;margin:0!important;transform:none!important;left:auto!important;right:auto!important;bottom:auto!important;width:auto!important;box-shadow:none!important;border-top:1px solid #e5e5e1}
 html.figmaB body.tabbarOnB{padding-bottom:0!important}`;document.head.appendChild(s);
 /* усі зображення одразу, без лінивого завантаження — для коректного імпорту */
 new MutationObserver(()=>document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')).observe(document.documentElement,{childList:true,subtree:true});
}
if(role||lang)document.readyState==="loading"?addEventListener("DOMContentLoaded",apply):apply();
})();
