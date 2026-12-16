/* Мережа: надсилання запрошення користувачу (лист, повтор, скасування, активація за посиланням).
   Кабінет гурту → Фіди: журнал обміну (формування фідів і обмін з 1С, помилки, повтор). Демо без сервера. */
(()=>{
const nowT=()=>new Date().toLocaleTimeString('uk-UA',{hour:'2-digit',minute:'2-digit'});
const esc=s=>safeTxt(String(s??''));

/* ---------- 1. Запрошення в мережу ---------- */
const css=`
.invB{display:flex;flex-direction:column;gap:6px}
.invB .row{gap:8px;flex-wrap:wrap}
.invMailB{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#fff}
.invMailB .hd{background:var(--surface);padding:12px 16px;font-size:13px;color:var(--ink2);display:grid;gap:2px}
.invMailB .bd{padding:18px 16px;display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:1.5}
.invMailB .bd .btn{align-self:flex-start}
.exJournalB{display:flex;flex-direction:column;gap:12px;margin-top:22px}
.exJournalB .hrow{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.exJournalB .hrow .h3{flex:1}
.exJournalB .seg button{padding:6px 12px}
.exJournalB table{width:100%;border-collapse:collapse;font-size:13px}
.exJournalB th{text-align:left;font-weight:600;color:var(--ink3);padding:10px 12px;border-bottom:1px solid var(--line);white-space:nowrap}
.exJournalB td{padding:12px;border-bottom:1px solid var(--line);vertical-align:top}
.exJournalB tr:last-child td{border-bottom:0}
.exJournalB td.t{white-space:nowrap;color:var(--ink2)}
.exJournalB .det{color:var(--ink2)}
.exJournalB .badge{white-space:nowrap}
@media(max-width:760px){.exJournalB thead{display:none}.exJournalB tr{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;padding:12px 0;border-bottom:1px solid var(--line)}.exJournalB td{border:0;padding:0}.exJournalB td.det,.exJournalB td.act{grid-column:1/-1}}
`;
document.head.insertAdjacentHTML('beforeend','<style id="inviteExchangeCss">'+css+'</style>');

const mailHtml=u=>{
  const pts=u.points.map(id=>esc(networkPointB(id)?.name||id)).join(', ');
  return '<div class="invMailB"><div class="hd"><span><b>Кому:</b> '+esc(u.name)+'</span><span><b>Від:</b> BELES · b2b@beles.com.ua</span><span><b>Тема:</b> Запрошення до мережі «Іграшка» на BELES</span></div>'
   +'<div class="bd"><div>Вас запросили до кабінету мережі «Іграшка» на сайті BELES з роллю <b>'+networkRolesB[u.role]+'</b>.</div>'
   +'<div>Торгові точки: '+pts+'.</div>'
   +'<div class="small muted">Посилання дійсне 7 днів. Якщо ви не чекали цього листа — просто проігноруйте його.</div>'
   +'<button class="btn pri" type="button" onclick="inviteAcceptB(\''+u.token+'\')">Встановити пароль</button></div></div>';
};
const invUser=token=>networkStateB.users.find(u=>u.token===token);

window.networkInviteB=function(){
  if(!networkRoleB())return;
  networkFormB('Запросити користувача','<label>E-mail<input name="email" class="inp" type="email" required></label><label>Роль<select class="inp" name="role"><option value="buyer">Закупівельник</option><option value="admin">Адмін</option></select></label><fieldset><legend>Торгові точки</legend>'+networkPointsB.filter(p=>p.active).map(p=>'<label class="row"><input type="checkbox" name="point_'+p.id+'" checked> '+safeTxt(p.name)+'</label>').join('')+'</fieldset><p class="small muted">Користувач отримає лист із посиланням для встановлення пароля.</p>',data=>{
    const email=String(data.email||'').trim().toLowerCase();
    const assigned=Object.keys(data).filter(key=>key.startsWith('point_')).map(key=>key.slice(6));
    if(!assigned.length){toast('Оберіть хоча б одну точку');return false}
    if(networkStateB.users.some(u=>String(u.name).toLowerCase()===email)){toast('Цього користувача вже додано');return false}
    const u={name:email,role:data.role,points:assigned,invited:true,token:'inv'+Date.now(),sentAt:nowT(),sends:1};
    networkStateB.users.push(u);networkLogB('Надіслано запрошення '+email);
    setTimeout(()=>inviteSentB(u.token),0);
  });
};
window.inviteSentB=token=>{
  const u=invUser(token);if(!u)return;
  openModal('<div class="col" style="gap:14px"><h2 class="h2">Запрошення надіслано</h2><p class="small muted">Лист відправлено на '+esc(u.name)+' о '+u.sentAt+'. Так його побачить користувач:</p>'+mailHtml(u)+'<div class="row"><button class="btn sec" type="button" onclick="closeModal()">Закрити</button></div></div>');
};
window.inviteResendB=token=>{
  const u=invUser(token);if(!u||!u.invited||!networkRoleB())return;
  u.sentAt=nowT();u.sends=(u.sends||1)+1;networkLogB('Повторно надіслано запрошення '+u.name);toast('Лист надіслано ще раз','check');route(true);
};
window.inviteCancelB=token=>{
  const i=networkStateB.users.findIndex(u=>u.token===token);if(i<0||!networkStateB.users[i].invited||!networkRoleB())return;
  const u=networkStateB.users.splice(i,1)[0];networkLogB('Скасовано запрошення '+u.name);toast('Запрошення скасовано');route(true);
};
window.inviteAcceptB=token=>{
  const u=invUser(token);if(!u)return;
  openModal('<form id="invAcceptB" class="col" style="gap:14px"><h2 class="h2">Вхід до мережі «Іграшка»</h2><p class="small muted">'+esc(u.name)+' · '+networkRolesB[u.role]+'</p><label>Ім’я та прізвище<input class="inp" name="full" required></label><label>Пароль<input class="inp" type="password" name="pw" minlength="8" required></label><span class="small muted">Мінімум 8 символів</span><div class="row"><button class="btn pri" type="submit">Активувати доступ</button><button class="btn sec" type="button" onclick="closeModal()">Скасувати</button></div></form>');
  $('#invAcceptB').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));if(String(d.pw).length<8){toast('Мінімум 8 символів');return}
    u.invited=false;u.fullName=String(d.full).trim();networkLogB('Користувач '+u.name+' активував доступ');closeModal();toast('Доступ активовано','check');route(true)};
};

