(function(){
  var d=document,root=d.documentElement;
  root.classList.add('js');

  /* header: solid after scroll */
  var hd=d.getElementById('hd');
  function onScroll(){hd.classList.toggle('solid',window.scrollY>24)}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});

  /* mobile menu */
  var b=d.getElementById('burger'),nav=d.getElementById('nav');
  function setMenu(o){nav.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?b.getAttribute('data-close'):b.getAttribute('data-open'));hd.classList.toggle('menu-open',o)}
  b.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});

  /* reveal: one style, only for elements still below the fold */
  var items=[].slice.call(d.querySelectorAll('.rv'));
  var vh=window.innerHeight;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');e.target.classList.remove('pre');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.05});
    items.forEach(function(el){
      if(el.getBoundingClientRect().top>vh*0.92){el.classList.add('pre');io.observe(el)}else{el.classList.add('in')}
    });
  }else{items.forEach(function(el){el.classList.add('in')})}

  /* demo booking form: no data leaves the page */
  var f=d.getElementById('bookform');
  if(f){
    var dt=f.querySelector('input[type=date]');
    if(dt){var n=new Date(),p=function(x){return x<10?'0'+x:''+x};dt.min=n.getFullYear()+'-'+p(n.getMonth()+1)+'-'+p(n.getDate())}
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var ok=d.getElementById('bookok');
      ok.classList.add('show');
      ok.scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest'});
      var s=f.querySelector('button[type=submit]');if(s){s.disabled=true;s.style.opacity='.55';s.style.cursor='default'}
    });
  }

  /* floating DM: hidden while it would overlap the hero photo, shown after scrolling */
  var dm=d.querySelector('.dm'),fig=d.querySelector('.hero-fig .frame');
  var cenoInView=false,mob=window.matchMedia('(max-width:767px)');
  var ceno=d.getElementById('cenovnik');
  if(ceno&&'IntersectionObserver' in window){
    new IntersectionObserver(function(es){cenoInView=es[0].isIntersecting;dmCheck()},{threshold:0}).observe(ceno);
  }
  function dmCheck(){
    var a=dm.getBoundingClientRect(),f=fig.getBoundingClientRect();
    var off=(f.right>a.left&&f.left<a.right&&f.bottom>a.top&&f.top<a.bottom)||(mob.matches&&cenoInView);
    if(off&&dm.contains(d.activeElement))d.activeElement.blur();
    dm.classList.toggle('off',off);
    if(off){dm.setAttribute('aria-hidden','true');dm.setAttribute('tabindex','-1')}else{dm.removeAttribute('aria-hidden');dm.removeAttribute('tabindex')}
  }
  dmCheck();window.addEventListener('scroll',dmCheck,{passive:true});window.addEventListener('resize',dmCheck);
})();
