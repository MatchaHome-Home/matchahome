// A small question helper. It matches words in the question to written answers. It is not AI and never makes things up.
(function(){
  var base=(document.currentScript&&document.currentScript.src||'').replace(/faq-chat\.js.*$/,'');
  var APP='https://matcha-home-app.vercel.app';
  var Q=[
    {q:'What services do you offer?',k:'service services help offer childcare babysit pet dog cat house sitting trash overnight parent support cleanup clean',a:'Childcare, Parent Support, house help, pet care, pet waste cleanup, house sitting, overnight care and trash can service. See examples on the <a href="'+base+'index.html#services">Services</a> section.'},
    {q:'How do you check Pros?',k:'verify verified background check safe safety screening livescan trustline fingerprint id vetted trust',a:'Pros must verify their ID and pass a background check before going live. Childcare and Parent Support Pros also need LiveScan fingerprint clearance. Details are on the <a href="'+base+'safety.html">Safety page</a>. Screening reduces risk but cannot remove it, so we also encourage reading reviews and meeting before the first visit.'},
    {q:'How much does it cost?',k:'cost price pricing pay paying fee fees plus subscription free rate rates expensive cheap',a:'Searching and booking are free (Lite). Pros set their own rates and families pay Pros directly. Matcha Home Plus is an optional plan, $19 a month or $149 a year. Early adopters get 60 days of Plus free. See <a href="'+base+'index.html#pricing">Pricing</a>.'},
    {q:'Lite or Plus?',k:'lite plus difference plans plan upgrade membership compare features include included',a:'Lite is free and covers searching, booking, Match me, compare, rebooking, messaging the Pros you book and every safety tool. Plus adds messaging any Pro before you book, Your Circle, Neighborhood Circles, Instant Book and no ads. <a href="'+base+'features.html#compare">See the side-by-side</a>.'},
    {q:'What is Instant Book?',k:'instant book now available soon urgent last minute today asap',a:'Instant Book is a Plus feature for when you need help soon. You see Pros free right now, get an arrival estimate and book in one tap. A 7.5% convenience fee is shown before you confirm.'},
    {q:'Do you have an app?',k:'app phone mobile iphone android download install home screen alerts notifications',a:'Open Matcha Home in your phone browser and choose Add to Home Screen. It opens like an app and can send alerts about requests and replies.'},
    {q:'What if I need to cancel?',k:'cancel cancellation refund late reschedule penalty',a:'Cancelling is free if you give enough notice: 12 hours for visits under 2 hours, 24 hours for 2 to under 8 hours, and 48 hours for 8 hours or more. Your first late cancellation is free. Pros who cancel never charge you.'},
    {q:'Where do you operate?',k:'where area areas location city cities granite bay roseville folsom rocklin serve serving zip near',a:'We are launching in Granite Bay, CA and serving Roseville, Folsom and Rocklin. <a href="'+base+'join.html">Join the list</a> and we will tell you when we reach your area.'},
    {q:'How do I become a Pro?',k:'pro pros become work job earn apply join worker sitter nanny sign requirements',a:'Create a free account, build your profile and upload your documents. You set your own rates and hours. See the <a href="'+base+'pros.html">Pros page</a> for what you need to go live.'},
    {q:'Are Pros employees?',k:'employee employees contractor contractors independent employer w2 1099 tax taxes',a:'Pros are independent contractors who set their own rates and hours. Matcha Home connects families and Pros; families hire and pay Pros directly.'},
    {q:'What is Your Circle?',k:'circle circles favorite favorites save rebook same repeat neighbors',a:'Your Circle is where Plus members save the Pros they love so they can book them again quickly. Neighborhood Circles, also Plus, are private groups of nearby families who share the Pros they trust.'},
    {q:'What is Parent Support?',k:'parent support elderly senior mom dad aging companion',a:'Parent Support is non-medical help for aging parents, such as companionship, errands and light household help. Pros do not provide medical care.'}
  ];
  var tok=function(s){return s.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(Boolean)};
  function answer(text){
    var w=tok(text),best=null,score=0;
    Q.forEach(function(e){var kw=tok(e.k+' '+e.q),n=0;w.forEach(function(x){if(x.length>2&&kw.indexOf(x)>-1)n++});if(n>score){score=n;best=e}});
    return best&&score>0?best.a:'I am not sure about that one. Please <a href="'+base+'join.html#contact">send us your question</a> and we will email you back.';
  }
  var btn=document.createElement('button');btn.className='faqb';btn.type='button';btn.textContent='Questions?';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','faqp');
  var p=document.createElement('div');p.className='faqp';p.id='faqp';p.setAttribute('role','dialog');p.setAttribute('aria-label','Questions about Matcha Home');
  p.innerHTML='<div class="faqh"><span>Questions about Matcha Home</span><button type="button" aria-label="Close">\u2715</button></div><div class="faqm" aria-live="polite"></div><form class="faqf"><label class="sr" for="faqq" style="position:absolute;left:-9999px">Your question</label><input id="faqq" maxlength="200" placeholder="Type a question" autocomplete="off"><button type="submit">Ask</button></form>';
  document.body.appendChild(btn);document.body.appendChild(p);
  var m=p.querySelector('.faqm'),inp=p.querySelector('input');
  function add(cls,html){var d=document.createElement('div');d.className=cls;d.innerHTML=html;m.appendChild(d);m.scrollTop=m.scrollHeight}
  function chips(){var d=document.createElement('div');d.className='chips';Q.slice(0,7).forEach(function(e){var b=document.createElement('button');b.type='button';b.textContent=e.q;b.onclick=function(){ask(e.q)};d.appendChild(b)});m.appendChild(d)}
  function ask(t){add('u',t.replace(/</g,'&lt;'));add('a',answer(t))}
  function toggle(o){p.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);if(o){if(!m.children.length){add('a','Hi! Ask me anything, or tap a question.');chips()}inp.focus()}else btn.focus()}
  btn.onclick=function(){toggle(!p.classList.contains('open'))};
  p.querySelector('.faqh button').onclick=function(){toggle(false)};
  p.addEventListener('keydown',function(e){if(e.key==='Escape')toggle(false)});
  p.querySelector('form').onsubmit=function(e){e.preventDefault();var t=inp.value.trim();if(t){ask(t);inp.value=''}};
})();