const pageBeforeInvB=networkPageB;
networkPageB=tab=>{
  pageBeforeInvB(tab);
  if(tab!=='users'||!networkRoleB())return;
  const rows=document.querySelectorAll('.networkTableB tbody tr');
  networkStateB.users.forEach((u,i)=>{
    const tr=rows[i];if(!tr)return;
    if(u.fullName)tr.cells[0].innerHTML=esc(u.fullName)+'<div class="small muted">'+esc(u.name)+'</div>';
    const st=tr.cells[tr.cells.length-1];
    st.innerHTML=u.invited
      ?'<div class="invB"><span><span class="badge b-order">Запрошено</span></span><span class="small muted">Лист надіслано о '+(u.sentAt||'—')+(u.sends>1?' · надсилань: '+u.sends:'')+'</span><div class="row"><button class="btn ghost s" type="button" onclick="inviteSentB(\''+u.token+'\')">Лист</button><button class="btn sec s" type="button" onclick="inviteResendB(\''+u.token+'\')">Надіслати ще раз</button><button class="btn ghost s" type="button" onclick="inviteCancelB(\''+u.token+'\')">Скасувати</button></div></div>'
      :'<span class="badge b-ok">Активний</span>';
  });
};

/* ---------- 2. Журнал обміну (фіди та 1С) ---------- */
const EX=window.EXLOG_B=[
  {id:1,time:'сьогодні 06:04',obj:'Фід · Власний сайт · CSV',res:'err',det:'3 товари без категорії «Іграшки для ванної» — категорії немає в 1С. Фід не оновлено, працює вчорашня версія.',retry:'feed'},
  {id:2,time:'сьогодні 06:02',obj:'Фід · Rozetka · конструктори',res:'ok',det:'412 товарів, ціни й залишки складу обслуговування'},
  {id:3,time:'сьогодні 06:01',obj:'Фід · Prom.ua · усі товари',res:'ok',det:'2 340 товарів, ціни й залишки складу обслуговування'},
  {id:4,time:'сьогодні 05:45',obj:'1С → сайт · залишки',res:'ok',det:'Залишки складів оновлено'},
  {id:5,time:'сьогодні 05:40',obj:'1С → сайт · ціни',res:'ok',det:'Ціни вашої групи й курс $ оновлено'},
  {id:6,time:'вчора 17:12',obj:'Сайт → 1С · замовлення № 4762214',res:'warn',det:'1С не відповіла, повтор через 5 хв',auto:true},
  {id:7,time:'вчора 17:17',obj:'Сайт → 1С · замовлення № 4762214',res:'ok',det:'Передано з другої спроби, статус «Нове»'},
];
let exFilterB='all';
const RES={ok:['b-ok','Успішно'],err:['b-err','Помилка'],warn:['b-order','Повтор'],run:['b-n','Виконується…']};
const exRowB=r=>{const [c,l]=RES[r.res];return '<tr><td class="t">'+esc(r.time)+'</td><td><b>'+esc(r.obj)+'</b></td><td><span class="badge '+c+'">'+l+'</span></td><td class="det">'+esc(r.det)+'</td><td class="act">'+(r.res==='err'&&r.retry?'<button class="btn sec s" type="button" onclick="exRetryB('+r.id+')">'+ic('repeat',16)+' Повторити</button>':'')+'</td></tr>'};
window.exRenderB=()=>{
  const box=$('#exJournalB');if(!box)return;
  const list=EX.filter(r=>exFilterB==='all'||r.res==='err'||r.res==='warn');
  const errs=EX.filter(r=>r.res==='err').length;
  box.innerHTML='<div class="hrow"><div class="h3">Журнал обміну</div><span class="small muted">Формування фідів і обмін з 1С за 7 днів</span><div class="seg"><button class="'+(exFilterB==='all'?'on':'')+'" onclick="exFilterSetB(\'all\')">Усі</button><button class="'+(exFilterB==='err'?'on':'')+'" onclick="exFilterSetB(\'err\')">Помилки й повтори'+(errs?' · '+errs:'')+'</button></div></div>'
   +'<div class="card" style="padding:4px 12px">'+(list.length?'<table><thead><tr><th>Час</th><th>Обмін</th><th>Результат</th><th>Деталі</th><th></th></tr></thead><tbody>'+list.map(exRowB).join('')+'</tbody></table>':'<div class="empty">Помилок немає</div>')+'</div>';
};
window.exFilterSetB=f=>{exFilterB=f;exRenderB()};
window.exRetryB=id=>{
  const r=EX.find(x=>x.id===id);if(!r||r.res!=='err')return;
  r.res='run';exRenderB();
  setTimeout(()=>{
    r.res='warn';r.det+=' Повтор запущено вручну о '+nowT()+'.';delete r.retry;
    EX.unshift({id:Date.now(),time:'сьогодні '+nowT(),obj:r.obj,res:'ok',det:'Сформовано повторно: 1 117 товарів, 3 без категорії пропущено'});
    const card=[...document.querySelectorAll('#feeds .card')].find(c=>c.textContent.includes('Власний сайт'));
    const b=card?.querySelector('.badge');if(b){b.className='badge b-ok';b.textContent='Активний'}
    toast('Фід сформовано повторно','check');exRenderB();
  },900);
};
const feedsBeforeExB=CAB.feeds;
CAB.feeds=m=>{feedsBeforeExB(m);m.insertAdjacentHTML('beforeend','<section class="exJournalB" id="exJournalB" aria-live="polite"></section>');exRenderB()};
const createFeedBeforeExB=createFeed;
window.createFeed=function(){
  const n=feedsLocal.length;
  createFeedBeforeExB.apply(this,arguments);
  if(feedsLocal.length>n){const f=feedsLocal[feedsLocal.length-1];EX.unshift({id:Date.now(),time:'сьогодні '+nowT(),obj:'Фід · '+(f.row?.[0]||f.name),res:'ok',det:'Створено й сформовано вперше: '+f.items.length+' товарів. Далі — щодня о 06:00.'});exRenderB()}
};
if(/^#(network\/users|cab\/feeds)/.test(location.hash))route(true);
})();
