/* Повна версія: реальні товари, ціни, картки, банери та сторінки з beles.com.ua
   Дані: js/data/beles-prices.js (BP_PRICE), js/data/beles-info.js (BELES_INFO, BELES_BANNERS), data/d/NN.json (деталі товарів) */
;(function fullSiteB(){
const A=window.storeApiB;if(!A||typeof P==='undefined')return;
const {list,demo,photo,norm,esc,keys,tree,brands}=A;
const PR=window.BP_PRICE||{},INFO=window.BELES_INFO||{},BAN=window.BELES_BANNERS||[];
const BASE=100000,SHARDS=128;
const rowIx=new Map(list.map((r,i)=>[r[0],i]));
const phone=()=>matchMedia('(max-width:760px)').matches;

/* категорії дерева магазину як приховані ключі CATS (не з'являються в меню) */
const KEY_OF={};Object.entries(keys).forEach(([k,g])=>{if(CATS[k]&&KEY_OF[g]===undefined)KEY_OF[g]=k});
tree.forEach(([n],g)=>{if(KEY_OF[g]!==undefined)return;const k='g'+g;Object.defineProperty(CATS,k,{value:[n,'box',n],enumerable:false,configurable:true,writable:true});keys[k]=g;KEY_OF[g]=k});
/* найвужча категорія товару (а не добірка «Наші бренди» / «Іграшка Україна») */
const gCnt=new Array(tree.length).fill(0);list.forEach(r=>r[4].forEach(g=>{if(g<gCnt.length)gCnt[g]++}));
const COLL=/бренд|Іграшка Україна|СПЕЦ|Нові товари|Новинк/i;
const catKey=r=>{let best=-1;for(const g of r[4]){if(g>2&&KEY_OF[g]!==undefined&&!COLL.test(tree[g][0])&&(best<0||gCnt[g]<gCnt[best]))best=g}return best>=0?KEY_OF[best]:KEY_OF[r[4][0]]||'konstr'};

/* реальні товари лежать у P під номерами 100000+; пошук і перебір P мають пропускати порожні місця */
[['find',(f,t)=>{for(const k in P){const i=+k;if(i===i&&P[i]&&f.call(t,P[i],i,P))return P[i]}}],['findIndex',(f,t)=>{for(const k in P){const i=+k;if(i===i&&P[i]&&f.call(t,P[i],i,P))return i}return -1}]].forEach(([n,fn])=>Object.defineProperty(P,n,{value:fn,configurable:true,writable:true}));
Object.defineProperty(P,Symbol.iterator,{value:function*(){for(const k in P){const i=+k;if(i===i&&P[i])yield P[i]}},configurable:true,writable:true});
const hasPrice=id=>!!PR[id]||demo.has(id);
window.hasPriceB=hasPrice;
/* реальний товар → об'єкт P зі сталим id (кошик і обране переживають перезавантаження) */
function ensureP(r){if(typeof r==='number'){const i=rowIx.get(r);if(i===undefined)return null;r=list[i]}
 const d=demo.get(r[0]);if(d)return d;const x=PR[r[0]];if(!x)return null;
 const id=BASE+rowIx.get(r[0]);if(P[id])return P[id];
 const [price,old,pack,fl,pct,bc]=x;const [brand,country]=(bc||'').split(' / ');
 const ck=catKey(r),subs=tree[keys[ck]]?.[1]||[];const p={id,cat:ck,sub:r[5].find(t=>subs.includes(t))||r[5].find(t=>!brands.includes(t))||CATS[ck][0],name:r[1],price,sale:old||0,salePct:pct||0,img:photo(r),art:'ID '+r[0],brand:brand||'Без ТМ',country:country||'—',age:'3+',
  pack:pack||1,box:false,stock:9999,top:!!(fl&2),isNew:!!(fl&1),vip:false,bonus:r[0]%4===1,catA:!!(window.storeCatA&&storeCatA.has(r[0])),siteUrl:'https://beles.com.ua/ua/'+r[0]+'/',real:r[0]};
 /* наявність рахується щоразу: змінюється разом зі складом обслуговування */
 Object.defineProperty(p,'avail',{get:()=>window.availOfB?availOfB(r):'in',set(){},enumerable:true,configurable:true});
 P[id]=p;return p}
window.ensurePB=ensureP;

/* відновлення кошика / обраного / переглянутих після перезавантаження */
(function hydrate(){const snap=window.__lsB||{};const ids=new Set();
 for(const [k,v] of Object.entries(snap)){for(const m of String(v).matchAll(/\b(1\d{5})\b/g))ids.add(+m[1])}
 ids.forEach(id=>{const r=list[id-BASE];if(r)ensureP(r)});if(!ids.size)return;
 /* ранній код уже міг переписати кошик без реальних товарів — повертаємо збережений стан */
 try{for(const [k,v] of Object.entries(snap))if(/^beles\.ui\.v3\./.test(k))localStorage.setItem(k,v)}catch(e){}
 if(typeof basketLoad==='function'){try{basketLoad(S.role);header()}catch(e){}}})();

/* знижка на картці: реальний відсоток замість «−20%» */
const card0=card;card=p=>{let h=card0(p);if(p.real){h=h.replace('<span class="badge b-sale">−20%</span>',p.salePct?'<span class="badge b-sale">−'+p.salePct+'%</span>':'<span class="badge b-sale">Акція</span>').replace(/Арт\. ID (\d+)/,'ID $1').replace(/<div class="fn">[^<]*<\/div>/,'<div class="fn">'+esc(isW()?p.sub:p.brand+' · '+p.country)+'</div>')}return h};

/* ---------- деталі товару (фото, характеристики, опис, схожі) ---------- */
const shardCache={};
function details(sid){const n=sid%SHARDS;if(!shardCache[n])shardCache[n]=fetch('data/d/'+n+'.json?v='+(window.BELES_DATA_V||'202612151700')).then(r=>r.ok?r.json():{}).catch(()=>({}));return shardCache[n].then(s=>s[sid]||null)}
const IMG=s=>'https://beles.com.ua/image/cache/import_files/'+s.replace(/\.(\w+)$/,'-800x800.$1');
const pdp0=pdp;pdp=id=>{pdp0(id);const p=P[id];if(!p||!p.real&&!p.siteUrl)return;
 const sid=p.real||Number(p.siteUrl?.match(/ua\/(\d+)/)?.[1]);if(!sid)return;
 details(sid).then(d=>{if(!d||location.hash!=='#product/'+id)return;const app=document.getElementById('app');
  if(d.s){p.art=d.s;const c=app.querySelector('.pinfo .cap');if(c)c.textContent='Арт. '+d.s+' · '+(d.b||p.brand)+' · '+(attr(d,2)||p.country)}
  if(d.b)p.brand=d.b;{const mu=app.querySelector('.pinfo .muted');if(mu)mu.textContent=p.sub||''}const cn=attr(d,2);if(cn)p.country=cn;
  /* галерея */
  if(d.im&&d.im.length){const imgs=d.im.map(IMG);const main=app.querySelector('.gal .main img'),th=app.querySelector('.gal .th');
   if(main){main.src=imgs[0];main.loading='eager'}
   if(th){th.innerHTML=imgs.map((s,i)=>'<img decoding="async" loading="lazy" src="'+s+'" class="'+(i?'':'on')+'" data-i="'+i+'" alt="">').join('');
    th.onclick=e=>{const t=e.target.closest('img[data-i]');if(!t)return;th.querySelectorAll('img').forEach(x=>x.classList.toggle('on',x===t));if(main)main.src=t.src}}}
  /* характеристики */
  const spec=app.querySelector('.pdp2 .spec');if(spec){const rows=[['Артикул',d.s||'—'],['Бренд',d.b||p.brand],...(d.a||[]).map(a=>[a[1],a[2]]),...(d.c&&d.c.length?[['Розділ',d.c.join(' › ')]]:[]),...(isW()?[['Шт в упаковці',p.pack]]:[])];
   spec.innerHTML=rows.map(([k,v])=>'<div>'+esc(k)+'</div><div>'+esc(String(v))+'</div>').join('')}
  /* опис */
  const ds=app.querySelector('.pdp2 > div:nth-child(2) p');if(ds)ds.innerHTML=d.d?esc(d.d).replace(/\n/g,'<br>'):esc(p.name)+(p.sub?' — '+esc(p.sub.toLowerCase())+'.':'');
  /* схожі товари з сайту */
  const g=app.querySelector('.sec .grid');if(g&&d.sim&&d.sim.length){const ps=d.sim.map(s=>ensureP(s)).filter(x=>x&&visible(x)).slice(0,4);if(ps.length)g.innerHTML=ps.map(card).join('')}
 })};
const attr=(d,k)=>((d.a||[]).find(a=>a[0]===k)||[])[2];

/* ---------- головна: реальні банери та товари ---------- */
function bannerHref(b){const t=b.to||{};
 const pm=(b.src||'').match(/\/ua\/(\d+)-[^/]*\/?$/);if(pm&&window.BELES_PROMO&&BELES_PROMO[pm[1]])return '#promo/'+pm[1];
 if(t.news)return '#news/'+encodeURIComponent(t.news);
 if(t.brand&&!t.cat){const br=brands.find(x=>norm(x)===norm(t.brand));return br?'#brand/'+encodeURIComponent(br):'#search/'+encodeURIComponent(t.brand)}
 const c=norm(t.cat);if(c){for(let g=0;g<tree.length;g++){if(norm(tree[g][0])===c)return '#dept/'+g;const s=tree[g][1].find(x=>norm(x)===c);if(s)return '#dept/'+g+'/'+encodeURIComponent(s)}
  // підкатегорія глибшого рівня (напр. «Штучні ялинки і сосни»): шукаємо за тегом товарів
  {const cnt={};let tag='';window.storeRows.forEach(r=>{const t=r[5].find(x=>norm(x)===c);if(!t)return;tag=t;r[4].forEach(g=>{if(tree[g]&&!COLL.test(tree[g][0]))cnt[g]=(cnt[g]||0)+1})});const best=Object.keys(cnt).sort((x,y)=>cnt[y]-cnt[x])[0];if(best!==undefined)return '#dept/'+best+'/'+encodeURIComponent(tag)}
  const g=tree.findIndex(([n])=>norm(n).includes(c)||c.includes(norm(n)));if(g>=0)return '#dept/'+g}
 if(t.brand){const br=brands.find(x=>norm(x)===norm(t.brand));if(br)return '#brand/'+encodeURIComponent(br)}
 return '#catalog/all'}
if(BAN.length)document.body.classList.add('realBanB');
const realNew=[],realSale=[];
(function pick(){const ids=Object.keys(PR).map(Number).sort((a,b)=>b-a);for(const sid of ids){const x=PR[sid];if(!rowIx.has(sid))continue;if(x[3]&1&&realNew.length<12)realNew.push(sid);if(x[1]&&realSale.length<6)realSale.push(sid);if(realNew.length>=12&&realSale.length>=6)break}})();
const home0=home;home=()=>{home0();if(!BAN.length)return;const app=document.getElementById('app');const hero=app.querySelector('.hero');
 const m=phone();
 if(hero){const main=BAN.slice(0,BAN.length);
  hero.querySelector('#slides').innerHTML=main.map((b,i)=>'<a class="slide bn '+(i?'':'on')+'" href="'+bannerHref(b)+'"><img decoding="async" '+(i?'loading="lazy"':'fetchpriority="high"')+' src="'+(m?b.m:b.d)+'" alt=""></a>').join('')+(main.length>1?'<button type="button" class="slArr prev" aria-label="Попередній банер" onclick="slideStep(-1)"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button><button type="button" class="slArr next" aria-label="Наступний банер" onclick="slideStep(1)"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg></button>':'');
  window.slideStep=d=>{slideTo((slideI+d+main.length)%main.length);clearInterval(slideT);slideT=setInterval(()=>slideTo((slideI+1)%main.length),5000)};
  const side=hero.querySelector('.side');if(side){const s=BAN.slice(-2);side.innerHTML=s.map(b=>'<a class="bn" href="'+bannerHref(b)+'"><img decoding="async" loading="lazy" src="'+b.d+'" alt=""></a>').join('')}
  clearInterval(slideT);slideT=setInterval(()=>slideTo((slideI+1)%main.length),5000)}
 const secs=[...app.querySelectorAll('.sec')];
 const put=(re,arr)=>{const s=secs.find(x=>re.test(x.querySelector('.h2')?.textContent||''));const g=s&&s.querySelector('.selectionRail,.grid');const ps=arr.map(ensureP).filter(p=>p&&visible(p)).slice(0,6);if(g&&ps.length)g.innerHTML=ps.map(card).join('')};
 put(/Новинки за 7/,realNew.slice(0,6));put(/Новинки за 15/,realNew.slice(6));put(/СПЕЦПРОПОЗИЦІЯ|Спеціальні пропозиції/i,realSale);
 /* новини на головній → внутрішні сторінки */
 const slugs=new Set((INFO.news?.posts||[]).map(x=>x.slug));app.querySelectorAll('a[href*="beles.com.ua/ua/blog/"]').forEach(a=>{const sl=a.getAttribute('href').replace(/\/$/,'').split('/').pop();if(slugs.has(sl)){a.href='#news/'+encodeURIComponent(sl);a.removeAttribute('target')}})};

/* ---------- інформаційні сторінки та новини ---------- */
const css=document.createElement('style');css.textContent=`
.infoB{display:grid;grid-template-columns:240px minmax(0,1fr);gap:28px;align-items:start;padding-bottom:40px}
.infoB nav{display:grid;gap:2px;position:sticky;top:96px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:8px}
.infoB nav a{padding:9px 12px;border-radius:9px;font-weight:600;font-size:14px;color:var(--ink2)}
.infoB nav a.on{background:var(--pinkL);color:var(--pinkD)}
.infoB article{background:#fff;border:1px solid var(--line);border-radius:16px;padding:24px 28px;font-size:15px;line-height:1.6;min-width:0}
.infoB article h1{font-size:28px;margin:0 0 14px;line-height:1.2}
.infoB article h2{font-size:20px;margin:22px 0 8px}.infoB article h3{font-size:17px;margin:18px 0 6px}
.infoB article ul,.infoB article ol{padding-left:22px}.infoB article img{max-width:100%;height:auto;border-radius:10px}
.infoB article table{border-collapse:collapse;width:100%}.infoB article td,.infoB article th{border:1px solid var(--line);padding:6px 8px}
.infoB article a{color:var(--pink)}
.offB{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;margin-top:10px}
.offB div{border:1px solid var(--line);border-radius:12px;padding:14px}.offB b{display:block;font-size:16px;margin-bottom:6px}.offB a{display:block;color:var(--ink);font-size:14px;padding:2px 0;white-space:nowrap}.offB .offLabB{display:block;font-size:13px;color:var(--ink3);margin-top:8px}
.newsB{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px}
.newsB a{display:grid;gap:8px;color:inherit;text-decoration:none}.newsB img{width:100%;aspect-ratio:350/224;object-fit:cover;border-radius:10px;background:#f2f0eb}
.newsB small{color:var(--ink3)}.newsB b{font-size:15px;line-height:1.35}
@media(max-width:760px){.infoB{grid-template-columns:1fr;gap:12px}.infoB nav{position:static;display:flex;overflow-x:auto;scrollbar-width:none}.infoB nav a{white-space:nowrap}.infoB article{padding:16px;border-radius:12px}.infoB article h1{font-size:22px}}`;
document.head.appendChild(css);
const PAGES=[['about','Про компанію'],['terms','Умови співпраці'],['faq','Питання та відповіді'],['guide','Інструкція по сайту'],['news','Новини'],['contacts','Контакти']];
function infoPage(k,slug){const app=document.getElementById('app');const pg=INFO[k];if(!pg){location.hash='#home';return}
 let body;
 if(k==='contacts')body='<h1>'+esc(pg.t)+'</h1><p>Представництва в Україні:</p><div class="offB">'+(pg.offices||[]).map(o=>'<div><b>'+esc(o.c)+'</b>'+o.l.map(([t,v])=>t==='email'?'<a href="mailto:'+esc(v)+'">'+esc(v)+'</a>':(v.includes(' · ')?(([lab,num])=>'<span class="offLabB">'+esc(lab)+'</span><a href="tel:'+esc(num.replace(/[^\d+]/g,'').slice(-13))+'">'+esc(num)+'</a>')(v.split(' · ')):'<a href="tel:'+esc(v.replace(/[^\d+]/g,'').slice(-13))+'">'+esc(v)+'</a>')).join('')+'</div>').join('')+'</div>';
 else if(k==='news'&&slug){const p=(pg.posts||[]).find(x=>x.slug===slug);if(!p){location.hash='#news';return}body='<h1>'+esc(p.t)+'</h1>'+(p.date?'<p style="color:var(--ink3)">'+esc(p.date)+'</p>':'')+p.h+'<p><a href="#news">← Усі новини</a></p>'}
 else if(k==='news')body='<h1>Новини</h1><div class="newsB">'+(pg.posts||[]).map(p=>'<a href="#news/'+encodeURIComponent(p.slug)+'"><img loading="lazy" src="'+esc(p.img)+'" alt=""><small>'+esc(p.date||'')+'</small><b>'+esc(p.t)+'</b></a>').join('')+'</div>';
 else body='<h1>'+esc(pg.t)+'</h1>'+pg.h;
 app.innerHTML='<div class="wrap page">'+crumbs([[PAGES.find(x=>x[0]===k)[1],slug?'news':'']].concat(slug?[[(pg.posts.find(x=>x.slug===slug)||{}).t||'']]:[]).map(([l,h])=>h?[l,h]:[l]))+'<div class="infoB"><nav>'+PAGES.map(([kk,l])=>'<a href="#'+(kk==='news'?'news':'page/'+kk)+'" class="'+(kk===k?'on':'')+'">'+l+'</a>').join('')+'</nav><article>'+body+'</article></div></div>'}
const route0=route;route=keep=>{const [r,a]=location.hash.slice(1).split('/');
 if(r==='product'&&+a>=BASE&&!P[+a]){const row=list[+a-BASE];if(!row||!ensureP(row)){location.hash='#catalog/all';return}}
 if(r==='page'&&INFO[a]){try{clearInterval(slideT);closeDrawer();closeModal()}catch(e){}infoPage(a);if(!keep)scrollTo(0,0);return}
 if(r==='news'&&INFO.news){try{clearInterval(slideT);closeDrawer();closeModal()}catch(e){}infoPage('news',a?decodeURIComponent(a):'');if(!keep)scrollTo(0,0);return}
 return route0(keep)};
/* посилання «#info» у шапці та футері → реальні сторінки */
const MAP=[[/^Про компан/i,'#page/about'],[/Умови співпраці|Доставка|оплата|оферта/i,'#page/terms'],[/Новини/i,'#news'],[/Контакт|Пн–Пт/i,'#page/contacts'],[/Питання|FAQ/i,'#page/faq'],[/Інструкц/i,'#page/guide']];
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#info"],a[href="#contacts"],a[href="#news"]');if(!a)return;const t=a.textContent.trim();const m=MAP.find(([re])=>re.test(t));const to=m?m[1]:a.getAttribute('href')==='#contacts'?'#page/contacts':a.getAttribute('href')==='#news'?'#news':'#page/about';e.preventDefault();location.hash=to},true);
/* прямий перехід на реальний товар: ранній роутер ще не мав даних — повертаємо початкову адресу */
const ih=window.__initHashB||'',im=ih.match(/^#product\/(\d+)/);if(im&&+im[1]>=BASE&&location.hash!==ih){const row=list[+im[1]-BASE];if(row&&ensureP(row))history.replaceState(null,'',ih)}
/* перемальовуємо поточну сторінку вже з реальними даними */
/* верхнє меню веде в ті ж розділи, що й на beles.com.ua */
const NAVR=[[/^Новинки$/,/за останні 7/],[/^СПЕЦ/,/^СПЕЦ/],[/^Світові бренди$/,/^Світові бренди$/],[/^Іграшка Україна$/,/^Іграшка Україна$/],[/^Конструктори$/,/^Конструктори$/],[/^Ляльки$/,/^Ляльки/],[/^Дитячий транспорт$/,/^Дитячий транспорт$/],[/^Творчість/,/^Творчість/],[/^Спорт/,/^Спорт/],[/^Канцтовари$/,/^Канцелярські/],[/^Сезонні/,/^Сезонні/]];
const navHref=txt=>{for(const [a,b] of NAVR)if(a.test(txt)){const g=tree.findIndex(([n])=>b.test(n));if(g>=0)return '#dept/'+g}return null};
const fixNav=()=>document.querySelectorAll('nav.cats a').forEach(a=>{const h=navHref(a.textContent.trim());if(!h)return;a.setAttribute('href',h);const cur=decodeURIComponent(location.hash);a.classList.toggle('on',cur===h||cur.startsWith(h+'/'))});
/* плашка «Бонуси» поруч із «Заборгованістю» */
const bonusPill=()=>{if(S.bonusClient===false||window.bonusSumB==null)return;const sum=money(window.bonusSumB);
 const d=document.querySelector('#hdr .debt.desk, header .debt.desk');if(d&&!d.nextElementSibling?.classList.contains('bonusPillB'))d.insertAdjacentHTML('afterend','<a class="debt desk bonusPillB" href="#cab/bonus" title="Накопичені бонуси · списує менеджер"><small>Бонуси</small><b>'+sum+'</b></a>');
 const m=document.querySelector('.mobileDebt:not(.mobileBonusB)');if(m&&!document.querySelector('.mobileBonusB'))m.insertAdjacentHTML('afterend','<a class="mobileDebt mobileBonusB" href="#cab/bonus" title="Бонуси" aria-label="Бонуси '+sum+'">★ '+Math.round(window.bonusSumB).toLocaleString('uk-UA')+' ₴</a>')};
if(typeof header==='function'){const h0=header;header=function(){const r=h0.apply(this,arguments);try{fixNav()}catch(e){}try{bonusPill()}catch(e){}return r}};setTimeout(bonusPill,0);addEventListener('hashchange',()=>setTimeout(bonusPill,0));
addEventListener('hashchange',()=>setTimeout(fixNav,0));fixNav();
/* «Каталог» (#hub): реальні розділи BELES замість демо-категорій */
if(typeof hubPage==='function'){
 const hubPic=g=>{const r=window.storeRows.find(r=>r[4].includes(g)&&r[3]&&(window.BP_PRICE&&BP_PRICE[r[0]]));return r?photo(r):''};
 const hubCnt=tree.map((_,g)=>window.storeRows.reduce((n,r)=>n+(r[4].includes(g)&&window.BP_PRICE&&BP_PRICE[r[0]]?1:0),0));
 hubPage=function(){const app=document.getElementById('app');
  app.innerHTML='<div class="wrap page extra hubB"><h1 class="h1">Каталог товарів</h1><div class="hubL">'+tree.map(([n,ss],g)=>{if(!hubCnt[g])return '';const pic=hubPic(g);
   return '<a class="hubI'+(/^СПЕЦ/.test(n)?' hot':'')+(COLL.test(n)&&!/^СПЕЦ/.test(n)?' bl':'')+'" href="#dept/'+g+'">'+(pic?'<img src="'+esc(pic)+'" alt="" loading="lazy" decoding="async">':'<i></i>')+'<span><b>'+esc(n)+'</b><small>'+hubCnt[g].toLocaleString('uk-UA')+' товарів'+(ss.length?' · '+ss.length+' підкатегорій':'')+'</small></span><em>›</em></a>'}).join('')+'</div></div>'}
}
try{route(true)}catch(e){console.error(e)}
})();
