(function(){
"use strict";

var PSI_KEY = "AIzaSyBbuUYGQvWH6eqwA4ANDVMrxtUG6LXl3XI";

var EN = (document.documentElement.lang || "fr").slice(0,2) === "en";
var T = EN ? {
  greet: "Prepared for",
  haRun: "While you read, I'm auditing {d}: SEO, speed and Google positions.", haDone: "Audit of {d}: SEO {s}/100, performance {p}/100.", haSee: "See what I would fix first", haFail: "I tried to audit {d}. See the result",
  focus: "Most relevant for you",
  run: "Run audit", running: "Analysing...",
  steps: ["Loading the page on a simulated mobile phone...","Measuring load speed and Core Web Vitals...","Checking SEO, accessibility and best practices...","Ranking what to fix first..."],
  cats: {performance:"Performance", seo:"SEO", accessibility:"Accessibility", "best-practices":"Best practices"},
  field: "Real-user data (Chrome UX Report, 28 days)", lab: "Lab measurement (simulated mobile)",
  prio: "What I would fix first", gain: "Estimated saving:",
  none: "No major issue found. The site is in good shape.",
  seoTitle: "Google positions", seoWait: "Checking Google positions and competitors...", seoSrcPage: "Keywords taken from the page title and H1.", seoSrcUser: "Keywords you entered.", seoOut: "Not in top 10", seoComp: "Competitors seen most often", seoOn: "on", seoKw: "keyword(s)", seoDA: "Domain Authority (Moz)", seoDAquota: "Monthly Moz quota reached, back next month.", seoDAna: "Not available for this domain.", seoErr: "Positions unavailable right now.", seoNone: "No keyword found on the page. Enter some in the field above.", seoFirst: "first", cta: "Let's talk about it", call: "Call 06 95 82 24 79", copy: "Copy", copied: "Email address copied", mailSub: "Audit of ", mailBody: "Hello Kevin,%0D%0A%0D%0AI ran the audit of {d} on your portfolio.",
  bad: "Enter a valid address, for example example.com",
  err: "The analysis failed: ", quota: "The audit service is unavailable right now. Please try again later or email me.",
  na: "not measurable", blocked: "The speed test could not run: this site blocks Google's testing robot. Scores and field data above remain valid.", noneNA: "No SEO or accessibility issue detected. Speed could not be tested.",
  sec: "s", noField: "Not enough Chrome traffic for real-user data, lab figures shown."
} : {
  greet: "Préparé pour",
  haRun: "Pendant que vous lisez, j'audite {d} : SEO, vitesse et positions Google.", haDone: "Audit de {d} : SEO {s}/100, performance {p}/100.", haSee: "Voir ce que je corrigerais en premier", haFail: "J'ai lancé l'audit de {d}. Voir le résultat",
  focus: "Le plus proche de votre besoin",
  run: "Lancer l'audit", running: "Analyse en cours...",
  steps: ["Chargement de la page sur un mobile simulé...","Mesure de la vitesse et des Core Web Vitals...","Vérification SEO, accessibilité et bonnes pratiques...","Classement des priorités..."],
  cats: {performance:"Performance", seo:"SEO", accessibility:"Accessibilité", "best-practices":"Bonnes pratiques"},
  field: "Données d'utilisateurs réels (Chrome UX Report, 28 jours)", lab: "Mesure en laboratoire (mobile simulé)",
  prio: "Ce que je corrigerais en premier", gain: "Gain estimé :",
  none: "Aucun problème majeur détecté. Le site est en bonne santé.",
  seoTitle: "Positions Google", seoWait: "Recherche des positions Google et des concurrents...", seoSrcPage: "Mots-clés tirés du titre et du H1 de la page.", seoSrcUser: "Mots-clés saisis.", seoOut: "Absent du top 10", seoComp: "Concurrents les plus présents", seoOn: "sur", seoKw: "mot(s)-clé(s)", seoDA: "Domain Authority (Moz)", seoDAquota: "Quota Moz du mois atteint, retour le mois prochain.", seoDAna: "Non disponible pour ce domaine.", seoErr: "Positions indisponibles pour le moment.", seoNone: "Aucun mot-clé trouvé sur la page. Saisissez-en dans le champ au-dessus.", seoFirst: "premier", cta: "En parler ensemble", call: "Appeler le 06 95 82 24 79", copy: "Copier", copied: "Adresse e-mail copiée", mailSub: "Audit de ", mailBody: "Bonjour Kevin,%0D%0A%0D%0AJ'ai lancé l'audit de {d} sur votre portfolio.",
  bad: "Saisissez une adresse valide, par exemple exemple.fr",
  err: "L'analyse a échoué : ", quota: "Le service d'audit est indisponible pour le moment. Réessayez plus tard ou écrivez-moi.",
  na: "non mesurable", blocked: "Le test de vitesse n'a pas pu tourner : ce site bloque le robot de mesure de Google. Les autres scores et les données réelles restent valables.", noneNA: "Aucun problème SEO ou d'accessibilité détecté. La vitesse n'a pas pu être testée.",
  sec: " s", noField: "Pas assez de trafic Chrome pour des données réelles, mesures de laboratoire affichées."
};

function push(o){ try{ (window.dataLayer = window.dataLayer || []).push(o); }catch(e){} }
function emit(name, detail){ try{ document.dispatchEvent(new CustomEvent(name,{detail:detail})); }catch(e){} }
function el(tag, cls, txt){ var n=document.createElement(tag); if(cls) n.className=cls; if(txt!=null) n.textContent=txt; return n; }

(function(){
  var q = new URLSearchParams(location.search);
  var e = (q.get("e") || "").replace(/[<>"]/g,"").replace(/[-_+]/g," ").trim().slice(0,40);
  var p = (q.get("p") || "").toLowerCase();
  var d = (q.get("d") || "").toLowerCase().replace(/^https?:\/\//,"").replace(/^www\./,"").replace(/[\/?#].*$/,"").replace(/[^a-z0-9.-]/g,"").slice(0,80);
  try{ if(d && /\./.test(d)) sessionStorage.setItem("kn_d", d); }catch(x){}
  var RELANCE_URL = "https://script.google.com/macros/s/AKfycbzQu_I8WtPbWQ6gwL-NwconMdB5E7SxbSQL7c-omchPy3aGCHW7aj-khMHM77PCX28ppQ/exec";
  var moi = false; try{ moi = localStorage.getItem("kn_moi")==="1"; }catch(x){}
  if(e && RELANCE_URL && !moi && !q.get("t")){
    try{ if(!sessionStorage.getItem("kn_ping")){ sessionStorage.setItem("kn_ping","1"); new Image().src = RELANCE_URL+"?a=ouverture&e="+encodeURIComponent(e); } }catch(x){}
  }
  try{
    if(e){ if((!d || d.indexOf(".")<0) && sessionStorage.getItem("kn_e")!==e) sessionStorage.removeItem("kn_d"); sessionStorage.setItem("kn_e", e); if(p) sessionStorage.setItem("kn_p", p); }
    else { e = sessionStorage.getItem("kn_e") || ""; p = p || sessionStorage.getItem("kn_p") || ""; }
  }catch(x){}
  if(!e) return;
  var hero = document.querySelector("header.hero");
  if(hero){
    var g = el("div","greet on"); g.appendChild(el("span","dot"));
    var t = el("span"); t.appendChild(document.createTextNode(T.greet+" ")); t.appendChild(el("strong",null,e));
    g.appendChild(t);
    hero.insertBefore(g, hero.querySelector(".eyebrow"));
  }
  if(p){
    var map = {seo:/seo-amada/, sea:/(sea|google-ads)-castles/, contenu:/videos\//, web:/webanalyse|web-analytics/};
    var pk = /analy|track|data|mesure/.test(p) ? "web" : /sea|ads|acquisition|traffic|trafic|paid|ppc/.test(p) ? "sea" : /seo|geo|referencement|redact|writer/.test(p) ? "seo" : /contenu|content|communication|video|community|social|graphi|creat|brand/.test(p) ? "contenu" : /marketing|webmarketing|digital/.test(p) ? "sea" : "";
    var re = map[pk], grid = document.querySelector(".projects-grid");
    if(re && grid){
      var card = [].slice.call(grid.querySelectorAll(".project-card")).filter(function(c){
        var a=c.querySelector(".project-link"); return a && re.test(a.getAttribute("href"));
      })[0];
      if(card){
        card.classList.add("focus");
        var body = card.querySelector(".project-body");
        body.insertBefore(el("div","focus-tag",T.focus), body.firstChild);
        grid.insertBefore(card, grid.firstChild);
      }
    }
  }
  push({event:"candidature_view", entreprise:e, focus:p||"aucun"});
})();

(function(){
  var nums = document.querySelectorAll(".fact .num");
  if(!nums.length || !("IntersectionObserver" in window)) return;
  if(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting) return; io.unobserve(en.target);
      var n=en.target, txt=n.textContent, m=txt.match(/^(\D*)(\d+)(.*)$/);
      if(!m) return;
      var end=+m[2], t0=null;
      function f(ts){ if(!t0) t0=ts; var k=Math.min(1,(ts-t0)/1100); k=1-Math.pow(1-k,3);
        n.textContent=m[1]+Math.round(end*k)+m[3]; if(k<1) requestAnimationFrame(f); else n.textContent=txt; }
      requestAnimationFrame(f);
    });
  },{threshold:0.6});
  nums.forEach(function(n){ io.observe(n); });
})();

(function(){
  document.addEventListener("click",function(e){
    var a=e.target.closest && e.target.closest("a[href]"); if(!a || a.closest(".audit-contact")) return;
    var h=a.getAttribute("href"), canal = /^mailto:/.test(h)?"email" : /^tel:/.test(h)?"telephone" : /linkedin\.com/.test(h)?"linkedin" : "";
    if(!canal) return;
    var zone = a.closest("footer")?"pied_de_page" : a.closest("header")?"haut_de_page" : "contenu";
    push({event:"contact_click", canal:canal, emplacement:zone});
  });
  [].forEach.call(document.querySelectorAll("video"),function(v){
    var done=false;
    v.addEventListener("play",function(){ if(done) return; done=true;
      var src=(v.querySelector("source")||v).getAttribute("src")||"";
      push({event:"video_play", video:v.getAttribute("aria-label")||src.split("/").pop()}); });
  });
})();

(function(){
  var form = document.getElementById("audit-form");
  if(!form) return;
  var input = form.querySelector("input"), btn = form.querySelector("button");
  var panel = document.getElementById("audit-panel");
  var self = document.getElementById("audit-self");
  var busy = false;
  var AUDIT_URL = "https://portfolio-audit.kevinsame99.workers.dev/";
  var kwInput = document.getElementById("audit-kw");
  var seoBox = el("div","seo-box");
  function ord(n){ return EN ? "#"+n : (n===1 ? "1re" : n+"e"); }
  function renderSeo(j){
    seoBox.innerHTML="";
    seoBox.appendChild(el("h3",null,T.seoTitle));
    if(!j || j.error){ seoBox.appendChild(el("p","audit-err",T.seoErr)); return; }
    if(!j.keywords || !j.keywords.length){ seoBox.appendChild(el("p","audit-empty",T.seoNone)); }
    else {
      seoBox.appendChild(el("p","small",j.keyword_source==="visiteur"?T.seoSrcUser:T.seoSrcPage));
      var ul=el("ul","seo-kws");
      j.keywords.forEach(function(k){
        var li=el("li"); var row=el("div","seo-row");
        row.appendChild(el("span","seo-kw",k.keyword));
        var pos = k.error ? el("span","seo-pos t-mid","-") : (k.position ? el("span","seo-pos "+(k.position<=3?"t-good":"t-mid"),ord(k.position)) : el("span","seo-pos t-bad",T.seoOut));
        row.appendChild(pos); li.appendChild(row);
        var seenH={}; k.top=(k.top||[]).filter(function(t){ if(seenH[t.host]) return false; seenH[t.host]=1; return true; });
        if(k.top.length) li.appendChild(el("div","seo-top",k.top.slice(0,3).map(function(t){ return ord(t.pos)+" "+t.host; }).join("   ")));
        ul.appendChild(li);
      });
      seoBox.appendChild(ul);
    }
    var tally={};
    (j.keywords||[]).forEach(function(k){ var seen={}; (k.top||[]).forEach(function(t){ if(seen[t.host]) return; seen[t.host]=1;
      var c=tally[t.host]||(tally[t.host]={host:t.host,count:0,best:99}); c.count++; c.best=Math.min(c.best,t.pos); }); });
    j.competitors=Object.keys(tally).map(function(h){return tally[h];}).sort(function(a,b){ return b.count-a.count || a.best-b.best; });
    if(j.competitors.length){
      seoBox.appendChild(el("h3",null,T.seoComp));
      var cl=el("ol","seo-comp");
      j.competitors.slice(0,5).forEach(function(c){ var li=el("li"); li.appendChild(el("span",null,c.host)); li.appendChild(el("span","small",c.count+" "+T.seoOn+" "+j.keywords.length+" "+T.seoKw+", "+(EN?"best ":"meilleure ")+ord(c.best))); cl.appendChild(li); });
      seoBox.appendChild(cl);
    }
    var da=j.domain_authority||{};
    if(da.status!=="absent"){
      seoBox.appendChild(el("h3",null,T.seoDA));
      if(typeof da.value==="number"){ var d=el("div","seo-da"); d.appendChild(el("strong",null,String(da.value))); d.appendChild(el("span","small"," / 100")); seoBox.appendChild(d); }
      else seoBox.appendChild(el("p","small", da.error==="quota" ? T.seoDAquota : T.seoDAna));
    }
    push({event:"audit_seo", domaine:j.host, mots_cles:(j.keywords||[]).length});
  }
  function runSeo(url){
    if(!AUDIT_URL){ seoBox.innerHTML=""; return; }
    seoBox.innerHTML=""; seoBox.appendChild(el("h3",null,T.seoTitle)); seoBox.appendChild(el("p","audit-empty",T.seoWait));
    var kws = kwInput && kwInput.value ? kwInput.value.split(",").map(function(x){return x.trim();}).filter(Boolean).slice(0,3) : [];
    fetch(AUDIT_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:url, lang:EN?"en":"fr", keywords:kws})})
      .then(function(r){ return r.json(); }).then(function(j){ renderSeo(j); if(j && !j.error) emit("kn:audit-pos",{data:j}); }).catch(function(){ renderSeo({error:"x"}); });
  }

  function norm(v){
    v=(v||"").trim(); if(!v) return null;
    if(!/^https?:\/\//i.test(v)) v="https://"+v;
    try{ var u=new URL(v); if(!/\./.test(u.hostname)) return null; return u.href; }catch(e){ return null; }
  }
  function cls(s){ return s>=90?"good":(s>=50?"mid":"bad"); }
  function ring(score,label){
    var d=el("div","score"), r=30, c=2*Math.PI*r, ns="http://www.w3.org/2000/svg";
    var svg=document.createElementNS(ns,"svg"); svg.setAttribute("viewBox","0 0 76 76"); svg.setAttribute("aria-hidden","true");
    function circ(k){ var x=document.createElementNS(ns,"circle"); x.setAttribute("cx","38"); x.setAttribute("cy","38"); x.setAttribute("r",r);
      x.setAttribute("fill","none"); x.setAttribute("stroke-width","6"); x.setAttribute("class",k); return x; }
    svg.appendChild(circ("ring-bg"));
    var fg=circ("g-"+cls(score)); fg.setAttribute("stroke-linecap","round"); fg.setAttribute("transform","rotate(-90 38 38)");
    fg.setAttribute("stroke-dasharray",c); fg.setAttribute("stroke-dashoffset",c); fg.style.transition="stroke-dashoffset 1s ease-out";
    svg.appendChild(fg);
    var tx=document.createElementNS(ns,"text"); tx.setAttribute("x","38"); tx.setAttribute("y","45"); tx.setAttribute("text-anchor","middle");
    tx.setAttribute("class","val"); tx.textContent=score; svg.appendChild(tx);
    d.appendChild(svg); d.appendChild(el("div","lbl",label));
    d.setAttribute("aria-label",label+" : "+score+"/100");
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ fg.setAttribute("stroke-dashoffset", c*(1-score/100)); }); });
    return d;
  }
  function ringNA(label){
    var d=el("div","score"), ns="http://www.w3.org/2000/svg";
    var svg=document.createElementNS(ns,"svg"); svg.setAttribute("viewBox","0 0 76 76"); svg.setAttribute("aria-hidden","true");
    var c=document.createElementNS(ns,"circle"); c.setAttribute("cx","38"); c.setAttribute("cy","38"); c.setAttribute("r","30");
    c.setAttribute("fill","none"); c.setAttribute("stroke-width","6"); c.setAttribute("class","ring-bg"); svg.appendChild(c);
    var tx=document.createElementNS(ns,"text"); tx.setAttribute("x","38"); tx.setAttribute("y","45"); tx.setAttribute("text-anchor","middle");
    tx.setAttribute("class","val"); tx.textContent="-"; svg.appendChild(tx);
    d.appendChild(svg); d.appendChild(el("div","lbl",label)); d.setAttribute("aria-label",label+" : "+T.na);
    return d;
  }
  function fmtMs(ms){ return ms>=1000 ? (ms/1000).toFixed(1).replace(".", EN?".":",")+T.sec : Math.round(ms)+" ms"; }
  function vital(k,v,rating){ var d=el("div","vital"); d.appendChild(el("div","k",k)); d.appendChild(el("div","v t-"+rating,v)); return d; }

  function render(data, url){
    var lr=data.lighthouseResult, cats=lr.categories, au=lr.audits;
    panel.innerHTML="";
    panel.appendChild(el("div","audit-site",lr.finalDisplayedUrl||lr.finalUrl||url));
    var sc=el("div","scores");
    ["performance","seo","accessibility","best-practices"].forEach(function(k){
      if(cats[k]) sc.appendChild(cats[k].score===null ? ringNA(T.cats[k]) : ring(Math.round(cats[k].score*100), T.cats[k]));
    });
    panel.appendChild(sc);

    var le=data.loadingExperience, m=le&&le.metrics, vit=el("div","vitals"), note;
    var rate={FAST:"good",AVERAGE:"mid",SLOW:"bad"};
    if(m && m.LARGEST_CONTENTFUL_PAINT_MS){
      note=T.field;
      vit.appendChild(vital("LCP", fmtMs(m.LARGEST_CONTENTFUL_PAINT_MS.percentile), rate[m.LARGEST_CONTENTFUL_PAINT_MS.category]||"mid"));
      if(m.INTERACTION_TO_NEXT_PAINT) vit.appendChild(vital("INP", fmtMs(m.INTERACTION_TO_NEXT_PAINT.percentile), rate[m.INTERACTION_TO_NEXT_PAINT.category]||"mid"));
      if(m.CUMULATIVE_LAYOUT_SHIFT_SCORE) vit.appendChild(vital("CLS", (m.CUMULATIVE_LAYOUT_SHIFT_SCORE.percentile/100).toFixed(2), rate[m.CUMULATIVE_LAYOUT_SHIFT_SCORE.category]||"mid"));
    } else {
      note=T.noField;
      function lab(id,k){ var a=au[id]; if(a) vit.appendChild(vital(k, a.displayValue||"-", cls(Math.round((a.score||0)*100)))); }
      lab("largest-contentful-paint","LCP"); lab("total-blocking-time","TBT"); lab("cumulative-layout-shift","CLS");
    }
    panel.appendChild(vit);
    var n=el("p","small",note); n.style.margin="-12px 0 22px"; panel.appendChild(n);
    var perfNA = cats.performance && cats.performance.score===null;
    if(perfNA){ var w=el("p","audit-err",T.blocked); w.style.margin="-8px 0 22px"; w.style.fontSize="14px"; panel.appendChild(w); }

        var list=[];
    Object.keys(au).forEach(function(id){
      var a=au[id], det=a.details||{};
      if(det.type==="opportunity" && a.score!==null && a.score<0.9 && det.overallSavingsMs>=150)
        list.push({t:a.title, s:det.overallSavingsMs, kind:"perf"});
    });
    list.sort(function(a,b){ return b.s-a.s; });
    var seo=[];
    (cats.seo&&cats.seo.auditRefs||[]).forEach(function(r){ var a=au[r.id]; if(r.weight>0 && a && a.score===0) seo.push({t:a.title, kind:"seo"}); });
    var a11y=[];
    (cats.accessibility&&cats.accessibility.auditRefs||[]).forEach(function(r){ var a=au[r.id]; if(r.weight>=7 && a && a.score===0) a11y.push({t:a.title, kind:"a11y"}); });
    var top=list.slice(0,2).concat(seo.slice(0,2)).concat(a11y.slice(0,1)).concat(list.slice(2)).slice(0,3);

    panel.appendChild(el("h3",null,T.prio));
    if(top.length){
      var ol=el("ol","prio");
      top.forEach(function(x){ var li=el("li",null,x.t.replace(/\[([^\]]+)\]\([^)]+\)/g,"$1")); if(x.s) li.appendChild(el("span",null,T.gain+" "+fmtMs(x.s))); ol.appendChild(li); });
      panel.appendChild(ol);
    } else panel.appendChild(el("p","audit-empty", perfNA ? T.noneNA : T.none));

    if(AUDIT_URL) panel.appendChild(seoBox);
    var host=""; try{ host=new URL(url).hostname; }catch(e){}
    if(host!=="kevinnsame.github.io"){
      var MAIL="kevinsame99@gmail.com", sub=T.mailSub+host, body=decodeURIComponent(T.mailBody.replace("{d}",host));
      var a=el("button","audit-cta",T.cta); a.type="button"; a.setAttribute("aria-expanded","false");
      var box=el("div","audit-contact"); box.hidden=true;
      function lnk(txt,href,canal){ var l=el("a",null,txt); l.href=href; if(!/^mailto|^tel/.test(href)){ l.target="_blank"; l.rel="noopener"; }
        l.addEventListener("click",function(){ push({event:"audit_contact", domaine:host, canal:canal}); }); return l; }
      box.appendChild(lnk("Gmail","https://mail.google.com/mail/?view=cm&fs=1&to="+MAIL+"&su="+encodeURIComponent(sub)+"&body="+encodeURIComponent(body),"gmail"));
      box.appendChild(lnk("Outlook","https://outlook.live.com/mail/0/deeplink/compose?to="+MAIL+"&subject="+encodeURIComponent(sub)+"&body="+encodeURIComponent(body),"outlook"));
      box.appendChild(lnk("LinkedIn","https://www.linkedin.com/in/kevin-nsame-89b61b1b2","linkedin"));
      box.appendChild(lnk(T.call,"tel:+33695822479","telephone"));
      var cp=el("button","audit-copy",T.copy+" "+MAIL); cp.type="button";
      cp.addEventListener("click",function(){
        function ok(){ cp.textContent=T.copied; push({event:"audit_contact", domaine:host, canal:"copie_email"}); }
        if(navigator.clipboard) navigator.clipboard.writeText(MAIL).then(ok,function(){ cp.textContent=MAIL; });
        else cp.textContent=MAIL;
      });
      box.appendChild(cp);
      a.addEventListener("click",function(){ box.hidden=!box.hidden; a.setAttribute("aria-expanded",String(!box.hidden)); });
      panel.appendChild(a); panel.appendChild(box);
    }
    push({event:"audit_termine", domaine:host, score_perf:Math.round((cats.performance||{score:0}).score*100), score_seo:Math.round((cats.seo||{score:0}).score*100)});
  }

  function run(url, auto){
    if(busy) return; busy=true; btn.disabled=true; btn.textContent=T.running;
    panel.innerHTML="";
    var st=el("div","audit-status"), msg=el("div",null,T.steps[0]), bar=el("div","bar");
    bar.appendChild(el("span")); st.appendChild(msg); st.appendChild(bar); panel.appendChild(st);
    if(!auto){ try{ panel.scrollIntoView({block:"nearest", behavior:"smooth"}); }catch(x){} }
    var i=0, iv=setInterval(function(){ i=Math.min(i+1,T.steps.length-1); msg.textContent=T.steps[i]; },7000);
    var host=""; try{ host=new URL(url).hostname; }catch(e){}
    push({event:"audit_lance", domaine:host});
    emit("kn:audit-start",{url:url});
    runSeo(url);
    var api="https://www.googleapis.com/pagespeedonline/v5/runPagespeed?strategy=mobile&locale="+(EN?"en":"fr")+
      "&category=performance&category=seo&category=accessibility&category=best-practices&url="+encodeURIComponent(url)+
      (PSI_KEY?"&key="+PSI_KEY:"");
    fetch(api).then(function(r){ return r.json().then(function(j){ return {ok:r.ok, status:r.status, j:j}; }); })
    .then(function(res){
      clearInterval(iv);
      if(!res.ok || !res.j.lighthouseResult){
        var m=(res.j.error&&res.j.error.message)||("HTTP "+res.status);
        throw new Error(res.status===429||/quota/i.test(m) ? T.quota : m);
      }
      render(res.j, url);
      emit("kn:audit-psi",{data:res.j});
    })
    .catch(function(e){
      clearInterval(iv); panel.innerHTML="";
      var msgTxt = e.message===T.quota ? T.quota : T.err+e.message;
      panel.appendChild(el("p","audit-err",msgTxt));
      if(AUDIT_URL) panel.appendChild(seoBox);
      emit("kn:audit-psi",{data:null});
    })
    .then(function(){ busy=false; btn.disabled=false; btn.textContent=T.run; });
  }

  form.addEventListener("submit",function(ev){
    ev.preventDefault();
    var u=norm(input.value);
    if(!u){ panel.innerHTML=""; panel.appendChild(el("p","audit-err",T.bad)); input.focus(); return; }
    run(u);
  });
  if(self) self.addEventListener("click",function(){ input.value="kevinnsame.github.io"; run("https://kevinnsame.github.io/"+(EN?"en/":"")); });

  (function(){
    var d=""; try{ d=sessionStorage.getItem("kn_d")||""; }catch(x){}
    if(!d || d.indexOf(".")<0) return;
    var box=document.getElementById("hero-audit");
    function fill(txt, withLink, linkTxt){
      if(!box) return; box.innerHTML=""; box.hidden=false;
      if(!withLink){ box.appendChild(el("span","ha-spin")); }
      box.appendChild(document.createTextNode(txt+" "));
      if(withLink){ var a=el("a",null,linkTxt+" \u2192"); a.href="#audit"; box.appendChild(a); }
    }
    fill(T.haRun.replace("{d}",d), false);
    document.addEventListener("kn:audit-psi",function(ev){
      var data=ev.detail&&ev.detail.data, c=data&&data.lighthouseResult&&data.lighthouseResult.categories;
      if(c && c.seo){
        var s=Math.round(c.seo.score*100), pf=c.performance&&c.performance.score!==null?Math.round(c.performance.score*100):"-";
        fill(T.haDone.replace("{d}",d).replace("{s}",s).replace("{p}",pf), true, T.haSee);
      } else fill(T.haFail.replace("{d}",d), true, "");
      push({event:"audit_auto", domaine:d});
    },{once:true});
    input.value=d;
    var go=function(){ run("https://"+d+"/", true); };
    if(window.KNSeoReport) go(); else document.addEventListener("DOMContentLoaded", go);
  })();

  [["ask-pplx","perplexity"],["ask-gpt","chatgpt"]].forEach(function(p){ var a=document.getElementById(p[0]); if(a) a.addEventListener("click",function(){ push({event:"geo_test", moteur:p[1]}); }); });
})();

