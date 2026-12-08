/* ===== EDIT YOUR DETAILS HERE ===== */
var CFG={whatsapp:"",email:"",social:{Instagram:"",LinkedIn:""}}; /* whatsapp: country code + number, e.g. "919XXXXXXXXX" */
/* Add more projects: copy a line, set img to your image file (e.g. "images/new.jpg"). Categories: Graphic Design, Social Media Design, Digital Marketing, SEO Projects, Website Design */
var PROJECTS=[
 {t:"Digital Lane Promo Poster",c:"Graphic Design",d:"Brand promotion poster for Digital Lane’s graphic design services.",i:"images/poster-digital-lane-promo.jpg"},
 {t:"CHIC Autumn/Winter Sale",c:"Social Media Design",d:"Fashion sale creative for a new autumn/winter collection.",i:"images/poster-chic-sale.jpg"},
 {t:"Spicy Burger Offer",c:"Social Media Design",d:"Food promotion poster with a 15% off offer and order call-to-action.",i:"images/poster-spicy-burger.jpg"},
 {t:"Geometric Pattern Design",c:"Graphic Design",d:"Colorful geometric pattern artwork.",i:"images/poster-geometric-pattern.jpg"}
];
var REVIEWS=[{n:"Shruthi Pramod",o:"G-Tech Education",l:"Ottapalam, Kerala, India",q:"Working with Digital Lane was a great experience. The creative designs, professional approach, and attention to detail made the overall experience wonderful. We appreciate the creativity, dedication, and quality of work. Highly recommended!"}]; /* add more: {n:"Name",o:"Institution",l:"Location",q:"Review",s:5} - include s (stars) only if the client gave a rating */
var EDU=[]; /* your real education, e.g. ["Course - Institute, year"], shown under Read More */
var SERVICES=[["📈","Digital Marketing","Strategies that bring the right audience to your brand.","Planning and running online campaigns across channels to reach your ideal customers."],["📱","Social Media Marketing","Engaging posts and a consistent brand presence.","Post designs, content planning and a steady look across your social profiles."],["🎨","Graphic Designing","Posters, banners and brand visuals.","Promotional posters, banners and business designs that match your brand."],["🔍","SEO","Search Engine Optimization to get found on Google.","Improving website content and structure so more people find you in search."],["🎯","Meta Ads","Facebook & Instagram ad campaigns.","Targeted ad campaigns with clear creatives and a strong call to action."],["✍️","Content Marketing","Content that informs, engages and converts.","Captions, posts and written content that tell your brand story."],["✉️","Email Marketing","Email campaigns that nurture customers.","Well-designed emails to keep your customers informed and engaged."],["💻","Website Design","Clean, responsive websites for your business.","Simple, mobile-friendly websites that present your brand professionally."]];
var SKILLS=[["🎨","Graphic Designing"],["📱","Social Media Marketing"],["🎯","Meta Ads"],["🔍","SEO"],["✍️","Content Creation"],["✉️","Email Marketing"],["💻","Website Design"],["📈","Digital Marketing"]];
var WHY=[["💡","Creative Thinking","Fresh ideas that make your brand stand out."],["🧭","Strategic Approach","Every design and campaign has a clear goal."],["💬","Engaging Content","Content that speaks to your audience."],["🚀","Focus on Brand Growth","Work that supports real business growth."]];
var HERO_IMG=""; /* optional: put your own hero image path/URL here, e.g. "images/hero.jpg", to replace the laptop illustration */
/* ===== SCRIPT ===== */
var $=function(i){return document.getElementById(i)},esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
function card(a){return'<div class="sv rv"><div class="ic">'+a[0]+'</div><h4>'+a[1]+'</h4><p>'+a[2]+'</p></div>'}
$("svc").innerHTML=SERVICES.map(function(a){return'<div class="sv rv"><div class="ic">'+a[0]+'</div><h4>'+a[1]+'</h4><p>'+a[2]+'</p><div class="more">'+a[3]+' <a class="enq" href="#contact" data-s="'+a[1]+'">Enquire about this →</a></div><button class="btn s lm" type="button" aria-expanded="false">Learn More</button></div>'}).join("");
$("svc").onclick=function(e){var x=e.target,c=x.closest(".sv");if(!c)return;if(x.classList.contains("lm")){var o=c.classList.toggle("open");x.textContent=o?"Show Less":"Learn More";x.setAttribute("aria-expanded",o)}else if(x.classList.contains("enq")){$("fs").value="Enquiry: "+x.getAttribute("data-s")}};$("wg").innerHTML=WHY.map(card).join("");
$("sk").innerHTML=SKILLS.map(function(s){return'<div class="skc rv"><div class="ic">'+s[0]+'</div><b>'+s[1]+'</b></div>'}).join("");
$("yr").textContent=new Date().getFullYear();
/* portfolio */
var CATS=["All Projects","Graphic Design","Social Media Design","Digital Marketing","SEO Projects","Website Design"],cur="All Projects";
function draw(){$("fl").innerHTML=CATS.map(function(c){return'<button type="button" class="'+(c===cur?"on":"")+'" data-c="'+c+'">'+c+"</button>"}).join("");
 var L=PROJECTS.map(function(p,i){return{p:p,i:i}}).filter(function(o){return cur==="All Projects"||o.p.c===cur});
 $("pg").innerHTML=L.length?L.map(function(o,n){var p=o.p;return'<article class="pc" data-i="'+o.i+'" style="animation-delay:'+n*.06+'s"><div class="im"><img loading="lazy" style="animation-delay:'+(.1+n*.08)+'s" src="'+p.i+'" alt="'+esc(p.t)+'"><div class="ov">'+esc(p.t)+'</div></div><div class="bd"><span class="tg">'+esc(p.c)+"</span><h4>"+esc(p.t)+"</h4><p>"+esc(p.d)+'</p><button class="btn s" type="button">View Project</button></div></article>'}).join(""):'<div class="none">Projects for this category are coming soon.</div>'}
