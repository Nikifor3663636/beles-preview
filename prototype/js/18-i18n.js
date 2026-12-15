/* 18-i18n: перемикач UA/RU. RU — перекладає всю сторінку; UA — лише дані товарів (дані каталогу частково російською).
   Переклад — Google Website Translator; мова зберігається в localStorage. */
(function(){
const KEY='belesLang', TGT={UA:'uk',RU:'ru'};
const st=document.createElement('style');
st.textContent='#gtEl,.goog-te-banner-frame,iframe.skiptranslate,#goog-gt-tt,#goog-gt-vt,.VIpgJd-ZVi9od-aZ2wEe-wOHMyf,.VIpgJd-ZVi9od-aZ2wEe-OiiCO,.VIpgJd-yAWNEb-L7lbkb,.VIpgJd-yAWNEb-hvhgNd,.goog-te-balloon-frame,.goog-te-spinner-pos,body>.skiptranslate{display:none!important}body{top:0!important;position:static!important}.goog-text-highlight{background:none!important;box-shadow:none!important}font{background:none!important;box-shadow:none!important}.VIpgJd-yAWNEb-VIpgJd-fmcmS-sn54Q{background:none!important;box-shadow:none!important}';
document.head.appendChild(st);
/* назви брендів, ціни та логотип не перекладаємо */
const noTr=()=>{
  document.querySelectorAll('.logo,.br,.pr,.ftLang,.langB,.badge-top,.badge-new .productBadgeCoreB').forEach(e=>e.classList.add('notranslate'));
  /* «Хіт»: Google перекладає як «TOP», тому підставляємо слово вручну */
  const hit=S.lang==='RU'?'Хит':'Хіт';
  document.querySelectorAll('.badge-top').forEach(b=>{
    if(b.title!==hit){b.title=hit;b.setAttribute('aria-label',hit)}
    const l=b.querySelector('.productBadgeLabelB'); if(l&&l.textContent!==hit)l.textContent=hit;
  });
  /* «ТОП бренди»: Google перекладає як «Бренди TOP» */
  const tb=S.lang==='RU'?'ТОП бренды':'ТОП бренди';
  document.querySelectorAll('.brandStrip .h2,.brandStrip h2').forEach(h=>{if([...h.children].some(c=>c.tagName!=='FONT'))return;h.classList.add('notranslate');if(h.textContent!==tb)h.textContent=tb});
  document.querySelectorAll('.bd>.badge.b-top').forEach(b=>{b.classList.add('notranslate');if(b.textContent!=='★ '+hit)b.textContent='★ '+hit});
  /* UA: інтерфейс уже український — перекладаємо лише дані товарів (назви, залишки), щоб Google не псував текст сайту */
  const b=document.body;
  if(S.lang==='RU'){if(b.hasAttribute('translate'))b.removeAttribute('translate');return}
  if(b.getAttribute('translate')!=='no')b.setAttribute('translate','no');
  const set=dataTexts(); if(!set)return;
  b.querySelectorAll('*:not([translate]):not(script):not(style)').forEach(e=>{
    if(e.children.length)return; const t=e.textContent.trim(); if(t&&set.has(t))e.setAttribute('translate','yes');
  });
};
let dt=null;
function dataTexts(){
  if(dt)return dt; if(typeof P==='undefined'||!P.length)return null;
  dt=new Set(); P.forEach(p=>{p.name&&dt.add(String(p.name).trim());p.lowStock&&dt.add(String(p.lowStock).trim())});
  return dt;
}

function cookie(v){
  const h=location.hostname, exp=v?'':';expires=Thu, 01 Jan 1970 00:00:00 GMT';
  document.cookie='googtrans='+v+';path=/'+exp;
  if(h.includes('.'))document.cookie='googtrans='+v+';path=/;domain=.'+h+exp;
}
let ready=false, want=null;
function apply(l){
  want=TGT[l]||'uk'; cookie('/auto/'+want);
  if(!ready)return;
  const c=document.querySelector('.goog-te-combo'); if(!c)return;
  noTr();
  /* «auto» не перекладає українську в українську, тож російські назви товарів перекладаємо явним вибором мови */
  if(c.value===want){c.value='';c.dispatchEvent(new Event('change'))}
  c.value=want;c.dispatchEvent(new Event('change'));
}
window.gtInitB=function(){
  new google.translate.TranslateElement({pageLanguage:'auto',autoDisplay:false,includedLanguages:'uk,ru'},'gtEl');
  const t=setInterval(()=>{if(document.querySelector('.goog-te-combo option[value="uk"]')){clearInterval(t);ready=true;apply(S.lang)}},150);
};

const orig=window.setLangB;
window.setLangB=l=>{
  l=l==='RU'?'RU':'UA'; S.lang=l;
  try{localStorage.setItem(KEY,l)}catch(e){}
  typeof header==='function'&&header();
  document.querySelectorAll('.ftLang button,.langB button').forEach(b=>b.classList.toggle('on',b.textContent.trim()===l));
  document.documentElement.lang=l==='RU'?'ru':'uk';
  noTr();apply(l);
};
let saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
const q=new URLSearchParams(location.search).get('lang');
S.lang=(q||saved||S.lang||'UA').toUpperCase()==='RU'?'RU':'UA';
want=TGT[S.lang]; cookie('/auto/'+want);

const box=document.createElement('div');box.id='gtEl';document.body.appendChild(box);
const s=document.createElement('script');s.src='https://translate.google.com/translate_a/element.js?cb=gtInitB';s.async=true;document.body.appendChild(s);
/* нові блоки (SPA-рендер) — позначаємо, що не перекладати */
let mq=0;new MutationObserver(()=>{if(!mq)mq=requestAnimationFrame(()=>{mq=0;noTr()})}).observe(document.body,{childList:true,subtree:true});
})();
