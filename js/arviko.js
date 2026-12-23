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

// Botón de descarga: el APK se abre en otra pestaña para que esta página no se quede
// esperando a GitHub (si cancelas la descarga, la página sigue igual), y el botón
// vuelve a su tamaño normal después del toque.
(function(){
  var b=document.getElementById('arviko-boton');
  if(!b)return;
  b.target='_blank';
  b.addEventListener('click',function(){setTimeout(function(){b.blur();},300);});
})();

// Los botones de más abajo descargan lo mismo que el botón principal de cada app, así
// la versión se cambia en un solo sitio. Sin JavaScript llevan a la página de la app.
document.querySelectorAll('[data-copia]').forEach(function(a){
  a.addEventListener('click',function(){
    var b=document.getElementById(a.getAttribute('data-copia'));
    if(!b)return;
    a.href=b.href;
    if(b.hasAttribute('download'))a.setAttribute('download',b.getAttribute('download'));
    if(b.target)a.target=b.target;
  });
});
