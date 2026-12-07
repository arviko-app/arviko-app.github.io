// ARVIKO reacciona al tocarlo: baila un momento y vuelve a lo suyo.
document.querySelectorAll('[data-toca]').forEach(function(el){
  el.setAttribute('tabindex','0');
  function toca(){
    if(el.classList.contains('s-baile'))return;
    var antes=el.className;
    el.className=el.className.replace(/s-[a-z]+/,'s-baile');
    setTimeout(function(){el.className=antes;},1500);
  }
  el.addEventListener('click',toca);
  el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();toca();}});
});
