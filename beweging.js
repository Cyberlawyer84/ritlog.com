// Iconen en blokken spelen één keer af als ze in beeld komen, en opnieuw bij hover.
(function(){
  if(!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.35});
  document.querySelectorAll('.fc:has(.ai),.kijk').forEach(function(el){io.observe(el)});
  document.querySelectorAll('.fc:has(.ai)').forEach(function(el){
    el.addEventListener('mouseenter',function(){el.classList.remove('in');void el.offsetWidth;el.classList.add('in')});
  });
})();
