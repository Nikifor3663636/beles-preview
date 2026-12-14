
(()=>{
const list=window.storeRows,tree=window.storeTree,logos=window.storeLogos,brands=Object.keys(logos),enc=encodeURIComponent,esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const norm=x=>String(x||'').toLowerCase().replace(/[^а-яіїєґa-z0-9]/gi,'');
const demo=new Map(P.map(p=>[Number(p.siteUrl?.match(/ua\/(\d+)/)?.[1]),p]));
const keys={konstr:7,lyalky:17,transport:8,maliuky:10,rc:12,antistres:6,myaki:20,robots:22,new:0,new15:1,sale:2};
const indexed=list.map(r=>norm(r[0]+r[1]+r[5].join(' ')+(demo.get(r[0])?.art||'')));
const photo=r=>demo.get(r[0])?.img||storePic(r);
const dest=r=>demo.has(r[0])?'#product/'+demo.get(r[0]).id:'https://beles.com.ua/ua/'+r[2];
const opt=(v,l)=>'<option value="'+esc(v)+'">'+esc(l)+'</option>';
const brandCard=b=>'<a class="storeBrand" href="#brand/'+enc(b)+'"><img loading="lazy" src="'+logos[b]+'" alt="">'+esc(b)+'</a>';
const previous=route;const nativeCatalog=catalog;
document.addEventListener('error',ev=>{const img=ev.target;if(img.tagName!=='IMG'||!img.closest('.extItem,.st,.it')||img.dataset.tried)return;img.dataset.tried='yes';img.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="250" height="190"><rect width="250" height="190" rx="16" fill="#f7f6f4"/><text x="125" y="100" text-anchor="middle" font-family="Arial" font-size="16" fill="#716d68">Фото на сайті BELES</text></svg>')},true);
route=keep=>{
 let [key,a='',v='']=location.hash.slice(1).split('/').map(t=>{try{return decodeURIComponent(t)}catch{return t}});
 if(key==='demoCatalog'){closeDrawer();toggleMega(false);clearInterval(slideT);nativeCatalog('all');return}
 const brandView=key==='brands'||key==='catalog'&&a==='brands';
 let group=key==='dept'?+a:key==='catalog'?keys[a]:undefined;
 if(!(brandView||key==='brand'||key==='search'||key==='dept'||key==='catalog'&&(a==='all'||group!==undefined)||key==='inventory')){previous(keep);return}
 clearInterval(slideT);closeModal();closeDrawer();toggleMega(false);
 const title=brandView?'Бренди':key==='brand'?a:tree[group]?.[0]||'Усі товари';
 const host=document.querySelector('#app');
 host.innerHTML='<div class="wrap" id="inventoryB"><div class="inventoryHead"><h1>'+esc(title)+' <small id="resultCount"></small></h1><a class="btn sec s" href="'+(brandView?'#catalog/all':'#brands')+'">'+(brandView?'Усі товари':'Усі бренди')+' →</a></div><div class="inventoryTools"><input id="stockQuery" type="search" placeholder="'+(brandView?'Пошук бренду':'Назва, бренд або ID товару')+'" aria-label="Пошук у каталозі">'+(brandView?'':'<select id="stockGroup" aria-label="Категорія">'+opt('','Усі категорії')+tree.map(([n],i)=>opt(i,n)).join('')+'</select><select id="stockSub" aria-label="Підкатегорія"></select><select id="stockBrand" aria-label="Бренд">'+opt('','Усі бренди')+brands.map(b=>opt(b,b)).join('')+'</select>')+'</div>'+(brandView?'':'<p class="storeNote">Для товарів без ціни відкрийте картку на BELES. Гуртові ціни та залишки доступні після входу на сайт. <a style="text-decoration:underline" href="#demoCatalog">Товари з цінами в прототипі →</a></p>')+'<div class="storeGrid"></div><nav class="storePage" aria-label="Сторінки"></nav></div>';
 const el=s=>host.querySelector(s),q=el('#stockQuery'),cat=el('#stockGroup'),sub=el('#stockSub'),br=el('#stockBrand'),grid=el('.storeGrid'),nav=el('.storePage');
 const updateSub=()=>{let items=tree[cat.value]?.[1]||[];sub.hidden=!items.length;sub.innerHTML=opt('','Усі підкатегорії')+items.map(n=>opt(n,n)).join('')};
 if(!brandView){cat.value=group??'';updateSub();if(v)sub.value=v;if(key==='brand'){br.value=brands.find(b=>norm(b)===norm(a))||'';if(!br.value)q.value=a}if(key==='search')q.value=a}
 const draw=(page=1)=>{
 const f=norm(q.value),g=cat?.value,b=br?.value,s=sub?.value;
 const out=brandView?brands.filter(x=>norm(x).includes(f)):list.filter((r,i)=>(!f||indexed[i].includes(f))&&(!g||r[4].includes(+g))&&(!s||r[5].includes(s))&&(!b||r[5].includes(b)||norm(demo.get(r[0])?.brand)===norm(b)));
 el('#resultCount').textContent=out.length.toLocaleString('uk-UA');
 const size=brandView?100:24,last=Math.ceil(out.length/size);
 grid.innerHTML=out.slice((page-1)*size,page*size).map(r=>{
 if(brandView)return brandCard(r);
 const p=demo.get(r[0]);if(p)return card(p);
 return '<a class="extItem" href="'+esc(dest(r))+'" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="'+esc(photo(r))+'" alt="'+esc(r[1])+'"><small>ID '+r[0]+'</small><b>'+esc(r[1])+'</b><span>На сайт BELES ↗</span></a>'
 }).join('')||'<p>Нічого не знайдено. Змініть фільтри або запит.</p>';
 nav.innerHTML=last<2?'':[...new Set([1,page-1,page,page+1,last])].filter(n=>n>0&&n<=last).map(n=>'<a href="'+esc(location.hash)+'" data-n="'+n+'" '+(page===n?'aria-current="page"':'')+'>'+n+'</a>').join('');
 nav.onclick=e=>{let n=e.target.dataset.n;if(n){e.preventDefault();draw(+n);el('#inventoryB').scrollIntoView()}};
 };
 q.oninput=()=>draw();if(cat){cat.onchange=()=>{updateSub();draw()};sub.onchange=br.onchange=()=>draw()}
 draw();if(!keep)scrollTo(0,0);
};
document.addEventListener('input',e=>{if(e.target.id!=='q')return;const f=norm(e.target.value);if(f.length<2)return;const sg=document.querySelector('#sugg');if(!sg)return;let found=[];for(let i=0;i<list.length&&found.length<6;i++)if(indexed[i].includes(f))found.push(list[i]);sg.innerHTML=found.map(r=>'<a class="it" href="'+esc(dest(r))+'"><img src="'+esc(photo(r))+'" alt=""><span class="small">'+esc(r[1])+'</span></a>').join('')+'<a class="btn sec" href="#search/'+enc(e.target.value)+'">Усі результати →</a>';sg.classList.add('on')});
route();
})();
