/* Автопідказка пошуку в стилі comfy.ua:
   порожнє поле — «Ви шукали» + «Популярні запити»;
   під час набору — ліворуч підказки запитів, категорії й бренди, праворуч товари з фото й ціною,
   внизу «Усі результати»; розкладка EN→UA виправляється автоматично. */
(()=>{
const A=window.storeApiB;if(!A)return;
const {list,indexed,demo,photo,norm,esc,tree,brands}=A;
window.suggProB=1; // старий рендер у 08.js більше не малює
const enc=encodeURIComponent,LS='beles.ui.v3.recentQ';
const COLL=/бренд|Іграшка Україна|СПЕЦ|Нові товари|Новинк/i;
const POPULAR=['LEGO','Hot Wheels','Конструктор','Лялька','Машинка на р/к','Слайм','Пазли','Barbie','Ялинка','Самокат'];
const sold=r=>demo.has(r[0])||!!(window.BP_PRICE&&BP_PRICE[r[0]]);
const recent=()=>{try{return JSON.parse(localStorage.getItem(LS)||'[]')}catch(e){return []}};
const remember=q=>{q=q.trim();if(q.length<2)return;const a=recent().filter(x=>x.toLowerCase()!==q.toLowerCase());a.unshift(q);try{localStorage.setItem(LS,JSON.stringify(a.slice(0,6)))}catch(e){}};
addEventListener('hashchange',()=>{const m=location.hash.match(/^#search\/(.+)$/);if(m)try{remember(decodeURIComponent(m[1]))}catch(e){}});
const EN='qwertyuiop[]asdfghjkl;\'zxcvbnm,.`',UA='йцукенгшщзхїфівапролджєячсмитьбюʼ';
const swap=s=>s.toLowerCase().split('').map(c=>{const i=EN.indexOf(c);return i<0?c:UA[i]}).join('');
const hi=(t,v)=>{const x=esc(t);if(!v)return x;const words=v.split(/\s+/).filter(w=>w.length>1).map(w=>esc(w).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));if(!words.length)return x;return x.replace(new RegExp('('+words.join('|')+')','ig'),'<mark>$1</mark>')};
const fm=n=>{try{return money(n)}catch(e){return n.toFixed(2)+' ₴'}};
const prod=(r,i)=>{const p=demo.get(r[0])||(window.ensurePB&&ensurePB(r));return p?{href:'#product/'+p.id,price:p.price,old:p.sale}:{href:'#product/'+(100000+i)}};

const TR={а:'a',б:'b',в:'v',г:'g',ґ:'g',д:'d',е:'e',є:'ye',ж:'zh',з:'z',и:'i',і:'i',ї:'yi',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ь:'',ю:'yu',я:'ya',ы:'y',э:'e',ё:'e',ъ:''};
const lat=s=>s.toLowerCase().split('').map(c=>c in TR?TR[c]:c).join('');
const search1=f=>{const hits=[];for(let i=0;i<list.length;i++){if(indexed[i].includes(f)&&sold(list[i]))hits.push(i)}return hits};
// кирилиця шукає і латинські назви: «лего» → LEGO
const search=(f,raw)=>{const a=search1(f);if(!raw||!/[а-яіїєґ]/i.test(raw))return a;const f2=norm(lat(raw));if(f2===f||f2.length<2)return a;const b=search1(f2);if(!b.length)return a;const seen=new Set(b);return b.concat(a.filter(i=>!seen.has(i)))};
const completions=(hits,f,raw)=>{const c=new Map();for(const i of hits.slice(0,600)){const n=list[i][1],ln=n.toLowerCase(),k=ln.indexOf(raw.toLowerCase());if(k<0)continue;
  const tail=ln.slice(k+raw.length).match(/^[^\s,.(«"]*(\s+[^\s,.(«"\d]{2,})?/);const ph=(ln.slice(k,k+raw.length)+(tail?tail[0]:'')).trim();if(ph.length>raw.length+1)c.set(ph,(c.get(ph)||0)+1)}
 return [...c].sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x[0])};
const cats=hits=>{const c=new Map();for(const i of hits){const r=list[i];for(const g of r[4]){const t=tree[g];if(!t||COLL.test(t[0]))continue;const sub=r[5].find(x=>t[1].includes(x));const k=g+'|'+(sub||'');c.set(k,(c.get(k)||0)+1)}}
 return [...c].sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,n])=>{const [g,s]=k.split('|');return {href:'#dept/'+g+(s?'/'+enc(s):''),name:s||tree[g][0],parent:s?tree[g][0]:'',n}})};

