/* Картка товару: кнопка «Повернутись» — туди, звідки прийшли на товар
   (каталог, пошук, бренд, головна…). Якщо попередньої сторінки немає — у категорію товару. */
;(function pdpBackB(){
const KEY='belesBackFromPdpB';
const isPdp=h=>/^#product\//.test(h||'');
const remember=()=>{const h=location.hash||'#home';if(!isPdp(h))try{sessionStorage.setItem(KEY,h)}catch(e){}};
remember();addEventListener('hashchange',remember);

const target=()=>{let h='';try{h=sessionStorage.getItem(KEY)||''}catch(e){}
 if(h&&!isPdp(h))return h;const id=+(location.hash.split('/')[1]||0);const p=window.P&&P[id];return p?'#catalog/'+p.cat:'#catalog/all'};
const label=h=>/^#(catalog|dept)/.test(h)?'до каталогу':/^#search/.test(h)?'до пошуку':/^#brand/.test(h)?'до бренду':/^#cart/.test(h)?'до кошика':/^#cab/.test(h)?'до кабінету':/^#(home)?$/.test(h)?'на головну':'';
window.pdpBackB=()=>{location.hash=target()};

const st=document.createElement('style');
st.textContent='#app .pdpBackB{display:inline-flex;align-items:center;gap:6px;margin:0 0 14px;padding:8px 12px;border-radius:10px;border:1px solid var(--line);background:#fff;color:var(--ink);font:600 14px/18px inherit;cursor:pointer}'
 +'#app .pdpBackB:hover{border-color:var(--ink)}#app .pdpBackB svg{flex:none}'
 +'@media(max-width:700px){#app .pdpBackB{display:none}}';
document.head.appendChild(st);

const arrow='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>';
function inject(){
 if(!isPdp(location.hash))return;
 const app=document.getElementById('app');if(!app)return;
 const pdp=app.querySelector('.pdp');if(!pdp||app.querySelector('.pdpBackB'))return;
 const sub=label(target());
 pdp.insertAdjacentHTML('beforebegin','<button type="button" class="pdpBackB" onclick="pdpBackB()">'+arrow+' Повернутись'+(sub?' '+sub:'')+'</button>');
}
let raf=0;const sched=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;inject()})};
const app=document.getElementById('app');app&&new MutationObserver(sched).observe(app,{childList:true,subtree:true});
addEventListener('hashchange',()=>setTimeout(sched,60));setTimeout(sched,200);
})();