draw();
$("fl").onclick=function(e){var c=e.target.getAttribute("data-c");if(c){cur=c;draw()}};
$("pg").onclick=function(e){var c=e.target.closest(".pc");if(c){var p=PROJECTS[c.getAttribute("data-i")];$("lb").firstChild.src=p.i;$("lbt").innerHTML="<b>"+esc(p.t)+"</b> · "+esc(p.c)+"<br>"+esc(p.d);$("lb").className="lb show"}};
$("lb").onclick=function(){this.className="lb"};document.onkeydown=function(e){if(e.key==="Escape")$("lb").className="lb"};
/* reviews */
$("tt").innerHTML=REVIEWS.map(function(r){var ini=r.n.split(" ").map(function(w){return w[0]}).slice(0,2).join("");return'<div class="tc"><div class="ti"><span class="q">“</span><blockquote>“'+esc(r.q)+'”</blockquote><div class="au"><div class="av">'+ini+'</div><div><b>'+esc(r.n)+"</b><small>"+esc(r.o)+"</small><small>"+esc(r.l)+"</small></div>"+(r.s?'<span class="st" aria-label="'+r.s+' stars">'+"★".repeat(r.s)+"</span>":"")+"</div></div></div>"}).join("");
var ix=0,N=REVIEWS.length;if(N<2)$("ts").classList.add("one");
$("dt").innerHTML=REVIEWS.map(function(_,i){return'<i data-i="'+i+'"></i>'}).join("");
function go(n){ix=(n+N)%N;$("tt").style.transform="translateX(-"+ix*100+"%)";[].forEach.call($("dt").children,function(d,i){d.className=i===ix?"on":""})}
$("pv").onclick=function(){go(ix-1)};$("nx").onclick=function(){go(ix+1)};$("dt").onclick=function(e){var i=e.target.getAttribute("data-i");if(i!==null)go(+i)};go(0);
/* contact */
var cm=$("cm");
var WAU=CFG.whatsapp?"https://wa.me/"+CFG.whatsapp.replace(/\D/g,"")+"?text="+encodeURIComponent("Hi Roshna, I found you through your Digital Lane portfolio."):"",EMU=CFG.email?"mailto:"+CFG.email:"";
function arm(id,u,lb,fid){var b=$(id),f=fid&&$(fid);if(u){b.href=u;if(f)f.href=u;if(u.indexOf("http")===0){b.target="_blank";b.rel="noopener";if(f){f.target="_blank";f.rel="noopener"}}}else b.onclick=function(e){e.preventDefault();cm.textContent="Add your "+lb+" in the CFG section of the code to activate this button."}}
arm("wa",WAU,"WhatsApp number","fwa");arm("em",EMU,"email address","fem");arm("li",CFG.social.LinkedIn,"LinkedIn link","fli");arm("ig",CFG.social.Instagram,"Instagram link","fig");
$("fl2").src=document.querySelector(".lg img").src;
$("rm").onclick=function(){var o=$("xt").classList.toggle("open");this.textContent=o?"Show Less":"Read More";this.setAttribute("aria-expanded",o)};
if(EDU.length)$("edu").innerHTML="<p><b>Education</b></p><ul>"+EDU.map(function(x){return"<li>"+esc(x)+"</li>"}).join("")+"</ul>";
$("fb").onclick=function(){var n=$("fn").value.trim(),e=$("fe").value.trim(),s=$("fs").value.trim(),m=$("fm").value.trim(),g=$("fg");
 if(!n||!/^\S+@\S+\.\S+$/.test(e)||!m){g.textContent="Please enter your name, a valid email and a message.";return}
 if(!CFG.email){g.textContent="Form is ready. Add your email in the CFG section to receive messages.";return}
 location.href="mailto:"+CFG.email+"?subject="+encodeURIComponent(s||"Website enquiry")+"&body="+encodeURIComponent(m+"\n\nFrom: "+n+" ("+e+")");g.textContent="Opening your email app…"};
