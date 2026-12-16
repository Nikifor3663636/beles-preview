/* заголовки секцій («Новинки за 7 днів», «Спеціальні пропозиції», «ТОП бренди»…) клікабельні:
   ведуть туди ж, куди й посилання «Дивитися всі» поруч */
;(function headLinks(){
const st=document.createElement('style');
st.textContent='#app a.h2Link{color:inherit;text-decoration:none;cursor:pointer;transition:color .15s}#app a.h2Link:hover{color:var(--pink)}';
document.head.appendChild(st);
function run(){
 document.querySelectorAll('#app .sech > .h2, #app .brandHeading > .h2').forEach(h=>{
  if(h.dataset.hl||h.querySelector('a'))return;
  const a=h.parentElement.querySelector(':scope > a[href]');const href=a&&a.getAttribute('href');
  if(!href||href==='#'||/^javascript:/i.test(href))return;
  h.dataset.hl=1;
  const l=document.createElement('a');l.className='h2Link';l.href=href;
  while(h.firstChild)l.appendChild(h.firstChild);
  h.appendChild(l);
 })}
let raf=0;const sched=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;run()})};
const app=document.getElementById('app');if(app)new MutationObserver(sched).observe(app,{childList:true,subtree:true});
sched();
})();
