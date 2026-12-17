/* Колесико миші (або Ctrl/⌘+клік) по картці товару — товар відкривається в новій вкладці.
   Працює по всій картці (фото, назва, ціна), крім кнопок і лічильника. */
;(function middleClickB(){
const prodId=el=>{
 for(let e=el;e&&e!==document.body;e=e.parentElement){
  const h=e.getAttribute&&e.getAttribute('href')||'',o=e.getAttribute&&e.getAttribute('onclick')||'';
  const m=h.match(/#product\/(\d+)/)||o.match(/product\/(\d+)/);if(m)return m[1];
  if(e.classList&&e.classList.contains('pc')){const a=e.querySelector('a[href*="#product/"],[onclick*="product/"]');if(a)return prodId(a)}
 }return null};
const skip=el=>el.closest('button,input,select,textarea,.qty,label');
const urlFor=id=>location.href.split('#')[0]+'#product/'+id;
document.addEventListener('mousedown',e=>{if(e.button===1&&!skip(e.target)&&prodId(e.target))e.preventDefault()},true); /* без автопрокрутки */
document.addEventListener('auxclick',e=>{
 if(e.button!==1||skip(e.target))return;const id=prodId(e.target);if(!id)return;
 e.preventDefault();e.stopPropagation();window.open(urlFor(id),'_blank','noopener');
},true);
document.addEventListener('click',e=>{
 if(!(e.ctrlKey||e.metaKey)||e.button!==0||skip(e.target))return;const id=prodId(e.target);if(!id)return;
 e.preventDefault();e.stopImmediatePropagation();window.open(urlFor(id),'_blank','noopener');
},true);
})();
