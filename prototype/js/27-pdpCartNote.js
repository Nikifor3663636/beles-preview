/* Сторінка товару: «У кошику N шт.» — охайна плашка з галочкою й посиланням на кошик замість голого тексту */
;(function pdpCartNoteB(){
const st=document.createElement('style');
st.textContent='#pdpBuy .inCartB{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px 0 6px;border-radius:999px;background:#eaf7ef;color:#1d7a45;font-size:13px;font-weight:600;white-space:nowrap}'
 +'#pdpBuy .inCartB .ok{display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:#1d7a45;color:#fff}'
 +'#pdpBuy .inCartB .ok svg{width:12px!important;height:12px!important;stroke:#fff;stroke-width:3}'
 +'#pdpBuy .inCartB a{color:inherit;text-decoration:underline;text-underline-offset:2px;font-weight:700;margin-left:2px}'
 +'#pdpBuy .inCartB a:hover{color:#145c33}';
document.head.appendChild(st);
/* перша відмальовка сторінки буває ще до цього скрипта — тому слідкуємо за #app, а не обгортаємо renderPDPbuy */
const deco=()=>{const m=[...document.querySelectorAll('#pdpBuy>.row.small .muted')].find(s=>/^У кошику/.test(s.textContent));if(!m)return;
 const t=m.textContent.replace(/^У кошику\s*/,'');
 m.outerHTML='<span class="inCartB"><span class="ok">'+ic('check',12)+'</span>У кошику <b>'+t+'</b>·<a href="#cart">Перейти</a></span>';
};
let raf=0;const sched=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;deco()})};
const app=document.getElementById('app');app&&new MutationObserver(sched).observe(app,{childList:true,subtree:true});deco();
})();
