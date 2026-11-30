/* Capa de acabado. Configuración por página en window.CRAFT = {img:"selector", par:"selector"} */
(function(){
  var C=window.CRAFT||{},reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
  var $=function(s){return s?[].slice.call(document.querySelectorAll(s)):[]};

  /* 1. títulos palabra por palabra */
  function split(el){
    var i=0,walk=function(node){
      [].slice.call(node.childNodes).forEach(function(n){
        if(n.nodeType===3){
          var parts=n.textContent.split(/(\s+)/),frag=document.createDocumentFragment();
          parts.forEach(function(p){
            if(!p)return;
            if(/^\s+$/.test(p)){frag.appendChild(document.createTextNode(" "));return}
            var w=document.createElement("span");w.className="cw";
            var s=document.createElement("span");s.textContent=p;s.style.setProperty("--i",i++);
            w.appendChild(s);frag.appendChild(w)});
          n.parentNode.replaceChild(frag,n);
        }else if(n.nodeType===1&&!n.classList.contains("cw"))walk(n);
      })};
    el.setAttribute("aria-label",el.textContent.replace(/\s+/g," ").trim());
    walk(el);
  }
  if(!reduce){
    var heads=$(C.heads||"h1,h2");
    heads.forEach(split);
    var hio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("lin");hio.unobserve(e.target)}})},{threshold:.2});
    heads.forEach(function(h){hio.observe(h)});
  }

  /* 2. imágenes con cortina */
  if(!reduce){
    /* se observa el contenedor: el recorte hace que la imagen "no se vea" para el navegador */
    var imgs=$(C.img),own=new Map();
    imgs.forEach(function(im){im.classList.add("cr");im.removeAttribute("data-r");var p=im.parentElement;if(!own.has(p))own.set(p,[]);own.get(p).push(im)});
    var iio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){(own.get(e.target)||[]).forEach(function(im){im.classList.add("cr-in")});iio.unobserve(e.target)}})},{threshold:.1});
    own.forEach(function(_,p){iio.observe(p)});
  }
  /* 3. parallax */
  $(C.par).forEach(function(im){im.classList.add("px")});

  /* 4. barra de progreso */
  var pr=document.createElement("div");pr.className="prog";document.body.appendChild(pr);
  addEventListener("scroll",function(){var h=document.documentElement;pr.style.transform="scaleX("+(h.scrollTop/(h.scrollHeight-h.clientHeight||1))+")"},{passive:true});

  if(!fine||reduce)return;
  /* 5. cursor */
  var c=document.createElement("div"),d=document.createElement("div");c.className="cur";d.className="cur-dot";
  document.body.appendChild(c);document.body.appendChild(d);
  var x=innerWidth/2,y=innerHeight/2,cx=x,cy=y;
  addEventListener("mousemove",function(e){x=e.clientX;y=e.clientY;d.style.transform="translate("+x+"px,"+y+"px)";c.classList.add("on");d.classList.add("on")});
  document.addEventListener("mouseleave",function(){c.classList.remove("on");d.classList.remove("on")});
  (function loop(){cx+=(x-cx)*.18;cy+=(y-cy)*.18;c.style.transform="translate("+cx+"px,"+cy+"px)";requestAnimationFrame(loop)})();
  document.addEventListener("mouseover",function(e){
    var v=e.target.closest("[data-video]"),tr=e.target.closest(C.drag||".track"),a=e.target.closest("a,button,summary,input,.chip");
    c.classList.remove("hov","lab");c.textContent="";
    if(v){c.classList.add("lab");c.textContent="Ver"}
    else if(tr&&!a){c.classList.add("lab");c.textContent="Desliza"}
    else if(a)c.classList.add("hov");
  });
  /* 6. botones magnéticos */
  $(".btn").forEach(function(b){
    b.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.22)+"px,"+((e.clientY-r.top-r.height/2)*.3)+"px)"});
    b.addEventListener("mouseleave",function(){b.style.transform=""});
  });
})();
