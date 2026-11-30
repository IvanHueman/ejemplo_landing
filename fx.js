(function(){
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine=matchMedia("(hover:hover)").matches;
  var $=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* Intro: firma dorada */
  if(!reduce){
    var intro=document.createElement("div");intro.className="fx-intro";intro.innerHTML="<span>Paola Albán</span>";
    document.body.appendChild(intro);
    setTimeout(function(){intro.classList.add("out")},1300);
    setTimeout(function(){intro.remove()},2200);
  }

  /* Barra de progreso + brillo que sigue al cursor */
  var bar=document.createElement("div");bar.className="fx-progress";document.body.appendChild(bar);
  addEventListener("scroll",function(){var h=document.documentElement;bar.style.transform="scaleX("+(h.scrollTop/(h.scrollHeight-h.clientHeight))+")"},{passive:true});
  if(fine&&!reduce){
    var glow=document.createElement("div");glow.className="fx-cursor";document.body.appendChild(glow);
    var gx=innerWidth/2,gy=innerHeight/2,cx=gx,cy=gy;
    addEventListener("mousemove",function(e){gx=e.clientX;gy=e.clientY});
    (function loop(){cx+=(gx-cx)*.12;cy+=(gy-cy)*.12;glow.style.transform="translate("+cx+"px,"+cy+"px)";requestAnimationFrame(loop)})();
  }

  /* Título letra por letra */
  var big=document.querySelector(".hero h1 .gold");
  if(big&&!reduce){
    var t=big.textContent;big.setAttribute("aria-label",t);
    big.innerHTML=t.split("").map(function(c,i){return '<span class="ch gold" aria-hidden="true" style="--i:'+i+'">'+c+'</span>'}).join("");
    big.classList.remove("gold","shine");
  }

  /* Polvo dorado en el hero */
  var hero=document.querySelector(".hero");
  if(hero&&!reduce){
    var cv=document.createElement("canvas");cv.className="fx-dust";hero.prepend(cv);
    var ctx=cv.getContext("2d"),P=[],W,H,dpr=Math.min(devicePixelRatio||1,2);
    function size(){W=hero.offsetWidth;H=hero.offsetHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
    size();addEventListener("resize",size);
    for(var i=0;i<(innerWidth<700?40:90);i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.3,v:Math.random()*.35+.08,a:Math.random()*Math.PI*2,s:Math.random()*.02+.005});
    var visible=true;new IntersectionObserver(function(e){visible=e[0].isIntersecting}).observe(hero);
    (function draw(){
      if(visible){ctx.clearRect(0,0,W,H);
        P.forEach(function(p){p.y-=p.v;p.a+=p.s;p.x+=Math.sin(p.a)*.3;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}
          var o=.35+Math.sin(p.a*3)*.3;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);
          ctx.fillStyle="rgba(246,223,164,"+o+")";ctx.shadowBlur=8;ctx.shadowColor="rgba(217,180,106,.9)";ctx.fill()})}
      requestAnimationFrame(draw)})();
  }

  /* Retrato con parallax de mouse y scroll */
  var pimg=document.querySelector(".portrait img"),portrait=document.querySelector(".portrait");
  if(pimg&&fine&&!reduce){
    portrait.addEventListener("mousemove",function(e){var r=portrait.getBoundingClientRect();
      var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      pimg.style.transform="scale(1.08) translate("+(-x*14)+"px,"+(-y*14)+"px)";
      portrait.style.transform="perspective(900px) rotateY("+x*6+"deg) rotateX("+(-y*6)+"deg)"});
    portrait.addEventListener("mouseleave",function(){pimg.style.transform="";portrait.style.transform=""});
    portrait.style.transition="transform .3s ease-out";
  }

  /* Prensa en carrusel infinito */
  var pw=document.querySelector(".press .wrap");
  if(pw){
    var names=$("span",pw).filter(function(s){return !s.classList.contains("eyebrow")});
    var track=document.createElement("div");track.className="fx-track";
    var html=names.map(function(s){return "<span>"+s.textContent+"</span><span aria-hidden=\"true\" style=\"color:var(--gold)\">◆</span>"}).join("");
    track.innerHTML=html+html;names.forEach(function(s){s.remove()});pw.appendChild(track);
    if(!reduce&&track.animate){track.animate([{transform:"translateX(0)"},{transform:"translateX(-50%)"}],{duration:28000,iterations:Infinity})}
  }

  /* Revelado al hacer scroll */
  var groups=[[".why .head > *","l"],[".pillar",""],[".video","l"],[".proof .wrap > div:last-child","r"],[".stat",""],[".curr aside","l"],[".mods details",""],[".price .eyebrow,.price h2,.price .sub",""],[".tier","z"],[".test h2,.test .eyebrow",""],[".q",""],[".event .wrap > *",""],[".faq h2,.faq details",""],[".closer img","l"],[".closer .wrap > div","r"]];
  groups.forEach(function(g){$(g[0]).forEach(function(el,i){el.setAttribute("data-r",g[1]);el.style.setProperty("--d",(i%6)*.09+"s")})});
  document.documentElement.classList.add("fx-on");
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -40px 0px"});
  $("[data-r]").forEach(function(el){io.observe(el)});

  /* Contadores animados */
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);
    var el=e.target,txt=el.textContent,m=txt.match(/^(\D*)([\d,]+)(.*)$/);if(!m||reduce)return;
    var end=parseInt(m[2].replace(/,/g,"")),t0=null,dur=2000;
    function step(t){t0=t0||t;var k=Math.min(1,(t-t0)/dur),v=Math.round(end*(1-Math.pow(1-k,4)));
      el.textContent=m[1]+v.toLocaleString("en-US")+m[3];if(k<1)requestAnimationFrame(step)}
    el.textContent=m[1]+"0"+m[3];requestAnimationFrame(step)})},{threshold:.5});
  $(".stat b").forEach(function(b){cio.observe(b)});

  /* Dígitos que giran al cambiar */
  if(!reduce)new MutationObserver(function(ms){ms.forEach(function(m){var b=m.target.nodeType===3?m.target.parentNode:m.target;
    if(b&&b.dataset&&b.dataset.u){b.classList.remove("flip");void b.offsetWidth;b.classList.add("flip")}})})
    .observe(document.body,{subtree:true,childList:true,characterData:true});

  /* Botones magnéticos */
  if(fine&&!reduce)$(".btn").forEach(function(b){
    b.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();
      b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.18)+"px,"+((e.clientY-r.top-r.height/2)*.3)+"px)"});
    b.addEventListener("mouseleave",function(){b.style.transform=""})});

  /* Tarjetas de precio con inclinación 3D y reflejo */
  if(fine&&!reduce)$(".tier").forEach(function(c){
    var g=document.createElement("div");g.className="glare";c.appendChild(g);
    c.addEventListener("mousemove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      c.style.transform="perspective(1000px) rotateY("+(x-.5)*8+"deg) rotateX("+(.5-y)*8+"deg) translateY(-6px)";
      c.style.setProperty("--gx",x*100+"%");c.style.setProperty("--gy",y*100+"%")});
    c.addEventListener("mouseleave",function(){c.style.transform=""})});

  /* Barra de cupos que se llena */
  $(".seats span").forEach(function(s){var w=s.style.width;s.style.width="0";s.style.transition="width 1.8s cubic-bezier(.2,.7,.2,1)";
    new IntersectionObserver(function(e,o){if(e[0].isIntersecting){s.style.width=w;o.disconnect()}}).observe(s)});

  /* El temario: abrir uno cierra los demás */
  $(".mods details").forEach(function(d){d.addEventListener("toggle",function(){if(d.open)$(".mods details").forEach(function(o){if(o!==d)o.open=false})})});
})();
