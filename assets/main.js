(function(){
var t=document.querySelector('.navtoggle'),m=document.getElementById('mobilemenu');
if(t&&m){t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');t.setAttribute('aria-label',o?'Close menu':'Open menu');t.innerHTML=o?'&times;':'&#9776;';});}
var f=document.querySelector('.fab'),ft=document.querySelector('.sitefooter');
if(f&&ft&&'IntersectionObserver' in window){new IntersectionObserver(function(e){f.classList.toggle('hide',e[0].isIntersecting);},{threshold:0.05}).observe(ft);}
})();
