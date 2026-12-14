
;(function homeOrderReal(){
 const prev=home;
 home=()=>{
  prev();
  const page=document.querySelector('#app>.wrap'); if(!page) return;
  const find=t=>[...page.children].find(e=>(e.querySelector('h2,.h2')?.textContent||'').trim().startsWith(t));
  const brands=find('ТОП бренди'), n7=find('Новинки за 7 днів'), cats=page.querySelector(':scope > .openCategoriesB')||find('Популярні категорії');
  const products=P.filter(p=>visible(p)&&inMode(p)), fresh=products.filter(p=>p.isNew);
  page.querySelector('.n15real')?.remove();
  const tmp=document.createElement('div');
  tmp.innerHTML=selectionB('Новинки за 15 днів','catalog/new15',fresh.length>4?fresh.slice(4):fresh);
  const n15=tmp.firstElementChild; n15.classList.add('n15real');
  const hero=page.querySelector(':scope > .hero');
  let at=hero||page.firstElementChild;
  let sp=find('Спеціальні пропозиції'); if(!sp){ const sale=products.filter(p=>p.sale||p.top); if(sale.length){ tmp.innerHTML=selectionB('Спеціальні пропозиції','catalog/sale',sale); sp=tmp.firstElementChild; } } const news=page.querySelector(':scope > .homeNews'); for(const el of [cats,n7,n15,sp,brands,news]) if(el){ at.after(el); at=el; }
 };
 if(!location.hash||location.hash==='#home') route();
})();