(function(){
  var CHAT_URL = "https://portfolio-chat.kevinsame99.workers.dev/";
  if(!CHAT_URL || !document.querySelector("header.hero")) return;
  var C = EN ? {
    open:"Questions about my background?", title:"Ask about my background", close:"Close",
    info:"Automatic answers, based on my CV. To reach me directly: ",
    ph:"Your question", send:"Send", wait:"Writing...", err:"This service is unavailable right now. You can email me at kevinsame99@gmail.com.",
    sugg:["What Google Ads experience does he have?","Is he available now?","Which tools does he use?"]
  } : {
    open:"Une question sur mon parcours ?", title:"Posez vos questions sur mon parcours", close:"Fermer",
    info:"Réponses automatiques, rédigées à partir de mon CV. Pour me joindre directement : ",
    ph:"Votre question", send:"Envoyer", wait:"Rédaction...", err:"Ce service est indisponible pour le moment. Vous pouvez m'écrire à kevinsame99@gmail.com.",
    sugg:["Quelle expérience en Google Ads ?","Est-il disponible rapidement ?","Quels outils maîtrise-t-il ?"]
  };
  var hist=[], busy=false, opened=false;
  var btn=el("button","chat-fab",C.open); btn.type="button"; btn.setAttribute("aria-expanded","false");
  var pan=el("div","chat-panel"); pan.hidden=true; pan.setAttribute("role","dialog"); pan.setAttribute("aria-label",C.title);
  var head=el("div","chat-head"); head.appendChild(el("strong",null,C.title));
  var x=el("button","chat-x",C.close); x.type="button"; x.setAttribute("aria-label",C.close); head.appendChild(x);
  var info=el("p","chat-info",C.info); var ml=el("a",null,"kevinsame99@gmail.com"); ml.href="mailto:kevinsame99@gmail.com"; info.appendChild(ml);
  var log=el("div","chat-log"); log.setAttribute("aria-live","polite");
  var sug=el("div","chat-sugg");
  C.sugg.forEach(function(q){ var b=el("button",null,q); b.type="button"; b.addEventListener("click",function(){ ask(q); }); sug.appendChild(b); });
  var form=el("form","chat-form"); var inp=el("input"); inp.type="text"; inp.maxLength=500; inp.placeholder=C.ph; inp.setAttribute("aria-label",C.ph);
  var go=el("button",null,C.send); go.type="submit"; form.appendChild(inp); form.appendChild(go);
  pan.appendChild(head); pan.appendChild(info); pan.appendChild(log); pan.appendChild(sug); pan.appendChild(form);
  document.body.appendChild(pan); document.body.appendChild(btn);

  function toggle(show){
    pan.hidden=!show; btn.hidden=show; btn.setAttribute("aria-expanded",String(show));
    if(show){ inp.focus(); if(!opened){ opened=true; push({event:"chat_open"}); } } else btn.focus();
  }
  btn.addEventListener("click",function(){ toggle(true); });
  x.addEventListener("click",function(){ toggle(false); });
  document.addEventListener("keydown",function(e){ if(e.key==="Escape" && !pan.hidden) toggle(false); });

  function bubble(role,txt){ var b=el("div","chat-msg "+role,txt); log.appendChild(b); log.scrollTop=log.scrollHeight; return b; }
  function ask(q){
    q=(q||"").trim(); if(!q || busy) return;
    busy=true; go.disabled=true; sug.hidden=true; inp.value="";
    bubble("me",q); hist.push({role:"user",content:q});
    var w=bubble("bot wait",C.wait);
    push({event:"chat_question"});
    fetch(CHAT_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:hist.slice(-6)})})
    .then(function(r){ return r.json(); })
    .then(function(j){
      if(!j.answer) throw new Error("x");
      w.className="chat-msg bot"; w.textContent=j.answer; hist.push({role:"assistant",content:j.answer});
    })
    .catch(function(){ w.className="chat-msg bot err"; w.textContent=C.err; hist.pop(); })
    .then(function(){ busy=false; go.disabled=false; log.scrollTop=log.scrollHeight; inp.focus(); });
  }
  form.addEventListener("submit",function(e){ e.preventDefault(); ask(inp.value); });
})();

