/* Script común de las 3 propuestas */
(function(){
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
  /* cuenta regresiva */
  var target=new Date("2027-02-13T12:00:00-05:00").getTime(),last={};
  function pad(n){return String(n).padStart(2,"0")}
  function tick(){var t=Math.max(0,target-Date.now())/1000;
    var v={d:Math.floor(t/86400),h:Math.floor(t%86400/3600),m:Math.floor(t%3600/60),s:Math.floor(t%60)};
    for(var k in v){var x=pad(v[k]);if(last[k]===x)continue;last[k]=x;
      $('[data-u="'+k+'"]').forEach(function(b){b.textContent=x;if(!reduce){b.classList.remove("tick");void b.offsetWidth;b.classList.add("tick")}})}}
  tick();setInterval(tick,1000);
  /* revelado */
  document.documentElement.classList.add("js");
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -40px 0px"});
  $("[data-r]").forEach(function(el){var p=el.parentElement,i=Array.prototype.indexOf.call(p.children,el);el.style.setProperty("--d",(i%6)*.08+"s");io.observe(el)});
  /* contadores */
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);
    var el=e.target,m=el.textContent.match(/^(\D*)([\d,]+)(.*)$/);if(!m||reduce)return;var end=+m[2].replace(/,/g,""),t0=null;
    function st(t){t0=t0||t;var k=Math.min(1,(t-t0)/1800);el.textContent=m[1]+Math.round(end*(1-Math.pow(1-k,4))).toLocaleString("en-US")+m[3];if(k<1)requestAnimationFrame(st)}
    requestAnimationFrame(st)})},{threshold:.6});
  $("[data-count]").forEach(function(b){cio.observe(b)});
  /* CTA fijo móvil */
  var sticky=document.querySelector(".sticky"),hero=document.querySelector("[data-hero]"),end=document.querySelector("[data-end]");
  function sc(){if(!sticky||!hero)return;var a=hero.getBoundingClientRect().bottom<0,b=end&&end.getBoundingClientRect().top<innerHeight*.7;sticky.classList.toggle("show",a&&!b)}
  addEventListener("scroll",sc,{passive:true});sc();
  /* FAQ una a la vez */
  $(".faq details").forEach(function(d){d.addEventListener("toggle",function(){if(d.open)$(".faq details").forEach(function(o){if(o!==d)o.open=false})})});
  /* avisos de prototipo */
  function toast(t){var n=document.createElement("div");n.className="toast";n.textContent=t;document.body.appendChild(n);setTimeout(function(){n.remove()},2400)}
  $("[data-buy]").forEach(function(b){b.addEventListener("click",function(e){e.preventDefault();toast("Prototipo: aquí se abre el pago de la entrada "+b.dataset.buy+".")})});
  $("[data-video]").forEach(function(b){b.addEventListener("click",function(e){e.preventDefault();toast("Prototipo: aquí se reproduce el video.")})});
})();
