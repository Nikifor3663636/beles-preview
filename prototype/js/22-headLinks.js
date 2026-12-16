/* заголовки секцій («Новинки за 7 днів», «Спеціальні пропозиції», «ТОП бренди»…) клікабельні:
   ведуть туди ж, куди й посилання «Дивитися всі» поруч */
;(function headLinks(){
const st=document.createElement('style');
/* сайт стилізує всі посилання в шапці секції як кнопку/рожеве «Дивитися всі» — тут повертаємо вигляд звичайного заголовка */
st.textContent='html body #app .h2>a.h2Link,html body #app .h2>a.h2Link:hover,html body #app .h2>a.h2Link:focus,html body #app .h2>a.h2Link:active{display:inline!important;all:unset;font:inherit!important;color:inherit!important;background:none!important;border:0!important;padding:0!important;margin:0!important;box-shadow:none!important;min-height:0!important;border-radius:0!important;text-decoration:none!important;white-space:normal!important;letter-spacing:inherit!important;text-transform:inherit!important;cursor:pointer!important}html body #app .h2>a.h2Link::before,html body #app .h2>a.h2Link::after{content:none!important;display:none!important}';
document.head.appendChild(st);
function run(){
 document.querySelectorAll('#app .sech > .h2, #app .brandHeading > .h2').forEach(h=>{
  if(h.dataset.hl||h.querySelector('a'))return;
  const a=h.parentElement.querySelector(':scope > a[href]');const href=a&&a.getAttribute('href');
  if(!href||href==='#'||/^javascript:/i.test(href))return;
  h.dataset.hl=1;
  const l=document.createElement('a');l.className='h2Link';l.href=href;
  /* лічильник (.cnt, напр. «Ви переглядали 24») лишається поза посиланням — зберігає свій відступ */
  const badge=h.querySelector(':scope>.cnt');
  [...h.childNodes].forEach(n=>{if(n!==badge)l.appendChild(n)});
  h.insertBefore(l,h.firstChild);
 })}
let raf=0;const sched=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;run()})};
const app=document.getElementById('app');if(app)new MutationObserver(sched).observe(app,{childList:true,subtree:true});
sched();
})();