const sec=(t,body,extra)=>'<div class="sgSec"><div class="sgH"><span>'+t+'</span>'+(extra||'')+'</div>'+body+'</div>';
const emptyView=()=>{const r=recent();
 return '<div class="sgPro sgEmpty">'+(r.length?sec('Ви шукали',r.map(q=>'<a class="it sgQ" href="#search/'+enc(q)+'"><i class="sgIc">↺</i><span>'+esc(q)+'</span></a>').join(''),'<button type="button" class="sgClr">Очистити</button>'):'')
  +sec('Популярні запити','<div class="sgChips">'+POPULAR.map(q=>'<a href="#search/'+enc(q)+'">'+esc(q)+'</a>').join('')+'</div>')+'</div>'};

const view=raw=>{let f=norm(raw),hits=search(f,raw),fixed='';
 if(!hits.length){const alt=swap(raw);if(alt!==raw.toLowerCase()){const h2=search(norm(alt),alt);if(h2.length){hits=h2;fixed=alt;f=norm(alt)}}}
 const q=fixed||raw,qh=q+(/[а-яіїєґ]/i.test(q)?' '+lat(q):'');
 if(!hits.length)return '<div class="sgPro"><div class="sgNone">За запитом «'+esc(raw)+'» нічого не знайдено.<br><small>Перевірте написання або спробуйте коротший запит.</small></div>'+sec('Популярні запити','<div class="sgChips">'+POPULAR.map(x=>'<a href="#search/'+enc(x)+'">'+esc(x)+'</a>').join('')+'</div>')+'</div>';
 const comp=completions(hits,f,q).concat(/[а-яіїєґ]/i.test(q)?completions(hits,norm(lat(q)),lat(q)):[]).filter((x,i,a)=>a.indexOf(x)===i).slice(0,5),cs=cats(hits),fl=norm(lat(q)),br=brands.filter(b=>{const n=norm(b);return n.includes(f)||(fl.length>1&&n.includes(fl))}).slice(0,4);
 const left=(comp.length?sec('Пошукові запити',comp.map(x=>'<a class="it sgQ" href="#search/'+enc(x)+'"><i class="sgIc">⌕</i><span>'+hi(x,qh)+'</span></a>').join('')):'')
  +(cs.length?sec('Категорії',cs.map(c=>'<a class="it sgC" href="'+c.href+'"><span>'+esc(c.name)+(c.parent?'<small>'+esc(c.parent)+'</small>':'')+'</span><b>'+c.n+'</b></a>').join('')):'')
  +(br.length?sec('Бренди','<div class="sgChips">'+br.map(b=>'<a href="#brand/'+enc(b)+'">'+hi(b,qh)+'</a>').join('')+'</div>'):'');
 const right=sec('Товари',hits.slice(0,6).map(i=>{const r=list[i],p=prod(r,i);
   return '<a class="it sgP" href="'+p.href+'"><img src="'+esc(photo(r))+'" alt="" loading="lazy" decoding="async" width="56" height="56"><span class="sgPn">'+hi(r[1],qh)+'<small>Код '+r[0]+'</small></span>'
    +(p.price?'<span class="sgPr">'+(p.old&&p.old>p.price?'<s>'+fm(p.old)+'</s>':'')+'<b'+(p.old&&p.old>p.price?' class="sale"':'')+'>'+fm(p.price)+'</b></span>':'')+'</a>'}).join(''));
 return '<div class="sgPro">'+(fixed?'<div class="sgFix">Показано результати для «<b>'+esc(fixed)+'</b>»</div>':'')
  +'<div class="sgCols">'+(left?'<div class="sgL">'+left+'</div>':'')+'<div class="sgR">'+right+'</div></div>'
  +(()=>{const nat=search1(f).length,lq=lat(q),tl=/[а-яіїєґ]/i.test(q)?search1(norm(lq)).length:0,useL=tl>nat;return '<a class="sgAll" href="#search/'+enc(useL?lq:q)+'">Показати всі результати <b>'+(useL?tl:nat).toLocaleString('uk-UA')+'</b> →</a>'})()+'</div>'};

