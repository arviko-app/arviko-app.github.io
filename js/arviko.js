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

// GitHub Pages no cuenta descargas, pero GitHub sí cuenta las de Releases. Por eso cada
// toque pide allí un archivo de una línea. Si falla, la descarga sigue igual.
(function(){
  var API='https://api.github.com/repos/';
  var TOQUE='https://github.com/arviko-app/arviko-app.github.io/releases/download/contador-music/toque-descargar-music.txt';
  var SIN_DATOS={credentials:'omit',referrerPolicy:'no-referrer'};
  var contado=false;
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a||contado||a.host!==location.host||!/\/music\/ARVIKO-Music-[\d.]+\.apk$/.test(a.pathname))return;
    contado=true;
    try{fetch(TOQUE,Object.assign({mode:'no-cors',cache:'no-store',keepalive:true},SIN_DATOS)).catch(function(){});}catch(_){}
  });

  var caja=document.getElementById('total-music');
  if(!caja||!window.fetch)return;
  function lee(ruta){
    return fetch(API+ruta,SIN_DATOS).then(function(r){if(!r.ok)throw 0;return r.json();});
  }
  function suma(versiones){
    return versiones.reduce(function(n,v){
      return v.assets.reduce(function(m,x){return m+x.download_count;},n);
    },0);
  }
  Promise.all([
    lee('SirRozerov/ARVIKO-Music/releases?per_page=100'),
    lee('arviko-app/arviko-app.github.io/releases/tags/contador-music')
  ]).then(function(r){
    caja.textContent=(suma(r[0])+suma([r[1]])).toLocaleString('es')+' descargas';
    caja.hidden=false;
  }).catch(function(){});
})();
