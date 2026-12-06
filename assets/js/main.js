(function(){
  var b=document.getElementById('menuBtn'),m=document.getElementById('menu');
  var home=document.getElementById('view-home'),board=document.getElementById('view-board');
  var links=[].slice.call(m.querySelectorAll('ul a')),base='Chicago Fenerbahçeliler Derneği';
  function setMenu(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Kapat':'Menü'}
  b.addEventListener('click',function(){setMenu(!m.classList.contains('open'))});
  m.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
  function route(){
    var id=location.hash.slice(1),isB=id==='yonetim-kurulu';
    home.hidden=isB;board.hidden=!isB;document.title=isB?'Yönetim Kurulu | '+base:base;
    links.forEach(function(a){a.setAttribute('aria-current',isB&&a.getAttribute('href')==='#yonetim-kurulu'?'true':'false')});
    if(isB)window.scrollTo(0,0);else{var el=id&&document.getElementById(id);if(el)el.scrollIntoView();else if(!id)window.scrollTo(0,0)}
  }
  window.addEventListener('hashchange',route);route();
  [].forEach.call(document.querySelectorAll('.flip'),function(f){f.addEventListener('click',function(){f.setAttribute('aria-pressed',f.getAttribute('aria-pressed')==='true'?'false':'true')})});
  var tb=document.getElementById('tvBtn'),tv=document.getElementById('tv');
  if(tb)tb.addEventListener('click',function(){
    var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/videoseries?list=UU-iIZndhvtEtZepuBwWYdPw';
    f.title='FB TV son videolar';f.allow='accelerometer; autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;tv.innerHTML='';tv.appendChild(f);
  });

})();

/* 3B madalyon: kendi kendine yavaş döner, sürüklenince parmağı izler ve hızını taşır */
(function(){
  var calm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coins=[].map.call(document.querySelectorAll('.coin'),function(el){
    var inn=el.querySelector('.coin-in'),s=el.getBoundingClientRect().width||parseFloat(el.style.getPropertyValue('--s'))||200;
    var t=Math.max(6,Math.round(s*.035)),n=Math.max(6,Math.round(t*1.2)),html='';
    for(var i=0;i<n;i++)html+='<span class="c-edge" style="--z:'+(-t+2*t*i/(n-1)).toFixed(1)+'px"></span>';
    inn.innerHTML=html+'<span class="c-face" style="--t:'+(t+.5)+'px"></span><span class="c-face c-back" style="--t:'+(t+.5)+'px"></span>';
    var c={el:el,inn:inn,a:-24,v:calm?0:14,base:calm?0:14,drag:false,x:0,lt:0,seen:true};
    el.addEventListener('pointerdown',function(e){c.drag=true;c.x=e.clientX;c.lt=e.timeStamp;c.v=0;el.setPointerCapture(e.pointerId)});
    el.addEventListener('pointermove',function(e){if(!c.drag)return;var dx=e.clientX-c.x,dt=Math.max(1,e.timeStamp-c.lt);c.a+=dx*.6;c.v=dx*.6/dt*1000;c.x=e.clientX;c.lt=e.timeStamp;inn.style.setProperty('--a',c.a.toFixed(1)+'deg')});
    function up(){c.drag=false}
    el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
    if('IntersectionObserver' in window)new IntersectionObserver(function(en){c.seen=en[0].isIntersecting}).observe(el);
    inn.style.setProperty('--a',c.a+'deg');
    return c;
  });
  var last=0;
  function tick(ts){
    var dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;
    coins.forEach(function(c){
      if(c.drag||!c.seen||c.el.offsetParent===null)return;
      c.v+=(c.base-c.v)*Math.min(1,dt*1.6);
      if(Math.abs(c.v)<.05)return;
      c.a+=c.v*dt;c.inn.style.setProperty('--a',c.a.toFixed(2)+'deg');
    });
    requestAnimationFrame(tick);
  }
  if(coins.length)requestAnimationFrame(tick);
})();
