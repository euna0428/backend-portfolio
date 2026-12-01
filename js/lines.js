(function(){
  var SEL='main p, main dd, #profile .story p, #can .cbody p, #skills .shd p, #projects .fone, #projects dd';
  var SKIP='.hsub,.when,.dmeta,.fmeta,.cpj,.htag,.mail,.bas,.baline,.pq,.aq,.ar,.ak,.files,.cbh';
  var RE=/([.!?])(\s+)(?=[^\s.!?])/g;
  function lines(el){
    var r=document.createRange(); r.selectNodeContents(el);
    var tops=[];
    [].slice.call(r.getClientRects()).forEach(function(c){
      if(c.width<1) return;
      var y=Math.round(c.top+c.height/2);
      if(!tops.some(function(t){return Math.abs(t-y)<6;})) tops.push(y);
    });
    return tops.length;
  }
  function undo(el){
    [].slice.call(el.querySelectorAll('br.sb')).forEach(function(b){
      var sp=document.createTextNode(' '); b.parentNode.replaceChild(sp,b);
    });
    el.normalize();
  }
  function apply(el){
    if(el.querySelector('br:not(.sb)')) return;
    var txt=el.textContent; RE.lastIndex=0;
    if(!RE.test(txt)) return;
    var before=lines(el); if(before<2) return;
    var walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null), nodes=[], n;
    while((n=walker.nextNode())){ if(!n.parentNode.closest('code,a')) nodes.push(n); }
    var added=0;
    nodes.forEach(function(node){
      var s=node.data, out=[], last=0, m; RE.lastIndex=0;
      while((m=RE.exec(s))){ out.push(s.slice(last,m.index+1)); out.push(null); last=m.index+m[0].length; }
      if(!out.length) return;
      out.push(s.slice(last));
      var frag=document.createDocumentFragment();
      out.forEach(function(p){ if(p===null){ var b=document.createElement('br'); b.className='sb'; frag.appendChild(b); added++; } else if(p) frag.appendChild(document.createTextNode(p)); });
      node.parentNode.replaceChild(frag,node);
    });
    if(!added) return;
    var allow=before+(innerWidth>760?1:0);
    if(lines(el)>allow) undo(el);
  }
  function run(){
    [].slice.call(document.querySelectorAll(SEL)).forEach(function(el){
      if(el.matches(SKIP)||el.closest(SKIP)) return;
      if(el.querySelector('p,ul,ol,dl,div')) return;
      undo(el); apply(el);
    });
  }
  var t; function later(){ clearTimeout(t); t=setTimeout(run,150); }
  if(document.fonts&&document.fonts.ready){ document.fonts.ready.then(run); } else { addEventListener('load',run); }
  addEventListener('resize',later);
})();
