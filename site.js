(function(){
  document.documentElement.classList.add('js');
  var b=document.querySelector('.menu'),l=document.getElementById('links');
  function setMenu(o){l.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'✕':'☰'}
  b.onclick=function(){setMenu(!l.classList.contains('open'))};
  l.onclick=function(e){if(e.target.tagName==='A')setMenu(false)};
  // Service examples: tap or click to open; on computers they also open on hover (and stay open if clicked).
  var hoverOK=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  document.querySelectorAll('.svc').forEach(function(btn){
    var box=document.getElementById(btn.getAttribute('aria-controls')),pinned=false,li=btn.parentNode;
    function set(o){box.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.querySelector('.chev').textContent=o?'–':'+'}
    btn.addEventListener('click',function(){pinned=!pinned;set(pinned)});
    if(hoverOK){li.addEventListener('mouseenter',function(){set(true)});li.addEventListener('mouseleave',function(){if(!pinned)set(false)})}
  });
  // Carry a referral code (?ref=CODE) from this site into every app link.
  try{var r=new URLSearchParams(location.search).get('ref');
  if(r)document.querySelectorAll('a[href^="https://matcha-home-app"]').forEach(function(a){var u=new URL(a.href);u.searchParams.set('ref',r);a.href=u.toString()})}catch(e){}
})();
