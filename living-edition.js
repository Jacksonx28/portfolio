
/* Dependency-free motion and opt-in media; never blocks the original edition. */
(() => {
  "use strict";
  const root=document.documentElement, $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const motion=()=>!reduced.matches&&root.dataset.motion!=="off";
  const validLive=new Set(["https://caparra.vercel.app/","https://sentenza-gray.vercel.app/","https://beatbond-live.vercel.app/","https://supplynaira.vercel.app/","https://downproof.vercel.app/","https://jacksonx28.github.io/payoutlatch/","https://jacksonx28.github.io/backnext/"]);
  const validFilms=new Map([["ph_NcXyQj5Q","Caparra — original demo"],["zHxGZ7kH4DI","DownProof — original walkthrough"],["jeK4QWuwbPE","Lagos Elections (1950) — British Pathé"]]);
  const dialog=$("#living-media-dialog"), host=$("#living-media-host"), source=$("#living-media-source"), title=$("#living-media-title"), note=$("#living-media-note");
  if(dialog&&host&&source&&title&&note&&typeof dialog.showModal==="function"){
    const show=(name,url,origin,live)=>{
      if(dialog.open)dialog.close();
      host.replaceChildren();title.textContent=name;source.href=origin;
      note.textContent=live?"Scroll and explore the actual project. If embedding is blocked, open the original site. Wallet extensions may not work inside the preview.":"Original footage, played from YouTube. Open the original if the embedded player is unavailable.";
      const frame=document.createElement("iframe");frame.title=name;frame.referrerPolicy="strict-origin-when-cross-origin";
      frame.allowFullscreen=true;
      if(live){frame.className="live-site-frame";frame.sandbox="allow-scripts allow-same-origin allow-forms";}else{frame.allow="encrypted-media; picture-in-picture; fullscreen";}
      frame.src=url;host.append(frame);dialog.showModal();
    };
    document.addEventListener("click",e=>{
      const film=e.target.closest("[data-film]"),live=e.target.closest("[data-live]");
      if(film&&validFilms.has(film.dataset.film)){let id=film.dataset.film;show(validFilms.get(id),"https://www.youtube-nocookie.com/embed/"+id,"https://www.youtube.com/watch?v="+id,false);}
      if(live&&validLive.has(live.dataset.live))show(live.dataset.liveTitle+" — live scene",live.dataset.live,live.dataset.live,true);
    });
    $("#living-media-close")?.addEventListener("click",()=>dialog.close());
    dialog.addEventListener("close",()=>host.replaceChildren());
    dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
    $$("[data-film],[data-live]").forEach(b=>b.hidden=false);
  }
  // The printed face is tessellated into narrow strips. Their tangents follow a
  // continuously curved cylindrical fold; shadows move with the fold rather than a flat card.
  const stage=$(".paper-stage"), object=$(".paper-object"), mesh=$(".paper-mesh"), face=$(".paper-fallback"), slider=$("#paper-fold"), out=$("#fold-value"), toggle=$("#paper-toggle");
  if(stage&&object&&mesh&&face&&slider&&out&&toggle&&"ResizeObserver" in window){
    const N=26;const strips=[];
    for(let i=0;i<N;i++){let strip=document.createElement("div"),copy=face.cloneNode(true);strip.className="paper-strip";copy.className="paper-face";strip.append(copy);mesh.append(strip);strips.push({strip,copy});}
    let value=.28,target=value,manual=false,drag=null,raf=0,lastFrame=0;
    let w=0,h=0,step=0;
    const overlap=.75,shadow=$(".paper-shadow",stage);
    const measure=()=>{
      w=object.clientWidth;h=object.clientHeight;step=w/N;
      // Percent padding belongs to the full printed sheet, not each narrow strip.
      const style=getComputedStyle(face);
      const padding=[style.paddingTop,style.paddingRight,style.paddingBottom,style.paddingLeft].join(" ");
      strips.forEach(({strip,copy},i)=>{
        strip.style.width=(step+overlap)+"px";strip.style.left=((w-step-overlap)/2)+"px";
        copy.style.width=w+"px";copy.style.height=h+"px";
        copy.style.left=(-i*step+overlap/2)+"px";copy.style.padding=padding;
      });
    };
    const paint=(time)=>{
      raf=0;
      if(!w||!h)return;
      const dt=lastFrame?Math.min(64,time-lastFrame):16.7;
      lastFrame=time;
      value=motion()?value+(target-value)*(1-Math.exp(-dt/105)):target;
      if(Math.abs(target-value)<.0005)value=target;
      const fold=1-value;
      // Center crease with subtly asymmetric curl and a continuous tangent.
      let points=[{x:0,z:0}], angles=[];
      for(let i=0;i<N;i++){
        const u=(i+.5)/N, a=fold*(1.33*Math.tanh((u-.51)*7)+.16*Math.sin(u*Math.PI*2));
        angles.push(a);
        const q=points[i];points.push({x:q.x+step*Math.cos(a),z:q.z-step*Math.sin(a)});
      }
      const centerX=(points[0].x+points[N].x)/2,centerZ=(points[0].z+points[N].z)/2;
      strips.forEach(({strip,copy},i)=>{
        const a=angles[i],p=points[i],q=points[i+1];
        const x=(p.x+q.x)/2-centerX,z=(p.z+q.z)/2-centerZ;
        strip.style.transform="translate3d("+x+"px,0,"+z+"px) rotateY("+a+"rad)";
        strip.style.setProperty("--shade",String(Math.max(0,.025+Math.sin(a)*.055+Math.abs(a)*.055)));
      });
      if(shadow){shadow.style.transform="rotate(-6deg) scaleX("+(.76+value*.24)+")";shadow.style.opacity=String(.65+value*.35);}
      object.classList.add("is-mesh");
      if(value!==target)queue();else lastFrame=0;
    };
    const queue=()=>{if(!raf)raf=requestAnimationFrame(paint)};
    const set=(v,immediate=false)=>{target=Math.min(1,Math.max(0,v));if(immediate||!motion())value=target;slider.value=String(Math.round(target*100));out.value=slider.value+"%";toggle.textContent=target>.85?"Fold again ↗":"Unfold ↗";queue();};
    // Reduced motion stops automatic movement; deliberate controls still work instantly.
    const sync=()=>{if(!motion()){drag=null;stage.classList.remove("is-dragging");set(manual?target:1,true);}else queue();};
    $(".fold-controls").hidden=false;slider.addEventListener("input",()=>{manual=true;set(Number(slider.value)/100,true)});
    toggle.addEventListener("click",()=>{manual=true;set(target>.85?.18:1)});
    stage.addEventListener("pointerdown",e=>{if(!motion()||e.button!==0)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,v:value,active:false};});
    stage.addEventListener("pointermove",e=>{if(!drag||drag.id!==e.pointerId)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.active&&Math.abs(dx)>7&&Math.abs(dx)>Math.abs(dy)){drag.active=true;manual=true;stage.setPointerCapture(e.pointerId);stage.classList.add("is-dragging");}if(drag.active)set(drag.v+dx/Math.max(150,stage.clientWidth*.7),true);});
    const release=()=>{drag=null;stage.classList.remove("is-dragging")};
    stage.addEventListener("pointerup",release);stage.addEventListener("pointercancel",release);stage.addEventListener("lostpointercapture",release);
    const scroll=()=>{if(manual||!motion())return;const r=stage.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;set(.18+.82*Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.75))));};
    window.addEventListener("scroll",scroll,{passive:true});
    new ResizeObserver(()=>{measure();queue();}).observe(object);
    reduced.addEventListener("change",sync);new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:["data-motion"]});
    measure();sync();scroll();
  }
  const files=$("#hack-files"), controls=$(".hack-controls"), search=$("#hack-search"), chain=$("#hack-chain"), status=$("#hack-status"), sync=$("#hack-sync");
  if(files&&controls&&search&&chain&&status&&sync){
    controls.hidden=false;let message="";
    const filter=()=>{const q=search.value.trim().toLowerCase(),c=chain.value;let shown=0;$$(".hack-file",files).forEach(card=>{let ok=(!q||(card.dataset.search||"").includes(q))&&(!c||card.dataset.chain===c);card.hidden=!ok;if(ok)shown++;});status.textContent=shown+" of "+$$(".hack-file",files).length+" projects"+(message?" · "+message:"");};
    search.addEventListener("input",filter);chain.addEventListener("change",filter);filter();
    function element(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;}
    function link(href,text){const a=element("a","edition-action",text+" ↗");a.href=href;a.target="_blank";a.rel="noopener noreferrer";return a;}
    function safeUrl(value){try{const u=new URL(value);return u.protocol==="https:"?u.href:null;}catch{return null;}}
    sync.addEventListener("click",async()=>{
      sync.disabled=true;message="Checking public repositories…";filter();
      try{
        let all=[];for(let page=1;page<=5;page++){const r=await fetch("https://api.github.com/users/Jacksonx28/repos?type=owner&per_page=100&page="+page,{headers:{Accept:"application/vnd.github+json"}});if(!r.ok)throw Error("GitHub HTTP "+r.status);const list=await r.json();if(!Array.isArray(list))throw Error("Invalid response");all.push(...list);if(list.length<100)break;}
        const known=new Set($$(".hack-file",files).map(n=>n.id.toLowerCase()));let added=0;
        for(const p of all){if(p.private||p.fork||p.archived||p.owner?.login?.toLowerCase()!=="jacksonx28"||!p.topics?.includes("portfolio-hackathon")||typeof p.name!=="string"||known.has(p.name.toLowerCase()))continue;
          const card=element("article","hack-file");card.id=p.name;card.dataset.chain="Other";card.dataset.search=(p.name+" "+(p.description||"")+" "+(p.topics||[]).join(" ")).toLowerCase();
          card.append(element("p","hack-file-meta","New dispatch · GitHub"),element("h3","",p.name),element("p","body-text",p.description||"Project notes are available in the repository."));
          const actions=element("div","edition-actions");actions.append(link("https://github.com/Jacksonx28/"+encodeURIComponent(p.name),"GitHub"));const home=safeUrl(p.homepage);if(home)actions.append(link(home,"Project site"));card.append(actions);files.append(card);known.add(p.name.toLowerCase());added++;
        }
        if(added&&!Array.from(chain.options).some(o=>o.value==="Other"))chain.add(new Option("Other","Other"));
        message=added?added+" new tagged project(s) added":"GitHub checked; no new tagged projects";
      }catch(e){message="GitHub unavailable; curated archive remains usable";}
      finally{sync.disabled=false;filter();}
    });
  }
})();
