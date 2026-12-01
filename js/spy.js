(function(){
  var gt=document.getElementById('gtop');
  function hh(){ return gt ? gt.getBoundingClientRect().height : 0; }
  function spy(links, offset){
    var items=links.map(function(a){
      var id=(a.getAttribute('href')||'').split('#')[1], el=id&&document.getElementById(id);
      return el ? {a:a, el:el} : null;
    }).filter(Boolean);
    if(!items.length) return;
    var bar=items[0].a.parentNode, ticking=false;
    function update(){
      ticking=false;
      var line=offset()+40, cur=null;
      var bottom=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-8;
      if(bottom){ cur=items[items.length-1]; }
      else { items.forEach(function(it){ if(it.el.getBoundingClientRect().top<=line) cur=it; }); }
      items.forEach(function(it){ it.a.classList.toggle('on', it===cur); });
      if(cur && bar.scrollWidth>bar.clientWidth){
        var x=cur.a.offsetLeft-bar.offsetLeft;
        if(x<bar.scrollLeft || x+cur.a.offsetWidth>bar.scrollLeft+bar.clientWidth) bar.scrollLeft=x-16;
      }
    }
    function req(){ if(!ticking){ ticking=true; requestAnimationFrame(update); } }
    addEventListener('scroll', req, {passive:true});
    addEventListener('resize', req);
    addEventListener('load', update);
    update();
  }
  var tabs=[].slice.call(document.querySelectorAll('.dtabs a'));
  var tb=document.querySelector('.dtabs');
  if(tabs.length){
    var setOff=function(){ document.documentElement.style.setProperty('--spy-off', (hh()+(tb?tb.getBoundingClientRect().height:0)+12)+'px'); };
    setOff(); addEventListener('resize', setOff);
    spy(tabs, function(){ return hh()+(tb?tb.getBoundingClientRect().height:0); });
  }
  var nav=[].slice.call(document.querySelectorAll('.gnav a[href^="#"]'));
  if(nav.length){
    document.documentElement.style.setProperty('--spy-off', (hh()+8)+'px');
    spy(nav, hh);
  }
})();