let raf=0;
const draw=e=>{if(!e.target||e.target.id!=='q')return;const el=e.target;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
 const sg=document.getElementById('sugg');if(!sg)return;const raw=el.value.trim();
 sg.innerHTML=raw.length<2?emptyView():view(raw);sg.classList.add('on','sgOn');
 const clr=sg.querySelector('.sgClr');if(clr)clr.onmousedown=ev=>{ev.preventDefault();try{localStorage.removeItem(LS)}catch(x){}sg.innerHTML=emptyView()};
 sg.querySelectorAll('a').forEach(a=>a.addEventListener('mousedown',()=>{const m=a.getAttribute('href').match(/^#search\/(.+)$/);if(m)el.value=decodeURIComponent(m[1])}))})};
document.addEventListener('input',draw);document.addEventListener('focusin',draw);
// Enter / «Знайти»: виправлена розкладка і транслітерація, як у підказці
const bestQ=raw=>{raw=raw.trim();if(raw.length<2)return raw;const f=norm(raw);let n=search1(f).length;if(!n){const alt=swap(raw);if(alt!==raw.toLowerCase()&&search1(norm(alt)).length)return alt}if(/[а-яіїєґ]/i.test(raw)){const l=lat(raw);if(search1(norm(l)).length>n)return l}return raw};
const fixInput=el=>{const b=bestQ(el.value);if(b&&b!==el.value.trim())el.value=b;remember(el.value)};
document.addEventListener('keydown',e=>{if(e.target.id==='q'&&e.key==='Enter'){const hl=document.querySelector('#sugg .it.hl');if(!hl)fixInput(e.target)}},true);
document.addEventListener('click',e=>{const q=document.getElementById('q');if(q&&e.target.closest&&e.target.closest('#srch .btn'))fixInput(q)},true);

const css=`
#sugg.sgOn{padding:0;overflow:auto;max-height:min(76vh,680px)}
@media(min-width:761px){#sugg.sgOn{left:-8px;right:-8px;top:calc(100% + 6px);border-radius:14px;box-shadow:0 18px 48px rgba(0,0,0,.18),0 0 0 1px rgba(0,0,0,.05)}}
.sgPro{padding:10px 0 0;font-size:14px}
.sgCols{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr)}
.sgCols>.sgR:only-child{grid-column:1/-1}
.sgL{border-right:1px solid #eeebe4;padding-bottom:8px}
.sgR{padding-bottom:6px}
.sgSec{padding:4px 0 8px}
.sgH{display:flex;justify-content:space-between;align-items:center;padding:6px 18px 4px;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#8a8579}
.sgClr{border:0;background:none;color:var(--pink,#e5306f);font:inherit;font-size:12px;text-transform:none;letter-spacing:0;cursor:pointer;padding:0}
#sugg .sgPro a.it{display:flex;align-items:center;gap:10px;padding:8px 18px;border-radius:0;color:#2b2b2b;text-decoration:none;min-height:0}
#sugg .sgPro a.it:hover,#sugg .sgPro a.it.hl{background:#f5f3ef}
.sgIc{font-style:normal;color:#a7a294;width:16px;text-align:center;flex:none}
.sgC span{flex:1;min-width:0;display:flex;flex-direction:column}
.sgC small{color:#8a8579;font-size:12px}
.sgC b{font-weight:500;color:#8a8579;font-size:12.5px}
#sugg .sgP img{width:56px;height:56px;object-fit:contain;border-radius:8px;background:#fff;flex:none}
.sgPn{flex:1;min-width:0;line-height:1.3;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.sgPn small{display:block;color:#8a8579;font-size:12px;margin-top:2px}
.sgPr{flex:none;text-align:right;display:flex;flex-direction:column;align-items:flex-end;min-width:84px}
.sgPr b{font-size:15.5px;font-weight:800;white-space:nowrap}
.sgPr b.sale{color:var(--pink,#e5306f)}
.sgPr s{color:#a7a294;font-size:12px;white-space:nowrap}
.sgChips{display:flex;flex-wrap:wrap;gap:8px;padding:4px 18px 6px}
.sgChips a{padding:7px 12px;border-radius:999px;background:#f3f1ec;color:#2b2b2b;text-decoration:none;font-size:13.5px}
.sgChips a:hover{background:#e9e6df}
#sugg .sgPro mark{background:none;color:inherit;font-weight:800}
.sgAll{display:block;text-align:center;padding:13px;border-top:1px solid #eeebe4;color:var(--pink,#e5306f);font-weight:700;text-decoration:none}
.sgAll:hover{background:#fdf2f6}
.sgFix{padding:4px 18px 8px;color:#6d685d}
.sgNone{padding:14px 18px;line-height:1.5}
.sgNone small{color:#8a8579}
.sgEmpty{padding-bottom:6px}
@media(max-width:760px){#sugg.sgOn{padding:0 12px}.sgCols{grid-template-columns:100%}.sgL{border-right:0;border-bottom:1px solid #eeebe4}#sugg .sgPro a.it{padding:10px 4px}.sgH{padding:8px 4px 4px}.sgChips{padding:4px 4px 6px}.sgFix,.sgNone{padding-inline:4px}}
`;
document.head.appendChild(Object.assign(document.createElement('style'),{id:'suggProCss',textContent:css}));
})();
