(() => {
  const root=document.getElementById("lab-tools");
  const el=id=>document.getElementById("exp-"+id);
  const canvas=el("scene"),ctx=canvas.getContext("2d"),choices=root.querySelector(".exp-choices");
  const tau=2*Math.PI, gold="#ffd193", blue="#86caff", white="#f4f1ed", red="#ffa58a";
  const fmt=(n,d=1)=>n.toLocaleString("id-ID",{maximumFractionDigits:d});
  const tools=[
    {
      name:"Energi wahana", title:"Bisakah wahana tetap menyala?",
      question:"Terbang dari Bumi ke Jupiter. Cari luas panel terkecil yang masih bisa memasok 500 W saat tiba. Kamu bisa menyetel panel selama perjalanan.",
      controls:[["Luas total panel",1,65,1,28," m²"],["Sudut dari arah optimal",0,90,1,30,"°"]],
      method:"Pada jarak dua kali lipat, intensitas cahaya tinggal seperempat. Daya model = 340 × luas panel × cos(sudut) ÷ jarak². Panel contoh menghasilkan 340 W per m² saat menghadap Matahari di jarak Bumi (1 AU). Model mengabaikan suhu dan baterai. Target 500 W dan durasi perjalanan dibuat khusus untuk latihan.",
      source:"https://science.nasa.gov/missions/europa-clipper/europa-clipper-resources/classroom-activity-inverse-square-law-demo/",draw:solar
    },{
      name:"Gerhana Matahari",title:"Susun gerhana cincin",
      question:"Geser Bulan hingga tepat di tengah Matahari. Bisakah kamu membuat cincin cahaya, lalu mengubahnya menjadi gerhana total?",
      controls:[["Posisi Bulan",-230,230,1,-65,"%"],["Diameter tampak Bulan",90,110,1,96,"%"]],
      method:"Gerhana cincin terjadi saat cakram Bulan tampak lebih kecil dan seluruhnya berada di depan Matahari. Pada gerhana total, Bulan menutupi seluruh cakram Matahari. Posisi diukur dari pusat Matahari dalam persen jari-jarinya. Lintasan lurus ini menyederhanakan gerak sebenarnya.",
      source:"https://science.nasa.gov/eclipses/types/",draw:eclipse
    },{
      name:"Lemparan gravitasi",title:"Satu lemparan, tiga dunia",
      question:"Luncurkan tiga bola dengan kecepatan dan sudut yang sama. Cari sudut yang menghasilkan jarak terjauh di setiap dunia.",
      controls:[["Kecepatan awal",5,30,1,16," m/detik"],["Sudut lemparan",10,80,1,45,"°"]],
      method:"Jarak mendatar = v² × sin(2θ) ÷ g. Gravitasi yang lebih kecil membuat bola berada di udara lebih lama. Model menggunakan permukaan datar, tinggi awal dan akhir yang sama, serta mengabaikan hambatan udara. Skala grafik menyesuaikan kecepatan.",
      source:"https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ballistic-flight-equations/",draw:launch
    }
  ];
  let index=0,inputs=[],elapsed=0,frame=null,last=0,done=false;
  const stars=Array.from({length:145},()=>[Math.random()*700,Math.random()*400,Math.random()+.3]);
  ctx.scale(2,2);
  function circle(x,y,r,color){
    ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=color;ctx.fill();
  }
  function label(text,x,y,color=white,align="center"){
    ctx.textAlign=align;ctx.fillStyle=color;ctx.font="600 15px system-ui";ctx.fillText(NexitaLanguage.text(text),x,y);
  }
  function glow(x,y,r,color){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color+"99");g.addColorStop(1,color+"00");circle(x,y,r,g);
  }
  function star(x,y,r){
    glow(x,y,r*2.2,"#ff8736");
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,"#fffadd");g.addColorStop(.8,"#ffca6d");g.addColorStop(1,"#ff8b32");
    circle(x,y,r,g);
  }
  function stats(rows){
    const box=el("stats");
    rows.forEach(([name,value,color],i)=>{
      const cell=box.children[i];
      cell.style.color=color;
      if(cell.firstChild.textContent!==name)cell.firstChild.textContent=name;
      if(cell.lastChild.textContent!==value)cell.lastChild.textContent=value;
    });
    const alt=tools[index].title+". "+rows.map(([n,v])=>n+" "+v).join(". ");
    if(canvas.getAttribute("aria-label")!==alt)canvas.setAttribute("aria-label",alt);
  }
  let probe,low=false,alertStart=0,feedbackFrame=null,visible=false;
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  function clearFeedback(){
    cancelAnimationFrame(feedbackFrame);feedbackFrame=null;
    low=false;alertStart=0;el("alert").hidden=true;
  }
  function refreshFeedback(){
    feedbackFrame=null;
    if(index===0&&frame===null&&visible&&!document.hidden)draw();
  }
  function solar(area,angle){
    const t=Math.min(1,elapsed/6),distance=1+4.2*t;
    const facing=Math.cos(angle*Math.PI/180),watts=340*area*facing/distance**2;
    const now=performance.now(),reduced=motion.matches||document.body.classList.contains("calm");
    if(low!==(watts<500)){
      low=watts<500;alertStart=now;
      const alert=el("alert");
      alert.hidden=false;alert.dataset.ok=String(!low);
      alert.textContent=low?"Mode hemat aktif. Instrumen dimatikan. Perbesar panel atau arahkan sudutnya mendekati 0°.":"Daya pulih. Antena dan instrumen kembali aktif.";
    }
    const age=now-alertStart;
    const k=reduced||!alertStart?1:Math.min(1,age/520);
    const safe=low?k:1-k;
    const pulse=low&&!reduced&&age<2000?Math.sin(Math.PI*age/1000)**2:0;
    if(alertStart&&!reduced&&age<(low?2000:520)&&feedbackFrame===null){
      feedbackFrame=requestAnimationFrame(refreshFeedback);
    }
    const color=low?"#ff866b":"#87ebbd";
    const x=242+215*t;
    // Enlarged craft; the strip below tracks distance from the Sun.
    star(-20,188,110-64*t);
    const ray=ctx.createLinearGradient(0,0,x,0);
    ray.addColorStop(0,"#ffb45788");ray.addColorStop(1,"#ffb45700");
    ctx.fillStyle=ray;
    for(let j=-2;j<=2;j++)ctx.fillRect(72-55*t,188+j*26,x-80,1.5);
    const use3D=window.THREE&&!document.body.classList.contains("flat-mode");
    if(use3D&&probe===undefined&&visible)probe=window.createLabProbe?.()||null;
    if(!use3D||!probe||!probe(ctx,x,188,area,angle,t,safe,pulse)){
      fallbackProbe(x,area,facing,color,safe);
    }
    if(low){
      const edge=ctx.createRadialGradient(350,200,115,350,200,390);
      edge.addColorStop(0,"#ff351000");edge.addColorStop(1,"rgba(255,65,27,"+(.14+.19*pulse)+")");
      ctx.fillStyle=edge;ctx.fillRect(0,0,700,400);
    }
    label(fmt(distance,2)+" AU dari Matahari",26,34,gold,"left");
    label(low?"⚠  Mode hemat":t===1?"Target tercapai":"Daya cukup",674,34,color,"right");
    ctx.fillStyle="#ffffff32";ctx.fillRect(56,347,588,2);
    ctx.fillStyle=gold;ctx.fillRect(56,347,t*588,2);
    for(const [name,au,tint] of [["Bumi",1,blue],["Mars",1.52,red],["Jupiter",5.2,gold]]){
      const px=56+588*(au-1)/4.2;
      circle(px,348,4,tint);label(name,px,380,tint);
    }
    circle(56+t*588,348,6,white);
    stats([["Cahaya relatif",fmt(100/distance**2)+"%",gold],["Daya panel",fmt(watts)+" W",color],
      [watts>=500?"Surplus":"Kekurangan",fmt(Math.abs(watts-500))+" W",color]]);
    return t===1;
  }
  function fallbackProbe(x,area,facing,color,safe){
    ctx.save();ctx.translate(x,188);ctx.rotate(.46-safe*.18);
    const width=16+area*1.55;
    ctx.fillStyle="#98a7bd";ctx.fillRect(-4,-98,8,196);
    for(const sign of [-1,1]){
      ctx.save();ctx.translate(0,sign*84);
      ctx.transform(.25+.75*facing,0,.18,1,0,0);
      ctx.fillStyle="#9bc4ef";ctx.fillRect(-width/2-1,-44,width+2,88);
      const cells=ctx.createLinearGradient(-width/2,0,width/2,0);
      cells.addColorStop(0,"#497cc4");cells.addColorStop(1,"#192651");
      ctx.fillStyle=cells;ctx.fillRect(-width/2,-43,width,86);
      ctx.fillStyle="#b7d7ff88";
      for(let n=1;n<6;n++)ctx.fillRect(-width/2+n*width/6,-43,.8,86);
      for(let n=1;n<5;n++)ctx.fillRect(-width/2,-43+n*86/5,width,.8);
      ctx.fillStyle="rgba(4,7,22,"+(1-facing)*.85+")";ctx.fillRect(-width/2,-43,width,86);
      ctx.restore();
    }
    const shell=ctx.createLinearGradient(-36,0,36,0);
    shell.addColorStop(0,"#fff2cc");shell.addColorStop(.4,"#cb934a");shell.addColorStop(1,"#614126");
    ctx.fillStyle=shell;ctx.fillRect(-33,-27,66,54);
    ctx.fillStyle="#838995";ctx.fillRect(-48,-4,15,8);
    ctx.save();ctx.translate(-57,0);ctx.rotate(safe*.8);
    ctx.beginPath();ctx.arc(0,0,23,-Math.PI/2,Math.PI/2);ctx.fillStyle=white;ctx.fill();ctx.restore();
    ctx.fillStyle="#202534";ctx.fillRect(-19,-16,41,32);
    glow(2,0,18,color);circle(2,0,5,color);ctx.restore();
  }
  function eclipse(pos,size){
    const r=size/100,d=Math.abs(pos)/100;
    const type=d>=1+r?"Tanpa gerhana":d+1<=r?"Total":d+r<=1?"Cincin":"Sebagian";
    let covered=Math.min(1,r*r);
    if(d>=1+r)covered=0;
    else if(d>Math.abs(1-r)){
      const angle=x=>Math.acos(Math.min(1,Math.max(-1,x)));
      const a=angle((d*d+1-r*r)/(2*d)),b=angle((d*d+r*r-1)/(2*d*r));
      covered=(a+r*r*b-d*Math.sin(a))/Math.PI;
    }
    star(350,200,98);
    const x=350+.98*pos;
    circle(x,200,98*r,"#10121a");circle(x,200,98*r-1,"#07080d");
    label("Matahari",350,72,gold);label("Bulan",x,341,white);
    stats([["Jenis",type,gold],["Cakram tertutup",fmt(100*covered,2)+"%",white],["Diameter relatif",size+"%",blue]]);
  }
  function launch(speed,degrees){
    const angle=degrees*Math.PI/180,vx=speed*Math.cos(angle),vy=speed*Math.sin(angle);
    const max=speed**2/1.62,scale=590/max;
    const rows=[];
    for(let i=0;i<=4;i++){
      const x=54+i*147.5;
      ctx.fillStyle="#ffffff22";ctx.fillRect(x,58,1,264);
      label(fmt(i*max/4)+" m",x,350,"#b7bcc8");
    }
    ctx.fillStyle="#ffffff55";ctx.fillRect(54,322,590,1);
    for(const [name,g,color] of [["Bulan",1.62,gold],["Mars",3.71,red],["Bumi",9.81,blue]]){
      const end=2*vy/g,t=Math.min(elapsed,end),range=vx*end;
      function trace(time){
        ctx.beginPath();ctx.moveTo(54,322);
        ctx.quadraticCurveTo(54+vx*time*scale/2,322-vy*time*scale/2,54+vx*time*scale,322-(vy*time-g*time*time/2)*scale);
        ctx.stroke();
      }
      ctx.strokeStyle=color+"99";ctx.lineWidth=2;ctx.setLineDash([4,6]);trace(end);
      ctx.setLineDash([]);ctx.strokeStyle=color;trace(t);
      const x=54+vx*t*scale,y=322-(vy*t-g*t*t/2)*scale;
      glow(x,y,17,color);circle(x,y,5,color);
      rows.push(["Jarak di "+name,fmt(range)+" m",color]);
    }
    label("Waktu terbang  ·  "+fmt(Math.min(elapsed,2*vy/1.62))+" detik",26,36,white,"left");
    stats(rows);
    return elapsed>=2*vy/1.62;
  }
  function draw(){
    ctx.fillStyle="#090b12";ctx.fillRect(0,0,700,400);
    for(const [x,y,r] of stars)circle(x,y,r,"#ffffff70");
    done=!!tools[index].draw(...inputs.map(input=>input.valueAsNumber));
  }
  function showValue(i){
    const [,,,,,suffix]=tools[index].controls[i];
    const value=fmt(inputs[i].valueAsNumber,2)+suffix;
    el("value-"+i).textContent=value;inputs[i].setAttribute("aria-valuetext",value);
  }
  function stop(){
    cancelAnimationFrame(frame);frame=null;
    el("play").textContent=done?"Ulangi":elapsed?"Lanjutkan":index===0?"Terbang":"Jalankan";
  }
  function tick(now){
    const dt=Math.min((now-last)/1000,.1);last=now;
    elapsed+=dt*(index===2?3:1);
    if(index===1){
      inputs[0].value=-230+elapsed*55;showValue(0);
    }
    draw();
    if(index===1&&inputs[0].valueAsNumber===230)done=true;
    if(done)stop();else frame=requestAnimationFrame(tick);
  }
  el("play").onclick=()=>{
    if(frame!==null)return stop();
    if(done)elapsed=0;
    if(index===1&&!elapsed&&inputs[0].valueAsNumber<230)elapsed=(inputs[0].valueAsNumber+230)/55;
    last=performance.now();frame=requestAnimationFrame(tick);el("play").textContent="Jeda";
  };
  function select(i){
    clearFeedback();
    index=i;elapsed=0;done=false;stop();
    const s=tools[i];
    Array.from(choices.children).forEach((button,j)=>button.setAttribute("aria-pressed",String(i===j)));
    el("number").textContent="Eksperimen 0"+(i+1);
    for(const key of ["title","question","method"])el(key).textContent=s[key];
    el("source").href=s.source;
    root.querySelector("details").open=false;
    el("controls").innerHTML=s.controls.map(([name,min,max,step,value],j)=>
      `<label>${name}<b id="exp-value-${j}"></b><input type="range" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${name}"></label>`).join("");
    inputs=Array.from(el("controls").querySelectorAll("input"));
    inputs.forEach((input,j)=>{
      showValue(j);
      input.oninput=()=>{
        if(index!==0){elapsed=0;done=false;stop()}
        showValue(j);draw();
      };
    });
    draw();
  }
  tools.forEach((tool,i)=>{
    const button=document.createElement("button");
    button.textContent=tool.name;button.onclick=()=>select(i);choices.append(button);
  });
  el("stats").innerHTML="<div><span></span><strong></strong></div>".repeat(3);
  el("reset").onclick=()=>select(index);
  select(0);
  new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;
    if(!visible)stop();
    else if(index===0)draw();
  }).observe(root);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()});
  window.addEventListener("probe-ready",()=>{if(visible&&index===0)draw()});
})();