(function(){
  var f=document.getElementById("ads-form"); if(!f) return;
  var $=function(id){ return document.getElementById(id); };
  var A = EN ? {
    good:"Each euro spent brings back {r} € in revenue.", even:"The campaign roughly breaks even: each euro spent brings back {r} €.",
    bad:"Each euro spent brings back only {r} €: the campaign loses money.",
    lever:"To double conversions on the same budget, you would need a conversion rate of {cr} % or a cost per click of {cpc} €.",
    empty:"Enter a budget and a cost per click."
  } : {
    good:"Chaque euro investi rapporte {r} € de chiffre d'affaires.", even:"La campagne est à peu près à l'équilibre : chaque euro investi rapporte {r} €.",
    bad:"Chaque euro investi ne rapporte que {r} € : la campagne perd de l'argent.",
    lever:"Pour doubler les conversions avec le même budget, il faudrait un taux de conversion de {cr} % ou un coût par clic de {cpc} €.",
    empty:"Entrez un budget et un coût par clic."
  };
  var loc = EN ? "en-GB" : "fr-FR";
  function n(v,d){ return Number(v).toLocaleString(loc,{minimumFractionDigits:d||0, maximumFractionDigits:d||0}); }
  function num(id){ var v=parseFloat(String($(id).value).replace(",",".")); return isFinite(v)&&v>=0 ? v : 0; }
  var tracked=false;
  function calc(){
    var b=num("ads-budget"), cpc=num("ads-cpc"), cr=num("ads-cr"), val=num("ads-val");
    var roasEl=$("ads-roas");
    if(!b || !cpc){ ["ads-clicks","ads-conv","ads-cpa","ads-rev"].forEach(function(i){ $(i).textContent="-"; }); roasEl.textContent="-"; roasEl.className=""; $("ads-verdict").textContent=A.empty; $("ads-lever").textContent=""; return; }
    var clicks=b/cpc, conv=clicks*cr/100, rev=conv*val, roas=rev/b;
    $("ads-clicks").textContent=n(Math.round(clicks));
    $("ads-conv").textContent=n(conv, conv<10?1:0);
    $("ads-cpa").textContent=conv>0 ? n(b/conv, b/conv<100?2:0)+" €" : "-";
    $("ads-rev").textContent=n(Math.round(rev))+" €";
    roasEl.textContent=n(roas,2).replace(/[.,]00$/,"")+" ×";
    roasEl.className = roas>=1.2 ? "good" : (roas<0.9 ? "bad" : "");
    var r=n(roas,2);
    $("ads-verdict").textContent=(roas>=1.2?A.good:(roas<0.9?A.bad:A.even)).replace("{r}",r);
    $("ads-lever").textContent = cr>0 && cr*2<=100 ? A.lever.replace("{cr}",n(cr*2,1)).replace("{cpc}",n(cpc/2,2)) : "";
    if(!tracked && f.dataset.touched){ tracked=true; push({event:"calculateur_ads", budget:b, roas:Math.round(roas*100)/100}); }
  }
  f.addEventListener("input",function(){ f.dataset.touched="1"; calc(); });
  f.addEventListener("submit",function(e){ e.preventDefault(); });
  calc();
})();

