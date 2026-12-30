window.createNexitaTour = function({navigate, openMenu, closeMenu, reduced}) {
  const key="nx-tour-offered";
  const steps=[
    ["beranda","#mobile-dock, #pill","Beranda","Pilih halaman dari bilah navigasi. Di Beranda, kamu bisa melihat jarak, suhu, dan lama setahun di setiap planet."],
    ["beranda","#pick","Pilih planet","Pilih salah satu dari delapan planet untuk mengganti tampilan dan membaca fakta tentangnya."],
    ["eksplorasi",".flat-world, .focus-tools","Eksplorasi","Lihat planet dari dekat. Dalam mode 3D, seret untuk memutar, perbesar tampilan, lalu pilih Info untuk menemukan titik menarik."],
    ["belajar",".lesson-feature > div, .rd-chapter, #ls","Belajar","Baca materi, tonton video, lalu coba jawab pertanyaan di akhir bab untuk mengecek pemahamanmu."],
    ["orbit","#oc","Orbit","Amati planet mengelilingi Matahari. Atur kecepatan waktu atau jeda simulasi untuk membandingkan posisi planet."],
    ["banding",".cmp-bar","Banding","Pilih dua planet. Gunakan Skala asli untuk membandingkan ukuran atau Seukuran untuk melihat detail keduanya."],
    ["beranda","#rside .rs-sec:nth-child(3)","Menu lainnya","Buka menu di kanan atas untuk mencoba eksperimen di Lab, mengikuti Kuis, memimpin kru di Komando, atau membaca Sejarah."],
    ["misi",".mission-heading","Akun dan misi","Masuk untuk menyelesaikan misi dan mengumpulkan XP. Lihat level dan penghargaan di Akun. Kamu juga bisa ikut peringkat."]
  ];
  const dialog=document.createElement("dialog");
  dialog.id="nx-tour";
  dialog.setAttribute("aria-labelledby","tour-title");
  dialog.setAttribute("aria-describedby","tour-copy");
  dialog.innerHTML=`
    <div class="tour-light" aria-hidden="true"></div>
    <section class="tour-panel">
      <div class="tour-body" aria-live="polite" aria-atomic="true">
        <img src="assets/flat/saturnus.webp" alt="">
        <div class="tour-meta"><span></span><div aria-hidden="true">${steps.map(()=>"<i></i>").join("")}</div></div>
        <h2 id="tour-title"></h2><p id="tour-copy"></p>
      </div>
      <div class="tour-actions">
        <button type="button" class="tour-skip"></button>
        <button type="button" class="tour-prev" aria-label="Sebelumnya">←</button>
        <button type="button" class="tour-next" autofocus></button>
      </div>
    </section>`;
  document.body.append(dialog);
  const el=selector=>dialog.querySelector(selector);
  const panel=el(".tour-panel"),light=el(".tour-light"),next=el(".tour-next"),prev=el(".tour-prev"),skip=el(".tour-skip");
  let index=-1,active=false,busy=false,answer,frame,observed;
  const observer=new ResizeObserver(schedule);
  const visible=node=>node.getBoundingClientRect().width>0&&getComputedStyle(node).visibility!=="hidden";
  function target(){
    if(!steps[index])return;
    return steps[index][1].split(", ").map(s=>document.querySelector(s)).find(node=>node&&visible(node));
  }
  function schedule(){
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(layout);
  }
  function layout(){
    if(!dialog.open)return;
    const node=target(),width=dialog.clientWidth,height=dialog.clientHeight;
    if(observed!==node){
      if(observed)observer.unobserve(observed);
      if(node)observer.observe(node);
      observed=node;
    }
    const pw=panel.offsetWidth,ph=panel.offsetHeight,gap=18;
    let x=(width-pw)/2,y=(height-ph)/2;
    if(node){
      let r=node.getBoundingClientRect();
      if(node.matches(".lesson-feature > div")&&width<=900)
        r=node.querySelector("h3").getBoundingClientRect();
      const offset=index===6?document.getElementById("rside").getBoundingClientRect().right-width:0;
      const left=Math.max(4,r.left-offset-6),right=Math.min(width-4,r.right-offset+6);
      let top=Math.max(4,r.top-6),bottom=Math.min(height-4,r.bottom+6);
      const mobile=width<=760;
      const fitsSide=!mobile&&Math.max(left,width-right)>pw+gap+16;
      if(!fitsSide&&Math.max(top,height-bottom)<ph+gap+18){
        if(height-bottom>=top)bottom=Math.max(top+1,height-ph-gap-18);
        else top=Math.min(bottom-1,ph+gap+18);
      }
      Object.assign(light.style,{left:left+"px",top:top+"px",width:(right-left)+"px",height:(bottom-top)+"px"});
      if(!mobile&&left>pw+gap+16){x=left-pw-gap;y=(top+bottom-ph)/2}
      else if(!mobile&&width-right>pw+gap+16){x=right+gap;y=(top+bottom-ph)/2}
      else if(height-bottom>=top)y=mobile?height-ph-18:bottom+gap;
      else y=mobile?18:top-ph-gap;
      y=Math.max(12,Math.min(height-ph-14,y));
    }
    dialog.classList.toggle("lit",!!node);
    panel.style.left=x+"px";panel.style.top=y+"px";
  }
  function show(){
    const step=steps[index],ask=index<0;
    dialog.classList.toggle("walking",!!step);
    dialog.classList.toggle("complete",!step&&!ask);
    el(".tour-meta span").textContent=step?String(index+1).padStart(2,"0")+" / "+String(steps.length).padStart(2,"0"):"NEXITA";
    el(".tour-meta").querySelectorAll("i").forEach((dot,i)=>dot.classList.toggle("done",i<=index));
    el("#tour-title").textContent=step?step[2]:ask?"Mau tur singkat?":"Kamu siap menjelajah!";
    const flat=index===2&&document.body.classList.contains("flat-mode");
    el("#tour-copy").textContent=flat?"Gunakan panah untuk melihat planet lain dalam mode 2D. Jika perangkat mendukung, coba mode 3D untuk memutar planet dan melihat titik info.":step?step[3]:ask?"Kenali fitur NEXITA dalam sekitar satu menit. Cukup tekan Berikutnya untuk mengikuti tur.":"Tur selesai. Kamu bisa mengulanginya kapan saja dari Pengaturan.";
    next.textContent=step?(index===steps.length-1?"Selesai":"Berikutnya"):ask?"Mulai tur":"Mulai menjelajah";
    prev.hidden=index<=0||!step;
    skip.hidden=!ask&&!step;
    skip.textContent=ask?"Lewati":"Lewati tur";
    if(!dialog.open){
      dialog.showModal();
      observer.observe(panel);
      if(!reduced())panel.animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:240});
    }else if(!reduced()){
      el(".tour-body").animate([{opacity:.15,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:240});
    }
    next.focus({preventScroll:true});
    layout();
  }
  function close(){
    closeMenu();
    observer.disconnect();observed=null;
    cancelAnimationFrame(frame);
    dialog.close();
    active=false;
  }
  function decide(yes){
    try{localStorage.setItem(key,"1")}catch{}
    close();
    answer(yes);
  }
  async function move(to){
    if(busy||to<0)return;
    busy=true;
    try{
      closeMenu();
      await navigate(steps[to]?.[0]||"beranda");
      if(!active)return;
      index=to;
      if(index===3&&innerWidth<=900){
        const title=target()?.querySelector("h3");
        if(title&&title.getBoundingClientRect().bottom>innerHeight-110)
          window.scrollBy({top:title.getBoundingClientRect().bottom-innerHeight+110,behavior:"instant"});
      }
      if(index===6){
        openMenu();
        await new Promise(requestAnimationFrame);
        const group=target();
        if(group)group.scrollIntoView({block:"start",behavior:"instant"});
      }
      show();
    }finally{busy=false}
  }
  async function leave(){
    if(busy)return;
    if(index<0)return decide(false);
    busy=true;
    try{await navigate("beranda")}finally{close();busy=false}
  }
  next.onclick=()=>index<0?decide(true):index===steps.length?leave():move(index+1);
  prev.onclick=()=>move(index-1);
  skip.onclick=leave;
  dialog.onclick=e=>e.stopPropagation();
  dialog.oncancel=e=>{e.preventDefault();leave()};
  dialog.onkeydown=e=>{
    e.stopPropagation();
    if(e.repeat||index<0)return;
    if(e.key==="ArrowRight"){e.preventDefault();next.click()}
    if(e.key==="ArrowLeft"&&!prev.hidden){e.preventDefault();prev.click()}
  };
  window.addEventListener("resize",schedule);
  document.getElementById("rside").addEventListener("transitionend",schedule);
  window.addEventListener("hashchange",()=>{if(active)close()});
  return {
    get active(){return active},
    offer(){
      try{if(history.state?.returningVisitor||localStorage.getItem(key))return Promise.resolve(false)}catch{}
      return new Promise(resolve=>{answer=resolve;index=-1;show()});
    },
    start(){if(active||dialog.open)return;active=true;move(0)}
  };
};
