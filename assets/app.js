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

  /* floating DM: hidden while it would overlap the hero photo, an image, the map card, or any text/control (checked on every scroll) */
  var dm=d.querySelector('.dm'),fig=d.querySelector('.hero-bg');
  var boxes=[].slice.call(d.querySelectorAll('main img,.mapph .pin,.hero-bg'));
  var controls=[].slice.call(d.querySelectorAll('input,select,textarea,button:not(.burger),a.btn,.poster,.form,.mapph,.pin'));
  var texts=[];(function(){var wk=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT),n;while(n=wk.nextNode()){if(!n.textContent.trim())continue;var pe=n.parentElement;if(pe.closest('.dm,.hd,.skip'))continue;texts.push(n)}})();
  function hit(a,r){var m=4;return r.width>0&&r.height>0&&r.right>a.left-m&&r.left<a.right+m&&r.bottom>a.top-m&&r.top<a.bottom+m}
  var ticking=false,lastOff=null;
  function dmCheck(){
    ticking=false;
    var a=dm.getBoundingClientRect(),off=false,i,k;
    if(hit(a,fig.getBoundingClientRect()))off=true;
    for(i=0;!off&&i<boxes.length;i++){if(hit(a,boxes[i].getBoundingClientRect()))off=true}
    for(i=0;!off&&i<controls.length;i++){var c=controls[i];if(c.closest('.hd'))continue;if(hit(a,c.getBoundingClientRect()))off=true}
    for(i=0;!off&&i<texts.length;i++){
      var pe=texts[i].parentElement;if(!pe)continue;
      var pr=pe.getBoundingClientRect();
      if(pr.bottom<a.top-4||pr.top>a.bottom+4)continue;
      var rg=d.createRange();rg.selectNodeContents(texts[i]);
      var rs=rg.getClientRects();
      for(k=0;k<rs.length;k++){if(hit(a,rs[k])){off=true;break}}
    }
    if(off===lastOff)return;
    lastOff=off;
    if(off&&dm.contains(d.activeElement))d.activeElement.blur();
    dm.classList.toggle('off',off);
    if(off){dm.setAttribute('aria-hidden','true');dm.setAttribute('tabindex','-1')}else{dm.removeAttribute('aria-hidden');dm.removeAttribute('tabindex')}
  }
  function req(){if(!ticking){ticking=true;requestAnimationFrame(dmCheck)}}
  dmCheck();window.addEventListener('scroll',req,{passive:true});window.addEventListener('resize',req);window.addEventListener('load',req);
  var rvUntil=0,rvRunning=false;
  function rvLoop(){dmCheck();if(Date.now()<rvUntil)requestAnimationFrame(rvLoop);else rvRunning=false}
  function rvStart(){rvUntil=Date.now()+1000;if(!rvRunning){rvRunning=true;requestAnimationFrame(rvLoop)}}
  d.addEventListener('transitionrun',function(e){if(e.target.classList&&e.target.classList.contains('rv')&&e.propertyName==='transform')rvStart()},true);
  d.addEventListener('transitionend',function(e){if(e.target.classList&&e.target.classList.contains('rv'))req()},true);
  d.addEventListener('animationend',req,true);
})();
