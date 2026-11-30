(function(){
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
  var $=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* Cuenta regresiva */
  var target=new Date("2027-02-13T12:00:00-05:00").getTime(),last={};
  function pad(n){return String(n).padStart(2,"0")}
  function tick(){
    var t=Math.max(0,target-Date.now())/1000;
    var v={d:Math.floor(t/86400),h:Math.floor(t%86400/3600),m:Math.floor(t%3600/60),s:Math.floor(t%60)};
    for(var k in v){var txt=pad(v[k]);if(last[k]===txt)continue;last[k]=txt;
      $('[data-u="'+k+'"]').forEach(function(b){b.textContent=txt;if(!reduce){b.classList.remove("flip");void b.offsetWidth;b.classList.add("flip")}})}
  }
  tick();setInterval(tick,1000);

  /* Botones de compra (prototipo) */
  $("[data-buy]").forEach(function(b){b.addEventListener("click",function(e){
    e.preventDefault();var t=document.createElement("div");t.className="toast";
    t.textContent="Prototipo: aquí se abre el checkout de la entrada "+b.dataset.buy+".";
    document.body.appendChild(t);setTimeout(function(){t.remove()},2600)})});
  $(".vsl-frame,.avatar").forEach(function(b){b.addEventListener("click",function(){
    var t=document.createElement("div");t.className="toast";t.textContent="Prototipo: aquí se reproduce el video.";
    document.body.appendChild(t);setTimeout(function(){t.remove()},2200)})});

  /* Barra de progreso */
  var bar=document.createElement("div");bar.className="fx-progress";document.body.appendChild(bar);
  var sticky=document.querySelector(".sticky-cta"),hero=document.querySelector(".hero"),final=document.querySelector(".final");
  function onScroll(){
    var h=document.documentElement;bar.style.transform="scaleX("+(h.scrollTop/(h.scrollHeight-h.clientHeight))+")";
    if(sticky){var past=hero.getBoundingClientRect().bottom<0;var atEnd=final.getBoundingClientRect().top<innerHeight*.6;
      sticky.classList.toggle("show",past&&!atEnd)}
  }
  addEventListener("scroll",onScroll,{passive:true});onScroll();

  /* Título letra por letra */
  $("[data-split]").forEach(function(el){if(reduce)return;var t=el.textContent;el.setAttribute("aria-label",t);
    el.innerHTML=t.split("").map(function(c,i){return '<span class="ch gold" aria-hidden="true" style="--i:'+i+'">'+c+'</span>'}).join("");
    el.classList.remove("gold")});

  /* Polvo dorado sutil en el hero */
  if(hero&&!reduce){
    var cv=document.createElement("canvas");cv.className="fx-dust";hero.appendChild(cv);
    var ctx=cv.getContext("2d"),P=[],W,H,dpr=Math.min(devicePixelRatio||1,2),vis=true;
    function size(){W=hero.offsetWidth;H=hero.offsetHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
    size();addEventListener("resize",size);
    for(var i=0;i<(innerWidth<700?22:45);i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.3,v:Math.random()*.25+.05,a:Math.random()*6,s:Math.random()*.015+.004});
    new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(hero);
    (function draw(){if(vis){ctx.clearRect(0,0,W,H);
      P.forEach(function(p){p.y-=p.v;p.a+=p.s;p.x+=Math.sin(p.a)*.25;if(p.y<-4){p.y=H+4;p.x=Math.random()*W}
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle="rgba(243,229,171,"+(.25+Math.sin(p.a*3)*.2)+")";ctx.fill()})}
      requestAnimationFrame(draw)})();
  }

  /* Parallax suave del fondo del hero */
  var bg=document.querySelector(".hero-bg");
  if(bg&&!reduce)addEventListener("scroll",function(){var y=scrollY;if(y<900)bg.style.transform="translateY("+y*.25+"px) scale(1.05)"},{passive:true});

  /* Revelado al hacer scroll */
  var groups=[".media-title",".split .copy",".vsl",".sec-head",".card",".mod",".auth-photo",".auth-copy",".testi",".plan",".guarantee",".faq details",".final-copy",".final-photo"];
  groups.forEach(function(sel){$(sel).forEach(function(el,i){el.setAttribute("data-r","");el.style.setProperty("--d",(i%6)*.07+"s")})});
  document.documentElement.classList.add("fx-on");
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1,rootMargin:"0px 0px -30px 0px"});
  $("[data-r]").forEach(function(el){io.observe(el)});

  /* Contadores */
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);
    var el=e.target,m=el.textContent.match(/^(\D*)([\d,]+)(.*)$/);if(!m||reduce)return;
    var end=parseInt(m[2].replace(/,/g,"")),t0=null;
    function step(t){t0=t0||t;var k=Math.min(1,(t-t0)/1800);el.textContent=m[1]+Math.round(end*(1-Math.pow(1-k,4))).toLocaleString("en-US")+m[3];if(k<1)requestAnimationFrame(step)}
    el.textContent=m[1]+"0"+m[3];requestAnimationFrame(step)})},{threshold:.6});
  $("[data-count]").forEach(function(b){cio.observe(b)});

  /* Reflejo dorado en precios */
  if(fine)$(".plan").forEach(function(c){var g=document.createElement("div");g.className="glare";c.appendChild(g);
    c.addEventListener("mousemove",function(e){var r=c.getBoundingClientRect();c.style.setProperty("--gx",(e.clientX-r.left)+"px");c.style.setProperty("--gy",(e.clientY-r.top)+"px")})});

  /* Barra de cupos */
  $(".seats-bar span").forEach(function(s){var w=s.style.width;s.style.width="0";s.style.transition="width 1.8s cubic-bezier(.2,.7,.2,1)";
    new IntersectionObserver(function(e,o){if(e[0].isIntersecting){s.style.width=w;o.disconnect()}},{threshold:1}).observe(s)});

  /* FAQ: una abierta a la vez */
  $(".faq details").forEach(function(d){d.addEventListener("toggle",function(){if(d.open)$(".faq details").forEach(function(o){if(o!==d)o.open=false})})});
})();
