// Reading time + gentle scroll-in reveal
(function(){
  var art=document.querySelector('.article');
  if(art){
    var els2=art.querySelectorAll(':scope > p:not(.kicker):not(.dek):not(.sources), :scope > h3'); var txt=''; els2.forEach(function(e){txt+=' '+e.innerText;}); var words=txt.trim().split(/\s+/).length;
    var mins=Math.max(1,Math.round(words/200));
    var rt=art.querySelector('.read-time'); if(rt) rt.textContent=mins+' min read · '+words.toLocaleString()+' words'; var by=art.querySelector('.byline'); if(by && !rt && !/min read/.test(by.textContent)) by.textContent += ' · ' + mins + ' min read';
  }
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els=document.querySelectorAll('.article > p, .article figure, .article aside, .article blockquote, .front article, .front .center, .grid article');
  els.forEach(function(el){ el.classList.add('reveal'); });
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:0.08});
  els.forEach(function(el){ io.observe(el); });
})();

const td=document.getElementById("today-date");if(td)td.textContent=new Date().toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"});
