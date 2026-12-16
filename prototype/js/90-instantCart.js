/* Лише для instant-cart.html: у картках товару немає кнопки «У кошик» —
   лічильник по центру, і кожна зміна кількості одразу йде в кошик. */
(()=>{
const css=document.createElement('style');
css.textContent=`
html body .pc .buy{display:flex!important;justify-content:center!important;align-items:center!important;grid-template-columns:none!important}
html body .pc .buy>.btn{display:none!important}
html body .pc .buy .qty{flex:0 0 auto!important;width:160px!important;max-width:100%!important;margin-inline:auto!important}
html body .pc .st{text-align:center}
/* сторінка товару: без «Додати в кошик», лічильник по центру, серце праворуч */
html body #pdpBuy .buy.row{display:flex!important;justify-content:center!important;align-items:center!important;position:relative}
html body #pdpBuy .buy.row>.btn.pri{display:none!important}
html body #pdpBuy .buy.row .qty{flex:0 0 auto!important;width:180px!important;max-width:180px!important;margin-inline:auto!important}
html body #pdpBuy .buy.row .fav2{position:absolute;right:0;top:50%;transform:translateY(-50%)}
`;
document.head.append(css);

const bump=()=>{const b=document.querySelector('#cartbtn');if(!b)return;b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')};
const put=(id,q)=>{
  const had=!!S.cart[id];
  if(q>0)S.cart[id]=q;else delete S.cart[id];
  delete S.qtyDraft[id];
  refreshCard(id);header();
  if(q>0)bump();
  if(!had&&q>0)toast(`«${P[id].name.slice(0,34)}…» — у кошику`,'cart');
};
window.qStep=function(id,d){
  const p=P[id],cur=S.cart[id]||0;
  if(!cur&&d<0)return;
  put(id,Math.max(0,cap(p,cur?cur+d*step(p):step(p))));
};
window.qSet=function(id,v){
  const p=P[id],s=step(p);let q=Math.max(0,parseInt(v)||0);
  if(q%s){q=Math.ceil(q/s)*s;toast('Кратно упаковці: '+q+' шт.','info')}
  put(id,cap(p,q));
};
})();
