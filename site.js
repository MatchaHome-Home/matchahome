(function(){
  var b=document.querySelector('.menu'),l=document.getElementById('links');
  function setMenu(o){l.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'✕':'☰'}
  b.onclick=function(){setMenu(!l.classList.contains('open'))};
  l.onclick=function(e){if(e.target.tagName==='A')setMenu(false)};
  // Carry a referral code (?ref=CODE) from this site into every app link.
  try{var r=new URLSearchParams(location.search).get('ref');
  if(r)document.querySelectorAll('a[href^="https://matcha-home-app"]').forEach(function(a){var u=new URL(a.href);u.searchParams.set('ref',r);a.href=u.toString()})}catch(e){}
})();
