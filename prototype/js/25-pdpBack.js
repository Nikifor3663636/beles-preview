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
st.textContent='#app .pdpTopB{display:flex;align-items:center;gap:16px;margin:18px 0 20px;min-height:40px}'
 +'#app .pdpTopB>.crumbs{margin:0!important;padding-left:16px;border-left:1px solid var(--line);min-width:0;overflow:hidden;white-space:nowrap}'
 +'#app .pdpBackB{display:inline-flex;align-items:center;gap:10px;flex:none;padding:0 14px 0 4px;height:40px;border-radius:999px;border:0;background:none;color:var(--ink);font:600 14px/18px inherit;cursor:pointer;transition:background .15s}'
 +'#app .pdpBackB .ar{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 1px var(--line);transition:transform .15s,box-shadow .15s}'
 +'#app .pdpBackB:hover{background:var(--surface)}#app .pdpBackB:hover .ar{transform:translateX(-2px);box-shadow:inset 0 0 0 1px var(--ink)}'
 +'#app .pdpBackB small{font:inherit;color:var(--ink3);font-weight:500}'
 +'@media(max-width:700px){#app .pdpTopB{display:none}}';
document.head.appendChild(st);

const arrow='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>';
function inject(){
 if(!isPdp(location.hash))return;
 const app=document.getElementById('app');if(!app)return;
 const pdp=app.querySelector('.pdp');if(!pdp||app.querySelector('.pdpBackB'))return;
 const sub=label(target());
 const bar=document.createElement('div');bar.className='pdpTopB';bar.innerHTML='<button type="button" class="pdpBackB" onclick="pdpBackB()"><span class="ar">'+arrow+'</span>Повернутись'+(sub?' <small>'+sub+'</small>':'')+'</button>';
 const cr=pdp.parentNode.querySelector(':scope>.crumbs');pdp.before(bar);if(cr&&getComputedStyle(cr).display!=='none')bar.appendChild(cr);
}
let raf=0;const sched=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;inject()})};
const app=document.getElementById('app');app&&new MutationObserver(sched).observe(app,{childList:true,subtree:true});
addEventListener('hashchange',()=>setTimeout(sched,60));setTimeout(sched,200);
})();
