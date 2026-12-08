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

// Segunda vía de descarga (Apklis). Pon aquí el enlace real, que empiece por https://
// Mientras diga APKLIS_URL, el enlace sigue oculto en todas las páginas.
var APKLIS_URL = "APKLIS_URL";
if (/^https:\/\//.test(APKLIS_URL)) {
  document.querySelectorAll('[data-apklis]').forEach(function(p){
    var a=p.querySelector('a'); if(a)a.href=APKLIS_URL;
    p.hidden=false;
  });
}
