/* Кошик: «Продовжити покупки» — повертає туди, звідки користувач прийшов у кошик
   (каталог, товар, пошук…). Якщо попередньої сторінки немає — на головну. */
;(function continueShoppingB(){
const KEY='belesBackFromCartB';
const isCart=h=>/^#(cart|checkout)(\/|$)/.test(h||'');
const remember=()=>{const h=location.hash||'#home';if(!isCart(h))try{sessionStorage.setItem(KEY,h)}catch(e){}};
remember();addEventListener('hashchange',remember);

const target=()=>{let h='';try{h=sessionStorage.getItem(KEY)||''}catch(e){}return h&&!isCart(h)?h:'#home'};
const label=h=>/^#product\//.test(h)?'До товару':/^#(catalog|dept|brand|search)/.test(h)?'До каталогу':'';
window.continueShoppingB=()=>{location.hash=target()};

const st=document.createElement('style');
st.textContent='#app .contB{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:10px}'
 +'#app .contB svg{flex:none}'
 +'#app .contTopB{display:inline-flex;align-items:center;gap:6px;font-weight:600;font-size:14px;color:var(--ink);text-decoration:none;padding:8px 12px;border-radius:10px;border:1px solid var(--line);background:#fff;margin-right:8px}'
 +'#app .contTopB:hover{border-color:var(--pink);color:var(--pink)}'
 +'#app .contB{white-space:nowrap}@media(max-width:760px){#app .contTopB,#app .contSubB{display:none}}';
document.head.appendChild(st);

const arrow='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>';
function inject(){
 if(!/^#cart(\/|$)/.test(location.hash||''))return;
 const app=document.getElementById('app');if(!app)return;
 const h=target(),sub=label(h);
 /* кнопка в блоці «Разом» */
 if(!app.querySelector('.contB')){
  const anchor=app.querySelector('a.btn[href="#cab/quick"]')||[...app.querySelectorAll('.btn.pri')].find(b=>/Оформити/.test(b.textContent));
  if(anchor){anchor.insertAdjacentHTML('afterend','<button type="button" class="btn sec full contB" onclick="continueShoppingB()">'+arrow+' Продовжити покупки'+(sub?'<span class="muted contSubB" style="font-weight:500">· '+sub.toLowerCase()+'</span>':'')+'</button>')}
 }
 /* і біля заголовка, щоб не шукати внизу */
 if(!app.querySelector('.contTopB')){
  const h1=[...app.querySelectorAll('h1,.h1')].find(x=>/Кошик/.test(x.textContent));
  const row=h1&&h1.parentElement;const clr=row&&[...row.querySelectorAll('button,a')].find(b=>/Очистити/.test(b.textContent));
  if(clr)clr.insertAdjacentHTML('beforebegin','<a class="contTopB" href="'+h.replace(/"/g,'&quot;')+'">'+arrow+' Продовжити покупки</a>');
 }
}
let raf=0;const sched=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;inject()})};
const app=document.getElementById('app');app&&new MutationObserver(sched).observe(app,{childList:true,subtree:true});
addEventListener('hashchange',()=>setTimeout(sched,60));setTimeout(sched,200);
})();
