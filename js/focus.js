// Exploration shares the home renderer, model and texture cache.
window.createPlanetFocus=function({rig,cam,ren,scene,sun,planets,current,choose,reduced,onClose,homeView,acquire,release,planetIcon}){
  const page=document.getElementById("planet-focus");
  let active=false,cinema=false,cinemaTime=0;
  const el=id=>document.getElementById("focus-"+id), surface=el("surface");
  const {grp,piv,spin,cl}=rig, pointers=new Map(), startLight=sun.position.clone();
  const motionPreference=matchMedia("(prefers-reduced-motion: reduce)");
  const limitMotion=()=>reduced()||motionPreference.matches;
  motionPreference.addEventListener("change",()=>{
    if(active&&limitMotion()){play(false);cinematic(false)}
  });
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  let zoom,playing,speed,pitch,opened,last,initialSize,ownFullscreen=false;
  const axis=new THREE.Line(new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0,-1.19,0),new THREE.Vector3(0,1.19,0)
  ]),new THREE.LineDashedMaterial({color:0xffcf86,dashSize:.05,gapSize:.025}));
  axis.computeLineDistances();
  const circle=Array.from({length:160},(_,i)=>{
    const a=i*Math.PI/80;
    return new THREE.Vector3(Math.cos(a)*1.012,0,Math.sin(a)*1.012);
  });
  const equator=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(circle),
    new THREE.LineBasicMaterial({color:0xffdfaf}));
  axis.visible=equator.visible=false;
  grp.add(axis,equator);

  function note(message){
    if(!message&&matchMedia("(pointer: coarse)").matches)message="Seret untuk memutar, cubit untuk zoom";
    el("note").textContent=message||"Seret untuk memutar · Shift + seret untuk memiringkan · Gulir atau cubit untuk zoom";
  }
  const markers=[["Diameter","d"],["Lama setahun","yr"],["Jumlah bulan","mo"],["Suhu","tp"]].map(([label,key],i)=>{
    const button=document.createElement("button");
    button.hidden=true;
    button.title=label;
    button.setAttribute("aria-label",label);
    button.setAttribute("aria-controls","focus-detail");
    button.onclick=()=>selected===i?dismiss():inspect(i);
    el("points").append(button);
    const angle=i*Math.PI/2+.55;
    const point=new THREE.Vector3(Math.sin(angle),i%2 ? .31 : -.31,Math.cos(angle)).normalize();
    return {point,button,label,key};
  });
  const baseDistance=cam.position.z, forward=new THREE.Vector3(0,0,1);
  const from=new THREE.Quaternion(),to=new THREE.Quaternion();
  const fill=new THREE.DirectionalLight(0xfff9f1,0);
  scene.add(fill);
  let selected=-1,progress=0,startProgress=0,flightStart=null;
  function fly(index){
    selected=index;
    from.copy(cam.quaternion);
    startProgress=progress;
    flightStart=performance.now();
    if(index<0)to.identity();
    else{
      const target=markers[index].point.clone().transformDirection(spin.matrixWorld);
      const direction=forward.clone().applyQuaternion(from);
      to.setFromUnitVectors(direction,target).multiply(from);
    }
  }
  // NASA Image Library IDs in marker order. The markers illustrate topics, not coordinates.
  const photos=[
    [
      ["PIA15863","Cekungan berbentuk ginjal"],["PIA18532","Pola sinar di sekitar kawah"],
      ["PIA10934","Kawah Atget"],["PIA16532","Dataran tua berbatu"]
    ],[
      ["PIA00215","Tepi Alpha Regio"],["PIA00236","Kawah Golubkina"],
      ["PIA00248","Longsoran di Aphrodite Terra"],["PIA00148","Kawah Mead"]
    ],[
      ["GSFC_20171208_Archive_e001704","Istanbul, Turki"],["GSFC_20171208_Archive_e001702","Santiago, Chili"],
      ["GSFC_20171208_Archive_e001700","Las Vegas, Amerika Serikat"],["GSFC_20171208_Archive_e001699","Delta Sungai Mutiara, Tiongkok"]
    ],[
      ["PIA24036","Bukit dan riak pasir"],["PIA24040","Gugus kawah tumbukan"],
      ["PIA25235","Jejak gelap di lereng"],["PIA26517","Bukit pasir berlapis es"]
    ],[
      ["PIA01527","Badai di atmosfer"],["PIA01521","Badai oval putih"],
      ["PIA01370","Bintik Merah Besar"],["PIA09339","Awan di ketinggian"]
    ],[
      ["PIA01973","Lapisan atmosfer"],["PIA06580","Pusaran di antara pita awan"],
      ["PIA05398","Pita awan dan cincin"],["PIA09755","Pusaran angin"]
    ],[
      ["PIA01535","Pola atmosfer"],["PIA01489","Garis lintang atmosfer"],
      ["PIA01488","Kabut atmosfer atas"],["PIA00370","Awan terpisah"]
    ],[
      ["PIA01995","Atmosfer kutub selatan"],["PIA01142","Awan Scooter"],
      ["PIA01982","Formasi awan terang"],["PIA02210","Atmosfer dengan kontras ditingkatkan"]
    ]
  ];
  const kinds=["Permukaan","Radar Magellan","Landsat","HiRISE","Atmosfer","Atmosfer","Warna olahan","Atmosfer"];
  function showPhoto(index){
    const planet=current(),[id,caption]=photos[planet][index];
    const image=el("image");
    image.alt=planets[planet].n+" · "+caption;
    image.src="assets/focus/"+id+".jpg";
    el("caption").textContent=caption+" · "+([1,2,3,6].includes(planet)?kinds[planet]:"NASA");
    el("source").href="https://images.nasa.gov/details/"+id;
    el("source").textContent="NASA Image Library · "+id+" ↗";
    el("detail").scrollTop=0;
  }
  el("preview").onclick=()=>{
    const image=el("image");
    el("large").src=image.src;
    el("large").alt=image.alt;
    el("photo-title").textContent=image.alt+" · "+kinds[current()];
    el("viewer").showModal();
  };
  function inspect(index){
    guidePanel(false);
    restoring=null;
    haltMotion();
    cinematic(false);
    lightPanel(false);
    fly(index);
    const p=planets[current()],{label,key}=markers[index];
    const ratio=Number(p.d.replace(/\D/g,""))/12756;
    const descriptions={
      d:current()===2?"Jarak ini diukur dari satu sisi Bumi ke sisi seberangnya melalui pusat Bumi, di sepanjang bidang khatulistiwa.":"Diameter "+p.n+" sekitar "+ratio.toLocaleString("id-ID",{maximumFractionDigits:2})+" kali diameter Bumi. Diameter diukur dari satu sisi planet ke sisi lainnya melalui pusatnya.",
      yr:"Satu tahun di "+p.n+" adalah waktu yang dibutuhkan untuk mengelilingi Matahari satu kali. Jarak rata-ratanya dari Matahari "+p.km+".",
      mo:p.mo==="0"?p.n+" tidak memiliki satelit alami yang mengorbitnya.":"Bulan adalah satelit alami yang mengorbit planet. "+p.n+" memiliki "+p.mo+" satelit alami yang tercatat di NEXITA.",
      tp:current()>=4?"Angka ini menggambarkan suhu lapisan atas atmosfer "+p.n+". Suhu di lapisan yang lebih dalam bisa jauh berbeda.":current()<2?p.ds:"Angka ini menunjukkan suhu rata-rata di "+p.n+". Suhu setempat bisa berbeda tergantung lokasi dan waktu.",
    };
    el("planet").textContent=p.n;
    showPhoto(index);
    el("topic").textContent=label;
    el("value").textContent=p[key];
    el("description").textContent=descriptions[key];
    el("facts").open=false;
    el("fact").textContent=p.f[index%p.f.length];
    el("count").textContent=(index+1)+" / "+markers.length;
    if(el("detail").hidden){
      el("detail").hidden=false;
      el("dismiss").focus({preventScroll:true});
    }
    note("Tekan Esc untuk kembali ke tampilan planet");
  }
  function dismiss(immediate=false){
    if(selected>=0){
      el("detail").hidden=true;
      fly(-1);
      note("Pilih titik untuk melihat data planet");
      if(!immediate)surface.focus({preventScroll:true});
    }
    if(immediate){
      flightStart=null;progress=0;fill.intensity=0;
      cam.quaternion.identity();cam.position.set(0,0,baseDistance);
      cam.clearViewOffset();
    }
  }
  el("dismiss").onclick=()=>dismiss();
  el("before").onclick=()=>inspect((selected+markers.length-1)%markers.length);
  el("after").onclick=()=>inspect((selected+1)%markers.length);
  function flightEase(now){
    if(flightStart===null||limitMotion())return 1;
    const u=clamp((now-flightStart)/820,0,1);
    return u*u*(3-2*u);
  }
  function moveCamera(ease,w,h,scale){
    if(flightStart!==null){
      cam.quaternion.copy(from).slerp(to,ease);
      progress=startProgress+((selected<0?0:1)-startProgress)*ease;
      if(ease===1)flightStart=null;
    }
    // Orbit around the selected surface normal and leave room for the side panel.
    cam.position.set(0,0,baseDistance-2.45*progress).applyQuaternion(cam.quaternion);
    cam.position.y+=(w<=860?-12:16)/scale*(1-progress);
    fill.position.copy(cam.position);
    fill.intensity=.48*progress;
    if(progress)cam.setViewOffset(w,h,w>760?Math.min(w*.19,235)*progress:0,w>760?0:125*progress,w,h);
    else if(cam.view?.enabled)cam.clearViewOffset();
  }
  const world=new THREE.Vector3();
  function positionPoints(w,h){
    if(el("points").hidden)return;
    for(const {point,button} of markers){
      world.copy(point).applyMatrix4(spin.matrixWorld);
      button.hidden=!piv.visible||world.dot(cam.position)<1.1||(selected>=0&&button!==markers[selected].button);
      if(button.hidden)continue;
      world.project(cam);
      button.style.transform="translate("+((1+world.x)*w/2)+"px,"+((1-world.y)*h/2)+"px)";
    }
  }
  function overlay(id,object,enabled){
    el(id).setAttribute("aria-pressed",String(enabled));
    if(object)object.visible=enabled;
    else{
      if(!enabled)dismiss();
      el("points").hidden=!enabled;
      note(enabled?"Pilih titik untuk melihat data planet":null);
    }
  }
  for(const [id,obj] of [["axis",axis],["equator",equator],["info",null]]){
    el(id).onclick=()=>overlay(id,obj,el(id).getAttribute("aria-pressed")!=="true");
  }
  function lightPanel(show){
    if(show)guidePanel(false);
    el("light-panel").hidden=!show;
    el("light").setAttribute("aria-expanded",String(show));
  }
  el("light").onclick=()=>{dismiss();lightPanel(el("light-panel").hidden)};
  let restoring=null;
  function guidePanel(show){
    if(show){dismiss();lightPanel(false);surface.focus({preventScroll:true})}
    el("guide-panel").hidden=!show;
    el("guide").setAttribute("aria-expanded",String(show));
  }
  el("guide").onclick=()=>guidePanel(el("guide-panel").hidden);
  el("hide-guide").onclick=()=>{guidePanel(false);el("guide").focus()};
  const directions={arrowleft:[-1,0,0],arrowright:[1,0,0],arrowup:[0,-1,0],
    arrowdown:[0,1,0],q:[0,0,1],e:[0,0,-1]};
  function steer(key,step){
    const [x,y,z]=directions[key],angle=step/Math.max(1,visualZoom);
    manualTurn(x*angle,y*angle,z*angle);
  }
  el("angle").oninput=()=>{
    const deg=Number(el("angle").value),a=deg*Math.PI/180;
    el("deg").textContent=deg+"°";
    sun.position.set(Math.sin(a)*Math.sqrt(50),2.5,Math.cos(a)*Math.sqrt(50));
  };
  function setZoom(value){
    zoom=clamp(value,.6,3.5);
    el("in").disabled=zoom>=3.5;
    el("out").disabled=zoom<=.6;
  }
  el("in").onclick=()=>setZoom(zoom*1.2);
  el("out").onclick=()=>setZoom(zoom/1.2);
  function play(value){
    playing=value;
    const label=playing?"Jeda rotasi":"Putar otomatis";
    el("play").title=label;
    el("play").setAttribute("aria-label",label);
    el("play").innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+
      (playing?"M8 5v14m8-14v14":"M6 4v16l13-8Z")+'"/></svg>';
  }
  el("play").onclick=()=>{haltMotion();dismiss();play(!playing)};
  function setSpeed(value){
    speed=value;
    el("speed").textContent=String(speed).replace(".",",")+"×";
    el("speed").setAttribute("aria-label","Kecepatan rotasi "+el("speed").textContent);
  }
  el("speed").onclick=()=>{dismiss();setSpeed(speed===4 ? .5 : speed*2);play(true)};
  function reset(){
    cinematic(false);
    dismiss(true);
    setZoom(1);setSpeed(1);play(!limitMotion());
    resetView();
    overlay("axis",axis,false);overlay("equator",equator,false);overlay("info",null,false);
    lightPanel(false);
    el("angle").value=-45;el("angle").oninput();
  }
  const wrapped=a=>Math.atan2(Math.sin(a),Math.cos(a));
  el("reset").onclick=()=>{
    const start={orientation:orientation.clone(),spin:wrapped(spin.rotation.y),
      clouds:wrapped(cl.rotation.y),camera:cam.quaternion.clone(),progress,radius,
      distance:cam.position.length(),cinema,visualZoom};
    reset();
    spin.rotation.y=cl.rotation.y=0;
    if(limitMotion())return;
    // Reuse the marker flight so camera, globe and zoom finish together.
    cam.quaternion.copy(start.camera);
    progress=start.progress;
    fly(-1);
    restoring=start;
    visualZoom=start.visualZoom;
    orientation.copy(start.orientation);
    spin.rotation.y=start.spin;cl.rotation.y=start.clouds;
  };
  function title(){
    el("name").textContent=planets[current()].n;
    el("number").textContent="Planet "+String(current()+1).padStart(2,"0")+" / "+planets.length;
    Array.from(el("list").children).forEach((item,i)=>item.setAttribute("aria-pressed",String(i===current())));
    const hash="#eksplorasi/"+planets[current()].n.toLowerCase();
    if(location.hash!==hash)history.replaceState(history.state,"",hash);
    document.title=planets[current()].n+" · Eksplorasi | NEXITA";
  }
  planets.forEach((planet,i)=>{
    const button=document.createElement("button");
    button.title=planet.n;
    button.setAttribute("aria-label",planet.n);
    button.innerHTML=planetIcon(planet)+"<span>"+planet.n+"</span><small>0"+(i+1)+"</small>";
    button.onclick=()=>{if(i!==current())change(i-current())};
    el("list").append(button);
  });
  el("fold").onclick=()=>{
    const folded=page.classList.toggle("folded");
    el("fold").setAttribute("aria-expanded",String(!folded));
    el("fold").setAttribute("aria-label",folded?"Buka panel planet":"Lipat panel planet");
  };
  const brand=document.querySelector("#pill .brand");
  const pill=brand.parentElement;
  const navItems=Array.from(pill.children).filter(item=>item!==brand);
  const navDuration=540;
  let fold=0,velocity=0,target=0,navFrame=0,navTime=0;
  function paintNav(){
    // Both edges move continuously. The leading edge eases slightly ahead.
    function ease(u){
      return (u*u*(3-2*u)).toFixed(6);
    }
    // Lift the title once the collapsing bar clears the center.
    page.style.setProperty("--title-lift",ease(clamp((fold-.5)*2,0,1)));
    const lead=.38*fold*(1-fold);
    pill.style.setProperty("--fold",ease(fold-lead));
    pill.style.setProperty("--logo-fold",ease(fold+lead));
    pill.style.setProperty("--menu-opacity",1-ease(Math.min(1,fold*navDuration/170)));
  }
  function finishNav(){
    cancelAnimationFrame(navFrame);
    navFrame=0;velocity=0;fold=target;
    paintNav();
    navItems.forEach(item=>item.inert=!!target);
    if(!target)pill.style.removeProperty("--nav-size");
  }
  function advanceNav(now){
    const dt=Math.max(0,now-navTime);
    navTime=now;
    // Ease direction changes without queuing timers when clicks overlap.
    const direction=target?1:-1;
    const blend=1-Math.exp(-dt/32);
    fold=clamp(fold+(direction*dt+(velocity-direction)*32*blend)/navDuration,0,1);
    velocity+=(direction-velocity)*blend;
    if(limitMotion()||fold===target){
      finishNav();
      return;
    }
    paintNav();
    navFrame=requestAnimationFrame(advanceNav);
  }
  function navbar(hide){
    target=Number(hide);
    if(hide&&!navFrame&&fold===0){
      pill.style.setProperty("--nav-size",pill.getBoundingClientRect().height+"px");
    }
    document.body.classList.toggle("explore-min",hide);
    if(!active||limitMotion())finishNav();
    else if(!navFrame){
      navItems.forEach(item=>item.inert=true);
      velocity=hide?1:-1;
      navTime=performance.now();
      navFrame=requestAnimationFrame(advanceNav);
    }
    brand.setAttribute("aria-label",hide?"Tampilkan navbar":"NEXITA, ke Beranda");
    el("nav").setAttribute("aria-pressed",String(hide));
    el("nav").title=hide?"Tampilkan navbar":"Sembunyikan navbar";
    el("nav").setAttribute("aria-label",el("nav").title);
  }
  pill.addEventListener("click",e=>{
    if(!active||(!target&&!navFrame))return;
    e.preventDefault();
    if(target)navbar(false);
  });
  el("nav").onclick=()=>navbar(!target);
  function cinematic(value){
    if(cinema===value)return;
    restoring=null;
    cinema=value;
    el("cinema").setAttribute("aria-pressed",String(value));
    if(value){
      haltMotion();
      dismiss(true);cinemaTime=0;
    }else if(selected<0){
      fly(-1);
    }
  }
  el("cinema").onclick=()=>cinematic(!cinema);
  el("shot").onclick=()=>{
    if(!piv.visible)return note("Tunggu hingga planet selesai dimuat.");
    const photo=document.createElement("canvas");
    photo.width=canvas.width;photo.height=canvas.height;
    const ctx=photo.getContext("2d");
    ctx.fillStyle=getComputedStyle(document.body).getPropertyValue("--bg")||"#0d0e12";
    ctx.fillRect(0,0,photo.width,photo.height);
    ctx.drawImage(document.getElementById("sky"),0,0,photo.width,photo.height);
    ren.render(scene,cam);
    ctx.drawImage(canvas,0,0);
    const filename="NEXITA-"+planets[current()].n+".png";
    photo.toBlob(blob=>{
      if(!blob)return note("Gambar gagal disimpan.");
      const link=document.createElement("a");
      link.href=URL.createObjectURL(blob);link.download=filename;link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),15000);
    });
  };
  let leaving=null,swap=null;
  const canvas=ren.domElement;
  function stopSwap(){
    if(!swap)return;
    swap.animations.forEach(a=>a.cancel());
    swap=null;
    page.removeAttribute("aria-busy");
  }
  async function change(step){
    if(leaving||swap)return;
    const index=(current()+step+planets.length)%planets.length;
    const job=swap={animations:[]};
    page.setAttribute("aria-busy","true");
    // Keep the current globe visible until the next texture set has decoded.
    function fade(out){
      const timing={duration:out?170:290,easing:out?"ease-in":"ease-out",fill:"both"};
      const still={opacity:1,transform:"translateX(0) scale(1)"};
      const edge={opacity:0,transform:"translateX("+(out?-1:1)*Math.sign(step)*30+"px) scale(.96)"};
      const layers=[canvas,el("points"),el("name").parentElement];
      if(out&&!el("detail").hidden)layers.push(el("detail"));
      job.animations.forEach(a=>a.cancel());
      job.animations=layers.map(layer=>layer.animate(
        layer===el("detail")?{opacity:[1,0]}:out?[still,edge]:[edge,still],timing));
      return job.animations[0].finished;
    }
    try{
      await acquire(index);
      if(swap!==job)return;
      if(!limitMotion())await fade(true);
      if(swap!==job)return;
      dismiss(true);
      choose(index);
      title();setZoom(1);resetView();
      note(el("points").hidden?null:"Pilih titik untuk melihat data planet");
      // The shared renderer draws the new model before revealing it.
      await new Promise(requestAnimationFrame);
      if(swap===job&&!limitMotion())await fade(false);
    }catch(error){
      if(swap===job)note("Planet belum bisa dimuat. Coba lagi.");
    }finally{
      release(index);
      if(swap===job)stopSwap();
    }
  }
  // Screen-space rotations sit above axial tilt and the planet's own spin.
  const orientation=new THREE.Quaternion(),turn=new THREE.Quaternion();
  const axisX=new THREE.Vector3(1,0,0),direction=new THREE.Vector3();
  const momentum=new THREE.Vector3(),deltaAngle=new THREE.Vector3();
  let radius=200,lastDrag=0,resumeAt=0,visualZoom=1;
  function haltMotion(){
    momentum.set(0,0,0);
    lastDrag=0;
  }
  function resetView(){
    restoring=null;
    haltMotion();orientation.identity();resumeAt=0;visualZoom=zoom;
  }
  function rotate(vector){
    const angle=vector.length();
    if(!angle)return;
    direction.copy(vector).normalize();
    orientation.premultiply(turn.setFromAxisAngle(direction,angle)).normalize();
  }
  function manualTurn(dx,dy,roll,time){
    restoring=null;
    if(cinema){
      // Preserve the viewing direction when taking over the cinematic camera.
      orientation.premultiply(turn.copy(cam.quaternion).invert());
      cinematic(false);dismiss(true);
    }
    if(selected>=0)dismiss();
    deltaAngle.set(dy,dx,roll);
    rotate(deltaAngle);
    resumeAt=performance.now()+950;
    if(time!==undefined&&!limitMotion()){
      const dt=clamp((time-lastDrag)/1000,.008,.08);
      momentum.lerp(deltaAngle.multiplyScalar(1/dt),1-Math.exp(-dt*32)).clampLength(0,3.4);
      lastDrag=time;
    }else haltMotion();
  }
  function gesture(){
    const [a,b]=pointers.values();
    const x=b.clientX-a.clientX,y=b.clientY-a.clientY;
    return {distance:Math.hypot(x,y),angle:Math.atan2(y,x)};
  }
  surface.onpointerdown=e=>{
    if(e.button!==0||pointers.size>=2||leaving)return;
    // Keep native selection dragging from cancelling the rotation gesture.
    e.preventDefault();
    surface.focus({preventScroll:true});
    haltMotion();lastDrag=e.timeStamp;
    surface.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,e);
  };
  surface.onpointermove=e=>{
    const old=pointers.get(e.pointerId);
    if(!old)return;
    const before=pointers.size===2?gesture():null;
    pointers.set(e.pointerId,e);
    if(before){
      const after=gesture();
      if(Math.min(before.distance,after.distance)<8)return;
      setZoom(zoom*after.distance/before.distance);
      const diff=before.angle-after.angle;
      manualTurn(0,0,Math.atan2(Math.sin(diff),Math.cos(diff)));
      return;
    }
    const dx=e.clientX-old.clientX,dy=e.clientY-old.clientY;
    if(!dx&&!dy)return;
    const gain=1.25/Math.max(100,radius);
    if(e.shiftKey)manualTurn(0,0,-dx*gain,e.timeStamp);
    else manualTurn(dx*gain,dy*gain,0,e.timeStamp);
  };
  surface.onlostpointercapture=surface.onpointerup=surface.onpointercancel=e=>{
    if(!pointers.delete(e.pointerId))return;
    if(e.type!=="pointerup"||pointers.size||e.timeStamp-lastDrag>70)haltMotion();
    lastDrag=e.timeStamp;
  };
  surface.addEventListener("wheel",e=>{
    e.preventDefault();setZoom(zoom*Math.exp(-clamp(e.deltaY,-120,120)*.0015));
  },{passive:false});
  surface.ondblclick=()=>setZoom(zoom>1?1:2);
  page.onkeydown=e=>{
    if(e.target.type==="range"||e.ctrlKey||e.metaKey||e.altKey)return;
    const key=e.key.toLowerCase();
    if(directions[key])steer(key,e.shiftKey ? .025 : .14);
    else if(e.key==="+"||e.key==="=")el("in").click();
    else if(e.key==="-")el("out").click();
    else if(e.key===" "&&e.target===surface)play(!playing);
    else return;
    e.preventDefault();
  };
  el("full").hidden=!document.fullscreenEnabled;
  document.addEventListener("fullscreenchange",()=>{
    if(!document.fullscreenElement)ownFullscreen=false;
    const label=document.fullscreenElement?"Keluar layar penuh":"Layar penuh";
    el("full").title=label;el("full").setAttribute("aria-label",label);
  });
  el("full").onclick=async()=>{
    try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else {await document.documentElement.requestFullscreen();ownFullscreen=true}
    }catch{note("Layar penuh tidak tersedia di peramban ini.")}
  };
  function open(index){
    if(active){
      stopSwap();dismiss(true);choose(index);title();return;
    }
    active=true;
    choose(index);
    pitch=piv.rotation.x;
    initialSize=innerHeight/(2*cam.position.z*Math.tan(cam.fov*Math.PI/360));
    opened=last=performance.now();
    guidePanel(false);
    title();reset();surface.focus({preventScroll:true});
  }
  function close(){
    if(!active)return;
    active=false;cinematic(false);navbar(false);
    document.getElementById("stage").inert=false;
    stopSwap();
    leaving=null;
    page.classList.remove("leaving");
    if(el("viewer").open)el("viewer").close();
    pointers.clear();
    dismiss(true);
    axis.visible=equator.visible=false;
    resetView();piv.rotation.set(pitch,0,0);
    sun.position.copy(startLight);
    onClose();
    if(ownFullscreen&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  }
  function back(){
    if(leaving)return;
    if(limitMotion()){location.hash="beranda";return}
    stopSwap();
    const stage=document.getElementById("stage");
    stage.inert=true;stage.hidden=false;
    pointers.clear();
    leaving={start:performance.now(),fov:cam.fov,position:cam.position.clone(),
      rotation:cam.quaternion.clone(),pivot:piv.quaternion.clone(),
      light:sun.position.clone(),fill:fill.intensity,offset:progress};
    page.classList.add("leaving");
  }
  function returnHome(now,w,h){
    const s=leaving,view=homeView(w,h);
    const t=limitMotion()?1:clamp((now-s.start)/400,0,1);
    const k=1-(1-t)**3;
    cam.position.copy(s.position).lerp(world.set(view.x,view.y,baseDistance),k);
    cam.quaternion.copy(s.rotation).slerp(to.identity(),k);
    cam.fov=s.fov+(view.fov-s.fov)*k;
    cam.aspect=w/h;
    if(s.offset)cam.setViewOffset(w,h,w>760?Math.min(w*.19,235)*s.offset*(1-k):0,w>760?0:125*s.offset*(1-k),w,h);
    cam.updateProjectionMatrix();
    piv.quaternion.copy(s.pivot).slerp(turn.setFromAxisAngle(axisX,pitch),k);
    sun.position.copy(s.light).lerp(startLight,k);
    fill.intensity=s.fill*(1-k);
    ren.render(scene,cam);
    if(t===1)location.hash="beranda";
  }
  window.addEventListener("keydown",e=>{
    if(!active||el("viewer").open||!document.getElementById("am").hidden)return;
    if(e.key!=="Escape"||document.getElementById("rside").classList.contains("open"))return;
    e.preventDefault();
    if(!el("guide-panel").hidden)el("hide-guide").click();
    else if(selected>=0)dismiss();
    else if(cinema)cinematic(false);
    else back();
  },true);
  function render(w,h){
    const now=performance.now(),dt=Math.min(.05,(now-last)/1000);
    last=now;
    if(leaving)return returnHome(now,w,h);
    const ease=flightEase(now),remaining=1-ease;
    if(restoring){
      visualZoom=zoom+(restoring.visualZoom-zoom)*remaining;
      orientation.identity().slerp(restoring.orientation,remaining);
      spin.rotation.y=restoring.spin*remaining;
      cl.rotation.y=restoring.clouds*remaining;
      if(!remaining)restoring=null;
    }
    const t=limitMotion()?1:1-Math.pow(1-Math.min(1,(now-opened)/420),3);
    const reading=!el("points").hidden&&el("points").matches(":hover,:focus-within");
    if(!pointers.size&&!reading&&selected<0&&flightStart===null){
      if(!limitMotion()&&momentum.lengthSq()>.0001){
        const decay=Math.exp(-6*dt);
        rotate(deltaAngle.copy(momentum).multiplyScalar((1-decay)/6));
        momentum.multiplyScalar(decay);
      }
      if(playing){
        const advance=dt*speed*clamp((now-resumeAt)/400,0,1);
        spin.rotation.y+=advance*.12;
        cl.rotation.y+=advance*.03;
      }
    }
    piv.quaternion.copy(orientation).multiply(turn.setFromAxisAngle(axisX,pitch+(.18-pitch)*t));
    const room=h-(w<=860?180:100);
    const normalY=direction.set(0,1,0).applyQuaternion(grp.quaternion).applyQuaternion(piv.quaternion).y;
    const ringHeight=Math.max(1.32,2.45*Math.sqrt(Math.max(0,1-normalY*normalY)));
    const railWidth=w<=760?52:w>950&&!page.classList.contains("folded")?250:96;
    const ringLimit=(w/2-railWidth)/2.32;
    const size=planets[current()].ring
      ? Math.min(Math.max(40,ringLimit),room*.335/ringHeight)
      : Math.min(w<=760?w/2-railWidth:w*.4,room*(axis.visible ? .28 : .315));
    if(!restoring)visualZoom+=(zoom-visualZoom)*(limitMotion()?1:1-Math.exp(-dt*16));
    const percent=Math.round(visualZoom*100)+"%";
    if(el("zoom").textContent!==percent)el("zoom").textContent=percent;
    const scale=restoring ? restoring.radius*remaining+size*zoom*ease : initialSize+(size*visualZoom-initialSize)*t;
    radius=scale;
    cam.aspect=w/h;
    cam.fov=2*Math.atan(h/(2*baseDistance*scale))*180/Math.PI;
    moveCamera(ease,w,h,scale);
    if(restoring?.cinema){
      cam.position.set(0,0,baseDistance+(restoring.distance-baseDistance)*remaining).applyQuaternion(cam.quaternion);
      cam.position.y+=(w<=860?-12:16)/scale*(1-remaining);
    }
    if(cinema){
      cinemaTime+=dt*.22*speed;
      cam.rotation.set(.32*Math.sin(cinemaTime),cinemaTime,0,"YXZ");
      cam.position.set(0,0,baseDistance-.65*Math.sin(cinemaTime*.8)).applyQuaternion(cam.quaternion);
    }
    cam.updateProjectionMatrix();
    ren.render(scene,cam);
    positionPoints(w,h);
  }
  return {get active(){return active},open,render,close};
};
