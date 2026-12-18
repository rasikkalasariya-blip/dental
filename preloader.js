(function(){
  var markup='<div id="primecare-preloader" role="status" aria-label="Loading PrimeCare Dental"><div class="preloader-stage"><span class="preloader-ring one"></span><span class="preloader-ring two"></span><svg class="preloader-tooth" viewBox="0 0 64 76" aria-hidden="true"><path d="M19 7C12 7 6 13 6 21c0 9 4 15 6 23 2 8 3 19 9 19 5 0 6-10 11-10s6 10 11 10c6 0 7-11 9-19 2-8 6-14 6-23C58 13 52 7 45 7c-6 0-9 3-13 3S25 7 19 7Z"/></svg><span class="preloader-spark a"></span><span class="preloader-spark b"></span><span class="preloader-label">PrimeCare Dental</span></div></div>';
  document.documentElement.insertAdjacentHTML('beforeend',markup);
  function hide(){var loader=document.getElementById('primecare-preloader');if(!loader)return;loader.classList.add('is-hidden');setTimeout(function(){if(loader.parentNode)loader.parentNode.removeChild(loader)},650)}
  window.addEventListener('load',function(){setTimeout(hide,350)},{once:true});
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('img[src$=".png"]').forEach(function(image){
      image.src=image.src.replace(/\.png$/i,'.jpg');
    });
    setTimeout(hide,1800);
  },{once:true});
})();

