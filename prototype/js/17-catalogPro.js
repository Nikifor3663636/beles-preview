/* плитки брендів у «Іграшка Україна», «Світові бренди», «Наші бренди» — логотип замість фото товару */
const LOGO_ALIAS_B={"Технок":"TECHNOK TOYS","Doloni":"DOLONI TOYS","Бамсик":"BAMSIC","ВладиТойс":"Vladi Toys","Данко Тойс":"Danko Toys","Юніка":"UNIKA"};
const logoTB=n=>{/* спершу квадратні логотипи з полями (storeLogos), потім решта */const L=Object.assign({},window.storeLogos||{});Object.entries(window.BRAND_LOGOS_B||{}).forEach(([k,v])=>{if(!Object.keys(L).some(y=>y.toLowerCase()===k.toLowerCase()))L[k]=v});const nm=x=>String(x).toLowerCase().replace(/[^a-zа-яіїєґ0-9]/g,'');const want=[n,LOGO_ALIAS_B[n]].filter(Boolean).map(nm);const k=Object.keys(L).find(y=>want.includes(nm(y)));return k?L[k]:''};
const stTB=document.createElement('style');stTB.textContent='#catProB .subTB a{min-width:0}#catProB .subTB b.nm{overflow-wrap:anywhere}#catProB .subTB.brandsTB .im{background:#fff;border:1px solid #efece7;display:flex;align-items:center;justify-content:center;overflow:hidden}#catProB .subTB.brandsTB .im.lg img{width:88%;height:88%;object-fit:contain;mix-blend-mode:normal}@media(max-width:1023px){#catProB .subTB.brandsTB{display:grid;grid-auto-flow:column;grid-auto-columns:31%;grid-template-columns:none;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -12px 12px;padding:2px 12px 4px;scroll-padding-inline:12px}#catProB .subTB.brandsTB::-webkit-scrollbar{display:none}#catProB .subTB.brandsTB a{display:grid;gap:4px;padding:8px;border:1px solid var(--line);border-radius:14px;background:#fff;color:var(--ink);text-decoration:none;scroll-snap-align:start;min-width:0}#catProB .subTB.brandsTB a.on{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}#catProB .subTB.brandsTB .im{aspect-ratio:4/3;border-radius:10px}#catProB .subTB.brandsTB .im.txt b{font-size:14px}#catProB .subTB.brandsTB b.nm{font-size:12px;font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#catProB .subTB.brandsTB small{font-size:11px;color:var(--ink3);margin-top:-2px}#catProB:has(.subTB.brandsTB) .chipsB{display:none}}#catProB .subTB.brandsTB .im.txt b{font-size:18px;font-weight:800;color:#2b2b2b;text-align:center;padding:0 8px;line-height:1.15}';document.head.appendChild(stTB);
;(function catalogPro1412(){
/* Повноцінний каталог: категорії, бренди, сортування, активні фільтри, «Показати ще», мобільна шторка фільтрів */
const A=window.storeApiB;if(!A||typeof route!=='function')return;
const {list,indexed,demo,photo,dest,norm,esc,keys,tree,brands}=A;
const tovB=k=>{const d=k%10,h=k%100;return d===1&&h!==11?'товар':d>=2&&d<=4&&(h<12||h>14)?'товари':'товарів'};
const enc=encodeURIComponent,phone=()=>matchMedia('(max-width:760px)').matches;
const brandSet=new Set(brands),PAGE=48;
const hasP=id=>!!(window.BP_PRICE&&BP_PRICE[id])||demo.has(id);
const sold=r=>hasP(r[0]);
const soldCount=list.reduce((n,r)=>n+(sold(r)?1:0),0);
const plural=n=>{const a=n%10,b=n%100;return a===1&&b!==11?'товар':a>=2&&a<=4&&(b<10||b>=20)?'товари':'товарів'};
const fmt=n=>n.toLocaleString('uk-UA');
/* категорія «А»: реальні дані з beles.com.ua (js/17-catA-data.js) */
const A_SET=window.storeCatA||new Set();
const isA=r=>A_SET.has(r[0]);
/* склад товару: демо-товар — його avail; реальний — стабільно за ID (≈10% Київ, ≈15% під замовлення, решта в наявності) */
/* наявність залежить від складу обслуговування: у Львові, Хмельницькому й Мукачеві свої залишки; додатковий склад Київ спільний */
const WH_SALT={'Львів':0,'Хмельницький':0x9e37,'Мукачево':0x51ed,'Київ':0x2545};
const availOf=r=>{const d=demo.get(r[0]);if(d&&d.avail)return d.avail;const h=(Math.imul(r[0],2654435761)>>>0)%20;if(h<2)return 'kyiv';
 const h2=(Math.imul(r[0]^(WH_SALT[S.wh]||0),0x85ebca6b)>>>0)%(S.wh==='Львів'?6:4);return h2===0?'order':'in'};
window.availOfB=availOf;
const modeOn=()=>typeof isW==='function'&&isW()&&!(typeof kyivClient==='function'&&kyivClient());
const modeOk=r=>!modeOn()||availOf(r)===(S.mode||'in');
const MODE_NOTE={in:()=>['wh','Склад '+S.wh+' · в наявності','Відвантаження 1–2 робочі дні'],order:()=>['clock','Під замовлення','Строк поставки узгоджує менеджер'],kyiv:()=>['truck','Додатковий склад: Київ','Доставка протягом 1–2 тижнів. Ці товари буде оформлено окремим пов’язаним замовленням']};
const brandOf=r=>{for(const t of r[5])if(brandSet.has(t))return t;return demo.get(r[0])?.brand||''};
/* кількість товарів у кожній категорії — один прохід */
const groupCount=new Array(tree.length).fill(0);
list.forEach(r=>{if(sold(r))r[4].forEach(g=>{if(g<groupCount.length)groupCount[g]++})});

const css=document.createElement('style');css.id='catalogProCss';css.textContent=`
#catProB{padding-top:18px;padding-bottom:40px}
#catProB .crB{display:flex;flex-wrap:wrap;gap:6px;font-size:13px;color:var(--ink3);margin-bottom:10px}
#catProB .crB a{color:var(--ink2);text-decoration:none}#catProB .crB a:hover{color:var(--pink)}
#catProB .hdB{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:14px}
#catProB .hdB h1{margin:0;font-size:clamp(24px,3vw,34px);line-height:1.15}
#catProB .hdB .cnt{color:var(--ink3);font-size:15px}
#catProB .whNoteB{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 14px;border-radius:12px;background:var(--surface);font-size:14px;margin:-4px 0 14px}
#catProB .whNoteB.kyiv{background:var(--yellowL)}
#catProB .whNoteB .sp{flex:1}
#catProB .whNoteB>button{height:32px;padding:0 12px;border-radius:8px;font-size:13px;font-weight:600;color:var(--ink2);box-shadow:inset 0 0 0 1px var(--line);background:#fff}
#catProB .whNoteB>button.on{color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
#catProB .chipsB{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:2px 0 14px;margin-bottom:4px}
#catProB .chipsB::-webkit-scrollbar{display:none}
#catProB .chipsB a{flex:none;display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px;border-radius:18px;background:#fff;box-shadow:inset 0 0 0 1px var(--line);font-size:14px;font-weight:600;color:var(--ink);text-decoration:none;white-space:nowrap;transition:.15s}
#catProB .chipsB a small{font-weight:500;color:var(--ink3);font-size:12px}
#catProB .chipsB a:hover{box-shadow:inset 0 0 0 1px var(--pink);color:var(--pink)}
#catProB .chipsB a.on{background:var(--ink);color:#fff;box-shadow:none}#catProB .chipsB a.on small{color:#cfcdc7}
#catProB .subTB{display:none}
@media(min-width:1024px){#catProB .subTB{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin:0 0 16px}
#catProB .subTB a{display:grid;gap:8px;padding:10px;border:1px solid var(--line);border-radius:16px;background:#fff;color:var(--ink);text-decoration:none;transition:border-color .15s,box-shadow .15s,transform .15s}
#catProB .subTB a:hover{border-color:var(--pink);box-shadow:0 6px 16px rgba(229,48,111,.12);transform:translateY(-2px)}
#catProB .subTB a.on{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
#catProB .subTB .im{aspect-ratio:4/3;border-radius:12px;background:#f6f3ec;display:grid;place-items:center;overflow:hidden}
#catProB .subTB .im img{width:86%;height:86%;object-fit:contain;mix-blend-mode:multiply}
#catProB .subTB .im b{font-size:28px;color:var(--ink3)}
#catProB .subTB b.nm{font-size:14.5px;font-weight:700;line-height:1.25;padding:0 2px}
#catProB .subTB small{font-size:12px;color:var(--ink3);padding:0 2px;margin-top:-4px}}
#catProB .cpB{display:grid;grid-template-columns:272px minmax(0,1fr);gap:28px;align-items:start}
#catProB .cfB{position:sticky;top:96px;max-height:calc(100vh - 110px);overflow:auto;scrollbar-width:thin;background:#fff;border:1px solid var(--line);border-radius:16px;padding:6px 0}
#catProB .cfB .shH,#catProB .cfB .shF{display:none}
#catProB .fsB{padding:14px 18px;border-bottom:1px solid var(--line)}#catProB .fsB:last-of-type{border-bottom:0}
#catProB .fsB h4{margin:0 0 10px;font-size:13px;letter-spacing:.05em;text-transform:uppercase;color:var(--ink);font-weight:800}
#catProB .catL{display:grid;gap:1px;margin:0 -8px}
#catProB .catL a{display:flex;justify-content:space-between;gap:8px;padding:7px 8px;border-radius:8px;font-size:14px;line-height:18px;color:var(--ink2);text-decoration:none}
#catProB .catL a small{color:var(--ink3);font-size:12px;flex:none}
#catProB .catL a:hover{background:var(--softB,#f7f6f3);color:var(--ink)}
#catProB .catL a.on{color:var(--pink);font-weight:700;background:var(--pinkL)}
#catProB .catL .subL{display:grid;gap:1px;margin:2px 0 6px 12px;padding-left:8px;border-left:2px solid var(--pinkL)}
#catProB .catL .subL a{font-size:13px;padding:5px 8px}
#catProB .bq{width:100%;height:38px;border:1px solid var(--line);border-radius:10px;padding:0 12px;font:inherit;font-size:14px;margin-bottom:8px;background:#fff}
#catProB .bq:focus{outline:0;border-color:var(--pink)}
#catProB .chk{display:flex;align-items:center;gap:10px;padding:6px 0;font-size:14px;cursor:pointer;color:var(--ink2)}
#catProB .chk input{width:18px;height:18px;accent-color:var(--pink);flex:none;margin:0}
#catProB .chk span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#catProB .chk small{color:var(--ink3);font-size:12px}
#catProB .chk.zero{opacity:.45}
#catProB .moreBr{color:var(--pink);font-weight:600;font-size:14px;padding:6px 0}
#catProB .rst{width:calc(100% - 36px);margin:12px 18px 8px;height:40px;border-radius:10px;box-shadow:inset 0 0 0 1px var(--line);font-weight:600;font-size:14px;color:var(--ink2)}
#catProB .rst:hover{box-shadow:inset 0 0 0 1px var(--pink);color:var(--pink)}
#catProB .ctB{display:flex;gap:10px;align-items:center;margin-bottom:12px}
#catProB .ctB .sq{flex:1;position:relative;min-width:0}
#catProB .ctB .sq svg{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--ink3)}
#catProB .ctB input{width:100%;height:44px;border:1px solid var(--line);border-radius:12px;padding:0 14px 0 40px;font:inherit;font-size:15px;background:#fff}
#catProB .ctB input:focus{outline:0;border-color:var(--pink)}
#catProB .ctB select{height:44px;border:1px solid var(--line);border-radius:12px;padding:0 36px 0 14px;font:inherit;font-size:14px;font-weight:600;background:#fff;cursor:pointer;max-width:220px}
#catProB .ctB .fb{display:none;height:44px;padding:0 14px;border-radius:12px;background:var(--ink);color:#fff;font-weight:700;font-size:14px;align-items:center;gap:8px;flex:none}
#catProB .ctB .fb i{font-style:normal;background:var(--pink);border-radius:9px;min-width:18px;height:18px;line-height:18px;font-size:11px;text-align:center;padding:0 5px}
#catProB .actB{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}#catProB .actB:empty{display:none}
#catProB .actB button{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 10px;border-radius:15px;background:var(--pinkL);color:var(--pinkD);font-size:13px;font-weight:600}
#catProB .actB button b{font-size:15px;line-height:1}
#catProB .actB .clrA{background:none;color:var(--ink3);text-decoration:underline}
#catProB .storeGrid{margin-top:0;grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}
#catProB .extItem{position:relative;transition:transform .18s,box-shadow .18s,border-color .18s;text-decoration:none;color:inherit}
#catProB .extItem:hover{transform:translateY(-2px);box-shadow:0 10px 24px -14px rgba(29,29,27,.3)}
#catProB .extItem span.im,#catProB .extItem span.br{margin:0;padding:0;background:none;text-align:left;border-radius:0;font-size:inherit;color:inherit}
#catProB .extItem span.im{display:grid;border-radius:10px!important;place-items:center;aspect-ratio:1.15;background:#fff;border-radius:10px;overflow:hidden}
#catProB .extItem .im img{width:100%;height:100%;object-fit:contain;aspect-ratio:auto}
#catProB .extItem span.br{font-size:11px;letter-spacing:.04em;text-transform:uppercase;font-weight:700;color:var(--ink3);margin-top:2px}
#catProB .extItem b{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-weight:600;font-size:14px;line-height:19px}
#catProB .extItem span.go{margin-top:auto;text-align:center;background:var(--pinkL);color:var(--pinkD);font-weight:700;font-size:13px;padding:10px 4px;border-radius:10px}
#catProB .extItem:hover .go{background:var(--pink);color:#fff}
#catProB .moreB{display:grid;justify-items:center;gap:10px;margin-top:24px}
#catProB .moreB .bar{width:220px;height:4px;border-radius:2px;background:var(--line);overflow:hidden}
#catProB .moreB .bar i{display:block;height:100%;background:var(--pink)}
#catProB .moreB small{color:var(--ink3);font-size:13px}
#catProB .moreB button{height:46px;padding:0 28px;border-radius:12px;background:var(--yellow);font-weight:700;font-size:15px}
#catProB .moreB button:hover{background:var(--yellowD)}
#catProB .emptyB{grid-column:1/-1;text-align:center;padding:48px 16px;border:1px dashed var(--lineS);border-radius:16px;color:var(--ink2)}
#catProB .emptyB b{display:block;font-size:18px;color:var(--ink);margin-bottom:6px}
#catProB .emptyB button{margin-top:14px;height:40px;padding:0 18px;border-radius:10px;background:var(--yellow);font-weight:700}
@media(max-width:1023px){#catProB .cpB{grid-template-columns:232px minmax(0,1fr);gap:18px}}
@media(max-width:1023px){
 #catProB{padding-top:10px}
 #catProB .crB{display:none}
 #catProB .hdB{margin-bottom:10px}
 #catProB .chipsB{margin:0 -12px;padding:2px 12px 12px}
 #catProB .cpB{display:block}
 #catProB .ctB{position:sticky;top:var(--hdrStuckB,0px);z-index:30;background:#fff;margin:0 -12px 10px;padding:8px 12px;box-shadow:0 1px 0 var(--line)}
 #catProB .ctB .fb{display:inline-flex;flex:1;justify-content:center}
 #catProB .ctB select{flex:1;max-width:none;min-width:0;padding:0 24px 0 10px;font-size:13px;text-overflow:ellipsis}
 #catProB .ctB .sq{display:none}
 #catProB .cfB{position:fixed;inset:auto 0 0 0;top:auto;z-index:300;max-height:86vh;border-radius:20px 20px 0 0;border:0;padding:0;transform:translateY(105%);visibility:hidden;transition:transform .25s ease,visibility .25s;box-shadow:0 -10px 40px rgba(0,0,0,.2);display:flex;flex-direction:column;overflow:hidden}
 #catProB .cfB .shH{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid var(--line);font-weight:800;font-size:17px;flex:none}
 #catProB .cfB .shH button{width:36px;height:36px;border-radius:50%;background:var(--surface);font-size:20px;line-height:1}
 #catProB .cfB .shB{overflow:auto;flex:1;overscroll-behavior:contain}
 #catProB .cfB .sqM{padding:14px 18px 0}
 #catProB .cfB .shF{display:flex;gap:8px;padding:12px 18px calc(12px + env(safe-area-inset-bottom));border-top:1px solid var(--line);flex:none;background:#fff}
 #catProB .cfB .shF button{flex:1;height:48px;border-radius:12px;font-weight:700;font-size:15px}
 #catProB .cfB .shF .ok{background:var(--pink);color:#fff;flex:2}
 #catProB .cfB .shF .rs{box-shadow:inset 0 0 0 1px var(--line)}
 #catProB .cfB .rst{display:none}
 body.catSheetB #catProB .cfB{transform:none;visibility:visible}
 body.catSheetB::after{content:"";position:fixed;inset:0;background:rgba(29,29,27,.45);z-index:299}
 body.catSheetB{overflow:hidden}
 #catProB .storeGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
 #catProB .extItem{padding:8px;gap:6px}
 #catProB .extItem b{font-size:13px;line-height:17px}
}
@media(min-width:761px){#catProB .cfB .sqM{display:none}}
/* популярні категорії на мобільному: список рядків як у «Новинах» (фото ліворуч, назва праворуч) */
@media(max-width:760px){
 html body #app .photoCategories{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:8px!important;overflow:visible!important;margin:0!important;padding:0!important}
 html body #app .photoCategories .tile,html body #app .photoCategories .tile:nth-child(n){width:auto!important;display:grid!important;grid-template-columns:64px minmax(0,1fr);align-items:center;justify-items:start!important;gap:12px!important;padding:8px!important;border-radius:14px!important;background:#fff!important;border:0!important;box-shadow:inset 0 0 0 1px #e5e5e1!important;min-height:0!important;text-align:left}
 html body #app .photoCategories .tile>img{width:64px!important;height:64px!important;aspect-ratio:1;border-radius:10px!important;border:0!important;background:#fff!important;padding:0!important;object-fit:contain;margin:0!important}
 html body #app .photoCategories .tile b{font-size:15px!important;line-height:20px!important;font-weight:700!important;min-height:0;display:block;padding:0;text-align:left!important;overflow-wrap:normal}
}`;
document.head.appendChild(css);

let st={ctx:'',brands:new Set(),sort:'rec',priced:false,catA:false,q:'',shown:PAGE,bq:'',allBr:false};
const prev=route;
route=keep=>{
 let [key,a='',v='']=location.hash.slice(1).split('/').map(t=>{try{return decodeURIComponent(t)}catch{return t}});
 let group,sub='';
 if(key==='dept'){group=+a;if(!(group>=0&&group<tree.length))group=undefined;sub=v}
 else if(key==='catalog'&&(a==='all'||keys[a]!==undefined)){group=a==='all'?undefined:keys[a];sub=v}
 else if(key==='brand'||key==='search'||key==='inventory'){}
 else if(key==='promo'&&window.BELES_PROMO&&BELES_PROMO[a]){}
 else return prev(keep);
 if(typeof clearInterval==='function'&&typeof slideT!=='undefined')clearInterval(slideT);
 try{closeModal();closeDrawer();toggleMega(false)}catch(e){}
 document.body.classList.remove('catSheetB');
 const ctx=location.hash;
 if(st.ctx!==ctx){
  st={ctx,brands:new Set(),sort:st.sort,priced:false,catA:st.catA,q:'',shown:PAGE,bq:'',allBr:false};
  if(key==='brand'){const b=brands.find(x=>norm(x)===norm(a));if(b)st.brands.add(b);else st.q=a}
  if(key==='search')st.q=a;
 }
 if(st.mode!==S.mode+S.wh){st.mode=S.mode+S.wh;st.shown=PAGE}
 render(key,a,group,sub);
 if(!keep)scrollTo(0,0);
};

function render(key,a,group,sub){
 const host=document.getElementById('app');
 const gName=group!==undefined?tree[group][0]:'';
 const promo=key==='promo'?BELES_PROMO[a]:null,promoSet=promo?new Set(promo.ids.map(String)):null;
 const title=promo?promo.name:key==='search'?'Пошук: «'+st.q+'»':key==='brand'&&st.brands.size?[...st.brands][0]:sub||gName||'Усі товари';
 const subs=group!==undefined?tree[group][1]:[];
 /* підрахунок підкатегорій у межах категорії */
 let subCount={};if(subs.length){const ss=new Set(subs);list.forEach(r=>{if(sold(r)&&r[4].includes(group))r[5].forEach(t=>{if(ss.has(t))subCount[t]=(subCount[t]||0)+1})})}
 const crumbs='<nav class="crB" aria-label="Навігація"><a href="#home">Головна</a>›<a href="#catalog/all">Каталог</a>'+(gName?'›<a href="#dept/'+group+'">'+esc(gName)+'</a>':'')+(sub?'›<span>'+esc(sub)+'</span>':'')+'</nav>';
 const chips=subs.length
  ?'<a href="#dept/'+group+'" class="'+(!sub?'on':'')+'">Усі <small>'+fmt(groupCount[group])+'</small></a>'+subs.filter(s=>subCount[s]).map(s=>'<a href="#dept/'+group+'/'+enc(s)+'" class="'+(s===sub?'on':'')+'">'+esc(s)+' <small>'+fmt(subCount[s])+'</small></a>').join('')
  :tree.map(([n],i)=>groupCount[i]?'<a href="#dept/'+i+'" class="'+(i===group?'on':'')+'">'+esc(n)+' <small>'+fmt(groupCount[i])+'</small></a>':'').join('');
 const catList=tree.map(([n,ss],i)=>{if(!groupCount[i])return '';const on=i===group;
  return '<a href="#dept/'+i+'" data-g="'+i+'" class="'+(on?'on':'')+(ss.length?' hasSubB':'')+'"><span>'+esc(n)+'</span><small>'+fmt(groupCount[i])+'</small></a>'}).join('');
 const subTiles=(subs.length?(()=>{const first={};list.forEach(r=>{if(sold(r)&&r[4].includes(group))r[5].forEach(t=>{if(!first[t])first[t]=r})});
    const brandG=/^(Іграшка Україна|Світові бренди|Наші бренди)$/.test(gName);return '<div class="subTB'+(brandG?' brandsTB':'')+'">'+subs.filter(x=>subCount[x]).map(x=>{const lg=brandG&&logoTB(x);const im=!brandG&&first[x]&&photo(first[x]);return '<a href="#dept/'+group+'/'+enc(x)+'" class="'+(x===sub?'on':'')+'"><span class="im'+(brandG?(lg?' lg':' txt'):'')+'">'+(lg?'<img src="'+esc(lg)+'" alt="'+esc(x)+'" loading="lazy" decoding="async">':brandG?'<b>'+esc(x)+'</b>':im?'<img src="'+esc(im)+'" alt="" loading="lazy" decoding="async">':'<b>'+esc(x[0])+'</b>')+'</span><b class="nm">'+esc(/^СПЕЦПРОПОЗИЦІЯ\s+-?\d+%$/.test(x)?'Знижка '+x.replace(/^СПЕЦПРОПОЗИЦІЯ\s+/,''):x)+'</b><small>'+fmt(subCount[x])+' '+tovB(subCount[x])+'</small></a>'}).join('')+'</div>'})():'');
 host.innerHTML='<div class="wrap" id="catProB">'+crumbs
  +'<div class="hdB"><h1>'+esc(title)+'</h1><span class="cnt" id="resultCount"></span></div>'
  +(modeOn()?(()=>{const [i,t,d]=(MODE_NOTE[S.mode]||MODE_NOTE.in)();return '<div class="whNoteB '+esc(S.mode)+'">'+ic(i,18)+'<span><b>'+esc(t)+'.</b> <span class="muted">'+esc(d)+'</span></span><span class="sp"></span>'+(typeof whPick==='function'?whPick():'')+[['in','В наявності'],['order','Під замовлення'],['kyiv','Київ']].map(([k,l])=>'<button type="button" class="'+(S.mode===k?'on':'')+'" onclick="setMode(\''+k+'\')">'+esc(l)+'</button>').join('')+'</div>'})():'')
  +(chips?'<div class="chipsB">'+chips+'</div>':'')

  +'<div class="cpB"><aside class="cfB" aria-label="Фільтри"><div class="shH">Фільтри<button type="button" data-act="close" aria-label="Закрити">×</button></div><div class="shB">'
   +'<div class="sqM"><input class="bq" data-act="q" type="search" placeholder="Назва або ID товару" value="'+esc(st.q)+'"></div>'
   +'<div class="fsB"><h4>Категорії</h4><div class="catL"><a href="#catalog/all" class="'+(group===undefined&&key!=='brand'&&key!=='search'&&key!=='promo'?'on':'')+'"><span>Усі товари</span><small>'+fmt(soldCount)+'</small></a>'+catList+'</div></div>'
   +'<div class="fsB"><h4>Бренди</h4><input class="bq" data-act="bq" type="search" placeholder="Пошук бренду" value="'+esc(st.bq)+'"><div id="brListB"></div></div>'
   +'<div class="fsB"><h4>Категорія «А»</h4><label class="chk"><input type="checkbox" data-act="catA" '+(st.catA?'checked':'')+'><span>Лише товари категорії «А»</span><small id="catACntB"></small></label></div>'
   +'<button type="button" class="rst" data-act="reset">Скинути фільтри</button></div>'
   +'<div class="shF"><button type="button" class="rs" data-act="reset">Скинути</button><button type="button" class="ok" data-act="close" id="sheetOkB">Показати</button></div></aside>'
  +'<section class="cmB">'+subTiles+'<div class="ctB"><button type="button" class="fb" data-act="open">'+ic('filter',18)+'Фільтри<i id="fCntB" hidden></i></button><label class="sq">'+ic('search',18)+'<input data-act="q" type="search" placeholder="Пошук у каталозі: назва або ID" value="'+esc(st.q)+'" aria-label="Пошук у каталозі"></label>'
   +'<select data-act="sort" aria-label="Сортування">'+[['rec','Рекомендовані'],['new','Спершу нові'],['az','Назва А → Я'],['za','Назва Я → А']].map(([k,l])=>'<option value="'+k+'"'+(st.sort===k?' selected':'')+'>'+l+'</option>').join('')+'</select></div>'
   +'<div class="actB" id="actB"></div><div class="storeGrid" id="gridB"></div><div class="moreB" id="moreB"></div></section></div></div>';
 const root=host.querySelector('#catProB');
 if(!matchMedia('(max-width:1023px)').matches){const fly=document.getElementById('catFlyB')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'catFlyB'}));fly.hidden=true;let hideT=0,curG=-1;
  const close=()=>{fly.hidden=true;curG=-1;root.querySelectorAll('.catL a.flyOn').forEach(x=>x.classList.remove('flyOn'))};
  const counts=g=>{const c={};list.forEach(r=>{if(sold(r)&&r[4].includes(g))r[5].forEach(t=>{c[t]=(c[t]||0)+1})});return c};
  root.querySelectorAll('.catL a[data-g]').forEach(a=>{
   a.addEventListener('mouseenter',()=>{clearTimeout(hideT);const g=+a.dataset.g;const ss=(tree[g]||[])[1]||[];if(!ss.length){close();return}
    if(g!==curG){const c=counts(g);const items=ss.filter(x=>c[x]);if(!items.length){close();return}
     fly.innerHTML='<a class="flyAll" href="#dept/'+g+'">Усі товари <small>'+fmt(groupCount[g])+'</small></a>'+items.map(x=>'<a href="#dept/'+g+'/'+enc(x)+'"'+(g===group&&x===sub?' class="on"':'')+'>'+esc(x)+' <small>'+fmt(c[x])+'</small></a>').join('');curG=g}
    root.querySelectorAll('.catL a.flyOn').forEach(x=>x.classList.remove('flyOn'));a.classList.add('flyOn');
    const b=a.getBoundingClientRect();fly.hidden=false;fly.style.left=Math.round(b.right+4)+'px';const h=fly.offsetHeight;fly.style.top=Math.round(Math.max(8,Math.min(b.top-8,innerHeight-h-8)))+'px'});
   a.addEventListener('mouseleave',()=>{hideT=setTimeout(close,180)})});
  fly.onmouseenter=()=>clearTimeout(hideT);fly.onmouseleave=()=>{hideT=setTimeout(close,180)};fly.onclick=e=>{if(e.target.closest('a'))close()};
  root.querySelector('.cfB')?.addEventListener('scroll',close,{passive:true});window.__catFlyCloseB=close;if(!window.__catFlyRegB){window.__catFlyRegB=1;const c=()=>window.__catFlyCloseB&&__catFlyCloseB();addEventListener('hashchange',c);addEventListener('scroll',c,{passive:true})}}
 /* панель категорій прокручується до вибраного розділу, щоб розкриті підкатегорії було видно */
 if(group!==undefined)requestAnimationFrame(()=>{const cf=root.querySelector('.cfB'),el=root.querySelector('.catL > a[href="#dept/'+group+'"]');if(!cf||!el)return;const shB=cf.querySelector('.shB');const box=getComputedStyle(cf).overflowY==='auto'?cf:shB;if(!box)return;box.scrollTop+=el.getBoundingClientRect().top-box.getBoundingClientRect().top-56});
 const base=[];for(let i=0;i<list.length;i++){const r=list[i];if(!sold(r))continue;if(promoSet&&!promoSet.has(String(r[0])))continue;if(group!==undefined&&!r[4].includes(group))continue;if(sub&&!r[5].includes(sub))continue;base.push(i)}
 let qT=0;
 const paint=()=>{
  const f=norm(st.q);
  const pre=base.filter(i=>modeOk(list[i])&&(!f||indexed[i].includes(f))&&(!st.priced||hasP(list[i][0])));
  /* лічильник «А» без урахування самого фільтра «А» */
  root.querySelector('#catACntB').textContent=fmt(pre.filter(i=>isA(list[i])).length);
  if(st.catA)for(let j=pre.length-1;j>=0;j--)if(!isA(list[pre[j]]))pre.splice(j,1);
  /* лічильники брендів без урахування самого фільтра брендів */
  const bc=new Map();pre.forEach(i=>{const b=brandOf(list[i]);if(b)bc.set(b,(bc.get(b)||0)+1)});
  let out=st.brands.size?pre.filter(i=>{const r=list[i];return [...st.brands].some(b=>r[5].includes(b)||norm(demo.get(r[0])?.brand)===norm(b))}):pre;
  if(st.sort!=='rec'){out=out.slice();const L=i=>list[i];
   if(st.sort==='new')out.sort((x,y)=>L(y)[0]-L(x)[0]);
   else if(st.sort==='priced')out.sort((x,y)=>(hasP(L(y)[0])?1:0)-(hasP(L(x)[0])?1:0));
   else{const c=new Intl.Collator('uk');out.sort((x,y)=>c.compare(L(x)[1],L(y)[1])*(st.sort==='za'?-1:1))}}
  root.querySelector('#resultCount').textContent=fmt(out.length)+' '+plural(out.length);
  root.querySelector('#sheetOkB').textContent='Показати '+fmt(out.length)+' '+plural(out.length);
  /* бренди */
  const bq=norm(st.bq);let bl=[...new Set([...bc.keys(),...st.brands])].filter(b=>!bq||norm(b).includes(bq)).sort((x,y)=>(st.brands.has(y)-st.brands.has(x))||(bc.get(y)||0)-(bc.get(x)||0)||x.localeCompare(y,'uk'));
  const lim=st.allBr||bq?bl.length:8;
  root.querySelector('#brListB').innerHTML=(bl.length?bl.slice(0,lim).map(b=>'<label class="chk'+(bc.get(b)?'':' zero')+'"><input type="checkbox" data-act="brand" value="'+esc(b)+'"'+(st.brands.has(b)?' checked':'')+'><span>'+esc(b)+'</span><small>'+fmt(bc.get(b)||0)+'</small></label>').join(''):'<div class="chk zero">Брендів не знайдено</div>')
   +(bl.length>lim?'<button type="button" class="moreBr" data-act="allbr">Показати всі ('+bl.length+')</button>':'');
  /* активні фільтри */
  const act=[...st.brands].map(b=>'<button type="button" data-act="unbrand" data-v="'+esc(b)+'">'+esc(b)+' <b>×</b></button>');
  if(st.q)act.push('<button type="button" data-act="unq">«'+esc(st.q)+'» <b>×</b></button>');
  if(st.catA)act.push('<button type="button" data-act="uncatA">Категорія «А» <b>×</b></button>');
  if(st.priced)act.push('<button type="button" data-act="unpriced">З цінами <b>×</b></button>');
  if(act.length>1)act.push('<button type="button" class="clrA" data-act="reset">Скинути все</button>');
  root.querySelector('#actB').innerHTML=act.join('');
  const n=st.brands.size+(st.catA?1:0)+(st.priced?1:0)+(st.q?1:0),fc=root.querySelector('#fCntB');fc.hidden=!n;fc.textContent=n;
  /* товари */
  const shown=Math.min(st.shown,out.length);
  root.querySelector('#gridB').innerHTML=shown?out.slice(0,shown).map(i=>{const r=list[i];const p=demo.get(r[0])||(window.ensurePB&&ensurePB(r));if(p&&typeof card==='function')return card(p);const b=brandOf(r);
   return '<a class="extItem" href="'+esc(dest(r))+'" target="_blank" rel="noopener"><span class="im"><img loading="lazy" decoding="async" src="'+esc(photo(r))+'" alt="'+esc(r[1])+'"></span>'+(b?'<span class="br">'+esc(b)+'</span>':'')+'<b>'+esc(r[1])+'</b><small>ID '+r[0]+'</small><span class="go">Ціна на BELES ↗</span></a>'}).join('')
   :'<div class="emptyB"><b>Нічого не знайдено</b>Спробуйте змінити запит або скинути фільтри.<br><button type="button" data-act="reset">Скинути фільтри</button></div>';
  root.querySelector('#moreB').innerHTML=out.length>shown?'<div class="bar"><i style="width:'+Math.round(shown/out.length*100)+'%"></i></div><small>Показано '+fmt(shown)+' з '+fmt(out.length)+'</small><button type="button" data-act="more">Показати ще '+Math.min(PAGE,out.length-shown)+'</button>':(out.length>PAGE?'<small>Показано всі '+fmt(out.length)+' '+plural(out.length)+'</small>':'');
 };
 const reset=()=>{st.brands.clear();st.priced=false;st.catA=false;root.querySelector('input[data-act=catA]').checked=false;st.q='';st.bq='';st.shown=PAGE;root.querySelectorAll('input[data-act=q]').forEach(x=>x.value='');root.querySelector('input[data-act=bq]').value='';paint()};
 root.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;const k=t.dataset.act;
  if(k==='more'){st.shown+=PAGE;paint()}
  else if(k==='allbr'){st.allBr=true;paint()}
  else if(k==='unbrand'){st.brands.delete(t.dataset.v);st.shown=PAGE;paint()}
  else if(k==='unq'){st.q='';root.querySelectorAll('input[data-act=q]').forEach(x=>x.value='');st.shown=PAGE;paint()}
  else if(k==='uncatA'){st.catA=false;root.querySelector('input[data-act=catA]').checked=false;st.shown=PAGE;paint()}
  else if(k==='unpriced'){st.priced=false;st.shown=PAGE;paint()}
  else if(k==='reset')reset();
  else if(k==='open')document.body.classList.add('catSheetB');
  else if(k==='close')document.body.classList.remove('catSheetB');
 });
 root.addEventListener('change',e=>{const t=e.target,k=t.dataset.act;
  if(k==='brand'){t.checked?st.brands.add(t.value):st.brands.delete(t.value);st.shown=PAGE;paint()}
  else if(k==='priced'){st.priced=t.checked;st.shown=PAGE;paint()}
  else if(k==='catA'){st.catA=t.checked;st.shown=PAGE;paint()}
  else if(k==='sort'){st.sort=t.value;st.shown=PAGE;paint()}
 });
 root.addEventListener('input',e=>{const t=e.target,k=t.dataset.act;
  if(k==='q'){st.q=t.value.trim();root.querySelectorAll('input[data-act=q]').forEach(x=>{if(x!==t)x.value=t.value});clearTimeout(qT);qT=setTimeout(()=>{st.shown=PAGE;paint()},120)}
  else if(k==='bq'){st.bq=t.value;paint()}
 });
 /* тап поза шторкою закриває її */
 paint();
}
document.addEventListener('click',e=>{if(document.body.classList.contains('catSheetB')&&!e.target.closest('.cfB,[data-act=open]'))document.body.classList.remove('catSheetB')});
addEventListener('hashchange',()=>document.body.classList.remove('catSheetB'));
if(/^#(dept|catalog|brand|search|inventory)\//.test(location.hash))route(true);
})();

/* мобільний каталог: панель «Фільтри / Сортування» прилипає під шапкою, а не ховається під неї */
;(function(){
 const set=()=>{const h=document.getElementById('hdr');if(!h)return;const cs=getComputedStyle(h);const top=cs.position==='sticky'?(parseFloat(cs.top)||0):0;
  document.documentElement.style.setProperty('--hdrStuckB',Math.max(0,Math.round(h.offsetHeight+top))+'px')};
 let q=0;const later=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;set()})};
 addEventListener('resize',later);addEventListener('hashchange',()=>setTimeout(set,50));
 document.readyState==='loading'?addEventListener('DOMContentLoaded',set):set();
 new MutationObserver(later).observe(document.getElementById('hdr')||document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
})();
