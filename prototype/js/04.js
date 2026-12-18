const allE=(s,r=document)=>Array.from(r.querySelectorAll(s)),safeTxt=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const savedSets=[],profiles={},addresses={},requests=[],feedsLocal=[];
function downloadB(name,body,type){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
async function exportBook(name){
let book=new ExcelJS.Workbook(),sheet=book.addWorksheet('BELES');
let rows=name==='template'?[['Артикул','Кількість'],...P.filter(visible).slice(0,3).map(p=>[p.art,step(p)])]:allE('#app table tr').map(tr=>allE('th,td',tr).map(c=>c.innerText.trim()));
if(name==='orders')rows=[['№','Дата','Склад','Позиції','Статус','Сума, ₴'],...(window.shownOrders||myOrders()).map(o=>[o[0],o[1],WHI[o[2]][1],o[4],o[3],o[5]])];
sheet.addRows(rows);sheet.columns.forEach(c=>c.width=24);sheet.getRow(1).font={bold:true};sheet.views=[{state:'frozen',ySplit:1}];downloadB(name+'.xlsx',await book.xlsx.writeBuffer(),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')}
async function loadQuick(file){if(!file)return;try{if(file.size>5000000)throw Error();let txt;if(/\.xlsx$/i.test(file.name)){let bk=new ExcelJS.Workbook();await bk.xlsx.load(await file.arrayBuffer());txt=bk.worksheets[0].getSheetValues().filter(Boolean).map(r=>[r[1],r[2]].join(' ')).join('\n')}else txt=await file.text();
let lines=txt.replaceAll('"','').split(/\r?\n/).filter(x=>x.trim()&&!/артикул|sku/i.test(x));if(!lines.length||lines.length>500||lines.some(x=>!/^\s*\d+[;,\s]+[1-9]\d{0,5}\s*$/.test(x)))throw Error();CAB.quick($('#cabMain'));$('#qlist').value=lines.join('\n');quickParse()}catch{toast('Перевірте файл XLSX або CSV. Потрібні артикул і кількість.','info')}}
function chooseFile(fn,accept){let i=document.createElement('input');i.type='file';i.accept=accept;i.onchange=()=>fn(i.files[0]);i.click()}
function saveSet(){let n=$('#fname').value.trim();if(!n)return; savedSets.push({n,k:catKey||'all',f:structuredClone(S.f)});closeModal();toast('Набір збережено')}
function restoreSet(i){let a=savedSets[i];S.f=structuredClone(a.f);S.page=1;go('catalog/'+a.k)}
const baseFilters=CAB.filters,removedSets=new Set();
CAB.filters=function(m){baseFilters(m);let g=m.querySelector('.grid');allE('.card',g).forEach((c,i)=>{if(removedSets.has(i))c.remove();else c.querySelector('button').onclick=()=>{removedSets.add(i);c.remove()}});savedSets.forEach(({n,k},i)=>g.insertAdjacentHTML('afterbegin','<div class="card col"><b>'+safeTxt(n)+'</b><span>'+safeTxt(CATS[k]?.[0]||'Каталог')+'</span><button class="btn sec s" onclick="restoreSet('+i+')">Відкрити</button><button class="btn ghost s" onclick="savedSets.splice('+i+',1);cab(&quot;filters&quot;)">Видалити</button></div>'))};
function editAddress(i=-1){let list=addresses[S.role],v=list[i]||['',''];openModal('<div class="h2">Адреса доставки</div><label>Назва<input class="inp" id="addrName" placeholder="Дім або магазин"></label><label>Місто, адреса та отримувач<input class="inp" id="addrText"></label><label><input type="checkbox" id="addrMain"> Основна адреса</label><button class="btn pri" id="addrSave">Зберегти</button><button class="btn ghost" onclick="closeModal()">Скасувати</button>');$('#addrName').value=v[0];$('#addrText').value=v[1];$('#addrMain').checked=!!v[2];$('#addrSave').onclick=()=>{let a=$('#addrName').value.trim(),b=$('#addrText').value.trim();if(!a||!b)return toast('Заповніть обидва поля');let main=$('#addrMain').checked||!list.length;if(main)list.forEach(x=>x[2]=false);list[i<0?list.length:i]=[a,b,main];closeModal();showAddresses()}}
function showAddresses(){let list=addresses[S.role],g=$('#addrL');if(list.length&&!list.some(x=>x[2]))list[0][2]=true;g.innerHTML=list.map(([t,a,b])=>addrRow([safeTxt(t),safeTxt(a),b])).join('');allE('.addr',g).forEach((r,i)=>{let [edit,del]=allE('button',r);edit.onclick=()=>editAddress(i);del.onclick=()=>{list.splice(i,1);showAddresses()}})}
const originalProfile=CAB.profile,profileInputs=()=>allE('#cabMain input:not([type=password])');
CAB.profile=m=>{originalProfile(m);addresses[S.role]??=allE('#addrL .addr').map(r=>[r.querySelector('b').textContent,r.querySelector('.cap').textContent,!!r.querySelector('.badge')]);showAddresses();$('#addrL').nextElementSibling.onclick=()=>editAddress();profileInputs().forEach((el,i)=>{let v=profiles[S.role]?.[i];if(v!==undefined)el[el.type==='checkbox'?'checked':'value']=v})};
function storeProfile(){profiles[S.role]=profileInputs().map(e=>e.type==='checkbox'?e.checked:e.value);toast('Зміни збережено для цього перегляду')}
CAB.addresses=m=>{addresses[S.role]??=[['Дім','Київ · НП відділення №12, вул. Лаврська, 4',true],['Робота','Київ · поштомат №5521',false]];m.innerHTML=head('Адреси доставки','Ваші адреси','<button class="btn pri" onclick="editAddress()">Додати адресу</button>')+'<div class="card col" id="addrL"></div>';showAddresses()};
const origOrders=CAB.orders;
CAB.orders=m=>{origOrders(m);let [st,wh,period]=allE('.ofil select');st.add(new Option('Зібрано'));st.add(new Option('Скасовано'));st.onchange=()=>filterOrd(st.selectedIndex?st.value:'Усі');wh.onchange=period.onchange=()=>filterOrd();filterOrd()};
filterOrd=function(status,q,page=1){let [st,wh,period]=allE('.ofil select');window._of=status||window._of||'Усі';window._oq=q??window._oq??'';st.value=_of==='Усі'?'Статус: усі':_of;allE('#ochips button').forEach((b,i)=>b.classList.toggle('on',['Усі','Новий','У роботі','Відвантажено','Виконано','Скасовано'][i]===_of));
let rows=window.shownOrders=_ord.filter(o=>(_of==='Усі'||o[3]===_of)&&(!wh.selectedIndex||o[2]===['','in','order','kyiv'][wh.selectedIndex])&&(period.selectedIndex!==0||o[1]==='сьогодні'||Date.parse(o[1].split('.').reverse().join('-'))>=Date.parse('2026-11-11'))&&(String(o[0]).includes(_oq.trim())||realOrderLines(o[0]).some(l=>P[l.id].art===_oq.trim())));
let start=(page-1)*8;$('#ordT').innerHTML=ordersTable(rows.slice(start,start+8));$('#ordN').textContent='Показано '+(rows.length?start+1:0)+'–'+Math.min(start+8,rows.length)+' з '+rows.length;$('#ordN').parentNode.querySelector('.pag').innerHTML=Array.from({length:Math.ceil(rows.length/8)},(_,i)=>'<button class="'+(page===i+1?'on':'')+'" onclick="filterOrd(null,undefined,'+(i+1)+')">'+(i+1)+'</button>').join('');};
const complaintBase=CAB.complaints;
CAB.complaints=m=>{complaintBase(m);let box=m.querySelector('.drop'),text=m.querySelector('#cmpl'),form=text.closest('.card'),file;
function attach(f){if(!f||!['image/jpeg','image/png','video/mp4'].includes(f.type)||f.size>20971520)return toast('Оберіть JPG, PNG або MP4 до 20 МБ');file=f;box.textContent=f.name+' · Замінити'}
box.onclick=()=>chooseFile(attach,'image/jpeg,image/png,video/mp4');box.ondrop=e=>{e.preventDefault();box.classList.remove('on');attach(e.dataTransfer.files[0])};box.tabIndex=0;box.onkeydown=e=>{if(e.key==='Enter')box.click()};
form.querySelector('.btn.pri').onclick=()=>{if(!text.value.trim()){text.focus();return}requests.push({type:form.querySelector('.opt.on').innerText,subject:form.querySelectorAll('select')[1].value,order:form.querySelector('select').value,body:text.value,file});cab('complaints');toast('Звернення додано до демоісторії')};
requests.forEach((a,i)=>{let r=m.querySelector('table').insertRow(1);r.className='cl2';[319+i,a.type,a.subject,'сьогодні','На розгляді'].forEach(x=>r.insertCell().textContent=x);r.onclick=()=>openModal('<div class="h2">'+safeTxt(a.subject)+'</div>'+safeTxt(a.order)+'<p>'+safeTxt(a.body)+'</p>'+safeTxt(a.file?.name||'')+'<button class="btn sec" onclick="closeModal()">Закрити</button>')})};
const feedsBase=CAB.feeds;
CAB.feeds=m=>{feedsBase(m);feedsLocal.forEach(a=>$('#feeds').insertAdjacentHTML('afterbegin',feedRow(a.row)))};
function createFeed(){let n=$('#fn').value.trim(),fmt=$('#ff').value,mk=Number($('#fm').value),cat=Object.keys(CATS)[$('#ff').closest('.field').nextElementSibling.querySelector('select').selectedIndex];if(!n||!Number.isFinite(mk)||mk<0)return toast('Перевірте назву та націнку');let checks=allE('input[type=checkbox]',$('#drawer.on #fn')?$('#dpane'):$('#feedForm')),items=P.filter(p=>visible(p)&&p.cat===cat&&(!checks[0].checked||p.avail==='in'));let name='feed-'+(feedsLocal.length+1)+'.'+fmt.toLowerCase();feedsLocal.push({name,items,mk,round:checks[1].checked,row:[safeTxt(n),fmt,name,items.length,'+'+mk+'%','b-ok','Активний']});closeDrawer();cab('feeds')}
function exportFeed(name){let cfg=feedsLocal.find(a=>a.name===name),rows=(cfg?.items||P.filter(p=>visible(p)&&(name!=='rozetka.xml'||p.cat==='konstr'))).map(p=>[p.art,p.name,(p.price*(1+(cfg?.mk??(name==='prom.yml'?25:20))/100)).toFixed(cfg?.round?0:2)]);if(name.endsWith('.csv'))return downloadB(name,'\ufeffАртикул;Назва;Ціна\r\n'+rows.map(r=>r.map(v=>'"'+v.replaceAll('"','""')+'"').join(';')).join('\r\n'),'text/csv');downloadB(name,'<?xml version="1.0" encoding="UTF-8"?><yml_catalog><shop><name>BELES</name><offers>'+rows.map(([id,n,p])=>'<offer id="'+id+'"><name>'+safeTxt(n)+'</name><price>'+p+'</price><currencyId>UAH</currencyId></offer>').join('')+'</offers></shop></yml_catalog>','application/xml')}
function enterScreen(){let k=pick.value;refDialog.close();closeModal();closeDrawer();S.role=k==='D01r'||k==='D08r'?'retail':['D01g','MD01','D12'].includes(k)?'guest':k==='D13'?'pending':k==='D25'?'manager':'wholesale';S.imp=false;
let r=({D03:'catalog/konstr',M03:'catalog/konstr',D06:'product/36',M05:'product/36',D07:'cart',M06:'cart',D08:'checkout',D08r:'checkout',D09:'done',D12:'register',D13:'pending',D14:'cab/overview',D15:'cab/orders',D16:'cab/order/4762211',D17:'cab/balance',D18:'cab/often',D19:'cab/quick',D21:'cab/profile',D22:'cab/feeds',D23:'cab/filters',D24:'cab/complaints',D25:'manager',OVsort:'catalog/konstr'})[k]||'home';
if(['cart','checkout'].includes(r)&&(!Object.keys(S.cart).length||Object.keys(S.cart).some(id=>!visible(P[id]))))S.cart=S.role==='retail'?{36:1,1:1,6:1}:{36:20,1:8,2:10};if(r==='done'&&!S.lastOrders?.length)S.lastOrders=[{no:'4762213',k:'in',sum:18489}];
history.pushState(null,'','#'+r);render();scrollTo(0,0);if(k==='MD01')loginModal();if(k==='OVmega')toggleMega(true);if(k==='OVcab')userMenu($('[onclick="userMenu(this)"]'));if(k==='OVsort')$('#sortdd').classList.add('on');if(k==='OVsearch'){let q=$('#q');q.focus();q.value='конструктор';q.dispatchEvent(new Event('input'))}$('#demobar').classList.add('min')}
const baseOften=CAB.often;CAB.often=m=>{baseOften(m);let table=m.querySelector('table'),rows=allE('tr',table).slice(1),items=P.filter(visible).slice(0,8);table.insertAdjacentHTML('beforebegin','<div class="row ofil" style="padding:12px 0"><input class="inp sp" placeholder="Назва або артикул"><select class="inp"><option>Усі товари</option><option>В наявності</option><option>Під замовлення</option><option>Київ</option></select></div>');let [q,sel]=allE('.ofil input,.ofil select',m);q.oninput=sel.onchange=()=>rows.forEach((r,i)=>r.hidden=!(r.innerText.toLowerCase().includes(q.value.toLowerCase())&&(!sel.selectedIndex||items[i].avail===['','in','order','kyiv'][sel.selectedIndex])));rows.forEach((r,i)=>{r.className='cl2';r.onclick=e=>{if(!e.target.closest('button'))go('product/'+items[i].id)}})};
document.addEventListener('click',e=>{let a=e.target.closest('a[href="#info"]');if(!a)return;let t=a.innerText.trim();if(t==='Умови співпраці')return;e.preventDefault();let c={'Про компанію':'БЕЛЕС — дитячі іграшки та товари оптом. Склади у Львові, Києві, Хмельницькому та Мукачеві.','Новини':'<a class="btn pri" href="#catalog/new" onclick="closeModal()">Новинки каталогу</a>','Питання та відповіді':'<details><summary>Як оформити замовлення?</summary>Додайте товари до кошика, оберіть доставку й оплату.</details><details><summary>Де знайти статус?</summary>У кабінеті відкрийте «Мої замовлення».</details>'};openModal('<div class="h2">'+safeTxt(t)+'</div><div>'+(c[t]||'З питань співпраці зверніться до менеджера БЕЛЕС.')+'</div><button class="btn sec" onclick="closeModal()">Закрити</button>')});
let managerPeriod=1;
const managerRaw=manager;
manager=function(){
managerRaw();let root=$('#app .wrap'),parts=[...root.children],links=['Дашборд','Мої клієнти · 236','Замовлення клієнтів','Заявки на доступ','Борги клієнтів','Ціни та ліміти','Звіти','Розсилки','Вихід'];
let requestsBox=parts.at(-1),clientBox=$('#cl').closest('.card');
root.innerHTML=crumbs([['Менеджер','manager'],['Кабінет менеджера']])+'<div class="cab"><aside><nav class="cmenu">'+links.map((l,i)=>'<a class="'+(i?'':'on')+'" href="#manager" onclick="event.preventDefault();manageNav('+i+')">'+ic(['home','user','file','bell','tag','file','grid','mail','logout'][i],18)+' '+l+'</a>').join('')+'</nav><div class="mcard"><b>Увійти як клієнт</b><input class="inp" id="clientFind" placeholder="ЄДРПОУ, телефон, назва"><span class="cap muted">Бачити сайт очима клієнта. Дії в деморежимі.</span></div></aside><div id="managerBody" class="col" style="gap:24px;min-width:0"><div class="row" style="flex-wrap:wrap"><div class="sp"><div class="h1">Добрий ранок, Оресте</div><div class="small muted">Портфель: 236 клієнтів · Львівська, Тернопільська, Волинська обл.</div></div><div class="seg" id="mgrPeriod"></div></div><div id="mgrStats" class="kpis"></div><div class="cartlike" style="display:grid;grid-template-columns:minmax(0,1.8fr) minmax(0,1fr);gap:16px;align-items:start"><div id="mgrChart" class="card"></div><div class="card col" style="gap:17px"><div class="h3">Давність останнього замовлення</div><div class="small faint">Клієнти в портфелі</div>'+[121,63,38,14].map((v,i)=>'<div><div class="row small"><span class="sp">'+['0–7','8–14','15–29','30+'][i]+' днів</span><b>'+v+'</b></div><div class="prog" style="margin-top:6px"><i style="background:'+(i===3?'#c22':'#535359')+';width:'+100*v/121+'%"></i></div></div>').join('')+'<div class="small" style="background:#ffe9ec;color:#bd2331;border-radius:10px;padding:12px">30+ днів — гурт блокується автоматично. Роздріб — 90 днів.</div></div></div></div></div>';
clientBox.id='clientsPanel';requestsBox.id='requestsPanel';clientBox.querySelector('.h3').textContent='Клієнти, що потребують уваги';requestsBox.querySelector('.h3').textContent='Нові заявки на гуртовий доступ';$('#managerBody').append(clientBox,requestsBox);$('#clientFind').oninput=e=>{let inp=clientBox.querySelector('input');inp.value=e.target.value;inp.dispatchEvent(new Event('input'))};$('#clientFind').onkeydown=e=>{if(e.key==='Enter')manageNav(1)};
allE('#requestsPanel .grid .card').forEach(c=>allE('button',c).forEach((b,i)=>b.onclick=()=>{c.querySelector('.row').textContent=i?'Відхилено':'Схвалено';toast('Статус змінено в прототипі')}));
drawManager(managerPeriod)};
function drawManager(i){managerPeriod=i;$('#mgrPeriod').innerHTML=['Тиждень','Місяць','Квартал'].map((v,j)=>'<button class="'+(i===j?'on':'')+'" onclick="drawManager('+j+')">'+v+'</button>').join('');
let vals=[[14600,94,103,3420],[48210,312,184,3420],[130500,915,219,3420]][i];$('#mgrStats').innerHTML=['Продажі за '+['тиждень','грудень','квартал'][i],'Замовлень','Активні клієнти','Прострочений борг'].map((l,j)=>'<div class="kpi" '+(j===3?'style="background:#ffe9ec;color:#bd2331"':'')+'><span class="small">'+l+'</span><b>'+vals[j].toLocaleString('uk-UA')+[' $','',' / 236',' $'][j]+'</b><span class="cap">'+['▲ 12% до минулого періоду','▲ 28 за період','Клієнти в портфелі','7 клієнтів · 2 заблоковано'][j]+'</span></div>').join('');
let vs=[[1.5,2.1,1.9,2.8,3.2,2.1,1],[8.2,9.1,7.5,10.3,11,9.7,12.2,11.8,10,13.2,12.1,14.6],[35,42,48.2]][i];$('#mgrChart').innerHTML='<div class="h3">Продажі по '+['днях','тижнях','місяцях'][i]+', тис. $</div><p id="mgrTip" class="small muted">Відвантажено · '+vs.length+' періодів</p><div class="mgrBars">'+vs.map((v,j)=>'<button aria-label="'+v+' тис. $" style="height:'+v/Math.max(...vs)*94+'%"><span>'+(['Пн Вт Ср Чт Пт Сб Нд','22.09 29.09 06.10 13.10 20.10 27.10 03.11 10.11 17.11 24.11 01.12 08.12','Жов Лис Гру'][i].split(' ')[j])+'</span></button>').join('')+'</div>';allE('.mgrBars button').forEach((b,j)=>b.onclick=b.onmouseenter=b.onfocus=()=>$('#mgrTip').textContent=b.innerText+' · '+(vs[j]*1000).toLocaleString('uk-UA')+' $')}
function manageNav(i){if(i===0)return manager();if(i===8)return go('logout');if(i===6)return exportBook('report');if(i===1||i===3||i===4){if(i!==3)allE('#cl tr[data-n]').forEach(r=>r.style.display=i===4&&r.cells[4].innerText.startsWith('0 ')?'none':'');$(i===3?'#requestsPanel':'#clientsPanel').scrollIntoView({behavior:'smooth'});return}
let title=['','','Замовлення клієнтів','','','Ціни та ліміти','','Розсилки'][i];openDrawer('<div class="row"><div class="h2 sp">'+title+'</div><button onclick="closeDrawer()">'+ic('close')+'</button></div>'+(i===2?ORD.map(o=>'<button class="btn sec" onclick="S.role=&quot;wholesale&quot;;S.imp=true;go(&quot;cab/order/'+o[0]+'&quot;)">№ '+o[0]+' · '+o[3]+'</button>').join(''):i===5?'<p>Гурт · кредитний ліміт 90 700 ₴</p>'+P.slice(0,10).map(p=>'<div class="small">'+p.name+' · <b>'+p.price+' ₴</b></div>').join(''):'<textarea id="mailDraft" class="inp" placeholder="Текст розсилки"></textarea><button class="btn pri" onclick="S.draft=document.getElementById(&quot;mailDraft&quot;).value;closeDrawer();toast(&quot;Чернетку збережено&quot;)">Зберегти чернетку</button>'));if(i===7)$('#mailDraft').value=S.draft||''}
const showFeedList=CAB.feeds;
CAB.feeds=m=>{showFeedList(m);m.insertAdjacentHTML('beforeend','<div class="card col" id="feedForm" style="gap:16px"><div class="h3">Налаштування нового фіду</div><div class="grid c3"><label class="field">Назва фіду<input class="inp" id="fn" value="Prom.ua · ляльки"></label><label class="field">Формат<select class="inp" id="ff"><option>YML</option><option>XML</option><option>CSV</option></select></label><label class="field">Категорії<select class="inp">'+Object.values(CATS).map((c,i)=>'<option '+(i===1?'selected':'')+'>'+c[0]+'</option>').join('')+'</select></label></div><div class="row" style="flex-wrap:wrap"><label class="field">Націнка, %<input class="inp" type="number" min="0" id="fm" value="25"></label><label class="tog"><input type="checkbox" checked><span class="tr"></span>Лише в наявності</label><label class="tog"><input type="checkbox" checked><span class="tr"></span>Округлити ціни</label></div><div class="row"><button class="btn pri" onclick="createFeed()">Зберегти фід</button><button class="btn ghost" onclick="cab(&quot;feeds&quot;)">Скасувати</button></div></div>');m.querySelector('[onclick="newFeed()"]').onclick=()=>{$('#fn').focus();$('#fn').select()}}

const figurePhoto='<svg xmlns="http://www.w3.org/2000/svg" viewBox="87 180 156 132" width="468" height="396"><image width="609" height="980" href="'+refData.D06+'"/></svg>';
P.push({...P[0],id:P.length,name:'Конструктор електронний DOKA «Робот-павук»',art:'38832',brand:'DOKA',price:134.84,sale:168.55,pack:10,stock:80,age:'8+',isNew:true,top:false,img:'data:image/svg+xml;base64,'+btoa(figurePhoto)});
const originalPdp=pdp;pdp=function(id){if(!P[id])return go('catalog/all');originalPdp(id);if(id===36){let spec=$('.spec');if(spec){let description=spec.parentNode.nextElementSibling;if(description)description.innerHTML='<div class="h2">Опис</div><p>Електронний конструктор DOKA допомагає дітям зрозуміти, як працює електричне коло. У комплекті є мотор, деталі для трьох схем та інструкція українською мовою.</p>';let cells=allE('div',spec);cells[6].textContent='Кількість схем';cells[7].textContent='3';cells[11].textContent='коробка 17 × 22 × 7,5 см';cells.at(-1).textContent='4823085038832'}}};
const savedMessages=[],cancelled=new Set();
const realOrderLines=no=>{let actual=S.orders.find(o=>o.no===no);if(actual?.lines)return actual.lines;let o=myOrders().find(x=>x[0]===no)||ORD[2],visibleP=P.filter(visible),offset=ORD.findIndex(a=>a[0]===no);return Array.from({length:Math.min(o[4],visibleP.length)},(_,i)=>{let p=visibleP[(i+Math.max(0,offset))%visibleP.length];return {id:p.id,q:isW()?p.pack:1,price:unitPrice(p)}})};
const prevOrder=CAB.order;
CAB.order=(m,no)=>{let o=myOrders().find(x=>x[0]===no)||ORD[2];no=o[0];prevOrder(m,no);let lines=realOrderLines(no),host=m.querySelector('.oline').parentNode,more=host.querySelector('.omore');allE('.oline',host).forEach(x=>x.remove());host.querySelector('.th a').removeAttribute('href');host.querySelector('.th a').onclick=()=>repeatOrder(no);host.querySelector('.th a').style.cursor='pointer';
lines.forEach(({id,q,price},i)=>{let p=P[id];more.insertAdjacentHTML('beforebegin','<div class="row oline" '+(i>=5?'hidden':'')+'><img decoding="async" loading="lazy" src="'+p.img+'" alt=""><div class="sp"><a href="#product/'+id+'" style="font-weight:600">'+safeTxt(p.name)+'</a><div class="cap faint">Арт. '+p.art+' · '+q+' шт</div></div><div style="text-align:right"><b>'+money(price*q)+'</b><div class="cap faint">'+money(price)+' / шт</div></div></div>')});
if(lines.length<=5)more.remove();else{more.textContent='Показати ще '+(lines.length-5)+' позицій';more.onclick=()=>{allE('.oline',host).forEach(r=>r.hidden=false);more.remove()}}
let cancel=allE('button',m).find(b=>b.innerText.includes('Скасувати замовлення'));if(cancel){if(cancelled.has(no)||o[3]==='Скасовано'){cancel.disabled=true;cancel.textContent=cancelled.has(no)?'Запит на скасування створено':'Скасовано'}else cancel.onclick=()=>{openModal('<div class="h2">Скасувати замовлення № '+no+'?</div><button class="btn pri" id="confirmCancel">Так, створити запит</button><button class="btn ghost" onclick="closeModal()">Назад</button>');$('#confirmCancel').onclick=()=>{cancelled.add(no);closeModal();cancel.disabled=true;cancel.textContent='Запит на скасування створено'}}}};
repeatOrder=no=>{let n=0;for(let {id,q} of realOrderLines(no)){let p=P[id];if(!visible(p))continue;let next=cap(p,(S.cart[id]||0)+q);if(next>0){S.cart[id]=next;n++}}header();toast('У кошику · '+n+' позицій із замовлення № '+no,'cart')};
const saveOrderOld=placeOrder;
placeOrder=n=>{let ids=Object.keys(S.cart),last=S.lastOrders,discount=S.promo?.9:1,lines=ids.map(id=>({id:+id,q:S.cart[id],price:unitPrice(P[id])*discount,k:isW()&&!kyivClient()?P[id].avail:'in'}));if(!ids.length)return go('cart');saveOrderOld(n);if(last!==S.lastOrders)for(let o of S.lastOrders){o.lines=lines.filter(l=>l.k===o.k);o.sum=o.lines.reduce((sum,l)=>sum+l.q*l.price,0)}};
const baseMsg=msgMgr;msgMgr=()=>{baseMsg();let t=$('#mbox textarea'),topic=$('#mbox select');$('#mbox .pri').onclick=()=>{if(!t.value.trim()){t.classList.add('err');t.focus();return}savedMessages.push([topic.value,t.value.trim()]);msgMgr();toast('Повідомлення додано до демодіалогу')};for(let [subject,body] of savedMessages)$('#mbox').insertAdjacentHTML('beforeend','<div class="card"><b>'+safeTxt(subject)+'</b><p>'+safeTxt(body)+'</p></div>')};
const oldBalance=CAB.balance;CAB.balance=(m,expanded=false)=>{
 if(!viewPrefs.details||!expanded){
 m.innerHTML=head('Взаєморозрахунки','Договір № 0417-Г · Дані з 1С')+
 '<section class="balanceTotal"><div><span>Загальна заборгованість</span><strong>'+money(56687.5)+'</strong></div>'+
 (viewPrefs.details?'<button type="button" class="btn sec" id="showLedger">Показати деталізацію</button>':'')+'</section>';
 if(viewPrefs.details)m.querySelector('#showLedger').onclick=()=>CAB.balance(m,true);
 return;
 }
 oldBalance(m);
 const hide=document.createElement('button');hide.className='btn sec s';hide.textContent='Приховати деталізацію';hide.onclick=()=>CAB.balance(m);m.prepend(hide);
 let link=m.querySelector('#balT .tfoot a');link.href='#cab/balance';link.onclick=e=>{e.preventDefault();let tbl=m.querySelector('#balT table');let sum=61348.5;for(let [i,o] of ORD.slice(-7).entries()){let r=tbl.insertRow();let paid=i%2;[o[1],(paid?'Оплата · ':'Реалізація № ')+o[0],paid?'Оплата':'Відвантаження',paid?'—':money(o[5]),paid?money(o[5]):'—',money(sum)].forEach(v=>r.insertCell().textContent=v);sum+=paid?o[5]:-o[5]}link.parentNode.textContent='Показано 15 з 15 документів'};
let custom=$('#per').lastElementChild;custom.onclick=()=>{openModal('<div class="h2">Період взаєморозрахунків</div><label>Від<input type="date" class="inp" id="dateFrom" value="2026-11-12"></label><label>До<input type="date" class="inp" id="dateTo" value="2026-12-11"></label><button class="btn pri" id="applyDate">Застосувати</button>');$('#applyDate').onclick=()=>{let a=$('#dateFrom').valueAsNumber,b=$('#dateTo').valueAsNumber;if(!Number.isFinite(a+b)||b<a)return toast('Перевірте дати');if(link.isConnected)link.click();let count=0;allE('#balT tr').slice(1).forEach(r=>{let d=Date.parse(r.cells[0].innerText.split('.').reverse().join('-'));r.hidden=d<a||d>b;if(!r.hidden)count++});$('#balT .tfoot').textContent='Документів за період: '+count;allE('#per button').forEach(x=>x.classList.toggle('on',x===custom));custom.textContent=$('#dateFrom').value+' — '+$('#dateTo').value;debtChart(1+(b-a)/86400000);closeModal()}};allE('#per button').slice(0,3).forEach((b,i)=>b.addEventListener('click',()=>{allE('#balT tr').forEach(r=>r.hidden=false);custom.textContent='Свій період';$('#balT .tfoot').firstChild.textContent='Показано '+(m.querySelectorAll('#balT tr').length-1)+' з 15 документів'}))};
const origLogin=loginModal;loginModal=from=>{origLogin(from);let link=allE('#mbox a').find(x=>x.innerText.includes('Забули'));if(link){link.href='#';link.onclick=e=>{e.preventDefault();openModal('<div class="h2">Відновлення пароля</div><label>E-mail<input type="email" required class="inp" id="resetEmail"></label><div class="small muted">У демоверсії лист не надсилається.</div><button class="btn pri" id="recoverBtn">Продовжити</button><button class="btn ghost" id="returnLogin">Назад до входу</button>');$('#returnLogin').onclick=()=>loginModal(from);$('#recoverBtn').onclick=()=>{if(!$('#resetEmail').reportValidity())return;$('#recoverBtn').textContent='Демонстраційний запит створено';$('#recoverBtn').disabled=true}}}};
function checkPass(){let [old,next]=allE('#cabMain input[type=password]');if(!old.value||next.value.length<8||!/[0-9]/.test(next.value)||!/[a-zа-яіїє]/i.test(next.value)){next.focus();$('#pwh').textContent='Потрібно 8 символів, літери та цифри';return}old.value=next.value='';$('#pwh').textContent='Перевірку пройдено. Демо не зберігає паролі.'}
const oldSearch=doSearch;doSearch=()=>{if(!$('#q').value.trim()){$('#q').focus();$('#q').placeholder='Введіть назву або артикул';return}oldSearch()};
const oldQTab=qTab;qTab=(i,b)=>{oldQTab(i,b);if(i&&$('#qres'))$('#qres').innerHTML=''};
const prevBrands=filterHTML;filterHTML=brands=>{let tpl=document.createElement('template');tpl.innerHTML=prevBrands(brands);let more=tpl.content.querySelector('a.more');if(more){let box=more.parentNode;if(brands.length<=4)more.remove();else{box.classList.add('brandFold');more.removeAttribute('href');more.setAttribute('role','button');more.tabIndex=0;more.textContent='Показати ще '+(brands.length-4);more.setAttribute('onclick',"this.parentNode.classList.remove('brandFold');this.remove()");more.setAttribute('onkeydown',"if(event.key==='Enter')this.click()")}}return tpl.innerHTML};
const headerBase=header;
header=()=>{headerBase();let bar=$('#hdr .bar');let cart=$('#cartbtn');cart.dataset.count=cartCount();bar.insertAdjacentHTML('afterend',isW()?'<div class="mobileStock"><select aria-label="Склад і наявність" onchange="setMode(this.value)">'+[['in','Склад: '+S.wh+' · в наявності'],['order','Під замовлення'],['kyiv','Додатковий склад: Київ']].filter(([k])=>!kyivClient()||k==='in').map(([k,l])=>'<option value="'+k+'" '+(S.mode===k?'selected':'')+'>'+l+'</option>').join('')+'<optgroup label="Змінити склад">'+WHS.filter(x=>x!==S.wh).map(x=>'<option value="wh:'+x+'">Склад: '+x+'</option>').join('')+'</optgroup></select></div>':'');let top=$('#hdr .topbar .wrap');if(isW())top.insertAdjacentHTML('afterbegin','<a class="mobileDebt" href="#cab/balance">● Борг '+money(56687.5)+'</a>');let logo=bar.querySelector('.logo');logo.insertAdjacentHTML('afterend','<div class="mobileIcons"><button aria-label="Відкладені товари" onclick="mobileFav()">'+ic('heart',22)+'</button><button aria-label="Особистий кабінет" onclick="mobileUser(this)">'+ic('user',22)+'</button></div>')};
function mobileFav(){if(S.role==='guest')loginModal();else go('cab/fav')}
function mobileUser(el){if(S.role==='guest')loginModal();else userMenu(el)}
const basePdpMobile=pdp;pdp=id=>{basePdpMobile(id);let parts=$('.pdp2');if(!parts)return;let info=document.createElement('div');info.className='pdpDetails';for(let part of [...parts.children,$('.pterms')].filter(Boolean)){let d=document.createElement('details'),sum=document.createElement('summary');sum.textContent=part.querySelector('.h2')?.textContent||'Доставка і оплата';d.append(sum);let content=part.cloneNode(true);content.querySelector('.h2')?.remove();d.append(content);info.append(d)}parts.after(info);let back=$('.crumbs');if(back)back.insertAdjacentHTML('afterend','<a class="mobileBack" href="#catalog/'+P[id].cat+'">‹ '+CATS[P[id].cat][0]+'</a>')};
const origCartPage=cartPage;cartPage=()=>{origCartPage();let btn=$('.sum [onclick="toCheckout()"]');if(!btn)return;$('#app').insertAdjacentHTML('beforeend','<div class="mobileTotal"><div><small>До сплати</small><b>'+money(cartSum())+'</b></div><button class="btn pri sp" onclick="toCheckout()" '+(btn.disabled?'disabled':'')+'>'+ic('check',18)+' Оформити</button></div>');if(btn.disabled&&isW()){const sums={};for(const id of Object.keys(S.cart)){const k=kyivClient()?'in':P[id].avail;sums[k]=(sums[k]||0)+S.cart[id]*unitPrice(P[id])}const due=Object.values(sums).reduce((n,v)=>n+Math.max(0,MIN-v),0);if(due>0)document.querySelector('.mobileTotal').insertAdjacentHTML('beforeend','<small class="minTip">До мінімуму за складами бракує '+money(due)+'</small>')}};
const baseQuickParse=quickParse;quickParse=silent=>{let t=$('#qlist');if(!t)return;if(t.value.split(/\r?\n/).filter(x=>x.trim()).length>500){toast('Максимум 500 позицій','info');return}baseQuickParse(silent);allE('#qres a').filter(a=>a.innerText==='Виправити').forEach((a,i)=>{a.removeAttribute('onclick');a.href='#cab/quick';a.onclick=e=>{e.preventDefault();let rows=t.value.split('\n'),bad=rows.filter(l=>l.trim()&&!P.some(p=>visible(p)&&p.art===l.trim().split(/[\s;,]+/)[0])),line=bad[i]||'',start=t.value.indexOf(line);t.focus();t.setSelectionRange(start,start+line.length)}})};
const baseSetRole=setRole;setRole=r=>{if(S.role===r)return;S.qtyDraft={};S.promo=false;ck={del:0,pay:0,promo:''};if(location.hash==='#manager'||location.hash.startsWith('#cab/')||location.hash==='#checkout'||location.hash==='#pending')history.replaceState(null,'','#home');baseSetRole(r)};
const firstFav=favT;favT=(id,el)=>{firstFav(id,el);if(S.role!=='guest'&&location.hash==='#cab/fav')CAB.fav($('#cabMain'))};
const firstCatalog=catalog;catalog=(k,q)=>{firstCatalog(k,q);let dd=$('#sortdd');if(dd)dd.querySelector('button').setAttribute('aria-label','Сортування');let toolbar=$('.toolbar');if(toolbar){let f=toolbar.querySelector('button.mob');if(f){let n=['brand','chips','pk','cn','age'].reduce((a,k)=>a+S.f[k].size,0);if(n)f.append(' · '+n)}}};
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='pw')$('#mbox .pri')?.click();if(e.key==='Enter'&&e.target.id==='qa')e.target.parentNode.querySelector('button')?.click();if(e.key==='Escape')$('#sortdd')?.classList.remove('on')});
const oldHome=home;
home=()=>{oldHome();let root=$('#app .wrap');root.classList.add('homePage');let hero=root.querySelector('.hero');let links=document.createElement('nav');links.className='mobileTiles';links.innerHTML=[['grid','Каталог','catalog/all'],['star','Новинки','catalog/new'],['tag','Акції','catalog/sale'],['file','Замовлення',S.role==='guest'?'register':'cab/orders']].map(([icon,title,r])=>'<a href="#'+r+'"><span>'+ic(icon,20)+'</span>'+title+'</a>').join('');hero.before(links);let n=root.querySelector('a[href="#catalog/new"]:not(.mobileTiles a)');if(n){let extra=document.createElement('a');extra.href='#catalog/new15';extra.textContent='За 15 днів';extra.className='period15';n.before(extra)}let sl=$('#slides');let start;sl.addEventListener('touchstart',e=>start=e.touches[0].clientX,{passive:true});sl.addEventListener('touchend',e=>{let d=e.changedTouches[0].clientX-start;if(Math.abs(d)>35)slideTo((slideI+(d<0?1:2)+3)%3)},{passive:true});allE('.dots i',sl).forEach((el,i)=>{el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','Банер '+(i+1));el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();slideTo(i)}}});};
const prevFiltered=filtered;filtered=()=>{let result=prevFiltered();if(catKey==='new15'){for(let k of ['base','list'])result[k]=result[k].filter(p=>p.isNew||p.id%3===1)}return result};
const normalCatalog=catalog;catalog=(k,q)=>{if(k==='brands'){let brands=[...new Set(P.filter(visible).map(p=>p.brand))].sort((a,b)=>a.localeCompare(b,'uk'));$('#app').innerHTML='<div class="wrap page">'+crumbs([['Бренди']])+'<div class="h1">Бренди</div><div class="grid" style="margin:24px 0 56px">'+brands.map((b,i)=>'<button class="card" data-brand="'+i+'">'+safeTxt(b)+'</button>').join('')+'</div></div>';allE('[data-brand]').forEach(el=>el.onclick=()=>{S.f.brand=new Set([brands[+el.dataset.brand]]);S.page=1;go('catalog/all')});return}normalCatalog(k,q);if(k==='new15')$('#app .h1').textContent='Новинки за 15 днів'};
NAV.find(x=>x[0]==='Світові бренди')[1]='brands';
const storagePrefix='beles.ui.v3.';
function basketRead(role){try{return JSON.parse(localStorage.getItem(storagePrefix+role)||'null')}catch{return null}}
function basketWrite(){try{localStorage.setItem(storagePrefix+S.role,JSON.stringify({cart:S.cart,fav:[...S.fav]}))}catch{}}
function basketLoad(role){let v=basketRead(role);S.cart=Object.fromEntries(Object.entries(v?.cart||{}).filter(([id,q])=>P[id]&&Number.isInteger(q)&&q>0));S.fav=new Set((v?.fav||[7,13,22]).filter(id=>P[id]))}
const changeRole=setRole;setRole=r=>{if(r===S.role)return;basketWrite();changeRole(r);basketLoad(r);render()};
const originalLog=doLogin;doLogin=from=>{let guest=S.role==='guest',favs=[...S.fav],cart={...S.cart},before=S.role;originalLog(from);if(S.role===before)return;basketLoad(S.role);if(guest){favs.forEach(id=>S.fav.add(id));for(let [id,q] of Object.entries(cart))if(visible(P[id]))S.cart[id]=(S.cart[id]||0)+q;try{localStorage.removeItem(storagePrefix+'guest')}catch{}}basketWrite();render()};
const normalHeader=header;header=()=>{normalHeader();basketWrite()};
basketLoad(S.role);
const homeMore=home;home=()=>{homeMore();let t=$('.period15')?.parentNode.querySelector('.h2');if(t){t.tabIndex=0;t.setAttribute('role','link');t.onclick=()=>go('catalog/new');t.onkeydown=e=>{if(e.key==='Enter')t.click()}}};

const pagesB=[
['D01','Головна','home'],['D02','Категорії','hub'],['D03','Каталог','catalog/konstr'],['D04','Каталог списком','catalog/konstr'],['D05a','Пошукові підказки','home'],['D05b','Результати пошуку','search/конструктор'],['D06','Картка товару','product/36'],['D07','Кошик','cart'],['D08','Оформлення · гурт','checkout'],['D09','Оформлення · роздріб','checkout','retail'],['D10','Замовлення прийнято','done'],['D11','Вхід','login','guest'],['D12','Реєстрація','register','guest'],['D13','Заявку прийнято','pending','pending'],['D14','Огляд кабінету','cab/overview'],['D15','Мої замовлення','cab/orders'],['D16','Деталі замовлення','cab/order/4762211'],['D17','Взаєморозрахунки','cab/balance'],['D18','Часті покупки','cab/often'],['D18b','Популярні товари','cab/popular'],['D18c','Переглянуті','cab/viewed'],['D18d','Відкладені','cab/fav'],['D18e','Під замовлення','cab/preorder'],['D19','Швидке замовлення','cab/quick'],['D21','Персональні дані','cab/profile'],['D22','Експорт товарів','cab/feeds'],['D23','Мої фільтри','cab/filters'],['D24','Книга скарг і подяк','cab/complaints'],['D25','Кабінет менеджера','manager','manager'],['D26','Умови співпраці · FAQ','info'],['D27','Контакти','contacts'],['D28','Бренди','catalog/brands'],['D29','Сторінка бренду','brand/DOKA'],['D30','Новини','news'],['D15R','Замовлення · роздріб','cab/orders','retail'],['D21R','Профіль · роздріб','cab/profile','retail'],['D01G','Головна · гість','home','guest'],['D01R','Головна · роздріб','home','retail'],['D03G','Каталог · гість','catalog/konstr','guest'],['D03R','Каталог · роздріб','catalog/konstr','retail'],['D06G','Товар · гість','product/36','guest'],['D06R','Товар · роздріб','product/36','retail'],['D07G','Кошик · гість','cart','guest'],['D07R','Кошик · роздріб','cart','retail'],['M02','Меню каталогу','home'],['M04','Фільтри','catalog/konstr'],['OV1','Меню категорій','home'],['OV2','Меню клієнта','home'],['OV3','Сортування','catalog/konstr'],['MD01','Вхід для оформлення','cart','guest'],['MD02','Реєстрація клієнта','home','guest'],['MD03','Відновлення пароля','login','guest'],['MD04','Товар додано','product/36'],['MD05','Мінікошик','home'],['MD06','Інформація про доставку','product/36'],['MD07','Консультація','product/36'],['MD08','Сповіщення про наявність','product/36'],['MD09','Зберегти фільтри','catalog/konstr'],['MD10','Коментар до товару','cart'],['MD11','Поділ замовлень','cart'],['MD12','Налаштування cookies','home','guest'],['MD13','Швидке замовлення','home'],['MD15','Повторити замовлення','cab/orders'],['MD16','Запит на зміну','cab/order/4762213'],['MD17','Підтвердження видалення','cart'],['MD18','Статус доступу','pending','pending'],['MD19','Меню користувача','home'],['MD20','Повідомлення менеджеру','cab/overview']];
function uiPage(t,sub,body){$('#app').innerHTML='<div class="wrap page extra">'+crumbs([[t]])+head(t,sub)+body+'</div>'}
const brandList=()=>[...new Set(P.filter(visible).map(p=>p.brand))].sort((a,b)=>a.localeCompare(b,'uk'));
function hubPage(){uiPage('Каталог товарів','Оберіть категорію або перейдіть до всіх брендів.','<div class="hubGrid">'+Object.entries(CATS).map(([k,c])=>{let items=P.filter(p=>p.cat===k&&visible(p));return '<a class="card hublink" href="#catalog/'+k+'"><div><div class="h3">'+c[0]+'</div><div class="small muted">'+[...new Set(items.map(p=>p.brand))].slice(0,3).join(' · ')+'</div><span class="lnk">До товарів ›</span></div><img decoding="async" loading="lazy" src="'+items[0].img+'" alt=""></a>'}).join('')+'</div><div class="sech"><h2 class="h2">Світові бренди</h2><a href="#catalog/brands">Усі бренди ›</a></div><div class="brandgrid">'+brandList().slice(0,8).map(brandAnchor).join('')+'</div>')}
function brandAnchor(b){return '<a class="card bLink" href="#brand/'+encodeURIComponent(b)+'">'+safeTxt(b)+'</a>'}
function brandsPage(){uiPage('Бренди','Знайдіть виробника за назвою або першою літерою.','<input class="inp" id="brandSearch" placeholder="Пошук бренду"><div class="row alpha">'+['Усі',...new Set(brandList().map(b=>b[0].toUpperCase()))].map((l,i)=>'<button class="chip '+(i?'':'on')+'">'+safeTxt(l)+'</button>').join('')+'</div><div class="brandgrid" id="brandResults"></div>');let active='';function upd(){let v=$('#brandSearch').value.toLowerCase();$('#brandResults').innerHTML=brandList().filter(b=>b.toUpperCase().startsWith(active)&&b.toLowerCase().includes(v)).map(brandAnchor).join('')||'<div class="muted">Брендів не знайдено</div>'}$('#brandSearch').oninput=upd;allE('.alpha button').forEach((b,i)=>b.onclick=()=>{active=i?b.textContent:'';allE('.alpha button').forEach(x=>x.classList.toggle('on',x===b));upd()});upd()}
function brandPage(b){let l=P.filter(p=>visible(p)&&p.brand===b);uiPage(safeTxt(b),'Товари бренду · '+l.length,'<a class="lnk" href="#catalog/brands">‹ Усі бренди</a><div class="grid">'+l.map(card).join('')+'</div>')}
function contactsPage(){uiPage('Контакти','Пн–Пт · 09:00–18:00','<div class="contactBand"><div><div class="small">Відділ продажів</div><a href="tel:+380680027776">+38 (068) 002-77-76</a></div><div><div class="small">Пошта</div><a href="mailto:info@beles.com.ua">info@beles.com.ua</a></div><button class="btn pri" onclick="msgMgr()">Написати менеджеру</button></div><div class="h2">Склади</div><div class="grid">'+['Львів','Київ','Хмельницький','Мукачево'].map(c=>'<div class="card col">'+ic('wh',26)+'<h3 class="h3">'+c+'</h3><span class="small muted">Уточніть час і адресу самовивозу до виїзду.</span><a class="lnk" href="tel:+380680027776">Зателефонувати ›</a></div>').join('')+'</div><a href="#info" class="lnk">Умови співпраці та відповіді на запитання ›</a>')}
function newsPage(){uiPage('Новини','Оновлення асортименту, пропозиції та поради для клієнтів.','<div class="grid c3">'+[['Новинки за останні 7 днів','Перегляньте нові товари та доступні варіанти замовлення.','catalog/new',6],['Спеціальні пропозиції','Добірка акційних товарів для вашого магазину.','catalog/sale',30],['Як замовити за артикулами','Вставте список або завантажте таблицю з кількістю товару.',isW()?'cab/quick':'info',36]].map(([n,d,r,id])=>'<a class="card newsBox" href="#'+r+'"><img decoding="async" loading="lazy" src="'+P[id].img+'" alt=""><div class="h3">'+n+'</div><p class="muted">'+d+'</p><span class="lnk">Переглянути ›</span></a>').join('')+'</div>')}
function loginPage(){loginModal(false);let body=$('#mbox');let col=document.createElement('div');col.className='card col loginPage';while(body.firstChild)col.append(body.firstChild);closeModal();uiPage('Кабінет клієнта','Увійдіть, щоб переглянути замовлення та збережені товари.','<div class="loginGrid"><div class="col joinCard"><div class="h2">Вперше у БЕЛЕС?</div><p>Створіть роздрібний акаунт або залиште заявку на гуртову співпрацю.</p><a class="btn yel" href="#register">Зареєструватися</a><a class="lnk" href="#info">Умови співпраці ›</a></div></div>');col.querySelector('.ibtn')?.remove();$('.loginGrid').prepend(col)}
CABW.splice(CABW.findIndex(x=>x[0]==='often')+1,0,['popular','Популярні товари','star'],['preorder','Під замовлення','clock']);
CAB.popular=m=>m.innerHTML=head('Популярні товари','Добірка з каталогу')+'<div class="grid c3">'+P.filter(p=>visible(p)&&(p.top||p.isNew)).slice(0,6).map(card).join('')+'</div>';
CAB.preorder=m=>m.innerHTML=head('Під замовлення','Строк постачання уточнить менеджер')+'<div class="grid c3">'+P.filter(p=>visible(p)&&p.avail==='order').map(card).join('')+'</div>';
const baseRouteB=route;
route=keep=>{let [r,a]=location.hash.slice(1).split('/');closeModal();closeDrawer();toggleMega(false);let action=({hub:hubPage,contacts:contactsPage,news:newsPage,login:loginPage,brand:()=>brandPage(decodeURIComponent(a||''))})[r];if(r==='catalog'&&a==='brands')action=brandsPage;if(action){clearInterval(slideT);action();if(!keep)scrollTo(0,0)}else baseRouteB(keep);appendB()};
function appendB(){for(let a of allE('a[href="#info"]')){let t=a.textContent.trim();if(t==='Новини')a.href='#news';if(t==='Контакти'||t.includes('9:00–18:00'))a.href='#contacts'}for(let a of allE('a[href="#catalog/all"]'))if(['Карта сайту','Усі категорії','Каталог'].includes(a.textContent.trim().replace('›','').trim()))a.href='#hub';
let p=$('.pinfo');if(p&&!p.querySelector('.productHelp'))p.insertAdjacentHTML('beforeend','<div class="productHelp"><button onclick="demoDialog(7)">Замовити по телефону</button><button onclick="demoDialog(8)">Сповістити про наявність</button><button onclick="demoDialog(6)">Доставка і оплата</button></div>');for(let r of allE('.cl[id]')){if(!r.querySelector('.lineNote')){let a=r.querySelector('a');if(a)a.insertAdjacentHTML('afterend','<button class="lineNote" onclick="lineComment('+Number(r.id.slice(2))+')">'+safeTxt(S.notes?.[r.id.slice(2)]||'Додати коментар')+'</button>')}}
if($('.blk')&&!$('.blocksHelp'))$('.sum').insertAdjacentHTML('beforeend','<button class="lnk blocksHelp" onclick="demoDialog(11)">Як ділиться замовлення?</button>');
if($('#cartbtn'))$('#cartbtn').oncontextmenu=e=>{e.preventDefault();demoDialog(5)};if($('.loginPage'))$('.loginPage #pw').onkeydown=e=>{if(e.key==='Enter'){e.stopPropagation();doLogin(false)}}}
function lineComment(id){openModal('<div class="h2">Коментар до товару</div><b>'+safeTxt(P[id].name)+'</b><textarea class="inp" maxlength="240" id="lineText" placeholder="Побажання до позиції"></textarea><button class="btn pri" id="saveNote">Зберегти</button><button class="btn ghost" onclick="closeModal()">Закрити</button>');$('#lineText').value=S.notes?.[id]||'';$('#saveNote').onclick=()=>{S.notes=S.notes||{};S.notes[id]=$('#lineText').value.trim();closeModal();render()}}
function demoDialog(n){let id=Number(Object.keys(S.cart)[0]||36);let title=pagesB.find(x=>x[0]==='MD'+String(n).padStart(2,'0'))?.[1]||'БЕЛЕС',content='',button='Зрозуміло',ok=closeModal;
if(n===1)return loginModal(true);if(n===2){content='Оберіть статус покупця. Для гуртового доступу потрібне підтвердження менеджера.';button='Заповнити форму';ok=()=>{closeModal();go('register')}}
if(n===3){content='<label>Електронна пошта або телефон<input id="restoreB" class="inp" placeholder="E-mail або +380"></label><p class="small muted">Демонстраційний режим без відправлення коду.</p>';button='Продовжити';ok=()=>{if(!/@|\d{9}/.test($('#restoreB').value))return $('#restoreB').focus();closeModal();toast('Демо-запит створено')}}
if(n===4||n===5){content=Object.entries(S.cart).map(([i,q])=>'<a href="#product/'+i+'" class="row"><img decoding="async" loading="lazy" width="56" height="56" style="object-fit:contain" src="'+P[i].img+'"><span class="sp small">'+safeTxt(P[i].name)+' × '+q+'</span><b>'+money(unitPrice(P[i])*q)+'</b></a>').join('')+'<div class="h3">Разом '+money(cartSum())+'</div>';button='До кошика';ok=()=>{closeModal();go('cart')}}
if(n===6)content=isW()?'Спосіб доставки залежить від вашого складу. Оплата — за умовами договору. Строки постачання підтвердить менеджер.':'Доставка Новою поштою. Під час оформлення виберіть місто, відділення і спосіб оплати.';
if(n===7||n===8||n===16){content='<div class="small muted">'+(n===16?'Вкажіть номер замовлення та бажані зміни.':safeTxt(P[+location.hash.split('/')[1]]?.name||P[36].name))+'</div><label>Телефон або e-mail<input id="contactB" class="inp" placeholder="+380"></label><textarea id="textB" class="inp" placeholder="Коментар"></textarea>';button='Зберегти запит';ok=()=>{if(!$('#contactB').value.trim())return $('#contactB').focus();savedMessages.push([title,$('#textB').value.trim()]);closeModal();toast('Запит збережено в демоверсії')}}
if(n===9)return saveFilters();if(n===10)return lineComment(id);if(n===11)content='Товари в наявності, під замовлення та з додаткового складу в Києві оформляються окремо. Кожна група має власну суму й номер.';
if(n===12){content='<p>Налаштуйте використання даних на цьому пристрої. У прототипі аналітика та реклама не завантажуються.</p><label><input type="checkbox" disabled checked> Необхідні</label><label><input type="checkbox" id="statsB"> Статистика</label><label><input type="checkbox" id="adsB"> Маркетинг</label>';button='Зберегти вибір';ok=()=>{try{localStorage.setItem("beles-consent",JSON.stringify([$("#statsB").checked,$("#adsB").checked]))}catch{}closeModal()}}
if(n===13){content='Додайте товари артикулами. Підтримуються список, ручне введення й файл XLSX або CSV.';button='Перейти до введення';ok=()=>{closeModal();go('cab/quick')}}
if(n===15){content='Додати доступні товари із замовлення № 4762211 до кошика?';button='Повторити';ok=()=>{closeModal();repeatOrder('4762211');go('cart')}}
if(n===17){content='Видалити з кошика «'+safeTxt(P[id].name)+'»?';button='Видалити';ok=()=>{closeModal();cartRm(id)}}
if(n===18)content='Заявку отримано. До підтвердження гуртового доступу діють умови для роздрібних клієнтів.';if(n===19)return userMenu($('[onclick="userMenu(this)"]'));if(n===20)return msgMgr();
openModal('<div class="row"><div class="h2 sp">'+title+'</div><button class="ibtn" onclick="closeModal()">'+ic('close')+'</button></div>'+content+'<button class="btn pri" id="modalOkB">'+button+'</button><button class="btn ghost" onclick="closeModal()">Закрити</button>');$('#modalOkB').onclick=ok;
if(n===12)try{let v=JSON.parse(localStorage.getItem('beles-consent')||'[false,false]');$('#statsB').checked=v[0];$('#adsB').checked=v[1]}catch{}}
function displayB(k){let [code,n,r,role='wholesale']=pagesB.find(a=>a[0]===k)||pagesB[0];S.role=role;S.imp=false;S.mode='in';S.wh='Львів';S.cur='UAH';S.view=k==='D04'?'list':'grid';S.f={brand:new Set(),price:[0,6000],chips:new Set(),pk:new Set(),cn:new Set(),age:new Set()};S.page=1;S.more=0;S.cart=['cart','checkout'].includes(r)||['MD04','MD05'].includes(k)?role==='wholesale'?{1:8,2:10,4:1,36:20}:{1:1,6:1,36:1}:{};S.lastOrders=[{no:'4762213',k:'in',sum:5168.8},{no:'4762214',k:'order',sum:2234.4},{no:'4762215',k:'kyiv',sum:3438.4}];history.pushState(null,'','#'+r);render();scrollTo(0,0);if(k==='D05a'){let q=$('#q');q.value='конструктор';q.dispatchEvent(new Event('input'))}if(k==='M02')burger();if(k==='M04')openFilters();if(k==='OV1')toggleMega(true);if(k==='OV2')userMenu($('[onclick="userMenu(this)"]'));if(k==='OV3')$('#sortdd')?.classList.add('on');if(k.startsWith('MD'))demoDialog(+k.slice(2));$('#demobar').classList.add('min')}
function guideB(){openModal('<div class="row"><div class="h2 sp">Екрани прототипу</div><button class="ibtn" onclick="closeModal()">'+ic('close')+'</button></div><div class="small muted">Нумерація Wireframes · демонстраційні дані. Вибір екрана змінює роль і вміст демокошика.</div><input id="routeFilter" class="inp" placeholder="Номер або назва екрана"><div id="screenIndex">'+pagesB.map(([k,t])=>'<button data-k="'+k+'"><b>'+k+'</b><span>'+t+'</span></button>').join('')+'</div>');let l=allE('#screenIndex button');l.forEach(x=>x.onclick=()=>displayB(x.dataset.k));$('#routeFilter').oninput=e=>l.forEach(x=>x.hidden=!x.textContent.toLowerCase().includes(e.target.value.toLowerCase()))}
$('#demobar .dtog').insertAdjacentHTML('afterend','<button onclick="guideB()">Екрани</button><button onclick="demoDialog(12)">Cookies</button>');

const brandLogos={"Bambi":"assets/img/1242bc3b8800.webp","El Camino":"assets/img/81612ccbf55a.webp","DOKA":"assets/img/e9b1adffe1f8.webp","Hola":"assets/img/bef0ab6a5608.webp","WinFun":"assets/img/c5164fa5e3f9.webp"};
function brandTile(b){let label=safeTxt(b);return '<a class="card bLink brandTile" href="#brand/'+encodeURIComponent(b)+'" aria-label="'+label+'">'+(brandLogos[b]?'<img decoding="async" loading="lazy" width="112" height="98" src="'+brandLogos[b]+'" alt="'+label+'">':'<b>'+label+'</b>')+'</a>'}
brandAnchor=brandTile;
function brandStrip(){
  const host=$('#app .tiles')?.closest('.sec')||$('#app .bn2')||$('#app .sec');
  if(!host||$('#brandRail'))return;
  const featured=['Bambi','El Camino','DOKA','WinFun','Hola'];
  host.insertAdjacentHTML('afterend','<section class="sec brandStrip" aria-label="ТОП бренди"><div class="brandHeading"><h2 class="h2">ТОП бренди</h2><a href="#catalog/brands">Усі бренди</a></div><div id="brandRail">'+featured.map(brandTile).join('')+'</div></section>');
}
const previousHomeB=home;home=()=>{previousHomeB();brandStrip()};
const originalCardB=card;
card=p=>originalCardB(p).replace('id="pc'+p.id+'"','data-product-card="'+p.id+'"');
refreshCard=id=>{
  for(const tile of document.querySelectorAll('[data-product-card="'+Number(id)+'"]')) tile.outerHTML=card(P[id]);
  const purchase=$('#pdpBuy');
  if(purchase&&Number(purchase.dataset.id)===Number(id))renderPDPbuy(P[id]);
};
function selectionB(title,route,products){
  return '<section class="sec selection"><div class="brandHeading"><h2 class="h2">'+title+'</h2><a href="#'+route+'">Дивитися всі</a></div><div class="selectionRail" aria-label="'+title+'">'+products.slice(0,4).map(card).join('')+'</div></section>';
}
const homeWithBrandsB=home;
home=()=>{
  homeWithBrandsB();
  const page=$('#app>.wrap');
  if(!page)return;
  const categories=page.querySelector('.tiles');
  if(categories){
    categories.classList.add('photoCategories');
    const samples=[36,12,24,7,18,16];
    for(const [i,tile] of [...categories.children].entries()){
      const item=P[samples[i]];
      if(item)tile.insertAdjacentHTML('afterbegin','<img decoding="async" src="'+item.img+'" alt="" loading="lazy">');
    }
  }
  page.querySelectorAll(':scope > .bn2, :scope > .sec:has(> .grid)').forEach(section=>section.remove());
  const products=P.filter(p=>visible(p)&&inMode(p));
  const newest=products.filter(p=>p.isNew),sale=products.filter(p=>p.sale||p.top);
  page.insertAdjacentHTML('beforeend',selectionB('Новинки за 7 днів','catalog/new',newest)+selectionB('Спеціальні пропозиції','catalog/sale',sale));
  const content=$('#app').innerHTML;
  newsPage();
  const news=$('#app .newsBox')?.parentElement?.outerHTML||'';
  $('#app').innerHTML=content;
  $('#app>.wrap').insertAdjacentHTML('beforeend','<section class="sec homeNews"><div class="brandHeading"><h2 class="h2">Новини</h2><a href="#news">Усі новини</a></div>'+news+'</section>');
};
const originalFooterB=footer;
footer=()=>{
  originalFooterB();
  const contact=$('#foot a[href^="mailto:"]')?.parentElement;
  if(contact)contact.insertAdjacentHTML('beforeend','<div class="socialB"><a href="https://t.me/beles_ukraine" target="_blank" rel="noopener noreferrer">Telegram</a><a href="https://www.facebook.com/beles.com.ua" target="_blank" rel="noopener noreferrer">Facebook</a></div>');
};
const pageScrollButtonB=document.createElement('button');
pageScrollButtonB.type='button';
pageScrollButtonB.className='pageScrollB';
pageScrollButtonB.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
document.body.append(pageScrollButtonB);
function syncPageScrollB(){
  const down=scrollY<=12;
  pageScrollButtonB.hidden=document.documentElement.scrollHeight-innerHeight<=12;
  pageScrollButtonB.dataset.direction=down?'down':'up';
  const name=down?'До кінця сторінки':'На початок сторінки';
  pageScrollButtonB.setAttribute('aria-label',name);
  pageScrollButtonB.title=name;
}
pageScrollButtonB.addEventListener('click',()=>{
  const down=pageScrollButtonB.dataset.direction==='down';
  glideB(down);
});
/* Як на belesbrands.com.ua: власна анімація без затримки — рух стартує на повній швидкості й м'яко гальмує (ease-out sine), 450–1100 мс */
let glideIdB=0;
function stopGlideB(){cancelAnimationFrame(glideIdB);glideIdB=0;document.documentElement.style.scrollBehavior=''}
['wheel','touchstart','keydown'].forEach(ev=>addEventListener(ev,stopGlideB,{passive:true}));
function glideB(down){
  stopGlideB();
  const max=()=>document.documentElement.scrollHeight-innerHeight;
  const target=()=>down?max():0;
  const jump=y=>scrollTo({top:y,behavior:'instant'});
  const y0=scrollY,dist=Math.abs(target()-y0);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||dist<2){jump(target());return}
  const dur=Math.min(1100,Math.max(450,350+dist*.22)),t0=performance.now();
  document.documentElement.style.scrollBehavior='auto';
  const step=now=>{
    const t=Math.min(1,(now-t0)/dur),e=Math.sin(t*Math.PI/2);
    /* ціль перераховуємо кожен кадр — якщо сторінка доросла (ліниві картинки), доїжджаємо до нового низу */
    jump(y0+(target()-y0)*e);
    if(t<1)glideIdB=requestAnimationFrame(step);else stopGlideB();
  };
  glideIdB=requestAnimationFrame(step);
}
addEventListener('scroll',syncPageScrollB,{passive:true});
addEventListener('resize',syncPageScrollB);
new ResizeObserver(syncPageScrollB).observe(document.body);
syncPageScrollB();
const siteLogoB=document.querySelector('#foot .logo img,#hdr .logo img');
if(siteLogoB){const icon=document.createElement('link');icon.rel='icon';icon.href='assets/img/favicon.svg?v=2';document.head.append(icon)}
const applyFaviconB=()=>{const logo=document.querySelector('#foot .logo img,#hdr .logo img');if(!logo)return;let icon=document.querySelector('link[rel="icon"]');if(!icon){icon=document.createElement('link');icon.rel='icon';document.head.append(icon)}icon.href='assets/img/favicon.svg?v=2'};
document.addEventListener('DOMContentLoaded',applyFaviconB,{once:true});

function referencesB(){
  uiPage('Референси','Зразки для вітрини та каталогу BELES','<div class="grid c3"><a class="card newsBox" href="https://chudo-ostriv.com.ua/ua/" target="_blank" rel="noopener noreferrer"><div class="h3">Чудо Острів</div><p>Лента логотипів, товарні добірки з прокручуванням і позначки на картках.</p></a><a class="card newsBox" href="https://beles.com.ua/ua/" target="_blank" rel="noopener noreferrer"><div class="h3">BELES</div><p>Офіційні контакти, фірмове оформлення та навігація.</p></a></div>');
}
const routeWithHomeB=route;
route=keep=>{if(location.hash==='#references'){referencesB();if(!keep)scrollTo(0,0);return}routeWithHomeB(keep)};
$('#demobar .dtog').insertAdjacentHTML('afterend','<button type="button" onclick="go(\'references\')">Референси</button>');

const baseCatalogLayoutB=catalog;
catalog=(key,query)=>{
  baseCatalogLayoutB(key,query);
  const page=$('#app>.wrap');
  const catalogGrid=page?.querySelector('.cat');
  if(!catalogGrid)return;
  page.classList.add('catalogB');
  const {base,list}=filtered();
  const heading=page.querySelector('.h1')?.parentElement;
  const count=heading?.querySelector('.muted');
  if(count)count.textContent=new Intl.NumberFormat('uk-UA').format(list.length)+' товарів';
  const brands=[...new Set(base.map(product=>product.brand))].slice(0,10);
  if(!brands.length)return;
  const rail=document.createElement('section');
  rail.className='catalogBrandsB';
  rail.setAttribute('aria-label','Бренди в категорії');
  rail.innerHTML='<div class="brandHeading"><h2 class="h3">Бренди в категорії</h2><a href="#catalog/brands">Усі бренди</a></div><div class="catalogBrandRailB"></div>';
  const listElement=rail.lastElementChild;
  for(const brand of brands){
    const button=document.createElement('button');
    button.type='button';
    button.className='chip';
    button.textContent=brand;
    button.setAttribute('aria-pressed',String(S.f.brand.has(brand)));
    button.addEventListener('click',()=>{
      if(S.f.brand.has(brand))S.f.brand.delete(brand);else S.f.brand.add(brand);
      S.page=1;S.more=0;render();
    });
    listElement.append(button);
  }
  catalogGrid.before(rail);
};
const networkTabsB=[
  ['company','Компанія'],['points','Торгові точки'],['users','Користувачі'],['orders','Замовлення мережі'],['templates','Шаблони'],['journal','Журнал дій']
];
const networkPointsB=[
  {id:'lv',name:'Львів · Центр',code:'LV-01',warehouse:'Львів',active:true,approval:true},
  {id:'mk',name:'Мукачево · Центр',code:'MK-01',warehouse:'Мукачево',active:true,approval:false},
  {id:'new',name:'Хмельницький · Поділ',code:'HM-02',warehouse:'Хмельницький',active:false,approval:true}
];
const networkRolesB={owner:'Власник',admin:'Адмін',buyer:'Закупівельник'};
const networkStateB={role:'owner',point:'lv',filter:'all',users:[{name:'Олена Коваль',role:'owner',points:['lv','mk']}],orders:[{id:1001,point:'lv',author:'Олена Коваль',state:'review',qty:12,total:4800},{id:1002,point:'mk',author:'Олена Коваль',state:'sent',qty:8,total:3200}],events:[],baskets:{},templates:[]};
const networkStatusesB={draft:'Чернетка',review:'На погодженні',sent:'Погоджено',rejected:'Відхилено'};
function networkRoleB(){return networkStateB.role!=='buyer'}
function networkPointB(id){return networkPointsB.find(point=>point.id===id)}
function networkLogB(detail){networkStateB.events.unshift({detail,time:new Date().toLocaleTimeString('uk-UA',{hour:'2-digit',minute:'2-digit'})})}
function networkSetB(key,value){networkStateB[key]=value;if(networkStateB.role==='buyer')networkStateB.point='lv';route(true)}
function networkFormB(title,fields,save){
  openModal('<form id="networkForm" class="col"><h2 class="h2">'+title+'</h2>'+fields+'<div class="row"><button class="btn pri" type="submit">Зберегти</button><button class="btn sec" type="button" onclick="closeModal()">Скасувати</button></div></form>');
  $('#networkForm').onsubmit=event=>{event.preventDefault();if(save(Object.fromEntries(new FormData(event.currentTarget)))===false)return;closeModal();route(true)};
}
function networkPointFormB(){
  if(!networkRoleB())return;
  networkFormB('Додати торгову точку','<label>Назва<input class="inp" name="name" required></label><label>Код точки<input class="inp" name="code" required></label><label>Адреса доставки<input class="inp" name="address" required></label><label>Контактний телефон<input class="inp" name="phone" type="tel" required></label><label class="row"><input type="checkbox" name="approval"> Потрібне погодження</label>',data=>{
    if(networkPointsB.some(point=>point.code.toLowerCase()===data.code.trim().toLowerCase())){toast('Код точки вже використовується');return false}
    networkPointsB.push({...data,id:'point'+Date.now(),warehouse:'Уточнює менеджер',active:false,approval:!!data.approval});networkLogB('Створено точку '+data.code);
  });
}
function networkInviteB(){
  if(!networkRoleB())return;
  networkFormB('Запросити користувача','<label>E-mail<input name="email" class="inp" type="email" required></label><label>Роль<select class="inp" name="role"><option value="buyer">Закупівельник</option><option value="admin">Адмін</option></select></label><fieldset><legend>Торгові точки</legend>'+networkPointsB.filter(p=>p.active).map(p=>'<label class="row"><input type="checkbox" name="point_'+p.id+'" checked> '+safeTxt(p.name)+'</label>').join('')+'</fieldset>',data=>{
    const assigned=Object.keys(data).filter(key=>key.startsWith('point_')).map(key=>key.slice(6));
    if(!assigned.length){toast('Оберіть хоча б одну точку');return false}
    networkStateB.users.push({name:data.email,role:data.role,points:assigned,invited:true});networkLogB('Підготовлено запрошення');toast('Демо: лист не надіслано');
  });
}
function networkDecideB(id,approved){
  const order=networkStateB.orders.find(item=>item.id===id);
  if(!networkRoleB()||order?.state!=='review')return;
  if(!approved){networkFormB('Відхилити замовлення','<label>Причина<textarea class="inp" name="reason" required></textarea></label>',data=>{if(!data.reason.trim())return false;order.state='rejected';order.reason=data.reason;networkLogB('Відхилено № '+id)});return}
  order.state='sent';networkLogB('Погоджено № '+id);route(true);
}
function networkBasketB(){const key=networkStateB.role+'|'+networkStateB.point;return networkStateB.baskets[key]??={qty:0}}
function networkAddB(count){const point=networkPointB(networkStateB.point);if(!point?.active)return;networkBasketB().qty=Math.max(0,networkBasketB().qty+count);route(true)}
function networkCheckoutB(){
  const point=networkPointB(networkStateB.point),basket=networkBasketB();
  if(!point?.active||!basket.qty)return;
  const state=point.approval&&!networkRoleB()?'review':'sent';
  networkStateB.orders.unshift({id:Date.now()%1000000,point:point.id,author:networkRolesB[networkStateB.role],state,qty:basket.qty,total:basket.qty*400});
  basket.qty=0;networkLogB('Створено замовлення для '+point.code);go('network/orders');
}
function networkRepeatB(id,template=false){
  const list=template?networkStateB.templates:networkStateB.orders;
  const row=list.find(item=>item.id===id);
  if(!row||(!networkRoleB()&&row.point!=='lv')||!networkPointB(networkStateB.point)?.active)return;
  networkAddB(row.qty);toast('Позиції додано до кошика поточної точки');
}
function networkTemplateB(id){
  const row=networkStateB.orders.find(item=>item.id===id);
  if(!row||(!networkRoleB()&&row.point!=='lv'))return;
  networkFormB('Зберегти шаблон','<label>Назва шаблону<input name="name" class="inp" required></label>',data=>{
    networkStateB.templates.push({...row,id:Date.now(),name:data.name});networkLogB('Збережено шаблон');
  });
}
function networkTableB(headers,rows){
  return '<div class="networkTableB"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function networkPageB(tab){
  const allowed=networkRoleB()?networkTabsB:networkTabsB.filter(([key])=>['company','orders','templates'].includes(key));
  if(!allowed.some(([key])=>key===tab))tab='company';
  const title=allowed.find(([key])=>key===tab)[1];
  const points=networkRoleB()?networkPointsB:networkPointsB.filter(point=>point.id==='lv');
  const orders=networkStateB.orders.filter(order=>points.some(point=>point.id===order.point));
  const point=networkPointB(networkStateB.point);
  const basket=networkBasketB();
  let content='';
  if(tab==='company')content='<div class="networkCardsB"><div class="card"><span class="muted">Гуртовий клієнт</span><h2>Мережа «Іграшка»</h2><p>Склад компанії · Львів</p></div><div class="card"><span class="muted">Активні точки</span><h2>'+points.filter(p=>p.active).length+'</h2><a href="#network/orders">Замовлення мережі ›</a></div><div class="card"><span class="muted">На погодженні</span><h2>'+orders.filter(o=>o.state==='review').length+'</h2><a href="#network/orders">Перейти до замовлень ›</a></div></div>';
  if(tab==='points')content='<button class="btn pri" onclick="networkPointFormB()">Додати точку</button>'+networkTableB(['Торгова точка','Код','Склад','Статус','Погодження'],points.map(p=>[safeTxt(p.name),safeTxt(p.code),safeTxt(p.warehouse),p.active?'Активна':'На перевірці',p.approval?'Обов’язкове':'Без погодження']));
  if(tab==='users')content='<button class="btn pri" onclick="networkInviteB()">Запросити користувача</button>'+networkTableB(['Користувач','Роль','Точки','Статус'],networkStateB.users.map(user=>[safeTxt(user.name),networkRolesB[user.role],user.points.map(id=>safeTxt(networkPointB(id)?.code||'')).join(', '),user.invited?'Запрошено':'Активний']));
  if(tab==='orders')content='<label>Статус <select class="inp" onchange="networkSetB(\'filter\',this.value)"><option value="all">Усі статуси</option>'+Object.entries(networkStatusesB).map(([key,value])=>'<option value="'+key+'" '+(networkStateB.filter===key?'selected':'')+'>'+value+'</option>').join('')+'</select></label>'+networkTableB(['Замовлення','Точка','Користувач','Сума','Статус','Дії'],orders.filter(o=>networkStateB.filter==='all'||o.state===networkStateB.filter).map(o=>['№ '+o.id,safeTxt(networkPointB(o.point).code),safeTxt(o.author),o.total.toLocaleString('uk-UA')+' ₴','<span class="networkStatusB">'+networkStatusesB[o.state]+'</span>'+(o.reason?'<small>'+safeTxt(o.reason)+'</small>':''),'<div class="networkActionsB">'+(networkRoleB()&&o.state==='review'?'<button class="btn pri s" onclick="networkDecideB('+o.id+',true)">Погодити</button><button class="btn sec s" onclick="networkDecideB('+o.id+',false)">Відхилити</button>':'')+'<button class="btn sec s" onclick="networkRepeatB('+o.id+')">Повторити</button><button class="btn sec s" onclick="networkTemplateB('+o.id+')">Зберегти шаблон</button></div>']));
  if(tab==='templates')content=networkStateB.templates.length?networkTableB(['Шаблон','Кількість','Дії'],networkStateB.templates.filter(t=>networkRoleB()||t.point==='lv').map(t=>[safeTxt(t.name),t.qty,'<button class="btn sec s" onclick="networkRepeatB('+t.id+',true)">Додати до кошика</button>'])):'<div class="card networkEmptyB">Збережіть шаблон із замовлення мережі.</div>';
  if(tab==='journal')content=networkStateB.events.length?networkTableB(['Час','Дія'],networkStateB.events.map(e=>[e.time,safeTxt(e.detail)])):'<div class="card networkEmptyB">У журналі поки немає дій.</div>';
  uiPage(title,'Демонстраційний кабінет торгової мережі','<div class="networkB"><div class="networkContextB"><label>Демо-роль<select class="inp" onchange="networkSetB(\'role\',this.value)">'+Object.entries(networkRolesB).map(([key,value])=>'<option value="'+key+'" '+(networkStateB.role===key?'selected':'')+'>'+value+'</option>').join('')+'</select></label><label>Поточна точка<select class="inp" onchange="networkSetB(\'point\',this.value)">'+points.map(p=>'<option value="'+p.id+'" '+(networkStateB.point===p.id?'selected':'')+'>'+safeTxt(p.name)+'</option>').join('')+'</select></label><div><span class="muted">Кошик точки</span><b>'+basket.qty+' шт.</b></div></div><div class="networkGridB"><nav class="networkNavB" aria-label="Кабінет мережі">'+allowed.map(([key,name])=>'<a '+(key===tab?'aria-current="page"':'')+' href="#network/'+key+'">'+name+'</a>').join('')+'</nav><section class="networkMainB">'+content+'<div class="card networkBasketB"><h2 class="h3">Кошик · '+safeTxt(point?.name||'')+'</h2><p class="muted">'+(point?.active?'Демонстраційний товар · 400 ₴ за шт.':'Точка очікує підтвердження менеджером.')+'</p><div class="networkActionsB"><button class="btn sec s" '+(!point?.active||!basket.qty?'disabled':'')+' onclick="networkAddB(-1)" aria-label="Зменшити кількість">−</button><b>'+basket.qty+' шт.</b><button class="btn sec s" '+(!point?.active?'disabled':'')+' onclick="networkAddB(1)" aria-label="Збільшити кількість">+</button><button class="btn pri s" '+(!point?.active||!basket.qty?'disabled':'')+' onclick="networkCheckoutB()">'+(point?.approval&&!networkRoleB()?'На погодження':'Оформити замовлення')+'</button></div></div></section></div></div>');
}
const networkRouteB=route;
route=keep=>{
  const path=location.hash.slice(1);
  if(path.startsWith('network/')){closeModal();closeDrawer();clearInterval(slideT);networkPageB(path.split('/')[1]);if(!keep)scrollTo(0,0);return}
  networkRouteB(keep);
  const cabTitle=$('#cabMain>.h1')||$('#cabMain');
  if(isW()&&cabTitle&&!$('#networkEntryB'))cabTitle.insertAdjacentHTML('afterbegin','<a id="networkEntryB" class="btn sec s" href="#network/company">Кабінет мережі</a>');
};
for(const [i,[tab,title]] of networkTabsB.entries())pagesB.push(['N0'+(i+1),title,'network/'+tab]);
$('#demobar .dtog').insertAdjacentHTML('afterend','<button onclick="go(\'network/company\')">Кабінет мережі</button>');

const networkExtraTabsB=[['approve','Погодження'],['copy','Копіювання'],['report','Звіти'],['alerts','Сповіщення'],['imports','Імпорт']];
networkTabsB.push(...networkExtraTabsB);
const networkExtraFiltersB={point:'',author:'',warehouse:'',from:'',to:'',minimum:'',maximum:''};
let networkSelectionB=new Set();
let networkNoticeB=[];
function networkDraftIdB(){return Math.max(1000,...networkStateB.orders.map(order=>order.id))+1}
function networkVisibleOrdersB(){
  return networkStateB.orders.filter(order=>networkRoleB()||order.point==='lv');
}
function networkOrderAllowedB(id){return networkVisibleOrdersB().find(order=>order.id===Number(id))}
function networkNotifyB(message){networkNoticeB.unshift({message,time:new Date().toLocaleString('uk-UA'),read:false})}
const networkBaseLogB=networkLogB;
networkLogB=detail=>{networkBaseLogB(detail);networkNotifyB(detail)};
function networkFilterOrdersB(){
  const {point,author,warehouse,from,to,minimum,maximum}=networkExtraFiltersB;
  return networkVisibleOrdersB().filter(order=>{
    const date=order.date||'2026-12-11';
    return (!point||order.point===point)&&(!author||order.author===author)&&(!warehouse||networkPointB(order.point)?.warehouse===warehouse)&&(!from||date>=from)&&(!to||date<=to)&&(!minimum||order.total>=Number(minimum))&&(!maximum||order.total<=Number(maximum));
  });
}
function networkSelectOrderB(id,checked){
  const order=networkOrderAllowedB(id);
  if(!networkRoleB()||order?.state!=='review')return;
  if(checked)networkSelectionB.add(id);else networkSelectionB.delete(id);
  const button=$('#networkApproveSelected');if(button)button.disabled=!networkSelectionB.size;
}
function networkApproveSelectedB(){
  if(!networkRoleB())return;
  for(const id of networkSelectionB){
    const order=networkOrderAllowedB(id);
    if(order?.state==='review'){order.state='sent';networkLogB('Погоджено № '+id)}
  }
  networkSelectionB.clear();route(true);
}
function networkEditOrderB(id){
  const order=networkOrderAllowedB(id);
  if(!networkRoleB()||!order||!['draft','review'].includes(order.state))return;
  networkFormB('Редагувати замовлення № '+id,'<label>Кількість<input class="inp" name="qty" type="number" min="1" max="99999" required value="'+order.qty+'"></label><label>Торгова точка<select class="inp" name="point">'+networkPointsB.filter(p=>p.active).map(p=>'<option value="'+p.id+'" '+(p.id===order.point?'selected':'')+'>'+safeTxt(p.name)+'</option>').join('')+'</select></label><p class="muted">Ціни та залишки у цьому прототипі демонстраційні.</p>',data=>{
    const qty=Number(data.qty),point=networkPointB(data.point);
    if(!Number.isSafeInteger(qty)||qty<1||qty>99999||!point?.active)return false;
    order.total=Math.round(order.total/order.qty*qty*100)/100;
    order.qty=qty;order.point=point.id;networkLogB('Оновлено № '+id);
  });
}
function networkCopySubmitB(form){
  const fields=new FormData(form);
  const order=networkOrderAllowedB(fields.get('order'));
  const points=networkPointsB.filter(p=>p.active&&(networkRoleB()||p.id==='lv')&&fields.has('copy_'+p.id));
  if(!order||!points.length){toast('Оберіть замовлення і точки');return}
  const group='G'+networkDraftIdB();
  for(const point of points){
    networkStateB.orders.unshift({...order,id:networkDraftIdB(),point:point.id,state:'draft',group,date:new Date().toISOString().slice(0,10),reason:''});
  }
  networkLogB('Створено чернетки '+group);go('network/orders');
}
function networkReportXlsxB(){
  if(!networkRoleB())return;
  const workbook=new ExcelJS.Workbook(),sheet=workbook.addWorksheet('Закупівлі');
  sheet.addRow(['Код точки','Торгова точка','Замовлення','Кількість','Сума']);
  for(const row of networkReportRowsB())sheet.addRow(row);
  workbook.xlsx.writeBuffer().then(buffer=>{
    const url=URL.createObjectURL(new Blob([buffer],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
    const link=document.createElement('a');link.href=url;link.download='beles-network.xlsx';link.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
  }).catch(()=>toast('Не вдалося створити файл'));
}
function networkReportRowsB(){
  return networkPointsB.map(point=>{
    const rows=networkFilterOrdersB().filter(order=>order.point===point.id&&order.state==='sent');
    return [point.code,point.name,rows.length,rows.reduce((n,o)=>n+o.qty,0),rows.reduce((n,o)=>n+o.total,0)];
  });
}
async function networkImportB(form){
  const file=form.querySelector('input[type=file]').files[0], mode=form.elements.kind.value;
  if(!file)return;
  if(mode==='points'&&!networkRoleB())return;
  if(mode==='basket'&&!networkPointB(networkStateB.point)?.active){toast('Точка ще не підтверджена');return}
  const output=$('#networkImportResultB');
  let rows;
  try{
    if(/\.xlsx$/i.test(file.name)){
      const workbook=new ExcelJS.Workbook();await workbook.xlsx.load(await file.arrayBuffer());
      rows=[];workbook.worksheets[0]?.eachRow(row=>rows.push(row.values.slice(1).map(value=>String(value?.text??value?.result??value??'').trim())));
    }else{
      const lines=(await file.text()).replace(/^\uFEFF/,'').split(/\r?\n/).filter(Boolean);
      const delimiter=lines[0]?.includes(';')?';':',';
      rows=lines.map(line=>(line.match(delimiter===';'?/(?:"(?:[^"]|"")*"|[^;])+/g:/(?:"(?:[^"]|"")*"|[^,])+/g)||[]).map(value=>value.trim().replace(/^"|"$/g,'').replaceAll('""','"')));
    }
  }catch(error){output.textContent='Перевірте формат файлу.';return}
  const expected=mode==='points'?['код','назва','адреса']:['артикул','кількість'];
  const headers=rows.shift()?.map(value=>value.toLowerCase());
  if(!expected.every((value,i)=>headers?.[i]===value)){output.textContent='Потрібні колонки: '+expected.join(', ');return}
  let accepted=0;const errors=[];
  for(const [i,[key,value,address]] of rows.entries()){
    if(mode==='points'){
      if(!key||!value||!address||networkPointsB.some(p=>p.code.toLowerCase()===key.toLowerCase())){errors.push('Рядок '+(i+2)+': перевірте код, назву й адресу');continue}
      networkPointsB.push({id:'import'+Date.now()+'-'+i,code:key,name:value,address,warehouse:'Уточнює менеджер',active:false,approval:true});
    }else{
      const quantity=Number(value);
      if(key.toUpperCase()!=='DEMO-001'||!Number.isSafeInteger(quantity)||quantity<1||quantity>99999){errors.push('Рядок '+(i+2)+': невідомий артикул або кількість');continue}
      networkBasketB().qty+=quantity;
    }
    accepted++;
  }
  if(accepted)networkLogB('Імпортовано рядків: '+accepted);
  output.replaceChildren(document.createTextNode('Прийнято: '+accepted+'. Помилок: '+errors.length+'.'));
  if(errors.length){const list=document.createElement('ul');for(const error of errors.slice(0,15)){const item=document.createElement('li');item.textContent=error;list.append(item)}output.append(list)}
}
function networkFiltersHtmlB(){
  const values=(items,label)=>'<option value="">'+label+'</option>'+items.map(value=>'<option '+(Object.values(networkExtraFiltersB).includes(value)?'selected ':'')+'value="'+safeTxt(value)+'">'+safeTxt(value)+'</option>').join('');
  const points=networkPointsB.filter(p=>networkRoleB()||p.id==='lv');
  return '<form class="networkFilterGridB" id="networkFilterForm"><label>Точка<select class="inp" name="point"><option value="">Усі доступні</option>'+points.map(p=>'<option value="'+p.id+'" '+(networkExtraFiltersB.point===p.id?'selected':'')+'>'+safeTxt(p.name)+'</option>').join('')+'</select></label><label>Користувач<select class="inp" name="author">'+values([...new Set(networkVisibleOrdersB().map(o=>o.author))],'Усі')+'</select></label><label>Склад<select class="inp" name="warehouse">'+values([...new Set(points.map(p=>p.warehouse))],'Усі')+'</select></label>'+[['from','З дати','date'],['to','До дати','date'],['minimum','Сума від','number'],['maximum','Сума до','number']].map(([key,label,type])=>'<label>'+label+'<input class="inp" name="'+key+'" type="'+type+'" value="'+networkExtraFiltersB[key]+'"></label>').join('')+'<div class="networkActionsB"><button class="btn pri s">Застосувати</button><button type="button" class="btn sec s" onclick="networkClearFiltersB()">Скинути</button></div></form>';
}
function networkClearFiltersB(){for(const key of Object.keys(networkExtraFiltersB))networkExtraFiltersB[key]='';route(true)}
function networkExtraPageB(tab){
  const main=$('.networkMainB'),title=$('#app .h1');
  const entry=networkExtraTabsB.find(item=>item[0]===tab);
  if(entry&&title)title.textContent=entry[1];
  const orders=networkVisibleOrdersB();
  if(tab==='orders'){
    const status=$('.networkMainB>label');
    const filtered=networkFilterOrdersB().filter(o=>networkStateB.filter==='all'||o.state===networkStateB.filter);
    const table=main.querySelector('.networkTableB');
    status.insertAdjacentHTML('afterend',networkFiltersHtmlB());
    for(const row of table.querySelectorAll('tbody tr')){
      const id=Number(row.cells[0].textContent.replace('№ ',''));
      const order=filtered.find(o=>o.id===id);if(!order){row.remove();continue}
      if(order.group)row.cells[0].insertAdjacentHTML('beforeend','<small>'+safeTxt(order.group)+'</small>');
      if(networkRoleB()&&['draft','review'].includes(order.state))row.lastElementChild.querySelector('.networkActionsB').insertAdjacentHTML('afterbegin','<button class="btn sec s" onclick="networkEditOrderB('+id+')">Редагувати</button>');
    }
    if(!filtered.length)table.insertAdjacentHTML('afterend','<p class="muted">За цими умовами замовлень немає.</p>');
    $('#networkFilterForm').onsubmit=event=>{event.preventDefault();Object.assign(networkExtraFiltersB,Object.fromEntries(new FormData(event.currentTarget)));route(true)};
  }
  if(tab==='approve'){
    const pending=orders.filter(o=>o.state==='review');
    main.innerHTML='<div class="networkActionsB"><button id="networkApproveSelected" class="btn pri" onclick="networkApproveSelectedB()" '+(!networkSelectionB.size?'disabled':'')+'>Погодити вибрані</button></div>'+networkTableB(['Вибір','Замовлення','Точка','Кількість','Дії'],pending.map(o=>['<input type="checkbox" aria-label="Вибрати замовлення '+o.id+'" '+(networkSelectionB.has(o.id)?'checked ':'')+'onchange="networkSelectOrderB('+o.id+',this.checked)">','№ '+o.id,safeTxt(networkPointB(o.point).name),o.qty,'<div class="networkActionsB"><button class="btn sec s" onclick="networkEditOrderB('+o.id+')">Редагувати</button><button class="btn sec s" onclick="networkDecideB('+o.id+',false)">Відхилити</button></div>']))+(!pending.length?'<p class="muted">Замовлень на погодженні немає.</p>':'');
  }
  if(tab==='copy'){
    const points=networkPointsB.filter(p=>p.active&&(networkRoleB()||p.id==='lv'));
    main.innerHTML='<form class="card col" id="networkCopyFormB"><label>Замовлення <select class="inp" name="order" required>'+orders.map(o=>'<option value="'+o.id+'">№ '+o.id+' · '+safeTxt(networkPointB(o.point).code)+'</option>').join('')+'</select></label><fieldset><legend>Точки для копіювання</legend>'+points.map(p=>'<label class="row"><input type="checkbox" name="copy_'+p.id+'"> '+safeTxt(p.name)+'</label>').join('')+'</fieldset><button class="btn pri">Створити чернетки</button></form>';
    $('#networkCopyFormB').onsubmit=event=>{event.preventDefault();networkCopySubmitB(event.currentTarget)};
  }
  if(tab==='report'){
    main.innerHTML=networkFiltersHtmlB()+'<div class="networkActionsB"><button class="btn pri" onclick="networkReportXlsxB()">Завантажити Excel</button></div>'+networkTableB(['Код','Торгова точка','Замовлення','Одиниці','Сума, ₴'],networkReportRowsB().map(row=>row.map(item=>safeTxt(String(item)))));
    $('#networkFilterForm').onsubmit=event=>{event.preventDefault();Object.assign(networkExtraFiltersB,Object.fromEntries(new FormData(event.currentTarget)));route(true)};
  }
  if(tab==='alerts'){
    main.innerHTML='<div class="card networkEmptyB">'+(networkNoticeB.length?networkTableB(['Дата й час','Повідомлення'],networkNoticeB.map(n=>[safeTxt(n.time),safeTxt(n.message)])):'<p>Нових сповіщень немає.</p>')+'</div>';
  }
  if(tab==='imports'){
    main.innerHTML='<form class="card col" id="networkImportFormB"><label>Дані <select class="inp" name="kind">'+(networkRoleB()?'<option value="points">Торгові точки</option>':'')+'<option value="basket">Кошик поточної точки</option></select></label><p class="muted">XLSX або CSV. Колонки для точок: код, назва, адреса. Для кошика: артикул, кількість. Демо-артикул: DEMO-001.</p><input type="file" accept=".csv,.xlsx" required><button class="btn pri">Імпортувати</button><div id="networkImportResultB" role="status"></div></form>';
    $('#networkImportFormB').onsubmit=event=>{event.preventDefault();networkImportB(event.currentTarget)};
  }
}
const networkBasePageB=networkPageB;
networkPageB=tab=>{
  if(!networkRoleB()&&['approve','report','points','users','journal'].includes(tab))tab='company';
  networkBasePageB(tab);
  if(!networkRoleB()){
    const nav=$('.networkNavB');
    for(const [key,label] of networkExtraTabsB.filter(([k])=>['copy','alerts','imports'].includes(k)))nav.insertAdjacentHTML('beforeend','<a href="#network/'+key+'" '+(key===tab?'aria-current="page"':'')+'>'+label+'</a>');
    if(tab!=='company'&&networkExtraTabsB.some(([key])=>key===tab))nav.querySelector('[aria-current="page"][href="#network/company"]')?.removeAttribute('aria-current');
  }
  if(tab==='orders'||networkExtraTabsB.some(([key])=>key===tab))networkExtraPageB(tab);
};
for(const [i,[tab,title]] of networkExtraTabsB.entries())pagesB.push(['N'+String(i+7).padStart(2,'0'),title,'network/'+tab]);

const categoryReportNamesB={constructors:'Конструктори',transport:'Дитячий транспорт',creative:'Творчість та розвиток'};
const sampleNetworkCategoryB='constructors';
for(const [index,order] of networkStateB.orders.entries())order.category=index===0?'constructors':'transport';
const baseNetworkCheckoutCategoryB=networkCheckoutB;
networkCheckoutB=()=>{
  const previous=networkStateB.orders[0];
  baseNetworkCheckoutCategoryB();
  if(networkStateB.orders[0]!==previous)networkStateB.orders[0].category=sampleNetworkCategoryB;
};
const categoryReportHeadersB=['Категорія','Замовлення','Кількість, шт.','Сума, ₴'];
function networkCategoryRowsB(){
  const orders=networkFilterOrdersB().filter(order=>order.state==='sent');
  const rows=new Map();
  for(const order of orders){
    const key=order.category||sampleNetworkCategoryB;
    const row=rows.get(key)||[categoryReportNamesB[key]||'Інші товари',0,0,0];
    row[1]++;row[2]+=order.qty;row[3]+=order.total;rows.set(key,row);
  }
  return [...rows.values()].sort((a,b)=>b[3]-a[3]);
}
function networkReportWorkbookB(){
  const workbook=new ExcelJS.Workbook();
  const points=workbook.addWorksheet('Торгові точки');
  points.addRow(['Код точки','Торгова точка','Замовлення','Кількість, шт.','Сума, ₴']);
  for(const row of networkReportRowsB())points.addRow(row);
  const categories=workbook.addWorksheet('Категорії');
  categories.addRow(categoryReportHeadersB);
  for(const row of networkCategoryRowsB())categories.addRow(row);
  for(const sheet of workbook.worksheets){
    sheet.views=[{state:'frozen',ySplit:1}];
    sheet.getRow(1).font={bold:true};
    sheet.columns.forEach((column,index)=>{column.width=index<2?30:19});
  }
  return workbook;
}
networkReportXlsxB=async()=>{
  if(!networkRoleB())return;
  try{
    const payload=await networkReportWorkbookB().xlsx.writeBuffer();
    const url=URL.createObjectURL(new Blob([payload],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
    const link=document.createElement('a');link.href=url;link.download='beles-network-report.xlsx';link.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
  }catch(error){toast('Не вдалося створити файл')}
};
function categorySummaryB(rows){
  const total=rows.reduce((sum,row)=>sum+row[3],0);
  const quantity=rows.reduce((sum,row)=>sum+row[2],0);
  const moneyText=new Intl.NumberFormat('uk-UA',{style:'currency',currency:'UAH',maximumFractionDigits:2}).format(total);
  return '<div class="networkCardsB reportCardsB"><div class="card"><span>Закупівлі</span><h2>'+moneyText+'</h2></div><div class="card"><span>Кількість одиниць</span><h2>'+quantity+'</h2></div><div class="card"><span>Категорії</span><h2>'+rows.length+'</h2></div></div>';
}
function categoryBarsB(rows){
  const greatest=Math.max(1,...rows.map(row=>row[3]));
  return '<figure class="card categoryChartB"><figcaption class="h3">Сума закупівель за категоріями</figcaption><ul>'+rows.map(([name,,,sum])=>'<li><span>'+safeTxt(name)+'</span><strong>'+sum.toLocaleString('uk-UA')+' ₴</strong><div class="categoryTrackB" aria-hidden="true"><div style="width:'+Math.max(0,Math.min(100,100*sum/greatest)).toFixed(1)+'%"></div></div></li>').join('')+'</ul></figure>';
}
const networkBeforeCategoryReportB=networkExtraPageB;
networkExtraPageB=tab=>{
  if(tab!=='report'&&tab!=='categories'){networkBeforeCategoryReportB(tab);return}
  if(!networkRoleB())return;
  const main=$('.networkMainB');
  const title=$('#app .h1');
  if(title)title.textContent=tab==='categories'?'Закупівлі за категоріями':'Закупівлі за точками';
  const rows=networkCategoryRowsB();
  const points=networkReportRowsB();
  const table=tab==='categories'
    ?networkTableB(categoryReportHeadersB,rows.map(row=>row.map(cell=>safeTxt(String(cell)))))
    :networkTableB(['Код','Торгова точка','Замовлення','Одиниці','Сума, ₴'],points.map(row=>row.map(cell=>safeTxt(String(cell)))));
  main.innerHTML='<nav class="reportTabsB" aria-label="Звіти"><a href="#network/report" '+(tab==='report'?'aria-current="page"':'')+'>За точками</a><a href="#network/categories" '+(tab==='categories'?'aria-current="page"':'')+'>За категоріями</a></nav>'+networkFiltersHtmlB()+categorySummaryB(rows)+(tab==='categories'&&rows.length?categoryBarsB(rows):'')+'<div class="networkActionsB"><button class="btn pri" onclick="networkReportXlsxB()">Завантажити Excel</button></div>'+(rows.length?table:'<div class="card networkEmptyB" role="status">За вибраними умовами завершених замовлень немає.</div>')+'<p class="muted small">Підсумки сформовано з демонстраційних погоджених замовлень.</p>';
  $('#networkFilterForm').onsubmit=event=>{event.preventDefault();Object.assign(networkExtraFiltersB,Object.fromEntries(new FormData(event.currentTarget)));route(true)};
};
networkExtraTabsB.push(['categories','За категоріями']);
const networkBeforeCategoryPageB=networkPageB;
networkPageB=tab=>{
  if(tab==='categories'&&!networkRoleB())tab='company';
  if(tab!=='categories'){networkBeforeCategoryPageB(tab);return}
  networkBeforeCategoryPageB('report');
  networkExtraPageB('categories');
};
pagesB.push(['N12','Закупівлі за категоріями','network/categories']);


const officialNewsB=[{"title":"Нова категорія «Наші бренди» на сайті BELES — ще більше можливостей для вашого бізнесу!","url":"https://beles.com.ua/ua/blog/novini-kompanii-ua/nova-kategoriya-nashi-brendy-na-saiti-beles-shche-bil-she-mozhlyvostei-dlya-vashogo-biznesu/","src":"https://beles.com.ua/image/cache/data/ новость наши-350x224.jpg","date":"26.11.2026","image":"assets/img/bea556db5fcf.webp"},{"title":"Електротранспорт - сучасні моделі для вашого асортименту","url":"https://beles.com.ua/ua/blog/novyny-kompaniyi/elektrotransport-suchasni-modeli-dlya-vashogo-asortymentu/","src":"https://beles.com.ua/image/cache/data/electric-350x224.jpg","date":"29.07.2026","image":"assets/img/030e2b9937cb.webp"},{"title":"Нові захопливі конструктори від ТМ FEELO вже чекають на вас!","url":"https://beles.com.ua/ua/blog/novyny-kompaniyi/novi-zaxoplyvi-konstruktory-vid-tm-feelo-vzhe-chekayut-na-vas/","src":"https://beles.com.ua/image/cache/data/feelonews-350x224.jpg","date":"23.07.2026","image":"assets/img/b769d2320e40.webp"},{"title":"ORION повертається до нашого асортименту","url":"https://beles.com.ua/ua/blog/novini-kompanii-ua/orion-povertaiet-sya-do-nashogo-asortymentu/","src":"https://beles.com.ua/image/cache/data/  укр2 НОВОСТИ-350x224.jpg","date":"17.03.2026","image":"assets/img/1fa52022b1ee.webp"},{"title":"Дропшипінг - розширюємо можливості для партнерів","url":"https://beles.com.ua/ua/blog/novini-kompanii-ua/dropshyping-rozshyryuiemo-mozhlyvosti-dlya-partneriv/","src":"https://beles.com.ua/image/cache/data/_новини_укр_400 дроп-350x224.jpg","date":"27.02.2026","image":"assets/img/e40229942e20.webp"},{"title":"Регулярне оновлення асортименту господарських товарів","url":"https://beles.com.ua/ua/blog/novini-kompanii-ua/regulyarne-onovlennya-asortymentu-gospodars-kyx-tovariv-na-nashomu-saiti/","src":"https://beles.com.ua/image/cache/data/_новини_укр_500 хоз-350x224.jpg","date":"23.02.2026","image":"assets/img/56242de5de24.webp"},{"title":"Зустрічайте оновлення асортименту 2026: Все для комфорту, драйву та відпочинку!","url":"https://beles.com.ua/ua/blog/novini-kompanii-ua/zustrichaite-onovlennya-asortymentu-2026-vse-dlya-komfortu-draivu-ta-vidpochynku/","src":"https://beles.com.ua/image/cache/data/Naduvka_nov_ukr_600-350x224.jpg","date":"13.02.2026","image":"assets/img/ee8425c0245b.webp"},{"title":"СПЕЦПРОПОЗИЦІЯ!","url":"https://beles.com.ua/ua/blog/novini-kompanii-ua/specpropozyciya/","src":"https://beles.com.ua/image/cache/data/_новини_малий_укр_300 точок-350x224.jpg","date":"29.10.2025","image":"assets/img/51f31f543028.webp"},{"title":"MAGIC FIVE: нова торгова марка вже доступна до замовлень!","url":"https://beles.com.ua/ua/blog/novini-kompanii-ua/magic-five-nova-torgova-marka-vzhe-dostupna-do-zamovlen/","src":"https://beles.com.ua/image/cache/data/magic_news-350x224.jpg","date":"10.04.2025","image":"assets/img/99033c448579.webp"}];
newsPage=()=>{
  const articles=officialNewsB.map(item=>{
    const [day,month,year]=item.date.split('.');
    return '<article class="card newsBox officialNewsB"><a href="'+safeTxt(item.url)+'" target="_blank" rel="noopener noreferrer"><img decoding="async" src="'+item.image+'" alt="" width="350" height="224" loading="lazy"><div class="officialNewsBodyB"><time datetime="'+year+'-'+month+'-'+day+'">'+item.date+'</time><h2 class="h3">'+safeTxt(item.title)+'</h2><span class="lnk">Читати на BELES ›</span></div></a></article>';
  }).join('');
  uiPage('Новини','Новини компанії та оновлення асортименту з офіційного блогу BELES.','<div class="grid c3 officialNewsGridB">'+articles+'</div><div class="sec"><a class="btn sec" href="https://beles.com.ua/ua/blog/" target="_blank" rel="noopener noreferrer">Відкрити офіційний блог</a></div>');
};
const beforeOfficialNewsHomeB=home;
home=()=>{
  beforeOfficialNewsHomeB();
  for(const item of [...document.querySelectorAll('.homeNews .officialNewsB')].slice(3))item.remove();
};
const cardBeforeMotionB=card;
function productBadgeB(kind,shortLabel,fullLabel){
  return '<span class="productBadgeB badge badge-'+kind+'" aria-label="'+fullLabel+'" title="'+fullLabel+'"><span class="productBadgeCoreB" aria-hidden="true">'+shortLabel+'</span><span class="productBadgeLabelB" aria-hidden="true">'+fullLabel+'</span></span>';
}
function productBadgesB(product){
  const badges=[];
  if(product.sale){
    const oldPrice=product.sale*(isW()?1:1.32);
    const discount=oldPrice>0?Math.round((1-unitPrice(product)/oldPrice)*100):0;
    const percentage=discount>0&&discount<100?discount+'%':'';
    badges.push(productBadgeB('sale',percentage?'−'+percentage:'%',percentage?'Акція −'+percentage:'Акція'));
  }
  if(product.isNew)badges.push(productBadgeB('new','NEW','Новинка'));
  if(product.top)badges.push(productBadgeB('top','★','Хіт'));
  return '<div class="bd productBadgesB">'+badges.join('')+'</div>';
}
card=product=>{
  const href='#product/'+product.id;
  const name=safeTxt(product.name);
  return cardBeforeMotionB(product)
    .replace(/<div class="bd">.*?<\/div>/s,()=>productBadgesB(product))
    .replace(/<div class="nm" onclick="[^"]*">[\s\S]*?<\/div>/,()=>'<a class="nm" href="'+href+'">'+name+'</a>')
    .replace('<button class="fav ','<button type="button" aria-label="Відкладені товари" class="fav ');
};

const browseGroupsB=[
  ['konstr','Конструктори'],['maliuky','Для малюків'],['transport','Дитячий транспорт'],
  ['lyalky','Ляльки та будиночки'],['rc','Радіокеровані іграшки'],['antistres','Антистрес і слайми']
];
let browseOpenerB=null;
let browseCollectionRouteB='';
const browseCollectionGroupsB=new Set(['brand','age']);
function browseLinkB(label,href){
  return '<a href="'+safeTxt(href)+'">'+safeTxt(label)+'</a>';
}
function browseGroupMarkupB(title,links,className=''){
  return links.length?'<section class="browseGroupB '+className+'"><h3>'+safeTxt(title)+'</h3><ul>'+links.map(link=>'<li>'+link+'</li>').join('')+'</ul></section>':'';
}
function browseCollectionHrefB(category,group,value){
  return '#collection/'+encodeURIComponent(category)+'/'+group+'/'+encodeURIComponent(value);
}
function browseMenuPanelB(category){
  const title=browseGroupsB.find(([key])=>key===category)?.[1]||CATS.konstr[0];
  const rows=P.filter(product=>product.cat===category&&visible(product)&&inMode(product));
  const featured=[...rows].sort((a,b)=>Number(!!b.top)-Number(!!a.top)||Number(!!b.isNew)-Number(!!a.isNew)).slice(0,3);
  const brands=[...new Set(rows.map(product=>product.brand))].filter(Boolean);
  const ages=[...new Set(rows.map(product=>product.age))].filter(Boolean);
  const group=(heading,items)=>items.length?'<section><h3>'+heading+'</h3>'+items.join('')+'</section>':'';
  const hero=featured[0];
  const all='#catalog/'+category;
  const column1=group(safeTxt(title),rows.map(p=>browseLinkB(p.name,'#product/'+p.id)));
  const column2=group('Бренди',brands.map(x=>browseLinkB(x,browseCollectionHrefB(category,'brand',x))))+group('За віком',ages.map(x=>browseLinkB(String(x),browseCollectionHrefB(category,'age',x))));
  const column3=group('Добірки',[browseLinkB('Новинки за 7 днів','#catalog/new'),browseLinkB('Спецпропозиції','#catalog/sale'),browseLinkB('Усі бренди','#catalog/brands')])+group('Інші категорії',browseGroupsB.filter(([k])=>k!==category).map(([k,n])=>browseLinkB(n,'#catalog/'+k)));
  return '<div class="bmGrid"><div><div id="browseTitleB">'+column1+'</div><b>'+browseLinkB('Усі товари категорії →',all)+'</b></div><div>'+column2+'</div><div>'+column3+'</div>'+
   (hero?'<a class="bmPromo" href="#product/'+hero.id+'"><small>BELES　/　'+safeTxt(hero.brand)+'</small><strong>'+safeTxt(title)+'</strong><img decoding="async" loading="lazy" alt="" src="'+hero.img+'"><span>'+safeTxt(hero.name)+'</span><b>До товару →</b></a>':'')+'</div>';
}
function browseSelectB(key){
  if(!browseGroupsB.some(([id])=>id===key))return;
  megaCat=key;
  for(const button of document.querySelectorAll('#mpan [data-browse-category]')){
    const selected=button.dataset.browseCategory===key;
    button.classList.toggle('on',selected);
    button.setAttribute('aria-pressed',String(selected));
  }
  const content=$('#browsePanelB');
  if(content){content.innerHTML=browseMenuPanelB(key);content.scrollTop=0}
}
drawMega=()=>{
  const root=$('#mpan');
  root.classList.add('browseMegaB');root.classList.remove('phoneDetail');
  root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Каталог товарів');
  root.innerHTML='<header class="browseTopB"><strong>'+ic('grid',20)+' Каталог товарів</strong><div>'+browseLinkB('Усі категорії','#hub')+'<button type="button" class="ibtn" id="browseCloseB" aria-label="Закрити каталог">'+ic('close',20)+'</button></div></header>'
    +'<div class="browseBodyB"><nav class="browseRailB" aria-label="Категорії товарів">'+browseGroupsB.map(([key,label])=>'<button type="button" class="browseCategoryB" data-browse-category="'+key+'" aria-controls="browsePanelB">'+ic(CATS[key][1],18)+'<span>'+safeTxt(label)+'</span>'+ic('right',14)+'</button>').join('')
    +'<div class="browseRailLinksB">'+browseLinkB('Новинки','#catalog/new')+browseLinkB('Спецпропозиції','#catalog/sale')+browseLinkB('Світові бренди','#catalog/brands')+browseLinkB(S.role==='guest'?'Вхід':'Особистий кабінет',S.role==='guest'?'#login':'#cab/orders')+'</div></nav><div class="browseMainB" id="browsePanelB"></div></div>';
  for(const button of root.querySelectorAll('[data-browse-category]')){
    button.addEventListener('click',()=>{
      browseSelectB(button.dataset.browseCategory);
      if(matchMedia('(max-width:767px)').matches){root.classList.add('phoneDetail');root.querySelector('.phoneBack').focus()}
    });
    button.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'&&megaCat!==button.dataset.browseCategory)browseSelectB(button.dataset.browseCategory)});
  }
  const back=document.createElement('button');
  back.className='phoneBack';back.type='button';back.textContent='‹  Назад до категорій';
  root.querySelector('.browseBodyB').prepend(back);
  back.onclick=()=>{root.classList.remove('phoneDetail');root.querySelector('.browseCategoryB.on')?.focus()};
  const hub=root.querySelector('.browseTopB a').cloneNode(true);
  hub.className='phoneHub';root.querySelector('.browseRailLinksB').prepend(hub);
  $('#browseCloseB').addEventListener('click',()=>browseCloseB());
  browseSelectB(CATS[megaCat]?megaCat:'konstr');
  for(const link of root.querySelectorAll('.browseTopB a,.browseRailLinksB a'))link.addEventListener('click',()=>toggleMega(false));
};
const beforeBrowseToggleB=toggleMega;
toggleMega=open=>{
  const overlay=$('#mega');
  const shouldOpen=open??!overlay.classList.contains('on');
  if(shouldOpen&&!overlay.classList.contains('on')){
    browseOpenerB=document.activeElement;
    if(CATS[catKey])megaCat=catKey;
  }
  beforeBrowseToggleB(shouldOpen);
  document.body.classList.toggle('browseOpenB',shouldOpen);
  for(const button of document.querySelectorAll('button[onclick="toggleMega()"],button[onclick="burger()"]'))button.setAttribute('aria-expanded',String(shouldOpen));
  if(!shouldOpen)browseOpenerB=null;
};
function browseCloseB(){
  const opener=browseOpenerB;
  toggleMega(false);
  if(opener instanceof HTMLElement&&opener.isConnected)opener.focus({preventScroll:true});
}
burger=()=>toggleMega();
document.addEventListener('click',event=>{
  const link=event.target.closest('#browsePanelB a');
  if(!link)return;
  toggleMega(false);
});
document.addEventListener('keydown',event=>{
  if(!$('#mega').classList.contains('on'))return;
  if(event.key==='Escape'){event.preventDefault();event.stopImmediatePropagation();browseCloseB();return}
  const rail=[...document.querySelectorAll('#mpan [data-browse-category]')];
  if((event.key==='ArrowDown'||event.key==='ArrowUp'||event.key==='ArrowLeft'||event.key==='ArrowRight')&&rail.includes(document.activeElement)){
    event.preventDefault();
    const direction=['ArrowDown','ArrowRight'].includes(event.key)?1:-1;
    const next=rail[(rail.indexOf(document.activeElement)+direction+rail.length)%rail.length];
    next.focus();browseSelectB(next.dataset.browseCategory);return;
  }
  if(event.key==='Tab'){
    const items=[...document.querySelectorAll('#mpan a[href],#mpan button:not([disabled])')].filter(el=>el.getClientRects().length);
    const current=items.indexOf(document.activeElement);
    if(current<0||(event.shiftKey&&current===0)||(!event.shiftKey&&current===items.length-1)){
      event.preventDefault();items[event.shiftKey?items.length-1:0]?.focus();
    }
  }
},true);
const beforeBrowseRouteB=route;
route=keep=>{
  const path=location.hash.slice(1);
  if(!path.startsWith('collection/')){
    if(browseCollectionRouteB){S.f.brand.clear();S.f.age.clear();browseCollectionRouteB=''}
    return beforeBrowseRouteB(keep);
  }
  const [,key,group,encoded]=path.split('/');
  if(!CATS[key]||!browseCollectionGroupsB.has(group)||!encoded)return beforeBrowseRouteB(keep);
  let value;
  try{value=decodeURIComponent(encoded)}catch(error){return beforeBrowseRouteB(keep)}
  closeModal();closeDrawer();toggleMega(false);clearInterval(slideT);
  if(browseCollectionRouteB!==path){
    S.f={brand:new Set(),price:[0,6000],chips:new Set(),pk:new Set(),cn:new Set(),age:new Set()};
    S.f[group].add(value);S.page=1;S.more=0;browseCollectionRouteB=path;
  }
  catalog(key);
  appendB();
  if(!keep)scrollTo(0,0);
};


function prepareHomeCategoriesB(container){
  const heading=container.closest('.sec');
  heading.classList.add('openCategoriesB');
  const link=heading.querySelector('.sech a');
  if(link)link.href='#hub';
  container.innerHTML=browseGroupsB.map(([key,title])=>{
    const products=P.filter(product=>product.cat===key&&visible(product));
    const product=products.find(item=>item.top&&item.img)||products.find(item=>item.img)||P.find(item=>item.cat===key&&item.img);
    if(!product)return '';
    return '<a href="#catalog/'+key+'" class="tile homeCategoryB" data-home-category="'+key+'"><img decoding="async" src="'+product.img+'" width="180" height="128" alt="" loading="lazy"><b>'+safeTxt(title)+'</b></a>';
  }).join('');
}
const beforeHomeRefreshB=home;
home=()=>{
  beforeHomeRefreshB();
  const page=$('#app>.wrap');
  if(!page)return;
  page.classList.add('homeRefreshB');
  if(page.querySelector('.tiles'))prepareHomeCategoriesB(page.querySelector('.tiles'));
  page.querySelectorAll('.qa').forEach(block=>block.remove());
};

render();