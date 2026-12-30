// Keep Indonesian values for routes, quiz answers, stored preferences and user data.
// Only localize presentation. Remember the source of each live text/attribute.
window.NexitaLanguage = (() => {
  const key = "nx-language", en = new Map(Object.entries(window.NexitaEnglish));
  let lang = "id";
  try { if (localStorage.getItem(key) === "en") lang = "en"; } catch {}
  const sources = new WeakMap();
  const attrs = ["aria-label","aria-description","aria-valuetext","alt","title","placeholder"];
  const skip = 'script,style,noscript,[translate="no"],.lang-switch,.w-word,.pf-settings b,.gi:not(#lbv .gi) b';
  const normalize = s => s.trim().replace(/\s+/g," ");
  // Match translated fragments inside labels with live numbers or planet names.
  const fragments = [...en.keys()].filter(s=>s.length>1 && s.length<110)
    .sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^$()|[\]\\]/g,"\\$&"));
  const phrases = new RegExp("(?<![A-Za-z])(?:"+fragments.join("|")+")(?![A-Za-z])","g");
  function english(s) {
    if(en.has(s))return en.get(s);
    if(/^\d+(?:[,.]\d+)?%?$/.test(s))return s.replace(/\.(?=\d{3}$)/,"_").replace(",",".").replace("_",",");
    const mission=s.match(/^Aku jadi (.+) di Misi Komando NEXITA\. Moral (\d+), sumber daya (\d+), keselamatan (\d+)\. Coba juga!$/);
    if(mission)return "My NEXITA Command result: "+english(mission[1])+". Morale "+mission[2]+", resources "+mission[3]+", safety "+mission[4]+". Try it yourself!";
    if(s.includes("@") && !s.includes(" "))return s;
    const personal=s.match(/^(Halo,|Selamat datang,|Selamat menjelajah,|Selamat datang kembali,|Profil dan progres:|Masuk sebagai) (.+)$/);
    if(personal)return (en.get(personal[1])||"Hello,")+" "+personal[2];
    const comparison=s.match(/^Diameter (\w+) sekitar ([\d,]+)× diameter (\w+)\. Volumenya sekitar ([\d.]+)× volume \w+\.$/);
    if(comparison){
      const [,big,ratio,small,volume]=comparison;
      return (en.get(big)||big)+" has "+ratio.replace(",",".")+" times the diameter of "+(en.get(small)||small)+" and about "+volume.replaceAll(".",",")+" times its volume.";
    }
    if(/^Tahun ke [\d,]+$/.test(s))return "Year "+s.slice(9).replace(",",".");
    return s.replace(phrases,k=>en.get(k))
      .replace(/(\d)\.(?=\d{3}(?:\D|$))/g,"$1_")
      .replace(/(\d),(?=\d)/g,"$1.").replace(/(\d)_(?=\d)/g,"$1,")
      .replace(/(\d) SA\b/g,"$1 AU").replace(/(^|\s)1 (days|years|hours|minutes|seconds|moons)\b/g,(_,p,u)=>p+"1 "+u.slice(0,-1));
  }
  function text(s) {
    if(lang==="id" || typeof s!=="string" || !s.trim()) return s;
    return s.replace(/\S(?:[\s\S]*\S)?/,v=>english(normalize(v)));
  }
  function original(node,attr="") {
    const value=attr?node.getAttribute(attr):node.data;
    const prev=sources.get(node)?.get(attr);
    return prev && prev.shown===value ? prev.source : value;
  }
  function render(node,attr="") {
    const source=original(node,attr);
    if(!source)return;
    const shown=text(source);
    if(shown===(attr?node.getAttribute(attr):node.data))return;
    if(!sources.has(node))sources.set(node,new Map());
    sources.get(node).set(attr,{source,shown});
    if(attr)node.setAttribute(attr,shown);
    else node.data=shown;
  }
  function visit(node) {
    if(node.nodeType===3){
      if(node.parentElement && !node.parentElement.closest(skip))render(node);
      return;
    }
    if(node.nodeType!==1 || node.closest(skip))return;
    for(const attr of attrs)if(node.hasAttribute(attr))render(node,attr);
    for(const child of node.childNodes)visit(child);
  }
  const observer=new MutationObserver(records=>{
    for(const r of records){
      if(!r.target.isConnected)continue;
      if(r.type==="attributes"){
        if(!r.target.closest(skip))render(r.target,r.attributeName);
      }else if(r.type==="characterData")visit(r.target);
      else for(const n of r.addedNodes)if(n.isConnected)visit(n);
    }
  });
  function apply(){
    observer.disconnect();
    document.documentElement.lang=lang;
    for(const box of document.querySelectorAll(".lang-switch")){
      box.setAttribute("aria-label",lang==="en"?"Language":"Bahasa");
      for(const b of box.children)b.setAttribute("aria-pressed",b.lang===lang);
    }
    for(const el of document.querySelectorAll("[data-original-heading]"))el.textContent=el.dataset.originalHeading;
    visit(document.querySelector("title"));
    visit(document.body);
    if(lang==="en")observer.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributeFilter:attrs});
  }
  for(const box of document.querySelectorAll(".lang-switch")){
    box.setAttribute("role","group");
    for(const code of ["id","en"]){
      const b=document.createElement("button");
      b.type="button";b.lang=code;b.textContent=code.toUpperCase();
      b.setAttribute("aria-label",code==="id"?"Bahasa Indonesia":"English");
      b.onclick=()=>{
        if(code===lang)return;
        lang=code;
        try{localStorage.setItem(key,lang)}catch{}
        apply();
        window.dispatchEvent(new Event("resize"));
        window.ScrollTrigger?.refresh();
      };
      box.append(b);
    }
  }
  apply();
  return {text,original};
})();
