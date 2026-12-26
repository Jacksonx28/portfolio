// Mobile hamburger sidebar nav
(function(){
  var nav=document.querySelector(".masthead-nav"); if(!nav) return;
  var btn=document.createElement("button");
  btn.className="nav-toggle"; btn.type="button";
  btn.setAttribute("aria-label","Open menu"); btn.setAttribute("aria-expanded","false"); btn.setAttribute("aria-controls","mobile-drawer");
  btn.innerHTML='<svg class="nav-toggle-icon" width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true" focusable="false"><path d="M1 1h18M1 7h18M1 13h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var top=document.querySelector(".masthead-top"); if(top){top.appendChild(btn);}else{nav.parentNode.insertBefore(btn, nav.nextSibling);}
  var scrim=document.createElement("div"); scrim.className="drawer-scrim"; scrim.setAttribute("aria-hidden","true");
  var drawer=document.createElement("aside"); drawer.className="mobile-drawer"; drawer.id="mobile-drawer"; drawer.setAttribute("aria-label","Menu");
  var links=""; nav.querySelectorAll("a").forEach(function(a){ links+='<a href="'+a.getAttribute("href")+'"'+(a.classList.contains("current")?' class="current" aria-current="page"':'')+'>'+a.textContent+'</a>'; });
  drawer.innerHTML='<div class="drawer-head"><span class="drawer-title">The Lagos Correspondent</span><button class="drawer-close" type="button" aria-label="Close menu"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div><nav aria-label="Mobile navigation">'+links+'</nav><div class="drawer-foot">Israel Jackson · Lagos</div>';
  document.body.appendChild(scrim); document.body.appendChild(drawer);
  function setOpen(open){ document.body.classList.toggle("drawer-open",open); btn.setAttribute("aria-expanded",String(open)); btn.setAttribute("aria-label",open?"Close menu":"Open menu"); if(open){drawer.querySelector(".drawer-close").focus();} else {btn.focus();} }
  btn.addEventListener("click",function(){ setOpen(!document.body.classList.contains("drawer-open")); });
  scrim.addEventListener("click",function(){ setOpen(false); });
  drawer.querySelector(".drawer-close").addEventListener("click",function(){ setOpen(false); });
  drawer.querySelectorAll("nav a").forEach(function(a){ a.addEventListener("click",function(){ document.body.classList.remove("drawer-open"); }); });
  document.addEventListener("keydown",function(e){ if(e.key==="Escape"&&document.body.classList.contains("drawer-open")) setOpen(false); });
})();
