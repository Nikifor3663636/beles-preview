;(function whSheetB(){
/* Телефон: замість системного списку «Склад · наявність» — кнопка-таблетка і шторка знизу з вибором складу та режиму */
if(typeof S==='undefined'||typeof setWh!=='function')return;
const MODES=[['in','box','В наявності','Відвантаження 1–2 робочі дні'],['order','clock','Під замовлення','Строк поставки узгоджує менеджер'],['kyiv','truck','Додатковий склад: Київ','Доставка 1–2 тижні, окреме замовлення']];
const css=document.createElement('style');css.id='whSheetCss';css.textContent=`
.mobileStock select.whHidB{display:none!important}
.whChipB{display:inline-flex;align-items:center;gap:8px;max-width:100%;height:40px;padding:0 12px 0 6px;border-radius:999px;background:var(--surface);color:var(--ink);font-size:14px;line-height:1;white-space:nowrap;transition:background .15s}
.whChipB:active{transform:scale(.98)}
.whChipB .whI{display:grid;place-items:center;width:30px;height:30px;flex:none;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.whChipB b{font-weight:700}
.whChipB .sepB{display:block;width:4px;height:4px;padding:0;border-radius:50%;background:var(--ink3);flex:none}
.whChipB .md{color:var(--ink2);font-weight:600;overflow:hidden;text-overflow:ellipsis}
.whChipB>.i:last-child{color:var(--ink3);flex:none}
.whChipB.kyiv{background:var(--yellowL)}
.whChipB.kyiv .whI{color:#8a6a00}
.whChipB.order .whI{color:var(--ink2)}
#app .mobileStockB{display:flex!important;justify-content:flex-start!important;padding:10px 12px 0!important}
#hdr .mobileStock:has(.whChipB){display:flex;padding:6px 12px}
.whShB{position:fixed;inset:0;z-index:300;visibility:hidden}
.whShB.on{visibility:visible}
.whShB .dimB{position:absolute;inset:0;background:rgba(29,29,27,.45);opacity:0;transition:opacity .2s}
.whShB.on .dimB{opacity:1}
.whShB .pnB{position:absolute;left:0;right:0;bottom:0;max-height:88vh;overflow:auto;overscroll-behavior:contain;background:#fff;border-radius:20px 20px 0 0;padding:8px 14px calc(16px + env(safe-area-inset-bottom));transform:translateY(100%);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.whShB.on .pnB{transform:none}
.whShB .grB{width:40px;height:4px;border-radius:2px;background:var(--line);margin:2px auto 10px}
.whShB .hdB{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.whShB .hdB b{flex:1;font-size:18px;font-weight:800}
.whShB .hdB button{width:36px;height:36px;border-radius:50%;background:var(--surface);display:grid;place-items:center}
.whShB h5{margin:14px 4px 6px;font-size:12px;font-weight:600;color:var(--ink3);text-transform:uppercase;letter-spacing:.04em}
.whShB .lsB{display:grid;gap:4px}
.whShB .lsB button{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:8px 10px;border-radius:12px;text-align:left;color:var(--ink)}
.whShB .lsB button:active{background:var(--surface)}
.whShB .lsB button.on{background:var(--pinkL)}
.whShB .icB{display:grid;place-items:center;width:40px;height:40px;flex:none;border-radius:12px;background:var(--surface);color:var(--ink2)}
.whShB .lsB button.on .icB{background:#fff;color:var(--pink)}
.whShB .lsB button.kyiv.on{background:var(--yellowL)}
.whShB .lsB button.kyiv.on .icB{color:#8a6a00}
.whShB .txB{display:grid;flex:1;gap:2px;line-height:1.25}
.whShB .txB b{font-size:15px;font-weight:700}
.whShB .txB small{font-size:12.5px;color:var(--ink3)}
.whShB .lsB button>.i:last-child{color:var(--pink);flex:none}
.whShB .ntB{display:flex;gap:8px;align-items:flex-start;margin:12px 4px 0;font-size:12.5px;color:var(--ink3)}
@media(max-width:760px){
 #catProB .whNoteB{padding:10px 12px;font-size:13px;gap:8px;flex-wrap:nowrap;align-items:flex-start}
 #catProB .whNoteB>.i{flex:none;margin-top:1px}
 #catProB .whNoteB>.sp,#catProB .whNoteB>.whPickB,#catProB .whNoteB>button{display:none}
}`;document.head.appendChild(css);

const modeOf=()=>MODES.find(m=>m[0]===S.mode)||MODES[0];
const kyivC=()=>typeof kyivClient==='function'&&kyivClient();
function chipHtml(){const k=kyivC(),m=modeOf();return '<span class="whI">'+ic(k?'wh':m[1],16)+'</span><b>'+S.wh+'</b><span class="sepB"></span><span class="md">'+(k?'усе в наявності':m[2].replace('Додатковий склад: ',''))+'</span>'+ic('down',16)}
function enhance(){
 document.querySelectorAll('.mobileStock select').forEach(sel=>{
  if(!sel.classList.contains('whHidB')){sel.classList.add('whHidB');const b=document.createElement('button');b.type='button';b.className='whChipB';b.setAttribute('aria-haspopup','dialog');b.onclick=openSheet;sel.after(b)}
  const b=sel.nextElementSibling;if(b&&b.classList.contains('whChipB')){const h=chipHtml();if(b.dataset.h!==h){b.innerHTML=h;b.dataset.h=h;b.setAttribute('aria-label','Склад '+S.wh+', '+(kyivC()?'усе в наявності':modeOf()[2])+'. Змінити')}b.className='whChipB '+(kyivC()?'':S.mode)}});
}
let sh=null;
function rows(){const k=kyivC();
 return '<div class="grB"></div><div class="hdB"><b>Склад і наявність</b><button type="button" aria-label="Закрити" data-x>'+ic('close',18)+'</button></div>'
 +'<h5>Склад обслуговування</h5><div class="lsB">'+WHS.map(x=>'<button type="button" data-wh="'+x+'" class="'+(x===S.wh?'on':'')+'"><span class="icB">'+ic(x==='Київ'?'truck':'wh',20)+'</span><span class="txB"><b>'+x+'</b><small>'+(typeof WH_SUB!=='undefined'?WH_SUB[x]:'')+'</small></span>'+(x===S.wh?ic('check',20):'')+'</button>').join('')+'</div>'
 +(k?'<div class="ntB">'+ic('info',16)+'<span>Для клієнтів складу Київ усі товари в наявності — перемикача режимів немає.</span></div>'
   :'<h5>Показати товари</h5><div class="lsB">'+MODES.map(([m,i,t,d])=>'<button type="button" data-mode="'+m+'" class="'+m+(S.mode===m?' on':'')+'"><span class="icB">'+ic(i,20)+'</span><span class="txB"><b>'+(m==='in'?t+' · '+S.wh:t)+'</b><small>'+d+'</small></span>'+(S.mode===m?ic('check',20):'')+'</button>').join('')+'</div>')}
function openSheet(){
 if(!sh){sh=document.createElement('div');sh.className='whShB';sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');sh.setAttribute('aria-label','Склад і наявність');sh.innerHTML='<div class="dimB"></div><div class="pnB"></div>';document.body.appendChild(sh);
  sh.addEventListener('click',e=>{if(e.target.classList.contains('dimB')||e.target.closest('[data-x]')){closeSheet();return}
   const w=e.target.closest('[data-wh]'),m=e.target.closest('[data-mode]');
   if(w){closeSheet();if(w.dataset.wh!==S.wh)setWh(w.dataset.wh)}else if(m){closeSheet();if(m.dataset.mode!==S.mode)setMode(m.dataset.mode)}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sh.classList.contains('on'))closeSheet()})}
 sh.querySelector('.pnB').innerHTML=rows();sh.offsetHeight;sh.classList.add('on');document.documentElement.style.overflow='hidden';
}
function closeSheet(){if(!sh)return;sh.classList.remove('on');document.documentElement.style.overflow=''}
window.openWhSheetB=openSheet;
let q=0;new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;enhance()})}).observe(document.body,{childList:true,subtree:true});
enhance();
})();
