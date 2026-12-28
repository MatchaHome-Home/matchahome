// Shows the "What families say" section only when reviews.json has real reviews. Add entries like:
// [{"quote":"Our sitter was wonderful.","name":"Sarah, Granite Bay","service":"Childcare"}]
(function(){
  var box=document.getElementById('reviews');if(!box)return;
  fetch('reviews.json').then(function(r){return r.json()}).then(function(list){
    if(!Array.isArray(list)||!list.length)return;
    var out=document.getElementById('revlist');
    list.slice(0,6).forEach(function(x){
      var f=document.createElement('figure'),q=document.createElement('blockquote'),c=document.createElement('figcaption');
      q.textContent='\u201C'+x.quote+'\u201D';c.textContent=x.name+(x.service?' \u00B7 '+x.service:'');f.appendChild(q);f.appendChild(c);out.appendChild(f);
    });
    box.hidden=false;
  }).catch(function(){});
})();
