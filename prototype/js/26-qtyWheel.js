/* Лічильник кількості: клікнули на нього — далі колесо миші над ним додає/віднімає.
   Вгору = +, вниз = −. Клік поза лічильником вимикає режим. Працює через ті самі кнопки −/+,
   тож уся логіка (упаковки, ліміти, кошик) лишається як була. */
;(function qtyWheelB(){
let armed=false,acc=0,last=0;
const st=document.createElement('style');
st.textContent='body.qtyWheelOnB .qty:hover{box-shadow:0 0 0 2px var(--pink)!important;border-radius:12px}'
 +'body.qtyWheelOnB .qty:hover input{cursor:ns-resize}';
document.head.appendChild(st);
const set=v=>{armed=v;acc=0;document.body.classList.toggle('qtyWheelOnB',v)};
document.addEventListener('pointerdown',e=>{set(!!(e.target.closest&&e.target.closest('.qty')))},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
document.addEventListener('wheel',e=>{
 if(!armed)return;const q=e.target.closest&&e.target.closest('.qty');if(!q)return;
 e.preventDefault();
 const now=performance.now();if(now-last>250)acc=0;last=now;
 acc+=e.deltaMode===1?e.deltaY*40:e.deltaY;
 if(Math.abs(acc)<40)return;            /* тачпад шле дрібні кроки — збираємо в один «клік» */
 const up=acc<0;acc=0;
 const btns=q.querySelectorAll('button');if(btns.length<2)return;
 const b=up?btns[btns.length-1]:btns[0];
 if(!b.disabled)b.click();
},{passive:false,capture:true});
})();
