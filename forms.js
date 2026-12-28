(function(){
  var cfg=window.MATCHA||{};
  document.querySelectorAll('.leadform').forEach(function(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var st=form.querySelector('.status'),btn=form.querySelector('button[type=submit]');
      var d=new FormData(form),email=(d.get('email')||'').toString().trim(),kind=form.dataset.kind;
      st.className='status';
      if(d.get('website')){st.textContent='Thank you!';return}               // spam trap: real people leave it empty
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){st.textContent='Please enter a valid email address.';st.className='status err';return}
      if(kind==='contact'&&!(d.get('message')||'').toString().trim()){st.textContent='Please type your question.';st.className='status err';return}
      if(!cfg.SUPABASE_URL||!cfg.SUPABASE_ANON_KEY){st.textContent='This form is not connected yet. Please try again soon.';st.className='status err';return}
      btn.disabled=true;st.textContent='Sending…';
      fetch(cfg.SUPABASE_URL+'/rest/v1/rpc/submit_lead',{method:'POST',headers:{'Content-Type':'application/json',apikey:cfg.SUPABASE_ANON_KEY,Authorization:'Bearer '+cfg.SUPABASE_ANON_KEY},
        body:JSON.stringify({p_kind:kind,p_name:d.get('name')||'',p_email:email,p_city:'',p_zip:d.get('zip')||'',p_message:d.get('message')||'',p_consent:!!d.get('consent'),p_source:location.pathname.split('/').pop()||'home'})})
      .then(function(r){return r.ok?r.json():Promise.reject()})
      .then(function(res){
        if(res==='ok'){form.reset();st.textContent=kind==='contact'?'Thank you. We will reply by email.':'Thank you! We will be in touch.'}
        else if(res==='limited'){st.textContent='Too many tries. Please wait a while and try again.';st.className='status err'}
        else{st.textContent='Please check your details and try again.';st.className='status err'}
      }).catch(function(){st.textContent='Something went wrong. Please try again.';st.className='status err'})
      .then(function(){btn.disabled=false});
    });
  });
})();
