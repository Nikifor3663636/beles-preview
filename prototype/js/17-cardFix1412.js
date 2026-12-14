(function(){
var css=document.createElement('style');css.id='cardFixCss1412';
css.textContent=
'@media(max-width:760px){'+
'html body #app .pc:not(#zzB):not(.incart) .buy .btn.pri{display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important;line-height:1!important}'+
'html body #app .pc:not(#zzB):not(.incart) .buy .btn.pri svg{margin:0!important;display:block!important;flex:none}'+
'html body #app .pc:not(#zzB).incart{grid-template-areas:"ph ph" "mid mid" "pr pr" "buy buy" "st st"!important;grid-template-columns:1fr 1fr!important}'+
'html body #app .pc:not(#zzB).incart .buy{width:100%!important;min-width:0!important}'+
'html body #app .pc:not(#zzB).incart .buy .qty{display:grid!important;grid-template-columns:36px minmax(0,1fr) 36px!important;width:100%!important;min-width:0!important;height:36px!important;border:1px solid var(--line,#e5e5e1)!important;border-radius:10px!important;overflow:hidden;background:#fff}'+
'html body #app .pc:not(#zzB).incart .buy .qty button{width:36px!important;height:34px!important;min-width:0!important;padding:0!important;display:grid!important;place-items:center!important;border:0!important;background:transparent!important}'+
'html body #app .pc:not(#zzB).incart .buy .qty button svg{width:16px!important;height:16px!important}'+
'html body #app .pc:not(#zzB).incart .buy .qty input{width:100%!important;min-width:0!important;height:34px!important;border:0!important;text-align:center!important;font-weight:700;font-size:15px;padding:0!important;background:transparent}'+
'html body #app .pc:not(#zzB).incart .st{display:block!important;font-size:12px!important;padding:4px 0 0!important;background:none!important;color:var(--pink,#e94275)!important;text-align:center}'+
'html body.pdpB #foot{padding-bottom:84px}'+
'}';
document.body.appendChild(css);
function post(){
 document.body.classList.toggle('pdpB',/^#product\//.test(location.hash)&&!!document.querySelector('.pinfo .buy'));
 document.querySelectorAll('.pinfo .qty input[placeholder="—"]').forEach(function(i){i.placeholder='0'});
}
var t;function sched(){cancelAnimationFrame(t);t=requestAnimationFrame(post)}
new MutationObserver(sched).observe(document.getElementById('app'),{childList:true,subtree:true});
addEventListener('hashchange',sched);sched();
})();
