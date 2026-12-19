// Demo apply form. Nothing is sent anywhere: validation + preview only.
(function(){
  function qsa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
  qsa('[data-job]').forEach(function(a){a.addEventListener('click',function(){
    var j=a.getAttribute('data-job');
    qsa('form.apply input[name=shift]').forEach(function(i){i.checked=(i.value===j)});
  })});
  qsa('input[name=phone]').forEach(function(i){i.addEventListener('input',function(){
    var d=i.value.replace(/\D/g,'').slice(0,10),o=d;
    if(d.length>6)o='('+d.slice(0,3)+') '+d.slice(3,6)+'-'+d.slice(6);else if(d.length>3)o='('+d.slice(0,3)+') '+d.slice(3);
    i.value=o;})});
  qsa('textarea[data-min]').forEach(function(t){
    var c=t.parentNode.querySelector('.count'),min=+t.getAttribute('data-min');
    function upd(){var n=t.value.trim().length;c.textContent=n<min?(min-n)+' more characters to go':n+' characters';}
    t.addEventListener('input',upd);upd();});
  function check(f){var ok=true,first=null;qsa('[data-req]',f).forEach(function(q){
    var el=q.querySelector('input,textarea'),v=true,type=q.getAttribute('data-req');
    if(type==='choice'){v=!!q.querySelector('input:checked')}
    else if(type==='check'){v=el.checked}
    else if(el.name==='phone'){v=el.value.replace(/\D/g,'').length===10}
    else if(el.tagName==='TEXTAREA'){v=el.value.trim().length>=+(el.getAttribute('data-min')||2)}
    else{v=el.value.trim().length>1}
    q.classList.toggle('bad',!v);if(!v){ok=false;if(!first)first=q}});
    if(first)first.scrollIntoView({behavior:'smooth',block:'center'});
    return ok}
  qsa('form.apply').forEach(function(f){
    f.addEventListener('submit',function(e){e.preventDefault();if(!check(f))return;
      var n=(f.querySelector('input[name=name]').value||'').trim().split(' ')[0];
      var t=f.querySelector('[data-first]');if(t)t.textContent=n?('Thanks, '+n+'.'):'Thanks.';
      f.classList.add('sent');f.scrollIntoView({behavior:'smooth',block:'center'});});
  });
  qsa('form.inquiry').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();f.classList.add('sent')})});
  var mb=document.querySelector('.menu-btn');
  if(mb)mb.addEventListener('click',function(){var h=mb.closest('header'),o=h.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
})();
