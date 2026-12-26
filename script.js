if("IntersectionObserver" in window){
document.documentElement.classList.add("js");
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:0.1});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el)});
var links=document.querySelectorAll("aside a");
var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle("on",a.hash==="#"+e.target.id)})})},{rootMargin:"-20% 0px -70% 0px"});
document.querySelectorAll("article section").forEach(function(s){spy.observe(s)});
}
addEventListener("scroll",function(){var h=document.documentElement;document.getElementById("bar").style.width=h.scrollTop/(h.scrollHeight-h.clientHeight)*100+"%"},{passive:true});
var tip=document.getElementById("tip");
document.querySelectorAll(".chips button").forEach(function(b){b.addEventListener("click",function(){
document.querySelectorAll(".chips button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});
tip.textContent=b.dataset.tip;tip.classList.remove("pop");void tip.offsetWidth;tip.classList.add("pop")})});
