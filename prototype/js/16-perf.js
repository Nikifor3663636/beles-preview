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