/* photo */
function sv(k,v){try{localStorage.setItem(k,v)}catch(e){}}try{var sp=localStorage.getItem("dl_me");if(sp)$("me").src=sp}catch(e){}
$("chg").onclick=function(){$("pin").click()};
$("pin").onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,700/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*s;c.height=im.height*s;c.getContext("2d").drawImage(im,0,0,c.width,c.height);var d=c.toDataURL("image/jpeg",.85);$("me").src=d;$("hp").src=d;sv("dl_me",d)};im.src=r.result};r.readAsDataURL(f)};
if(HERO_IMG)$("vis").innerHTML='<img src="'+HERO_IMG+'" alt="Digital marketing" style="border-radius:18px;width:100%">';
/* nav + effects */
var nav=$("nav"),tp=$("top");
$("mb").onclick=function(){$("nl").classList.toggle("open");nav.classList.toggle("op")};
$("nl").onclick=function(e){if(e.target.tagName==="A"){$("nl").classList.remove("open");nav.classList.remove("op")}};
function sc(){var y=scrollY;nav.classList.toggle("sc",y>30);tp.classList.toggle("show",y>500)}addEventListener("scroll",sc,{passive:true});sc();
tp.onclick=function(){scrollTo({top:0,behavior:"smooth"})};
var links=[].slice.call(document.querySelectorAll(".nl a"));
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});
["home","about","services","portfolio","skills","reviews","contact"].forEach(function(i){so.observe($(i))});
var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");setTimeout(function(){e.target.style.transitionDelay=""},1500);var b=e.target.querySelector(".bar i");if(b)b.style.width=b.getAttribute("data-w")+"%";ro.unobserve(e.target)}})},{threshold:.15});
[].forEach.call(document.querySelectorAll(".rv,.ph"),function(el,i){el.style.transitionDelay=(el.classList.contains("sv")?(i%4)*.08:0)+"s";ro.observe(el)});

$("hp").src=$("me").src;
var rmq=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(!rmq){for(var k=0;k<16;k++){var s=document.createElement("i"),z=3+Math.random()*5;s.style.cssText="left:"+Math.random()*100+"%;width:"+z+"px;height:"+z+"px;animation-duration:"+(9+Math.random()*10)+"s;animation-delay:-"+Math.random()*14+"s";$("pt").appendChild(s)}}
if(!rmq&&matchMedia("(hover:hover)").matches){[].forEach.call(document.querySelectorAll("#svc .sv"),function(c){c.addEventListener("mousemove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="perspective(700px) rotateY("+x*8+"deg) rotateX("+-y*8+"deg) translateY(-8px)"});c.addEventListener("mouseleave",function(){c.style.transform=""})})}
function reveal(){[].forEach.call(document.querySelectorAll(".rv:not(.in),.ph:not(.in)"),function(el){if(el.getBoundingClientRect().top<innerHeight*.92)el.classList.add("in")})}
addEventListener("scroll",reveal,{passive:true});addEventListener("load",reveal);setTimeout(reveal,600);