/* Plan des 90 premiers jours : affichage immédiat, instantané /plans/<domaine>.json si présent, sinon enrichi par l'audit en direct */
(function(){
  var e="", p="", d="";
  try{ e=sessionStorage.getItem("kn_e")||""; p=sessionStorage.getItem("kn_p")||""; d=sessionStorage.getItem("kn_d")||""; }catch(x){}
  // Lien envoyé sans d= : retrouver le domaine de l'entreprise dans plans/index.json
  if(e && !d){
    try{
      var xr=new XMLHttpRequest(); xr.open("GET","/plans/index.json?v="+Math.floor(Date.now()/6e4),false); xr.send(null);
      if(xr.status===200){ var ix=JSON.parse(xr.responseText); d=ix[e.toLowerCase()]||""; if(d){ try{ sessionStorage.setItem("kn_d", d); }catch(x){} } }
    }catch(x){}
  }
  if(!e || !d) return;
  var audit=document.getElementById("audit"); if(!audit) return;

  var L = EN ? {
    kicker:"Prepared for "+e, title:"My first 90 days at "+e,
    lead:"Built from the audit of "+d+". I will refine it with your real data in the first week.",
    ph:["Days 1 to 30","Days 31 to 60","Days 61 to 90"],
    pt:["Diagnose and fix the quick wins","Activate the first levers","Measure and scale"],
    run:"Analysing "+d+": the site's figures are added here as soon as they arrive.",
    fix:"Fix: ", gain:" (estimated saving {s})", lcp:"Cut the mobile display time: the main content shows after {v} (LCP).", noIssue:"Confirm the technical base: the audit found no major blocker.",
    access:"Meet the teams and get access to Search Console, GA4 and the ad accounts.",
    track:"Check GA4 and Google Tag Manager tracking and the conversion goals.",
    kwOut:"Rework the pages targeting {k}, currently outside Google's top 10.",
    kwIn:"Consolidate {k}, already ranking {n}.",
    comp:"Study the content of {h}, present on {c} of your {t} tested keywords.",
    kwGen:"Map the priority keywords and the pages that should rank for them.",
    geo:"Launch a content plan optimised for Google and AI answer engines (GEO).",
    sea1:"Audit the Google Ads and Meta Ads campaigns: structure, targeting, ads, budgets.",
    sea2:"Speed up the landing pages: mobile LCP is currently {v}.",
    sea2b:"Review the landing pages: message, form and speed.",
    seaC:"Watch the ads and pages of {h}, the competitor seen most often on your keywords.",
    con1:"Build the editorial calendar and formats: visuals, short videos, newsletter.",
    con2:"Optimise every piece of content for search, starting with the pages that already get traffic.",
    web1:"Write the GA4 and GTM tracking plan: events, conversions, consent.",
    web2:"Build a Looker Studio dashboard shared with the teams.",
    dash:"Set up a Looker Studio dashboard with these indicators and a monthly review.",
    ai:"Build AI agents to automate reporting and repetitive tasks.",
    seo3:"Grow internal linking and netlinking on the priority pages.",
    sea3:"Test new audiences and creatives, move budget to the profitable campaigns.",
    con3:"Analyse engagement and double down on the formats that work.",
    web3:"Train the teams to read and use the data.",
    kTitle:"Indicators I would track",
    kPerf:"Mobile performance", kSeo:"SEO score", kKw:"Tested keywords in the top 10", kGoal:"goal ", kKeep:"keep above {n}",
    kLead:"Cost per lead and conversion rate", kEng:"Engagement rate by format", kConv:"Share of conversions tracked",
    kMonth:"tracked monthly", kWait:"measuring", asOf:"Audit of {d}, {date}.",
    cta:"Let's talk about it", leadJob:"Built from the job description and the audit of "+d+". One block per mission in the ad.",
    mSeen:"What I see: ", mAd:"In the job ad: ", mKpi:"Measured by: ", mUnsaid:"What the ad does not say, and how I would handle it", foot:"Plan generated automatically from public data. The actions are proposals, not promises."
  } : {
    kicker:"Préparé pour "+e, title:"Mes 90 premiers jours chez "+e,
    lead:"Construit à partir de l'audit de "+d+". Je l'affinerai avec vos données réelles dès la première semaine.",
    ph:["Jours 1 à 30","Jours 31 à 60","Jours 61 à 90"],
    pt:["Diagnostic et corrections rapides","Premiers leviers","Mesure et accélération"],
    run:"Analyse de "+d+" en cours : les chiffres de votre site s'ajoutent ici dès qu'ils arrivent.",
    fix:"Corriger : ", gain:" (gain estimé {s})", lcp:"Réduire le temps d'affichage mobile : le contenu principal apparaît après {v} (LCP).", noIssue:"Valider les fondations techniques : l'audit ne relève aucun blocage majeur.",
    access:"Rencontrer les équipes et récupérer les accès Search Console, GA4 et régies publicitaires.",
    track:"Vérifier le suivi GA4 et Google Tag Manager, et les objectifs de conversion.",
    kwOut:"Retravailler les pages qui visent {k}, aujourd'hui hors du top 10 Google.",
    kwIn:"Consolider {k}, déjà en {n} position.",
    comp:"Étudier les contenus de {h}, présent sur {c} de vos {t} mots-clés testés.",
    kwGen:"Cartographier les mots-clés prioritaires et les pages qui doivent se positionner dessus.",
    geo:"Lancer un plan de contenus optimisés pour Google et les moteurs IA (GEO).",
    sea1:"Auditer les campagnes Google Ads et Meta Ads : structure, ciblages, annonces, budgets.",
    sea2:"Accélérer les pages d'atterrissage : le LCP mobile est aujourd'hui de {v}.",
    sea2b:"Revoir les pages d'atterrissage : message, formulaire et vitesse.",
    seaC:"Surveiller les annonces et les pages de {h}, le concurrent le plus présent sur vos mots-clés.",
    con1:"Construire le calendrier éditorial et les formats : visuels, vidéos courtes, newsletter.",
    con2:"Optimiser chaque contenu pour le référencement, en commençant par les pages qui ont déjà du trafic.",
    web1:"Rédiger le plan de taggage GA4 et GTM : événements, conversions, consentement.",
    web2:"Construire un tableau de bord Looker Studio partagé avec les équipes.",
    dash:"Mettre en place un tableau de bord Looker Studio avec ces indicateurs et un point mensuel.",
    ai:"Créer des agents IA pour automatiser le reporting et les tâches répétitives.",
    seo3:"Développer le maillage interne et le netlinking sur les pages prioritaires.",
    sea3:"Tester de nouvelles audiences et créations, réallouer le budget vers les campagnes rentables.",
    con3:"Analyser l'engagement et renforcer les formats qui fonctionnent.",
    web3:"Former les équipes à lire et utiliser les données.",
    kTitle:"Les indicateurs que je suivrais",
    kPerf:"Performance mobile", kSeo:"Score SEO", kKw:"Mots-clés testés dans le top 10", kGoal:"objectif ", kKeep:"maintenir au-dessus de {n}",
    kLead:"Coût par lead et taux de conversion", kEng:"Taux d'engagement par format", kConv:"Part des conversions suivies",
    kMonth:"suivi mensuel", kWait:"mesure en cours", asOf:"Audit de {d}, {date}.",
    cta:"En parler ensemble", leadJob:"Construit à partir de la fiche de poste et de l'audit de "+d+". Un bloc par mission de l'annonce.",
    mSeen:"Ce que je constate : ", mAd:"Dans l'annonce : ", mKpi:"Mesuré par : ", mUnsaid:"Ce que l'annonce ne dit pas, et comment je m'y prendrais", foot:"Plan généré automatiquement à partir de données publiques. Les actions sont des propositions, pas des promesses."
  };

  var pk = /analy|track|data|mesure/.test(p) ? "web" : /sea|ads|acquisition|traffic|trafic|paid|ppc/.test(p) ? "sea" : /seo|geo|referencement|redact|writer/.test(p) ? "seo" : /contenu|content|communication|video|community|social|graphi|creat|brand/.test(p) ? "con" : "mix";
  function q(s){ return EN ? "“"+s+"”" : "« "+s+" »"; }
  function ord(n){ return EN ? "#"+n : (n===1 ? "1re" : n+"e"); }
  function sec(ms){ var s=ms/1000; return (s<10? s.toFixed(1) : Math.round(s)).toString().replace(".", EN?".":",")+" s"; }

  var S = el("section","plan90"); S.id="plan90"; S.setAttribute("aria-labelledby","plan90-title");
  var W = el("div","wrap"); S.appendChild(W);
  W.appendChild(el("p","plan90-kicker",L.kicker));
  var h=el("h2",null,L.title); h.id="plan90-title"; W.appendChild(h);
  W.appendChild(el("p","plan90-lead",L.lead));
  var body=el("div","plan90-body"); W.appendChild(body);
  audit.parentNode.insertBefore(S, audit.nextSibling);

  /* données normalisées : {perf, seo, lcp, issues:[{t,s}], kws:[{keyword,position}], comp:{host,count}, date} */
  var D = {}, gotPsi=false, gotPos=false, snap=false;

  function fromPsi(j){
    var lh=j&&j.lighthouseResult; if(!lh){ D.failed=true; return; }
    var c=lh.categories||{}, au=lh.audits||{}, iss=[];
    Object.keys(au).forEach(function(id){ var a=au[id], det=a.details||{};
      if(det.type==="opportunity" && a.score!==null && a.score<0.9 && det.overallSavingsMs>=150) iss.push({t:a.title, s:det.overallSavingsMs}); });
    iss.sort(function(a,b){ return b.s-a.s; });
    (c.seo&&c.seo.auditRefs||[]).forEach(function(r){ var a=au[r.id]; if(r.weight>0 && a && a.score===0) iss.splice(Math.min(1,iss.length),0,{t:a.title}); });
    D.perf = c.performance&&c.performance.score!=null ? Math.round(c.performance.score*100) : null;
    D.seo = c.seo&&c.seo.score!=null ? Math.round(c.seo.score*100) : null;
    D.lcp = au["largest-contentful-paint"]&&au["largest-contentful-paint"].numericValue || null;
    D.issues = iss.slice(0,2).map(function(x){ return {t:x.t.replace(/\[([^\]]+)\]\([^)]+\)/g,"$1").replace(/\.$/,""), s:x.s||0}; });
  }
  function fromPos(j){
    if(!j) return;
    D.kws=(j.keywords||[]).filter(function(k){return !k.error;}).map(function(k){ return {keyword:k.keyword, position:k.position||null}; });
    var c=(j.competitors||[])[0]; D.comp = c ? {host:c.host, count:c.count} : null;
  }

  function render(){
    body.innerHTML="";
    var kws=D.kws||[];
    var outK=kws.filter(function(k){return (!k.position || k.position>10) && /\s/.test(String(k.keyword).trim());}).map(function(k){return k.keyword;});
    var inK=kws.filter(function(k){return k.position && k.position<=10;}).sort(function(a,b){return a.position-b.position;});
    var comp=D.comp, lcp=D.lcp;
    var pending = !snap && !gotPsi;

    var p1=[L.access];
    if(pending) p1.push({wait:L.run});
    else {
      if(lcp && lcp>4000) p1.push(L.lcp.replace("{v}",sec(lcp)));
      if(D.issues && D.issues.length) D.issues.forEach(function(x){ p1.push((x.s? x.t + L.gain.replace("{s}",sec(x.s)) : L.fix + x.t.charAt(0).toLowerCase()+x.t.slice(1)) + "."); });
      else if(!D.failed && D.perf!=null) p1.push(L.noIssue);
    }
    p1.push(L.track);

    var seoLines=[];
    if(outK.length) seoLines.push(L.kwOut.replace("{k}", outK.slice(0,2).map(q).join(EN?" and ":" et ")));
    if(inK.length) seoLines.push(L.kwIn.replace("{k}", q(inK[0].keyword)).replace("{n}", ord(inK[0].position)));
    if(comp && kws.length) seoLines.push(L.comp.replace("{h}",comp.host).replace("{c}",comp.count).replace("{t}",kws.length));
    if(!seoLines.length) seoLines.push(L.kwGen);
    var lcpLine = (lcp && lcp<=4000) ? L.sea2.replace("{v}",sec(lcp)) : L.sea2b;

    var p2, p3;
    if(pk==="seo"){ p2=seoLines.concat([L.geo]); p3=[L.seo3, L.dash, L.ai]; }
    else if(pk==="sea"){ p2=[L.sea1, lcpLine].concat(comp? [L.seaC.replace("{h}",comp.host)] : []); p3=[L.sea3, L.dash, L.ai]; }
    else if(pk==="con"){ p2=[L.con1, L.con2].concat(comp? [L.comp.replace("{h}",comp.host).replace("{c}",comp.count).replace("{t}",kws.length)] : []); p3=[L.con3, L.dash, L.ai]; }
    else if(pk==="web"){ p2=[L.web1, L.web2]; p3=[L.web3, L.dash, L.ai]; }
    else { p2=seoLines.slice(0,2).concat([L.sea1]); if(p2.length<3) p2.push(lcpLine); p3=[L.sea3, L.seo3, L.dash, L.ai]; }

    var tl;
    if(D.missions && D.missions.length){
      // Plan mission par mission, tiré de la fiche de poste (plans/<domaine>.json)
      var lead=S.querySelector(".plan90-lead"); if(lead) lead.remove();
      tl=el("div","plan90-ms");
      var ol=el("ol","plan90-tl");
      D.missions.forEach(function(m){
        var li=el("li","plan90-m");
        var hd=el("div","plan90-mhd"); hd.appendChild(el("h3","plan90-mt",m.m)); if(m.quand) hd.appendChild(el("span","plan90-days",m.quand)); li.appendChild(hd);
        if(m.annonce){ var ad=el("p","plan90-seen plan90-ad"); ad.appendChild(el("span",null,L.mAd)); ad.appendChild(document.createTextNode(m.annonce)); li.appendChild(ad); }
        if(m.vu){ var v=el("p","plan90-seen"); v.appendChild(el("span",null,L.mSeen)); v.appendChild(document.createTextNode(m.vu)); li.appendChild(v); }
        var ul=el("ul","plan90-items"); (m.faire||[]).slice(0,3).forEach(function(t){ ul.appendChild(el("li",null,t)); }); li.appendChild(ul);
        if(m.kpi) li.appendChild(el("p","plan90-mk",L.mKpi+m.kpi));
        ol.appendChild(li);
      });
      tl.appendChild(ol);
      if(D.implicite && D.implicite.length){
        tl.appendChild(el("h3","plan90-ut",L.mUnsaid));
        var u=el("ul","plan90-items plan90-un");
        D.implicite.slice(0,4).forEach(function(x){ var li=el("li"); li.appendChild(el("b",null,x.t)); li.appendChild(document.createTextNode(" "+x.faire)); u.appendChild(li); });
        tl.appendChild(u);
      }
    } else tl=el("ol","plan90-tl");
    if(!(D.missions && D.missions.length)) [p1,p2,p3].forEach(function(items,i){
      var li=el("li","plan90-ph");
      var hd=el("div","plan90-when"); hd.appendChild(el("span","plan90-days",L.ph[i])); hd.appendChild(el("span","plan90-what",L.pt[i]));
      var ul=el("ul","plan90-items");
      items.slice(0,5).forEach(function(t){
        if(t && t.wait){ var w=el("li","plan90-wait"); w.appendChild(el("span","ha-spin")); w.appendChild(document.createTextNode(t.wait)); ul.appendChild(w); }
        else ul.appendChild(el("li",null,t));
      });
      li.appendChild(hd); li.appendChild(ul); tl.appendChild(li);
    });
    body.appendChild(tl);

    var k=el("div","plan90-kpi"); k.appendChild(el("h3",null,L.kTitle));
    var dl=el("dl");
    function row(label, now, goal){ var r=el("div","plan90-row"); r.appendChild(el("dt",null,label)); var dd=el("dd"); if(now!=null) dd.appendChild(el("b",null,now)); dd.appendChild(el("span",null,goal)); r.appendChild(dd); dl.appendChild(r); }
    if(pending){ row(L.kPerf, "…", L.kWait); row(L.kSeo, "…", L.kWait); }
    else {
      if(D.perf!=null) row(L.kPerf, D.perf+"/100", D.perf<80 ? L.kGoal+"80" : L.kKeep.replace("{n}","80"));
      if(D.seo!=null) row(L.kSeo, D.seo+"/100", D.seo<95 ? L.kGoal+"95" : L.kKeep.replace("{n}","95"));
    }
    if(kws.length) row(L.kKw, inK.length+"/"+kws.length, L.kMonth);
    row(pk==="con" ? L.kEng : pk==="web" ? L.kConv : L.kLead, null, L.kMonth);
    k.appendChild(dl);
    if(snap && D.date) k.appendChild(el("p","plan90-asof",L.asOf.replace("{d}",d).replace("{date}",D.date)));
    var a=el("a","plan90-cta",L.cta+" →"); a.href="#contact";
    a.addEventListener("click",function(){ push({event:"plan90_contact", entreprise:e}); });
    k.appendChild(a);
    body.appendChild(k);
    /* mention de bas de plan retirée */
    try{ window.__plan90 = {d:d, date:new Date().toISOString().slice(0,10), perf:D.perf, seo:D.seo, lcp:D.lcp, issues:D.issues, kws:D.kws, comp:D.comp, psi:gotPsi, pos:gotPos}; }catch(x){}
  }

  render();
  push({event:"plan90_affiche", entreprise:e, domaine:d, poste:pk});

  var mine=true;
  document.addEventListener("kn:audit-start",function(ev){ var u=(ev.detail&&ev.detail.url)||""; mine=u.replace(/^https?:\/\/(www\.)?/,"").indexOf(d)===0; });
  document.addEventListener("kn:audit-psi",function(ev){ if(!mine || snap) return; gotPsi=true; fromPsi(ev.detail&&ev.detail.data); render(); });
  document.addEventListener("kn:audit-pos",function(ev){ if(!mine || snap) return; gotPos=true; fromPos(ev.detail&&ev.detail.data); render(); });
  setTimeout(function(){ if(!snap && !gotPsi){ gotPsi=true; D.failed=true; render(); } }, 90000);

  fetch("/plans/"+d+".json",{cache:"no-cache"}).then(function(r){ return r.ok ? r.json() : null; }).then(function(j){
    if(!j) return;
    if(gotPsi && gotPos){ if(j.missions){ D.missions=j.missions; D.implicite=j.implicite||[]; render(); } return; }
    snap=true;
    D={missions:j.missions||null, implicite:j.implicite||[], perf:j.perf, seo:j.seo, lcp:j.lcp, issues:j.issues||[], kws:j.kws||[], comp:j.comp||null, date:j.date ? new Date(j.date).toLocaleDateString(EN?"en-GB":"fr-FR",{day:"numeric",month:"long",year:"numeric"}) : ""};
    render();
  }).catch(function(){});
})();

})();
