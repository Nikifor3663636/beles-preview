;(function mobileCatalog1412(){
/* Мобільний каталог як у застосунках: категорії → підкатегорії, кнопка «Назад» */
const phone=()=>matchMedia('(max-width:760px)').matches;
const TREE=window.storeTree||[];
const rzd=k=>{const d=k%10,h=k%100;return d===1&&h!==11?'розділ':d>=2&&d<=4&&(h<12||h>14)?'розділи':'розділів'};
const css=document.createElement('style');css.textContent=`
#mCatB{position:fixed;left:0;right:0;top:0;bottom:0;z-index:74;background:#f5f4f1;display:none;overflow:hidden}
#mCatB.on{display:block}
body.mCatOnB #tabbarB{z-index:76!important}
#mCatB .lv{position:absolute;inset:0;overflow:auto;padding-bottom:calc(80px + env(safe-area-inset-bottom));box-sizing:border-box;overscroll-behavior:contain;background:#f5f4f1;transition:transform .26s cubic-bezier(.2,.8,.2,1)}
#mCatB .lv2{transform:translateX(100%);background:#fff}
#mCatB.sub .lv2{transform:none}
#mCatB.sub .lv1{transform:translateX(-25%)}
#mCatB .hd{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:8px;padding:10px 12px;background:inherit;border-bottom:1px solid #ebe8e0}
#mCatB .hd h2{flex:1;font-size:19px;font-weight:800;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#mCatB .hd button{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:#fff;box-shadow:inset 0 0 0 1px #e6e2d8}
#mCatB .lv2 .hd button{background:#f5f4f1;box-shadow:none}
#mCatB .sr{margin:12px;display:flex;align-items:center;gap:8px;height:44px;padding:0 14px;border-radius:12px;background:#fff;color:var(--ink3);font-size:15px;box-shadow:inset 0 0 0 1px #e6e2d8}
#mCatB .qk{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:0 12px 4px}
#mCatB .qk::-webkit-scrollbar{display:none}
#mCatB .qk a{flex:none;display:inline-flex;align-items:center;gap:6px;height:38px;padding:0 14px;border-radius:19px;background:#fff;box-shadow:inset 0 0 0 1px #e6e2d8;font-weight:700;font-size:14px;color:inherit;text-decoration:none}
#mCatB .qk a.hot{background:var(--pink);color:#fff;box-shadow:none}
#mCatB .qk a.yel{background:var(--yellow);box-shadow:none}
#mCatB h3{font-size:13px;text-transform:uppercase;letter-spacing:.05em;color:var(--ink3);margin:18px 12px 8px;font-weight:800}
#mCatB .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:0 12px 16px}
#mCatB .gr button{display:grid;justify-items:center;align-content:start;gap:6px;padding:10px 4px 12px;border-radius:16px;background:#fff;text-align:center;font-size:12.5px;line-height:15px;font-weight:600;min-height:118px}
#mCatB .gr .im{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;overflow:hidden}
#mCatB .gr .im img{width:54px;height:54px;object-fit:contain;mix-blend-mode:multiply}
#mCatB .gr .im svg{color:var(--ink)}
#mCatB .gr .im b{font-size:22px;color:rgba(0,0,0,.45)}
#mCatB .br{display:grid;gap:8px;padding:0 12px 16px}
#mCatB .br button{display:flex;align-items:center;gap:12px;min-height:56px;padding:0 14px;border-radius:14px;background:#fff;font-weight:700;font-size:15px;text-align:left}
#mCatB .br button .sp{flex:1}
#mCatB .all{display:flex;align-items:center;justify-content:space-between;margin:12px;padding:14px 16px;border-radius:14px;background:var(--pinkL);color:var(--pinkD);font-weight:800;text-decoration:none}
#mCatB .ls a{display:flex;align-items:center;gap:12px;min-height:60px;padding:6px 16px;border-bottom:1px solid #f0ede6;color:inherit;text-decoration:none;font-size:15px}
#mCatB .ls a .th{flex:none;width:46px;height:46px;border-radius:10px;background:#f5f4f1;display:grid;place-items:center;overflow:hidden}
#mCatB .ls a .th img{width:40px;height:40px;object-fit:contain;mix-blend-mode:multiply}
#mCatB .ls a .th b{font-size:16px;color:var(--ink3)}
#mCatB .ls a .sp{flex:1}
#mCatB .ls a small{color:var(--ink3);font-size:12px}
#mCatB .ls a:active,#mCatB .gr button:active,#mCatB .br button:active{background:#f2efe8}
body.mCatOnB{overflow:hidden}
/* категорії 1-го рівня — список рядків (повні назви, кількість розділів, стрілка) */
#mCatB .gr{grid-template-columns:minmax(0,1fr);gap:8px}
#mCatB .gr button{display:flex;align-items:center;justify-items:start;gap:12px;min-height:64px;padding:8px 14px 8px 8px;border-radius:14px;text-align:left;font-size:15px;line-height:19px;font-weight:700;box-shadow:inset 0 0 0 1px #ebe8e0}
#mCatB .gr .im{flex:none;width:48px;height:48px;border-radius:12px}
#mCatB .gr .im img{width:42px;height:42px}
#mCatB .gr .sp{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
#mCatB .gr .sp small{font-size:12px;line-height:15px;font-weight:500;color:var(--ink3)}
#mCatB .gr button>svg{flex:none;color:var(--ink3)}
/* швидкі розділи — сітка 2×2 замість обрізаної стрічки */
#mCatB .qk{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;overflow:visible;padding:0 12px 4px}
#mCatB .qk a{height:48px;padding:0 10px;border-radius:14px;justify-content:flex-start;gap:6px;font-size:13px;line-height:16px;white-space:nowrap;overflow:hidden;min-width:0}
#mCatB .qk a svg{flex:none}
body.mCatOnB #hdr{visibility:hidden}
`;document.head.appendChild(css);

const PAL=['#fde8ef','#fff6cc','#e3f4ea','#e8f0fe','#f3e8ff','#ffe9dc'];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const imgFor=(subs,name)=>{const set=new Set(subs||[]);const p=P.find(p=>p.img&&visible(p)&&(set.has(p.sub)||p.sub===name));return p&&p.img};
const countFor=n=>P.filter(p=>visible(p)&&p.sub===n).length;
const rowsFor=(i,s)=>(window.storeRows||[]).filter(r=>r[4].includes(i)&&r[5].includes(s));
const tov=k=>{const d=k%10,h=k%100;return d===1&&h!==11?'товар':d>=2&&d<=4&&(h<12||h>14)?'товари':'товарів'};
const CI={
 'Дитячі меблі':'<path d="M6 11V5h12v6M5 11h14v4H5zM7 15v5M17 15v5"/>',
 'Догляд за малюками':'<path d="M9 3h6M10 3v3l-2 3v11a1 1 0 001 1h6a1 1 0 001-1V9l-2-3V3M8 13h8"/>',
 'Дитяча зброя':'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
 'Сюжетно-рольові набори':'<path d="M4 9l1-5h14l1 5M4 9h16v11H4zM9 20v-6h6v6"/>',
 'Фігурки та ігрові набори':'<path d="M12 3l2.5 5.5 6 .6-4.5 4 1.3 6L12 16l-5.3 3.1 1.3-6-4.5-4 6-.6z"/>',
 'Іграшковий транспорт':'<path d="M3 15l2-6h11l3 4h2v2M3 15h18v2H3zM7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z"/>',
 'Аксесуари для дівчаток':'<path d="M12 12l-7-5v10zM12 12l7-5v10zM12 10v4"/>',
 'Творчість та розвиток':'<path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/>',
 "М'які іграшки":'<circle cx="7" cy="6" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="12" cy="13" r="7"/><circle cx="10" cy="12" r=".6"/><circle cx="14" cy="12" r=".6"/><path d="M10.5 15.5c1 .8 2 .8 3 0"/>',
 'Настільні ігри':'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/>',
 'Роботи та трансформери':'<rect x="5" y="8" width="14" height="11" rx="2"/><path d="M12 4v4M9 13h.01M15 13h.01M9 16h6"/>',
 'Музичні інструменти':'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
 'Сезонні товари':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
 'Спорт та відпочинок':'<circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17M12 3c-3 3-3 15 0 18M12 3c3 3 3 15 0 18"/>',
 'Надувні вироби':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>',
 'Гаджети та аксесуари':'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
 'Господарські товари':'<path d="M4 10h16v3a8 8 0 01-16 0zM2 10h20M9 6c0-1 1-2 3-2s3 1 3 2"/>',
 'Канцелярські товари':'<path d="M5 19l2-6L16 4l4 4-9 9zM13 7l4 4"/>',
 'Дитячий транспорт':'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9l-1-3H7"/>',
 'Іграшки для малюків':'<circle cx="12" cy="8" r="4"/><path d="M12 12v9M8 21h8"/>'
};
const civg=n=>CI[n]?'<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+CI[n]+'</svg>':null;
let root;
function build(){root=document.createElement('div');root.id='mCatB';root.setAttribute('role','dialog');root.setAttribute('aria-label','Каталог товарів');document.body.appendChild(root);
 const cats=TREE.map((t,i)=>[t,i]).filter(([t,i])=>i>=6);const brands=TREE.map((t,i)=>[t,i]).filter(([t,i])=>i>=3&&i<=5);
 root.innerHTML='<div class="lv lv1"><div class="hd"><h2>Каталог</h2><button type="button" data-x aria-label="Закрити">'+ic('close')+'</button></div>'+
  '<button type="button" class="sr" data-s style="width:calc(100% - 24px)">'+ic('search',18)+'Пошук товарів і категорій</button>'+
  '<div class="qk"><a class="yel" href="#dept/0">'+ic('star',16)+'Новинки 7 днів</a><a href="#dept/1">'+ic('clock',16)+'Новинки 15 днів</a><a class="hot" href="#dept/2">'+ic('tag',16)+'Спецпропозиції</a><a href="#catalog/brands">'+ic('star',16)+'Бренди A–Z</a></div>'+
  '<h3>Категорії</h3><div class="gr">'+cats.map(([[n,subs],i],k)=>{const im=imgFor(subs,n);return '<button type="button" data-i="'+i+'"><span class="im" style="background:'+PAL[k%PAL.length]+'">'+(im?'<img decoding="async" src="'+im+'" alt="" loading="lazy">':(civg(n)||'<b>'+esc(n[0])+'</b>'))+'</span>'+'<span class="sp">'+esc(n)+(subs&&subs.length?'<small>'+subs.length+' '+rzd(subs.length)+'</small>':'')+'</span>'+ic('right',16)+'</button>'}).join('')+'</div>'+
  '<h3>Бренди</h3><div class="br">'+brands.map(([[n,subs],i])=>'<button type="button" data-i="'+i+'">'+ic(i===5?'heart':'globe',20)+'<span class="sp">'+esc(n)+'</span><small class="faint">'+(subs||[]).length+'</small>'+ic('right',16)+'</button>').join('')+'</div></div>'+
  '<div class="lv lv2" aria-hidden="true"></div>';
 root.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;
  if(t.hasAttribute('data-x')){closeCat();return}
  if(t.hasAttribute('data-back')){root.classList.remove('sub');root.querySelector('.lv2').setAttribute('aria-hidden','true');return}
  if(t.hasAttribute('data-s')){closeCat();setTimeout(()=>{const q=document.getElementById('q');q&&q.focus()},60);return}
  if(t.dataset.i!==undefined&&t.tagName==='BUTTON'){openSub(+t.dataset.i);return}
  if(t.tagName==='A'){closeCat()}});
}
function openSub(i){const [n,subs]=TREE[i];const lv=root.querySelector('.lv2');
 lv.innerHTML='<div class="hd"><button type="button" data-back aria-label="Назад">'+ic('left')+'</button><h2>'+esc(n)+'</h2><button type="button" data-x aria-label="Закрити">'+ic('close')+'</button></div>'+
  '<a class="all" href="#dept/'+i+'">Усі товари категорії '+ic('right',18)+'</a>'+
  '<div class="ls">'+(subs||[]).map(s=>{const rs=rowsFor(i,s);const im=rs.length&&window.storePic?window.storePic(rs[0]):imgFor([s],s);const c=rs.length||countFor(s);return '<a href="#dept/'+i+'/'+encodeURIComponent(s)+'"><span class="th">'+(im?'<img decoding="async" src="'+im+'" alt="" loading="lazy">':(civg(n)?civg(n).replace('width="30" height="30"','width="22" height="22"'):'<b>'+esc(s[0])+'</b>'))+'</span><span class="sp">'+esc(s)+(c?'<br><small>'+c+' '+tov(c)+'</small>':'')+'</span>'+ic('right',16)+'</a>'}).join('')+'</div>';
 lv.scrollTop=0;lv.setAttribute('aria-hidden','false');root.classList.add('sub')}
function openCat(){if(!root)build();root.classList.remove('sub');root.classList.add('on');document.body.classList.add('mCatOnB');root.querySelector('.lv1').scrollTop=0;
 document.querySelectorAll('#tabbarB [data-r]').forEach(a=>a.classList.toggle('on',a.dataset.r==='catalog'))}
function closeCat(){if(!root)return;root.classList.remove('on','sub');document.body.classList.remove('mCatOnB');dispatchEvent(new Event('resize'))}
window.openMCatB=openCat;window.closeMCatB=closeCat;
const tm0=toggleMega;toggleMega=on=>{if(phone()){if(on===false){closeCat();return}if(on===true||!root||!root.classList.contains('on'))openCat();else closeCat();return}return tm0(on)};
const burger0=window.burger;if(typeof burger0==='function')burger=(...a)=>phone()?openCat():burger0(...a);
addEventListener('hashchange',closeCat);
addEventListener('keydown',e=>{if(e.key==='Escape')closeCat()});
})();
