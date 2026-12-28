(function(){
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var $=function(i){return document.getElementById(i)};
var P=[
{n:"Merkurius",au:.387,cl:.613,s:.55,g:.38,km:"57,9 jt km",yr:"88 hari",mo:"0",tp:"−180 s/d 430 °C",d:"4.879 km",ac:"#d7cfc4",ac2:"#a79e92",glow:"rgba(215,207,196,.3)",
 ds:"Planet terkecil dan terdekat dengan Matahari. Tanpa atmosfer berarti, siangnya membakar dan malamnya membeku.",
 f:["Satu hari matahari di Merkurius berlangsung sekitar 176 hari Bumi.","Meski paling dekat Matahari, Merkurius bukan planet terpanas. Gelar itu milik Venus."]},
{n:"Venus",au:.723,cl:.277,s:.8,g:.91,km:"108,2 jt km",yr:"225 hari",mo:"0",tp:"rata-rata 464 °C",d:"12.104 km",ac:"#f0b565",ac2:"#c9803a",glow:"rgba(240,181,101,.35)",
 ds:"Seukuran Bumi, tapi atmosfernya yang tebal menjebak panas sampai lebih panas dari Merkurius.",
 f:["Satu hari di Venus lebih panjang daripada satu tahunnya.","Venus berputar mundur dibanding kebanyakan planet lain."]},
{n:"Bumi",au:1,cl:0,s:.8,g:1,km:"149,6 jt km",yr:"365 hari",mo:"1",tp:"rata-rata 15 °C",d:"12.756 km",ac:"#6fb6ff",ac2:"#3b7fd4",glow:"rgba(90,160,255,.4)",
 ds:"Satu-satunya rumah yang kita tahu punya kehidupan. Biru karena lautan, dan dilindungi atmosfer yang tipis.",
 f:["Sekitar 71% permukaan Bumi tertutup air.","Cahaya Matahari butuh sekitar 8 menit 20 detik untuk sampai ke Bumi."]},
{n:"Mars",au:1.524,cl:.524,s:.62,g:.38,km:"227,9 jt km",yr:"687 hari",mo:"2",tp:"rata-rata −65 °C",d:"6.792 km",ac:"#f08a5d",ac2:"#c4562f",glow:"rgba(240,138,93,.35)",
 ds:"Dunia berdebu berwarna karat dengan jejak sungai kuno. Target utama manusia untuk perjalanan berikutnya.",
 f:["Olympus Mons di Mars sekitar 2,5 kali lebih tinggi dari Everest.","Langit siang di Mars berwarna kemerahan karena debu."]},
{n:"Jupiter",au:5.203,cl:4.203,s:1,g:2.36,km:"778,5 jt km",yr:"11,9 tahun",mo:"95",tp:"awan atas −110 °C",d:"142.984 km",ac:"#e2b484",ac2:"#b9814f",glow:"rgba(226,180,132,.35)",
 ds:"Raksasa gas terbesar, cukup besar untuk memuat semua planet lain di dalamnya, dengan badai yang tak pernah reda.",
 f:["Bintik Merah Besar adalah badai yang sudah berputar lebih dari 150 tahun.","Satu hari di Jupiter kurang dari 10 jam."]},
{n:"Saturnus",au:9.537,cl:8.537,s:.8,g:.916,km:"1,43 miliar km",yr:"29,4 tahun",mo:"274",tp:"awan atas −140 °C",d:"120.536 km",ac:"#f6c98f",ac2:"#e39a5b",glow:"rgba(246,201,143,.35)",ring:1,
 ds:"Planet keenam dari Matahari dengan cincin es yang megah. Begitu ringan, rapat massanya lebih kecil dari air.",
 f:["Cincin Saturnus selebar ratusan ribu km, tapi tebalnya hanya puluhan meter.","Karena rapat massanya rendah, Saturnus akan mengapung di air, kalau ada bak sebesar itu."]},
{n:"Uranus",au:19.19,cl:18.19,s:.82,g:.89,km:"2,87 miliar km",yr:"84 tahun",mo:"28",tp:"−195 °C",d:"51.118 km",ac:"#8fe3e6",ac2:"#4fb0b8",glow:"rgba(143,227,230,.3)",
 ds:"Raksasa es yang pucat dan berputar miring. Dingin ekstrem, nyaris tanpa fitur yang terlihat dari luar.",
 f:["Uranus berputar miring sekitar 98°, seperti bola yang menggelinding di orbitnya.","Satu musim di Uranus berlangsung sekitar 21 tahun Bumi."]},
{n:"Neptunus",au:30.07,cl:29.07,s:.8,g:1.12,km:"4,5 miliar km",yr:"164 tahun",mo:"16",tp:"−200 °C",d:"49.528 km",ac:"#7f9bff",ac2:"#4a66e0",glow:"rgba(127,155,255,.35)",
 ds:"Planet terjauh, biru pekat, dan berangin kencang. Cahaya Matahari di sana hanya setitik.",
 f:["Angin di Neptunus bisa melebihi 2.000 km/jam.","Neptunus baru satu kali mengelilingi Matahari sejak ditemukan pada 1846."]}
];
// Transparent renders from the same planet models, shared by the 2D views.
const stills=P.map(p=>{
  const image=new Image();
  image.src="assets/flat/"+p.n.toLowerCase()+".webp";
  return image;
});
function planetIcon(p){
  return '<i class="planet-art" aria-hidden="true" style="background:url(assets/flat/'+p.n.toLowerCase()+'.webp) center / contain no-repeat"></i>';
}
var cur=5,T="info",kg=60,fi=0,root=document.documentElement;
function num(n,d){return n.toFixed(d).replace(".",",")}
function dur(s){if(s<60)return num(s,1)+" detik";if(s<3600)return Math.round(s/60)+" menit";return num(s/3600,1)+" jam"}

/* picker */
var pick=$("pick");
pick.innerHTML=P.map(function(p,i){return'<button class="mini" aria-label="'+p.n+'" title="'+p.n+'" data-i="'+i+'" style="--halo:'+p.glow+'">'+planetIcon(p)+'</button>'}).join("");
pick.addEventListener("click",function(e){var b=e.target.closest(".mini");if(b)go(+b.dataset.i)});

function card(){
  var p=P[cur],h="";
  if(T==="info"){
    h='<div><h3>Data singkat</h3><ul class="kv"><li><span>Diameter</span><b>'+p.d+'</b></li><li><span>Gravitasi permukaan</span><b>'+num(p.g,2)+' g</b></li><li><span>Jarak orbit</span><b>'+num(p.au,2)+' AU</b></li></ul></div>';
  }else if(T==="berat"){
    h='<div><label>Beratmu di Bumi (kg)<input id="kg" type="number" min="1" max="300" value="'+kg+'" inputmode="numeric"></label><div class="big"><span id="bw"></span><small>kg di '+p.n+'</small></div><p class="note" id="jp"></p></div>';
  }else if(T==="sinyal"){
    h='<div><div class="trk"><span>Bumi</span><div class="ln"><i id="pk"></i></div><span>'+(cur===2?"Bulan":p.n)+'</span></div><button class="btn" id="sd">Kirim sinyal</button><p class="note" id="sr">Sinyal merambat dengan kecepatan cahaya. Coba kirim dan lihat berapa lama sampai.</p></div>';
  }else{
    h='<div><p class="fx" id="fxt"></p><button class="ghost" id="fb">Fakta lain</button></div>';
  }
  $("card").innerHTML=h;
  if(T==="berat"){
    var up=function(){var v=Math.max(1,Math.min(300,+$("kg").value||1));kg=v;$("bw").textContent=num(v*p.g,1);
      $("jp").textContent="Lompatan setinggi 50 cm di Bumi menjadi sekitar "+Math.round(50/p.g)+" cm di sini."};
    $("kg").addEventListener("input",up);up();
  }
  if(T==="sinyal"){
    $("sd").addEventListener("click",function(){
      var sec=cur===2?1.28:p.cl*499,pk=$("pk");
      pk.className="";pk.style.removeProperty("--t");void pk.offsetWidth;
      pk.style.setProperty("--t",reduce?"0s":"2.2s");pk.className="go";
      $("sr").textContent="Sinyal dikirim...";
      setTimeout(function(){$("sr").textContent="Tiba dalam "+dur(sec)+" (searah), saat "+(cur===2?"Bulan":p.n)+" paling dekat. Balasan baru kembali setelah "+dur(sec*2)+".";},reduce?0:2300);
    });
  }
  if(T==="fakta"){
    var sh=function(){$("fxt").textContent=p.f[fi%p.f.length]};sh();
    $("fb").addEventListener("click",function(){fi++;sh()});
  }
}
function apply(){
  var p=P[cur];
  $("focus-open").href="#eksplorasi/"+p.n.toLowerCase();
  root.style.setProperty("--ac",p.ac);root.style.setProperty("--ac2",p.ac2);root.style.setProperty("--glow",p.glow);
  $("sph").innerHTML=planetIcon(p);
  $("pl").style.setProperty("--s",p.s);
  $("pl").classList.toggle("rg",!!p.ring);
  $("nm").textContent=p.n;$("ds").textContent=p.ds;
  $("stats").innerHTML=[["km","dari Matahari"],["yr","lama setahun"],["mo","jumlah bulan"],["tp","suhu"]].map(function(x){return"<div><dd>"+p[x[0]]+"</dd><dt>"+x[1]+"</dt></div>"}).join("");
  $("cnt").textContent=(cur+1)+" / "+P.length;
  [].forEach.call(pick.children,function(b,i){var d=i-cur;b.classList.toggle("on",d===0);b.setAttribute("aria-pressed",d===0)});
  fi=0;card();
  if(GL3 && (cp==="beranda"||cp==="eksplorasi") && wants3D(cp))GL3.set(cur);
}
var timer;
function go(i){
  i=(i+P.length)%P.length;if(i===cur)return;
  cur=i;document.body.classList.add("sw");clearTimeout(timer);
  timer=setTimeout(function(){apply();document.body.classList.remove("sw")},reduce?0:260);
}
$("nx").onclick=function(){go(cur+1)};$("pv").onclick=function(){go(cur-1)};
addEventListener("keydown",function(e){if(cp!=="beranda"||/INPUT/.test(document.activeElement.tagName))return;if(e.key==="ArrowRight")go(cur+1);if(e.key==="ArrowLeft")go(cur-1)});
function swipePlanets(area,change){
  let start;
  area.addEventListener("touchstart",e=>{
    start=e.touches.length===1&&!e.target.closest("input,button,a,.d3")?e.touches[0]:null;
  },{passive:true});
  area.addEventListener("touchcancel",()=>{start=null});
  area.addEventListener("touchend",e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    start=null;
    if(Math.abs(dx)>Math.max(48,Math.abs(dy)))change(dx<0?1:-1);
  });
}
swipePlanets($("stage"),step=>go(cur+step));
swipePlanets($("flat-image"),step=>$(step>0?"flat-next":"flat-prev").click());

/* tabs from nav */
document.querySelectorAll("#stage .tabs button").forEach(function(b){
  b.addEventListener("click",function(){
    T=b.dataset.tab;
    document.querySelectorAll("#stage .tabs button").forEach(function(x){x.setAttribute("aria-selected",x===b)});
    card();
    if(innerWidth<900)$("card").scrollIntoView({behavior:reduce?"auto":"smooth",block:"center"});
  });
});

/* starfield */
var sky=$("sky"),c=sky.getContext("2d"),W,H,st=[],mx=0,my=0,t=0,wb=0;
function size(){var d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;sky.width=W*d;sky.height=H*d;c.setTransform(d,0,0,d,0,0);
  st=[];for(var i=0;i<Math.round((W<700?90:170)*(SET?.density||1));i++)st.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.3+.3,p:Math.random()*6,s:Math.random()*.02+.005})}
addEventListener("resize",function(){size();if(reduce)draw()});size();
addEventListener("pointermove",function(e){mx=e.clientX/W-.5;my=e.clientY/H-.5});
var starFrame;
function draw(){
  if(SET&&(!SET.stars||SET.lite)){c.clearRect(0,0,W,H);return}
  t++;c.clearRect(0,0,W,H);
  for(var i=0;i<st.length;i++){var s=st[i];
    c.globalAlpha=.25+.5*Math.abs(Math.sin(s.p+t*s.s));
    c.fillStyle="#f3efe8";
    var sx=s.x-mx*s.r*14,sy=s.y-my*s.r*14;c.beginPath();c.arc(sx,sy,s.r,0,6.283);c.fill();if(wb>.03){c.strokeStyle="#f3efe8";c.lineWidth=s.r*.9;c.beginPath();c.moveTo(sx,sy);c.lineTo(sx+(sx-W/2)*wb*.16,sy+(sy-H/2)*wb*.16);c.stroke()}}wb*=.93;
  if(!reduce)starFrame=requestAnimationFrame(draw);
}
draw();

/* orbit page */
var PER=[.241,.615,1,1.881,11.86,29.46,84,164.8],VEL=[47.4,35,29.8,24.1,13.1,9.7,6.8,5.4],SZ=[3,5,5.5,4,11,9.5,7,7];
var oc=$("oc"),ox=oc.getContext("2d"),OW=0,OH=0,tilt=.5,yrs=0,spd=Math.pow(10,-.6),paused=reduce,labels=true,orbitLines=true,sel=5,last=0,run=false;
var TH=P.map(function(){return Math.random()*6.283}),AST=[];
for(var q=0;q<260;q++)AST.push({a:Math.random()*6.283,r:Math.random(),s:Math.random()});
function osize(){var d=Math.min(devicePixelRatio||1,2);OW=oc.parentElement.clientWidth;tilt=OW<700?.8:.52;OH=Math.round((OW/2-34)*tilt*2+90);oc.width=OW*d;oc.height=OH*d;oc.style.height=OH+"px";ox.setTransform(d,0,0,d,0,0)}
function R(au){var a=Math.sqrt(.387),b=Math.sqrt(30.07);return 52+(OW/2-86)*(Math.sqrt(au)-a)/(b-a)}
function pos(i){var r=R(P[i].au),th=TH[i]+6.2832*yrs/PER[i];return{x:OW/2+Math.cos(th)*r,y:OH/2+Math.sin(th)*r*tilt}}
function odraw(now){
  var cx=OW/2,cy=OH/2,i,p,r;ox.clearRect(0,0,OW,OH);
  if(orbitLines)for(i=0;i<P.length;i++){r=R(P[i].au);ox.beginPath();ox.ellipse(cx,cy,r,r*tilt,0,0,6.2832);ox.strokeStyle=i===sel?"#e4ae61":"rgba(255,255,255,.11)";ox.lineWidth=i===sel?1.5:1;ox.globalAlpha=i===sel?.75:1;ox.stroke()}
  ox.globalAlpha=1;
  var r1=R(2.2),r2=R(3.2);ox.fillStyle="rgba(200,190,175,.6)";
  for(i=0;i<AST.length;i++){var a=AST[i],th=a.a+6.2832*yrs/4.5*(.8+a.s*.4),rr=r1+(r2-r1)*a.r;ox.fillRect(cx+Math.cos(th)*rr,cy+Math.sin(th)*rr*tilt,1.3,1.3)}
  var g=ox.createRadialGradient(cx,cy,0,cx,cy,46+Math.sin(now/500)*2);
  g.addColorStop(0,"#fff6d5");g.addColorStop(.3,"rgba(255,200,110,.9)");g.addColorStop(1,"rgba(255,160,60,0)");
  ox.fillStyle=g;ox.beginPath();ox.arc(cx,cy,50,0,6.2832);ox.fill();
  var labelBoxes=[];
  ox.font="12px 'Satoshi',system-ui,sans-serif";
  for(i=0;i<P.length;i++){
    p=pos(i);
    var radius=SZ[i],side=radius*(P[i].ring?3.2:2.16);
    if(stills[i].naturalWidth){
      ox.drawImage(stills[i],p.x-side/2,p.y-side/2,side,side);
    }else{
      ox.fillStyle=P[i].ac;ox.beginPath();ox.arc(p.x,p.y,radius,0,Math.PI*2);ox.fill();
    }
    if(i===2){var mo=yrs*77.7;ox.fillStyle="#fff";ox.fillRect(p.x+Math.cos(mo)*11,p.y+Math.sin(mo)*11*tilt,1.8,1.8)}
    if(i===sel){ox.strokeStyle="rgba(255,255,255,.8)";ox.lineWidth=1;ox.beginPath();ox.arc(p.x,p.y,SZ[i]+5,0,6.2832);ox.stroke()}
    if(labels){
      var name=P[i].n,w=ox.measureText(name).width;
      var x=p.x+SZ[i]+7,y=p.y+4;
      if(x+w>OW-4)x=p.x-SZ[i]-7-w;
      ox.fillStyle=i===sel?"#ffd899":"#e2e0df";
      ox.fillText(name,x,y);
    }
  }
  $("oy").textContent="Tahun ke "+num(yrs,1);
}
function oloop(now){if(!run)return;if(!paused)yrs+=Math.min((now-last)/1000,.1)*spd;last=now;if(yrs>=1&&!PD.journey.includes("year"))recordStep("year");odraw(now);requestAnimationFrame(oloop)}
function osel(i){
  sel=i;var p=P[i];if(cp==="orbit")trackPlanet(i);
  [].forEach.call($("ch").children,function(b,j){b.setAttribute("aria-pressed",j===i)});
  var period=PER[i]<1?num(PER[i]*365.25,0)+" hari":num(PER[i],1)+" tahun";
  var moons=p.mo+" bulan";
  var axis=[0.034,177.4,23.4,25.2,3.1,26.7,97.8,28.3][i];
  $("op").innerHTML="<div class='orbit-inspector-top'><div class='orbit-preview' aria-hidden='true'>"+planetIcon(p)+"</div><div class='orbit-inspector-title'><div><h3>"+p.n+"</h3><span class='orbit-type'>"+(i<4?"Planet Terestrial":i===4||i===5?"Raksasa Gas":"Raksasa Es")+"</span></div><p>"+p.ds+"</p></div></div><div class='orbit-metrics'><div><span>Jarak dari Matahari</span><b>"+num(p.au,2)+" AU</b></div><div><span>Satu kali mengorbit</span><b>"+period+"</b></div><div><span>Kecepatan orbit</span><b class='gold'>"+num(VEL[i],1)+" km/s</b></div><div><span>Satelit alami</span><b>"+moons+"</b></div></div><dl class='orbit-specs'><div><dt>Diameter ekuator</dt><dd>"+p.d+"</dd></div><div><dt>Kemiringan sumbu</dt><dd>"+num(axis,1)+"°</dd></div><div><dt>Suhu</dt><dd>"+p.tp+"</dd></div></dl><div class='orbit-actions'><a href='#belajar'>Pelajari planet</a><a href='#banding'>Bandingkan</a></div>";
}
$("ch").innerHTML=P.map(function(p,i){return'<button data-i="'+i+'">'+p.n+'</button>'}).join("");
$("ch").addEventListener("click",function(e){var b=e.target.closest("button");if(b)osel(+b.dataset.i)});
oc.addEventListener("pointerdown",function(e){
  var rc=oc.getBoundingClientRect(),x=(e.clientX-rc.left)*OW/rc.width,y=(e.clientY-rc.top)*OH/rc.height,best=-1,bd=24;
  for(var i=0;i<P.length;i++){var p=pos(i),d=Math.hypot(p.x-x,p.y-y);if(d<bd){bd=d;best=i}}
  if(best>=0)osel(best);
});
function orbitPlayState(){
  $("pp").textContent=paused?"Putar":"Jeda";
  $("pp").setAttribute("aria-pressed",paused);
}
orbitPlayState();
$("pp").onclick=function(){paused=!paused;orbitPlayState()};
function rangeFill(input){
  const fraction=(input.valueAsNumber-Number(input.min))/(Number(input.max)-Number(input.min));
  input.style.setProperty("--fill",fraction*100+"%");
}
function sv(){rangeFill($("sp"));var v=+$("sp").value;spd=Math.pow(10,v);$("sv").textContent=num(spd,2)+" tahun/detik"}
$("sp").addEventListener("input",sv);sv();
$("lb").addEventListener("change",function(){labels=this.checked});
$("orbit-lines").addEventListener("change",function(){orbitLines=this.checked;odraw(performance.now())});
$("orbit-reset").addEventListener("click",function(){yrs=0;odraw(performance.now())});
osel(5);
$("op").addEventListener("click",function(e){
  var link=e.target.closest("a");
  if(!link)return;
  if(link.hash==="#banding"){
    initComparison();
    $("ca").value=sel;
    if(+$("cb").value===sel)$("cb").value=sel===2?4:2;
  }else if(link.hash==="#belajar"){
    li=1;lreadMode=true;lshow();
  }
});

/* helpers */
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}

/* akun lokal dan progres */
var PF={a:"guest",l:[{id:"guest",n:"Tamu",c:"#a29e97"}]},PD;
var BDG=[["b1","Penjelajah","Selesaikan 1 materi",function(){return PD.l.length>=1}],["b2","Astronom","Selesaikan 6 materi",function(){return PD.l.length>=6}],["b3","Skor sempurna","Raih 5 dari 5 di kuis",function(){return PD.q.b>=5}],["b4","Konsisten","Main kuis 3 kali",function(){return PD.q.n>=3}],["history","Arsiparis","Pelajari 9 arsip sejarah",function(){return archiveCount()===9}],["b6","Komandan","Selesaikan Misi Komando",function(){return PD.k.n>0}],["b7","Api kecil","Streak 3 hari",function(){return PD.s.m>=3}],["b8","Api besar","Streak 7 hari",function(){return PD.s.m>=7}],["b9","Level 5","Capai level 5",function(){return lvl(PD.x)>=5}],["b12","Seribu XP","Kumpulkan 1.000 XP",function(){return PD.x>=1000}]];
const badgeIds=new Set(BDG.map(([id])=>id));
const quizLevels=[
  {id:"mudah",name:"Mudah",planet:2,description:"Kenali planet dan fenomena sehari-hari."},
  {id:"sedang",name:"Sedang",planet:3,description:"Pahami orbit, gravitasi, dan benda langit."},
  {id:"sulit",name:"Sulit",planet:5,description:"Uji hitungan orbit dan detail misi antariksa."}
].map(level=>({...level,ids:quizBank.flatMap((q,i)=>q.level===level.id?[i]:[])}));
function emp(){return{journey:[],l:[],q:{b:0,n:0,c:0,t:0},k:{n:0,s:"",a:0},s:{d:"",n:0,m:0},dq:{d:"",rounds:0,correct:0,planets:0,done:0},x:0,b:[]}}
function norm(r){var e=emp();if(!r||typeof r!=="object")return e;
  for(const {id,ids} of quizLevels){
    const deck=r.quizDeck?.[id];
    if(deck && Array.isArray(deck.order) && deck.order.length===ids.length &&
       new Set(deck.order).size===ids.length && deck.order.every(i=>ids.includes(i)) &&
       Number.isInteger(deck.cursor)&&deck.cursor>=0&&deck.cursor<=ids.length){
      (e.quizDeck??={})[id]=deck;
    }
  }
  if(Array.isArray(r.journey))e.journey=[...new Set(r.journey.filter(v=>typeof v==="string"))];
  if(Array.isArray(r.l))e.l=r.l.filter(function(x,i,a){return x>=0&&x<6&&x%1===0&&a.indexOf(x)===i});
  if(typeof r.x==="number"&&r.x>=0)e.x=Math.floor(r.x);
  if(Array.isArray(r.b))e.b=[...new Set(r.b.filter(id=>badgeIds.has(id)))];
  ["q","k","s","dq"].forEach(function(k){if(r[k]&&typeof r[k]==="object")for(var x in e[k])if(typeof r[k][x]===typeof e[k][x])e[k][x]=r[k][x]});return e}
try{var pf0=JSON.parse(localStorage.getItem("sinyal-pf"));if(pf0&&pf0.l&&pf0.l.length&&pf0.a)PF=pf0}catch(e){}
if(!PF.l.some(function(x){return x.id===PF.a}))PF.a=PF.l[0].id;
function pact(){if(onlineUser)return onlineUser;return PF.l.filter(function(x){return x.id===PF.a})[0]||PF.l[0]}
function pload(){var r=null;try{r=JSON.parse(localStorage.getItem("sinyal-d-"+PF.a))}catch(e){}PD=norm(r)}
function psave(){if(onlineUser){account.save(PD);return}try{localStorage.setItem("sinyal-d-"+PF.a,JSON.stringify(PD));localStorage.setItem("sinyal-pf",JSON.stringify(PF))}catch(e){}}
pload();
try{var old=JSON.parse(localStorage.getItem("sinyal-belajar"));if(old&&old.length&&!PD.l.length&&PF.a==="guest"){PD.l=norm({l:old}).l;psave()}}catch(e){}

/* xp, streak, lencana */
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function dayDiff(a,b){return Math.round((new Date(b+"T00:00:00")-new Date(a+"T00:00:00"))/864e5)}
function lvl(x){return Math.floor(x/150)+1}
var TT2=["Kadet","Kadet","Navigator","Navigator","Astronom","Astronom","Komandan"];
function ttl(l){return TT2[Math.min(l,TT2.length)-1]}
function curStreak(){var s=PD.s;return s.d&&dayDiff(s.d,today())<=1?s.n:0}
function streak(){var t=today(),s=PD.s;if(s.d===t)return;s.n=(s.d&&dayDiff(s.d,t)===1)?s.n+1:1;s.d=t;s.m=Math.max(s.m,s.n);if(s.n>1)toast("Streak "+s.n+" hari berturut-turut!")}
var tq=[],tb=false;
function toast(m){if(SET&&SET.toast===0)return;tq.push(m);if(!tb)tnext()}
function tnext(){var m=tq.shift();if(!m){tb=false;return}tb=true;var d=document.createElement("div");d.className="toast";d.textContent=m;document.body.appendChild(d);setTimeout(function(){d.remove();tnext()},reduce?1600:2200)}
function xpchip(){var c=$("xpc");if(c)c.textContent="Lv "+lvl(PD.x)+" · "+PD.x+" XP"}
function badges(){dq();var ch=0;BDG.forEach(function(b){if(PD.b.indexOf(b[0])<0&&b[3]()){PD.b.push(b[0]);ch=1;toast("Lencana baru: "+b[1])}});if(ch)psave()}
function xp(n,why){if(n<=0)return;var l0=lvl(PD.x);streak();PD.x+=n;var l1=lvl(PD.x);toast("+"+n+" XP"+(why?" · "+why:""));if(l1>l0)toast("Naik level! Level "+l1+": "+ttl(l1));badges();psave();xpchip()}
/* learn */
var L=[
{t:"Matahari, bintang kita",st:"Matahari",h1:"Matahari,",h2:"Bintang Kita",lvl:"Mudah",dur:"5–7 Menit Baca",
 lead:"Matahari adalah bintang yang menjadi pusat tata surya. Dengan massanya yang luar biasa besar, ia menjaga kehidupan di Bumi.",
 img:"assets/sun.jpg",
 yt:"2HoTK_Gqi2Q",stat:["99,8%","dari total massa tata surya"],
 specs:[["Diameter","± 109× Bumi"],["Suhu Permukaan","5.500 °C"],["Usia","4,6 Miliar Tahun"]],
 fact:"Cahaya dari Matahari membutuhkan waktu sekitar 8 menit 20 detik untuk sampai ke Bumi!",
 know:"Matahari memiliki suhu permukaan sekitar 5.500 °C dan suhu inti hingga 15 juta °C!",
 callout:"Matahari adalah bintang tipe G2V (katai kuning), yang juga dikenal sebagai penggerak utama iklim Bumi.",
 secs:[
  {k:"Pengantar",h:"Mengenal Matahari",p:["Matahari adalah bintang yang menjadi pusat tata surya kita. Dengan massanya yang mencapai sekitar 99,8% dari seluruh massa tata surya, Matahari memiliki peran yang sangat penting bagi kehidupan di Bumi. Tanpa Matahari, tidak akan ada cahaya, panas, dan energi yang menopang kehidupan di planet kita.","Meskipun tampak jauh lebih besar dan lebih terang daripada bintang lain di langit malam, Matahari sebenarnya adalah bintang berukuran sedang. Ia terlihat sangat terang semata-mata karena jaraknya yang relatif dekat dengan Bumi, yaitu sekitar 149,6 juta kilometer."]},
  {k:"Sumber Energi",h:"Bagaimana Matahari Bersinar?",p:["Di bagian intinya yang sangat padat dan bersuhu sekitar 15 juta °C, terjadi reaksi fusi nuklir. Setiap detik, ratusan juta ton atom hidrogen bergabung membentuk helium sambil melepaskan energi dalam jumlah raksasa.","Energi ini merambat perlahan dari inti menuju permukaan melalui zona radiasi dan zona konveksi, lalu dipancarkan ke seluruh tata surya sebagai cahaya tampak, panas inframerah, dan sinar ultraviolet."]},
  {k:"Peran Matahari",h:"Mengapa Matahari Penting?",p:["Matahari berperan sebagai sumber energi utama bagi seluruh makhluk hidup di Bumi. Cahaya dan panasnya memungkinkan tumbuhan melakukan fotosintesis, menjaga suhu planet tetap stabil agar air tetap cair, serta menggerakkan siklus cuaca, angin, dan arus laut.","Selain memberi energi, tarikan gravitasi Matahari menjaga kedelapan planet—termasuk Bumi—tetap bergerak stabil pada orbitnya masing-masing tanpa terlempar ke ruang antarbintang."]}
 ],
 b:["Matahari adalah bintang berukuran sedang yang terletak di pusat tata surya. Massanya sekitar 99,8% dari seluruh massa tata surya, sehingga gravitasinya menahan semua planet pada orbitnya.","Di intinya, hidrogen menyatu menjadi helium lewat fusi nuklir dan melepaskan energi yang kita rasakan sebagai cahaya dan panas. Suhu permukaannya mencapai sekitar 5.500 °C, dan di intinya bisa mencapai 15 juta °C!"],
 k:["Diameter Matahari sekitar 109 kali Bumi.","Umurnya sekitar 4,6 miliar tahun, kira-kira setengah dari masa hidupnya.","Cahayanya butuh sekitar 8 menit 20 detik untuk sampai ke Bumi."],
 q:{q:"Apa sumber energi Matahari?",o:["Pembakaran batu bara","Fusi hidrogen menjadi helium","Reaksi kimia di permukaan","Panas sisa pembentukan saja"],a:1}},
{t:"Planet dalam dan luar",st:"Planet",h1:"Planet Dalam",h2:"&amp; Planet Luar",lvl:"Mudah",dur:"5–6 Menit Baca",
 lead:"Delapan planet tata surya terbagi menjadi dua kelompok besar: empat planet berbatu di dalam dan empat raksasa di luar.",
 img:"https://commons.wikimedia.org/wiki/Special:FilePath/Solar_System_true_color_(title_and_caption).jpg?width=1000",
 yt:"libKVRa01L8",stat:["8 Planet","4 berbatu &amp; 4 raksasa"],
 specs:[["Planet Dalam","4 Berbatu"],["Planet Luar","2 Gas · 2 Es"],["Terbesar","Jupiter (11,2× Bumi)"]],
 fact:"Keempat planet luar memiliki cincin, tetapi hanya cincin Saturnus yang tampak jelas dari Bumi!",
 know:"Diameter Jupiter mencapai ± 142.984 km—cukup besar untuk memuat semua planet lain di dalamnya!",
 callout:"Perbedaan komposisi planet terjadi karena suhu di dekat Matahari muda terlalu panas bagi es dan gas ringan untuk mengembun.",
 secs:[
  {k:"Pengantar",h:"Dua Keluarga Planet",p:["Tata surya kita memiliki delapan planet yang mengitari Matahari. Berdasarkan letak dan bahan penyusunnya, para astronom membaginya menjadi dua kelompok besar: planet dalam (terestrial) dan planet luar (raksasa).","Pembagian ini bukan kebetulan, melainkan hasil langsung dari sejarah pembentukan tata surya sekitar 4,6 miliar tahun lalu saat cakram gas dan debu mendingin."]},
  {k:"Planet Dalam",h:"Empat Dunia Berbatu",p:["Merkurius, Venus, Bumi, dan Mars adalah empat planet terdekat dengan Matahari. Ukurannya relatif kecil, tersusun dari batuan dan logam padat, serta memiliki permukaan keras yang bisa dipijak.","Karena berada di wilayah hangat dekat Matahari, unsur ringan seperti hidrogen dan es sulit bertahan, sehingga hanya material berbatu dan logam bertitik leleh tinggi yang membentuk planet-planet ini."]},
  {k:"Planet Luar",h:"Raksasa Gas dan Raksasa Es",p:["Di luar sabuk asteroid terdapat Jupiter dan Saturnus yang disebut raksasa gas karena didominasi oleh hidrogen dan helium dalam lapisan atmosfer super tebal.","Lebih jauh lagi ada Uranus dan Neptunus yang dijuluki raksasa es karena mengandung proporsi air, amonia, dan metana beku yang jauh lebih besar. Keempat planet luar sama-sama memiliki sistem cincin dan puluhan hingga ratusan bulan."]}
 ],
 b:["Empat planet terdekat dari Matahari (Merkurius, Venus, Bumi, Mars) disebut planet dalam. Semuanya kecil, berbatu, dan punya permukaan padat.","Empat planet berikutnya adalah planet luar. Jupiter dan Saturnus adalah raksasa gas yang kaya hidrogen dan helium, sedangkan Uranus dan Neptunus adalah raksasa es dengan lebih banyak air, amonia, dan metana."],
 k:["Planet berbatu: Merkurius, Venus, Bumi, Mars.","Raksasa gas: Jupiter dan Saturnus.","Raksasa es: Uranus dan Neptunus.","Keempat planet luar memiliki cincin, tetapi hanya cincin Saturnus yang mudah terlihat."],
 q:{q:"Planet mana yang termasuk raksasa es?",o:["Jupiter","Saturnus","Neptunus","Mars"],a:2}},
{t:"Gravitasi dan orbit",st:"Gravitasi",h1:"Gravitasi",h2:"&amp; Hukum Orbit",lvl:"Menengah",dur:"6–8 Menit Baca",
 lead:"Gaya tarik gravitasi menjaga setiap planet tetap meluncur di jalur elipsnya mengelilingi Matahari tanpa terlempar ke ruang hampa.",
 img:"https://commons.wikimedia.org/wiki/Special:FilePath/HST-SM4.jpeg?width=1000",
 yt:"gYe1Ufxj7ZQ",stat:["T² = a³","Hukum Kepler III"],
 specs:[["Bentuk Orbit","Elips"],["Kecepatan Bumi","29,8 km/detik"],["Orbit Mars","1,88 Tahun Bumi"]],
 fact:"Semakin dekat planet ke Matahari, semakin kuat tarikannya sehingga planet bergerak jauh lebih cepat!",
 know:"Merkurius melaju rata-rata 47,4 km/detik, sedangkan Neptunus hanya 5,4 km/detik!",
 callout:"Orbit stabil adalah keseimbangan sempurna antara gaya gravitasi yang menarik ke dalam dan gerak maju planet yang cenderung lurus.",
 secs:[
  {k:"Pengantar",h:"Mengapa Planet Tidak Jatuh ke Matahari?",p:["Setiap benda bermassa saling tarik-menarik melalui gaya gravitasi. Matahari yang sangat masif menarik seluruh planet ke arahnya. Namun planet tidak jatuh lurus ke Matahari karena mereka juga bergerak menyamping dengan kecepatan tinggi.","Gabungan antara tarikan gravitasi ke pusat dan kecepatan gerak menyamping ini membuat planet terus-menerus 'jatuh melengkung' mengitari Matahari dalam lintasan tertutup yang disebut orbit."]},
  {k:"Hukum Kepler",h:"Bentuk Elips dan Kecepatan Orbit",p:["Pada awal abad ke-17, Johannes Kepler merumuskan tiga hukum gerak planet. Hukum pertamanya menyatakan bahwa orbit planet berbentuk elips (lonjong sedikit), dengan Matahari berada di salah satu titik fokusnya—bukan lingkaran sempurna.","Hukum keduanya menjelaskan bahwa planet bergerak lebih cepat saat berada di titik terdekat dengan Matahari (perihelion) dan melambat saat berada di titik terjauh (aphelion)."]},
  {k:"Periode Orbit",h:"Hubungan Jarak dan Lama Setahun",p:["Hukum Kepler ketiga menghubungkan jarak rata-rata planet (a dalam AU) dengan lama satu kali mengorbit (T dalam tahun Bumi) lewat rumus sederhana T² = a³.","Artinya, makin jauh sebuah planet dari Matahari, makin panjang pula tahunnya. Merkurius hanya butuh 88 hari, Bumi 1 tahun, Mars 1,88 tahun, dan Neptunus membutuhkan 164,8 tahun Bumi!"]}
 ],
 b:["Planet bergerak mengelilingi Matahari karena gravitasi. Orbit mereka berbentuk elips yang hampir bulat, bukan lingkaran sempurna. Semakin dekat ke Matahari, semakin cepat sebuah planet bergerak.","Johannes Kepler menemukan bahwa kuadrat periode orbit sebanding dengan pangkat tiga jaraknya. Jika jarak a dalam AU dan periode T dalam tahun, maka T² = a³. Untuk Mars, a ≈ 1,52 AU sehingga T ≈ 1,88 tahun."],
 k:["Orbit planet berbentuk elips (Hukum Kepler I).","Planet bergerak lebih cepat saat mendekati Matahari.","Planet yang jauh butuh waktu jauh lebih lama untuk satu kali mengorbit."],
 x:'<a class="ghost" href="#orbit">Lihat di halaman Orbit</a>',
 q:{q:"Planet yang lebih jauh dari Matahari akan mengorbit...",o:["Lebih cepat","Dengan kecepatan yang sama","Lebih lambat","Tidak bergerak"],a:2}},
{t:"Satuan jarak: AU dan tahun cahaya",st:"Jarak Antariksa",h1:"Satuan Jarak",h2:"Kosmik",lvl:"Mudah",dur:"5–6 Menit Baca",
 lead:"Kilometer terlalu kecil untuk mengukur ruang antariksa—astronom memakai Satuan Astronomi (AU) dan Tahun Cahaya.",
 img:"https://commons.wikimedia.org/wiki/Special:FilePath/Voyager_spacecraft.jpg?width=1000",
 yt:"CWMh61yutjU",stat:["9,46 T km","1 tahun perjalanan cahaya"],
 specs:[["1 AU","149,6 Juta km"],["Bintang Terdekat","4,2 Thn Cahaya"],["Jarak Neptunus","± 30 AU"]],
 fact:"Tahun cahaya mengukur jarak, bukan waktu—cahaya dari Proxima Centauri butuh 4,2 tahun untuk tiba di Bumi!",
 know:"Voyager 1 yang melaju sejak 1977 baru berjarak sekitar 165 AU—masih belum mencapai 1 hari cahaya!",
 callout:"Meski namanya mengandung kata 'tahun', tahun cahaya sepenuhnya adalah satuan panjang/jarak.",
 secs:[
  {k:"Pengantar",h:"Mengapa Kilometer Tidak Cukup?",p:["Di Bumi, kita terbiasa mengukur jarak antarkota dalam ratusan atau ribuan kilometer. Namun di ruang angkasa, angka kilometer langsung membengkak menjadi ratusan juta hingga triliunan sehingga sulit dibaca dan dibandingkan.","Untuk menyederhanakan peta kosmos, para astronom menggunakan dua satuan khusus: Satuan Astronomi (AU) untuk skala tata surya, dan Tahun Cahaya untuk skala antarbintang hingga galaksi."]},
  {k:"Skala Tata Surya",h:"Satuan Astronomi (AU)",p:["Satu Satuan Astronomi (Astronomical Unit / AU) didefinisikan sebagai jarak rata-rata antara Bumi dan Matahari, yakni sekitar 149,6 juta kilometer.","Dengan satuan ini, jarak planet menjadi sangat mudah dibandingkan: Merkurius berada di 0,39 AU, Mars di 1,52 AU, Jupiter di 5,2 AU, dan Neptunus di sekitar 30 AU."]},
  {k:"Skala Antarbintang",h:"Memahami Tahun Cahaya",p:["Cahaya bergerak dengan kecepatan tertinggi di alam semesta, sekitar 300.000 kilometer per detik. Satu tahun cahaya adalah total jarak yang ditempuh cahaya dalam satu tahun penuh, yaitu sekitar 9,46 triliun kilometer.","Bintang terdekat setelah Matahari, Proxima Centauri, berjarak sekitar 4,2 tahun cahaya. Artinya, cahaya yang kita lihat dari bintang itu malam ini sebenarnya berangkat lebih dari empat tahun lalu."]}
 ],
 b:["Jarak di luar angkasa terlalu besar untuk kilometer. Di dalam tata surya dipakai satuan astronomi (AU), yaitu jarak rata-rata Bumi ke Matahari, sekitar 149,6 juta km.","Untuk jarak antarbintang dipakai tahun cahaya, yaitu jarak yang ditempuh cahaya dalam satu tahun, sekitar 9,46 triliun km. Bintang terdekat setelah Matahari, Proxima Centauri, berjarak sekitar 4,2 tahun cahaya."],
 k:["1 AU ≈ 149,6 juta km.","1 tahun cahaya ≈ 9,46 triliun km.","Neptunus berjarak sekitar 30 AU dari Matahari."],
 q:{q:"Satu tahun cahaya adalah satuan untuk mengukur...",o:["Waktu","Jarak","Kecepatan","Massa"],a:1}},
{t:"Asteroid, komet, planet kerdil",st:"Asteroid",h1:"Asteroid, Komet",h2:"&amp; Planet Kerdil",lvl:"Mudah",dur:"5–7 Menit Baca",
 lead:"Selain delapan planet, tata surya kita dihuni jutaan batuan sisa pembentukan planet, bola es berekor, dan dunia kerdil.",
 img:"https://commons.wikimedia.org/wiki/Special:FilePath/243_ida.jpg?width=1000",
 yt:"hUZZuquZFaM",stat:["2,2–3,2 AU","letak Sabuk Asteroid utama"],
 specs:[["Sabuk Asteroid","Mars – Jupiter"],["Sabuk Kuiper","Luar Neptunus"],["Planet Kerdil","Ceres &amp; Pluto"]],
 fact:"Ekor komet tidak selalu tertinggal di belakangnya—ekornya selalu terdorong menjauhi arah Matahari!",
 know:"Pada tahun 2006, IAU menetapkan definisi resmi planet sehingga Pluto masuk kategori Planet Kerdil!",
 callout:"Meski tampak padat di film fiksi ilmiah, jarak rata-rata antarasteroid di Sabuk Asteroid sebenarnya ratusan ribu kilometer.",
 secs:[
  {k:"Pengantar",h:"Sisa Pembentukan Tata Surya",p:["Ketika tata surya terbentuk 4,6 miliar tahun lalu, tidak semua debu, batu, dan es berhasil menyatu menjadi planet besar. Sisa-sisa bahan bangunan tersebut masih mengorbit Matahari hingga hari ini dalam bentuk asteroid, komet, dan planet kerdil.","Mempelajari benda-benda kecil ini ibarat membaca fosil sejarah awal tata surya kita."]},
  {k:"Asteroid & Komet",h:"Batuan Logam vs Bola Es Berekor",p:["Asteroid adalah benda berbatu dan logam yang sebagian besar berkumpul di Sabuk Asteroid antara orbit Mars dan Jupiter. Gravitasi Jupiter yang sangat kuat mencegah batuan di wilayah ini menyatu menjadi satu planet utuh.","Sebaliknya, komet berasal dari wilayah dingin di pinggiran tata surya. Saat mendekati Matahari, es di permukaannya menyublim menjadi gas dan debu, membentuk ekor bercahaya yang selalu terdorong menjauhi Matahari oleh angin surya."]},
  {k:"Planet Kerdil",h:"Mengapa Pluto Berubah Status?",p:["Menurut Persatuan Astronomi Internasional (IAU) tahun 2006, sebuah planet harus mengorbit Matahari, cukup masif untuk berbentuk bulat, dan telah 'membersihkan' jalur orbitnya dari benda lain.","Pluto (di Sabuk Kuiper) dan Ceres (di Sabuk Asteroid) memenuhi dua syarat pertama, tetapi berbagi orbit dengan banyak objek seukuran mereka, sehingga keduanya diklasifikasikan sebagai planet kerdil."]}
 ],
 b:["Di antara orbit Mars dan Jupiter terdapat sabuk asteroid, kumpulan sisa pembentukan tata surya berupa batuan dan logam. Objek terbesarnya, Ceres, tergolong planet kerdil.","Di luar Neptunus ada Sabuk Kuiper yang berisi benda-benda es, termasuk Pluto. Sejak 2006 Pluto digolongkan sebagai planet kerdil. Komet adalah bola es dan debu yang membentuk ekor saat mendekati Matahari."],
 k:["Sabuk asteroid: antara Mars dan Jupiter.","Sabuk Kuiper: di luar orbit Neptunus.","Ekor komet selalu menjauhi Matahari."],
 q:{q:"Di mana letak sabuk asteroid?",o:["Antara Bumi dan Mars","Antara Mars dan Jupiter","Di luar Neptunus","Antara Venus dan Bumi"],a:1}},
{t:"Bulan dan pasang surut",st:"Bulan",h1:"Bulan &amp;",h2:"Pasang Surut",lvl:"Mudah",dur:"5–7 Menit Baca",
 lead:"Satelit alami Bumi ini bukan sekadar penerang malam—gravitasinya menggerakkan lautan di seluruh planet kita.",
 img:"https://commons.wikimedia.org/wiki/Special:FilePath/FullMoon2010.jpg?width=1000",
 yt:"6AviDjR9mmo",stat:["29,5 Hari","siklus penuh fase Bulan"],
 specs:[["Jarak Rata-rata","384.400 km"],["Sinyal Cahaya","1,28 Detik"],["Penyebab Pasang","Gravitasi Bulan"]],
 fact:"Dari Bumi kita selalu melihat sisi Bulan yang sama karena periode rotasinya sama persis dengan periode orbitnya!",
 know:"Bulan perlahan menjauh dari Bumi sekitar 3,8 sentimeter setiap tahun akibat interaksi pasang surut!",
 callout:"Tanpa Bulan, kemiringan sumbu Bumi akan jauh lebih labil dan iklim planet kita bisa berubah drastis.",
 secs:[
  {k:"Pengantar",h:"Asal-Usul Satelit Alami Bumi",p:["Bulan adalah satu-satunya satelit alami Bumi dan merupakan objek langit terdekat dengan kita (rata-rata 384.400 km). Teori ilmiah paling kuat menyatakan bahwa Bulan lahir dari tumbukan raksasa antara Bumi muda dan protoplanet seukuran Mars sekitar 4,5 miliar tahun lalu.","Puing-puing panas hasil tabrakan itu melontar ke orbit Bumi dan akhirnya menggumpal membentuk Bulan."]},
  {k:"Fase Bulan",h:"Mengapa Bentuk Bulan Berubah-ubah?",p:["Bulan tidak memancarkan cahaya sendiri; ia hanya memantulkan cahaya Matahari. Saat Bulan mengelilingi Bumi selama ~29,5 hari, sudut pandang kita terhadap bagian Bulan yang tersinari terus berubah, menghasilkan fase Bulan baru, sabit, perbani, hingga purnama.","Menariknya, Bulan terkunci secara pasang surut (tidally locked), artinya waktu rotasinya sama dengan waktu revolusinya sehingga sisi yang menghadap Bumi selalu sama."]},
  {k:"Pasang Surut",h:"Tarikan Gravitasi pada Lautan",p:["Gravitasi Bulan menarik air laut di sisi Bumi yang menghadapnya sehingga terbentuk tonjolan pasang naik. Karena efek inersia dan perbedaan tarikan gravitasi, sisi Bumi yang berlawanan juga mengalami pasang naik pada saat yang sama.","Ketika Bumi berotasi, wilayah pesisir melewati kedua tonjolan ini sehingga terjadi dua kali pasang naik dan dua kali pasang surut hampir setiap hari."]}
 ],
 b:["Bulan adalah satelit alami Bumi. Teori yang paling diterima menyatakan Bulan terbentuk dari tumbukan raksasa antara Bumi muda dan sebuah benda seukuran Mars.","Gravitasi Bulan menarik lautan Bumi dan menyebabkan pasang surut. Bulan juga selalu menghadapkan sisi yang sama ke Bumi karena periode rotasinya sama dengan periode orbitnya. Satu siklus fase Bulan berlangsung sekitar 29,5 hari."],
 k:["Fase Bulan berulang tiap sekitar 29,5 hari.","Dari Bumi kita selalu melihat sisi Bulan yang sama.","Pasang surut terutama disebabkan gravitasi Bulan, lalu Matahari."],
 q:{q:"Apa penyebab utama pasang surut air laut?",o:["Angin laut","Gravitasi Bulan","Putaran Mars","Arus sungai"],a:1}}
],li=0,done=[],lreadMode=false,lessonFilter=0;
done=PD.l;
function lprog(){
  if($("pb"))$("pb").style.width=(done.length/L.length*100)+"%";
  if($("pn"))$("pn").textContent=done.length+" / "+L.length+" selesai";
}

var lessonCategories=["Semua","Tata Surya & Planet","Fisika & Satelit","Eksplorasi"];
var lessonGroups=[1,1,2,3,1,2];
function lessonHub(){
  var cards=L.map(function(l,i){
    if(lessonFilter && lessonGroups[i]!==lessonFilter)return "";
    var complete=done.includes(i);
    return `<button class="lesson-tile" data-lesson="${i}">
      ${i===1||i===3?'<span aria-hidden="true" class="lesson-art"><img src="'+esc(l.img)+'" alt="" loading="lazy"></span>':""}
      <span class="lesson-copy"><small>Bab 0${i+1} · ${lessonCategories[lessonGroups[i]]}</small>
      <strong>${esc(l.t)}</strong><span>${esc(l.lead)}</span>
      <span class="lesson-meta">${l.dur} · ${complete?"✓ Selesai":"+50 XP"} <b>→</b></span></span>
    </button>`;
  }).join("");
  $("ls").innerHTML=`
    <header class="library-heading"><div><small>Pustaka Astronomi</small>
      <h2 class="pt">Belajar Tata Surya</h2>
      <p class="ps">Jelajahi Matahari, planet, dan satelitnya. Pelajari cara gravitasi mengatur orbit dan cara mengukur jarak di ruang angkasa.</p></div>
      <div class="lesson-progress">Progres materi <span id="pn"></span><div class="bar"><i id="pb"></i></div></div>
    </header>
    <section class="lesson-feature">
      <img src="${L[0].img}" alt="Permukaan Matahari">
      <div><small>Materi Utama · Bab 01</small>
      <p>${L[0].dur} · ${done.includes(0)?"✓ Selesai":"+50 XP"}</p>
      <h3>Matahari: Mesin Fusi di Pusat Tata Surya</h3>
      <p>Di inti Matahari, fusi hidrogen menghasilkan energi yang menerangi dan menghangatkan Bumi.</p>
      <div class="solar-data"><span>Suhu inti <b>15 juta °C</b></span><span>Jarak ke Bumi <b>1,00 AU</b></span></div>
      <div class="lesson-actions"><button class="btn" id="lread" data-lesson="0">Baca materi →</button>
      <button class="ghost" id="lvidb" aria-expanded="false">▷ Tonton video</button></div>
      </div>
    </section>
    <div id="lesson-video"></div>
    <div class="lesson-filters" role="group" aria-label="Kategori materi">${lessonCategories.map(function(c,i){
      return `<button data-filter="${i}" aria-pressed="${i===lessonFilter}">${c} (${i?lessonGroups.filter(g=>g===i).length:L.length})</button>`;
    }).join("")}<button id="lnext">${done.length===L.length?"Mulai kuis":"Lanjut belajar"} →</button></div>
    <div class="lesson-grid">${cards}</div>`;
  lprog();
  bindLessonVideo(0);
}
function bindLessonVideo(i){
  $("lvidb").onclick=function(){
    var open=this.getAttribute("aria-expanded")==="false";
    this.setAttribute("aria-expanded",open);
    this.textContent=open?"× Tutup video":"▷ Tonton video";
    $("lesson-video").innerHTML=open?`<iframe title="Video ${esc(L[i].t)}" src="https://www.youtube-nocookie.com/embed/${L[i].yt}?rel=0" allowfullscreen></iframe>`:"";
  };
}
$("ls").addEventListener("click",function(e){
  var b=e.target.closest("button");
  if(!b)return;
  if(b.hasAttribute("data-filter")){
    lessonFilter=+b.dataset.filter;lessonHub();
    $("ls").querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  }else if(b.hasAttribute("data-lesson")||b.id==="lnext"){
    li=b.id==="lnext"?L.findIndex((_,i)=>!done.includes(i)):+b.dataset.lesson;
    if(li<0){li=0;location.hash="#kuis";return}
    lreadMode=true;lshow();scrollTo(0,0);
  }
});
function lbindQuiz(rootEl){
  [].forEach.call(rootEl.querySelectorAll(".opt"),function(b){b.onclick=function(){
    if(b.dataset.c==="1"){
      [].forEach.call(rootEl.querySelectorAll(".opt"),function(x){x.disabled=true});b.classList.add("ok");
      if(done.indexOf(li)<0){done.push(li);psave();xp(50,"Materi selesai")}
      $("read-state").textContent="✓ Selesai";$("eval-title").textContent="Bab selesai";
      $("lm").textContent=done.length===L.length?"Benar. Semua materi selesai, kerja bagus! Sekarang coba halaman Kuis.":"Benar. Materi ini ditandai selesai.";lprog();
    }else{b.disabled=true;b.classList.add("no");$("lm").textContent="Belum tepat, coba pilih jawaban lain."}
  }});
}
function readingProgress(){
  if(cp!=="belajar"||!lreadMode)return;
  var end=$("rds-chk").getBoundingClientRect().top+scrollY-innerHeight;
  $("reading-rate").textContent=Math.min(100,Math.round(100*scrollY/Math.max(1,end)))+"%";
}
addEventListener("scroll",readingProgress,{passive:true});
addEventListener("resize",readingProgress);
function lshow(){

  var l=L[li],q=shuf([0,1,2,3]),ok=done.indexOf(li)>-1;
  if(lreadMode){
    var tocList=l.secs.map(function(s,idx){return{id:"rds-"+idx,lab:s.k}}).concat([{id:"rds-pts",lab:"Poin Penting"},{id:"rds-chk",lab:"Cek Pemahaman"}]);
    $("ls").innerHTML=
      '<div class="rd-wrap">'+
        `<div class="reading-nav"><button class="ghost" id="rdback">← Kembali ke Belajar</button>
          <span>Progres baca <b id="reading-rate">0%</b></span></div>
        <div class="reading-intro">
          <small>Bab 0${li+1} · ${lessonCategories[lessonGroups[li]]} · ${l.dur}</small>
          <span id="read-state">${ok?"✓ Selesai":"Belum selesai · +50 XP"}</span>
          <h2>${li===0?"Matahari: Mesin Fusi di Pusat Tata Surya":esc(l.t)}</h2>
          <p>${esc(l.lead)}</p>
          <figure class="rd-fig"><img src="${l.img}" alt="${esc(l.t)}"><button class="rd-zoom" id="rdzoom">⤢ Lihat lebih besar</button></figure>
          <div class="reading-tools"><button class="ghost" id="lvidb" aria-expanded="false">▷ Tonton video</button>
          <details><summary>Daftar isi</summary><nav class="rd-toc" id="rdtoc">${tocList.map(t=>`<button data-t="${t.id}">${esc(t.lab)}</button>`).join("")}</nav></details></div>
          <div id="lesson-video"></div>
        </div>`+
        '<div class="rd-body">'+
          '<article class="rd-art">'+
            l.secs.map(function(s,idx){
              var first=idx===0;
              return'<section class="rd-sec" id="rds-'+idx+'">'+
                '<span class="rd-sec-k">'+("0"+(idx+1)).slice(-2)+' · '+esc(s.k)+'</span>'+
                '<h3>'+esc(s.h)+'</h3>'+
                (first
                  ?s.p.map(pg=>'<p>'+esc(pg)+'</p>').join("")+
                   '<div class="rd-callout"><i>✦</i><div><b>Fakta Ilmiah Utama</b><span>'+esc(l.callout)+'</span></div></div>'
                  :s.p.map(function(pg){return'<p>'+esc(pg)+'</p>'}).join(""))+
              '</section>';
            }).join("")+
            '<section class="rd-sec" id="rds-pts">'+
              '<span class="rd-sec-k">'+("0"+(l.secs.length+1)).slice(-2)+' · Ringkasan</span>'+
              '<h3>Poin Penting</h3><p>'+esc(l.know)+'</p>'+
              '<div class="rd-pts">'+l.k.map(function(pt){return'<div>'+esc(pt)+'</div>'}).join("")+'</div>'+
              (l.x?'<div style="margin-top:.4rem">'+l.x+'</div>':"")+
            '</section>'+
            '<section class="rd-sec chk" id="rds-chk" style="margin-top:0">'+
              '<span class="rd-sec-k">'+("0"+(l.secs.length+2)).slice(-2)+' · Evaluasi</span>'+
              '<h3 id="eval-title">'+(ok?'Latihan ulang':'Cek Pemahaman (+50 XP)')+'</h3>'+
              '<p class="qt">'+l.q.q+'</p>'+
              '<div class="opts">'+q.map(function(i){return'<button class="opt" data-c="'+(i===l.q.a?1:0)+'">'+l.q.o[i]+'</button>'}).join("")+'</div>'+
              '<p class="note" id="lm"></p>'+
              `<div class="nv">${li>0?'<button class="ghost" id="prev-chapter">← Bab sebelumnya</button>':""}
              <button class="ghost" id="rdback2">Pustaka</button>${li<L.length-1?'<button class="btn" id="ln">Bab berikutnya →</button>':'<a href="#kuis" class="btn">Mulai kuis →</a>'}</div>`+

            '</section>'+
          '</article>'+
        '</div>'+
      '</div>';
    bindLessonVideo(li);
    requestAnimationFrame(readingProgress);
    if($("prev-chapter"))$("prev-chapter").onclick=function(){li--;lshow();scrollTo(0,0)};
    $("ls").querySelector(".rd-fig img").onerror=function(){this.parentElement.hidden=true};
    $("rdback").onclick=$("rdback2").onclick=function(){lreadMode=false;lshow();scrollTo(0,0)};
    $("rdtoc").onclick=function(e){
      var b=e.target.closest("button");if(!b)return;
      [].forEach.call($("rdtoc").querySelectorAll("button"),function(x){x.classList.toggle("on",x===b)});
      b.closest("details").open=false;var trg=$(b.dataset.t);if(trg)trg.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
    };
    $("rdzoom").onclick=function(){
      var lb=document.createElement("dialog");lb.className="rd-lb";lb.setAttribute("aria-label","Gambar materi");lb.innerHTML='<img src="'+l.img+'" alt="'+esc(l.t)+'">';
      lb.onclick=function(){lb.close()};lb.onclose=function(){lb.remove()};document.body.appendChild(lb);lb.showModal();
    };
    lbindQuiz($("ls"));
    if($("ln"))$("ln").onclick=function(){li++;lshow();lprog();scrollTo(0,0)};
    return;
  }
  lessonHub();
}
lshow();

/* quiz: acak soal dan urutan jawaban setiap putaran */
var rnd=[],qi=0,sc=0,NQ=5;
var answers,roundProfile,roundComplete,roundLevel;
$("quiz-levels").innerHTML=quizLevels.map(({id,name,planet,description},i)=>`
  <label class="quiz-level">
    <input type="radio" name="difficulty" value="${id}" ${i===0?"checked":""}>
    <span class="quiz-orb">${planetIcon(P[planet])}</span>
    <strong>${name}</strong><span class="quiz-desc">${description}</span>
  </label>`).join("");
function quizSetup(){
  $("quiz-frame").hidden=true;
  $("quiz-setup").hidden=false;
  const resume=$("quiz-resume");
  resume.hidden=roundProfile!==PD || roundComplete;
  if(!resume.hidden)resume.textContent="Lanjutkan sesi "+roundLevel.name+" · "+(qi+1)+"/"+NQ;
  $("qz").replaceChildren();
  fitQuiz();
}
function showRound(){
  $("quiz-setup").hidden=true;
  $("quiz-frame").hidden=false;
  quiz();
  fitQuiz();
  const title=$("qz").querySelector("h3");
  title.tabIndex=-1;
  title.focus({preventScroll:true});
}
$("quiz-launch").onsubmit=function(e){
  e.preventDefault();
  const selected=quizLevels.find(level=>level.id===this.elements.difficulty.value);
  if(!selected || $("quiz-setup").hidden)return;
  newRound(selected);
  showRound();
};
$("quiz-resume").onclick=()=>{if(roundProfile===PD&&!roundComplete)showRound()};
$("quiz-change").onclick=()=>{
  quizSetup();
  $("quiz-levels").querySelector("input:checked").focus({preventScroll:true});
};
function newRound(level){
  roundLevel=level;
  // Draw a full cycle without replacement. Keep the last round out of
  // the next cycle's first draw, including across page reloads.
  PD.quizDeck??={};
  var deck=PD.quizDeck[level.id];
  if(!deck || deck.cursor+NQ>level.ids.length){
    const recent=new Set(deck?deck.order.slice(-NQ):[]);
    const order=shuf(level.ids);
    const first=order.filter(i=>!recent.has(i)).slice(0,NQ);
    deck=PD.quizDeck[level.id]={order:first.concat(order.filter(i=>!first.includes(i))),cursor:0};
  }
  rnd=deck.order.slice(deck.cursor,deck.cursor+NQ).map(id=>{
    const q=quizBank[id],ix=shuf([0,1,2,3]);
    return {q:q.q,o:ix.map(i=>q.o[i]),a:ix.indexOf(q.a),e:q.e};
  });
  deck.cursor+=NQ;
  qi=0;sc=0;answers=[];roundProfile=PD;roundComplete=false;
  psave();
}
var QFACTS=[
  "Cahaya Matahari membutuhkan sekitar 8 menit 20 detik untuk mencapai Bumi.",
  "Satu hari di Venus lebih panjang daripada satu tahunnya karena rotasinya sangat lambat.",
  "Cincin Saturnus membentang ratusan ribu kilometer, tetapi ketebalannya rata-rata hanya puluhan meter.",
  "Jupiter berotasi kurang dari 10 jam—tercepat di antara semua planet Tata Surya.",
  "Olympus Mons di Mars menjulang sekitar 2,5 kali tinggi Gunung Everest."
];
function quizSide(){
  var st=$("quiz-stats"),mp=$("quiz-map"),ft=$("quiz-fact");
  if(st){
    var acc=PD.q.t?Math.round(PD.q.c/PD.q.t*100):0;
    st.innerHTML=
      '<div class="quiz-stat"><small>XP Sesi Ini</small><b class="ac">+'+(sc*15+(roundComplete&&sc===NQ?30:0))+' XP</b></div>'+
      '<div class="quiz-stat"><small>Skor Terbaik</small><b>'+PD.q.b+'/'+NQ+'</b></div>'+
      '<div class="quiz-stat"><small>Sesi Selesai</small><b>'+PD.q.n+'</b></div>'+
      '<div class="quiz-stat"><small>Akurasi Total</small><b>'+acc+'%</b></div>';
  }
  if(mp){
    mp.innerHTML=rnd.map(function(r,i){
      var ans=answers[i],cls=i===qi?"is-cur":ans===undefined?"":ans===r.a?"is-ok":"is-no",dis=i>answers.length?"disabled":"";
      return'<button type="button" class="'+cls+'" data-qi="'+i+'" '+dis+'>0'+(i+1)+'</button>';
    }).join("");
    mp.querySelectorAll("button").forEach(function(b){
      b.onclick=function(){var idx=+b.dataset.qi;if(idx<=answers.length){qi=idx;quiz()}};
    });
  }
  if(ft)ft.textContent=QFACTS[(PD.quizDeck[roundLevel.id].cursor/NQ+qi)%QFACTS.length];
}
function fitQuiz(){
  if(cp!=="kuis")return;
  const quizPage=$("quiz-page"),frame=$("quiz-setup").hidden?$("quiz-frame"):$("quiz-setup");
  quizPage.style.paddingTop=Math.ceil($("pill").getBoundingClientRect().bottom+12)+"px";
  frame.style.zoom=1;
  // Shrink only if the content's minimum dimensions exceed the viewport.
  const style=getComputedStyle(quizPage);
  const height=quizPage.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom);
  const scale=Math.min(1,frame.clientWidth/frame.scrollWidth,Math.min(height,frame.clientHeight)/frame.scrollHeight);
  if(scale<1)frame.style.zoom=Math.max(.3,scale-.015);
}
addEventListener("resize",fitQuiz);
document.fonts.ready.then(fitQuiz);
function quiz(){
  var el=$("qz"),q=rnd[qi],picked=answers[qi],answered=picked!==undefined;
  $("quiz-score").textContent=sc+"/"+NQ;
  $("quiz-progress").style.width=answers.length/NQ*100+"%";
  quizSide();
  requestAnimationFrame(fitQuiz);
  if(!q){
    el.innerHTML=`<div class="quiz-result"><span class="eyebrow">Kuis Selesai</span><h3>Skor akhir · ${sc}/${NQ}</h3>
      <p>${sc===NQ?"Sempurna! Bonus 30 XP untuk semua jawaban benar.":sc>=3?"Bagus! Terus asah pemahamanmu tentang tata surya.":"Baca kembali materi lalu coba soal baru."}</p>
      <button class="btn" id="qr">Pilih tingkat lagi</button> <a href="#belajar" class="ghost">Kembali belajar</a></div>`;
    $("qr").onclick=$("quiz-change").onclick;return;
  }
  el.innerHTML=`<div class="quiz-meta"><span>Soal ${qi+1}/${NQ} · ${roundLevel.name}</span><span>+15 XP / jawaban benar</span></div>
    <h3 class="qq">${esc(q.q)}</h3>
    <div class="quiz-options">${q.o.map((o,i)=>`<button class="opt ${answered?(i===q.a?"ok":i===picked?"no":""):""}" data-i="${i}" ${answered?"disabled":""}><b>${"ABCD"[i]}</b>${esc(o)}</button>`).join("")}</div>
    <p role="status" id="qe">${answered?(picked===q.a?"Benar! ":"Belum tepat. Jawabannya "+esc(q.o[q.a])+". ")+esc(q.e):""}</p>
    <div class="quiz-nav"><button class="ghost" id="qprev" ${qi?"":"disabled"}>← Sebelumnya</button>
    <span>${rnd.map((r,i)=>`<i class="${i===qi?"current":i<answers.length?"past":""}"></i>`).join("")}</span>
    <button class="btn" id="qn" ${answered?"":"disabled"}>${qi===NQ-1?"Lihat skor":"Berikutnya"} →</button></div>`;
  el.querySelectorAll(".opt").forEach(b=>b.onclick=function(){
    if(answers[qi]!==undefined)return;
    answers[qi]=+b.dataset.i;
    if(answers[qi]===q.a){dq();PD.dq.correct++;sc++;xp(15)}
    quiz();$("qn").focus({preventScroll:true});
  });
  $("qprev").onclick=function(){qi--;quiz()};
  $("qn").onclick=function(){
    if(++qi===NQ&&!roundComplete){
      roundComplete=true;
      dq();PD.dq.rounds++;PD.q.n++;PD.q.c+=sc;PD.q.t+=NQ;PD.q.b=Math.max(PD.q.b,sc);psave();
      if(sc===NQ)xp(30,"Skor sempurna");else badges();
    }
    quiz();
  };
}

/* Shared desktop planet renderer. Script packs work even when index.html
   is opened directly from disk, where WebGL cannot sample file:// images. */
var planetModels=(function(){
  const names=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"];
  const tilts=[.001,.046,.409,.44,.055,-.466,1.706,.494];
  const haze=[0,.17,.32,.045,.055,.05,.105,.10];
  const cache=new Map();
  function load(index){
    return new Promise((resolve,reject)=>{
      const script=document.createElement("script");
      script.src="assets/maps/"+(quality()==="high"?"":quality()+"/")+names[index]+".js";
      script.onerror=()=>{script.remove();reject(new Error("Missing "+script.src))};
      script.onload=async()=>{
        script.remove();
        try{
          const loader=new THREE.TextureLoader();
          const entries=await Promise.all(Object.entries(script.maps).map(async ([key,url])=>{
            const texture=await loader.loadAsync(url);
            if(["surface","night","ring"].includes(key))texture.encoding=THREE.sRGBEncoding;
            if(key!=="ring")texture.wrapS=THREE.RepeatWrapping;
            texture.anisotropy=4;
            return [key,texture];
          }));
          resolve(Object.fromEntries(entries));
        }catch(err){reject(err)}
      };
      document.head.appendChild(script);
    });
  }
  function acquire(i){
    if(!cache.has(i))cache.set(i,{promise:load(i),users:0});
    const slot=cache.get(i);
    slot.users++;
    return slot.promise;
  }
  function release(i){
    const slot=cache.get(i);
    if(!slot||--slot.users)return;
    cache.delete(i);
    slot.promise.then(maps=>Object.values(maps).forEach(t=>t.dispose()),()=>{});
  }
  function light(scene){
    const sun=new THREE.DirectionalLight(0xfff9f1,1.18);
    sun.position.set(-5,2.5,5);
    scene.add(sun,new THREE.AmbientLight(0xc5d6ff,.14));
    return sun;
  }
  function surfaceMaterial(){
    const mat=new THREE.MeshPhongMaterial({specular:0x050505,shininess:20});
    mat.userData.rim={value:new THREE.Color()};
    mat.onBeforeCompile=shader=>{
      shader.uniforms.rim=mat.userData.rim;
      shader.fragmentShader="uniform vec3 rim;\n"+shader.fragmentShader.replace(
        "#include <envmap_fragment>",`
        float daylight=dot(normalize(vNormal),directionalLights[0].direction);
        float edge=1.0-max(0.0,dot(normalize(vNormal),normalize(vViewPosition)));
        outgoingLight+=rim*pow(edge,3.0)*smoothstep(-0.35,0.65,daylight);
        #include <envmap_fragment>`
      ).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        totalEmissiveRadiance*=1.0-smoothstep(-0.24,0.08,dot(normalize(vNormal),directionalLights[0].direction));`);
    };
    return mat;
  }
  function saturnRing(){
    const geo=new THREE.RingGeometry(1.16,2.28,224,1);
    const {position,uv}=geo.attributes;
    for(let j=0;j<position.count;j++){
      const r=Math.hypot(position.getX(j),position.getY(j));
      uv.setXY(j,(r-1.16)/1.12,.5);
    }
    const mat=new THREE.MeshPhongMaterial({transparent:true,side:THREE.DoubleSide,depthWrite:false,specular:0x000000});
    // Project the planet's shadow onto the rings in view space.
    mat.onBeforeCompile=shader=>{
      shader.vertexShader="varying vec3 ringPoint;\n"+shader.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        ringPoint=normalize(normalMatrix*position)*length(position);`);
      shader.fragmentShader="varying vec3 ringPoint;\n"+shader.fragmentShader.replace("#include <envmap_fragment>",`
        vec3 ray=directionalLights[0].direction;
        float along=dot(ringPoint,ray);
        float shadow=smoothstep(0.96,1.04,length(ringPoint-ray*min(along,0.0)));
        outgoingLight=diffuseColor.rgb*mix(0.085,0.78,shadow);
        #include <envmap_fragment>`);
    };
    const ring=new THREE.Mesh(geo,mat);
    ring.rotation.x=-Math.PI/2;
    return ring;
  }
  function create(scene,pitch,onReady){
    const piv=new THREE.Group(),grp=new THREE.Group(),spin=new THREE.Group();
    scene.add(piv);piv.add(grp);grp.add(spin);piv.rotation.x=pitch;
    const mat=surfaceMaterial(),mesh=new THREE.Mesh(new THREE.SphereGeometry(1,144,96),mat);
    const cl=new THREE.Mesh(new THREE.SphereGeometry(1.004,112,80),
      new THREE.MeshLambertMaterial({transparent:true,depthWrite:false,opacity:.88}));
    const rg=saturnRing();
    grp.add(rg);spin.add(mesh,cl);
    piv.visible=false;
    let current=-1;
    async function set(i){
      if(current===i)return;
      release(current);current=i;piv.visible=false;onReady(false);
      if(i<0)return;
      try{
        const task=acquire(i),maps=await task;
        if(current!==i||cache.get(i)?.promise!==task)return;
        mat.map=maps.surface;
        mat.normalMap=maps.normal||null;
        mat.normalScale.set(.5,.5);
        mat.specularMap=maps.spec||null;
        mat.specular.set(i===2?0x242424:0x000000);
        mat.shininess=32;
        mat.emissiveMap=maps.night||null;
        mat.emissive.set(i===2?0xffffff:0x000000);
        mat.emissiveIntensity=2.1;
        mat.userData.rim.value.copy(new THREE.Color(P[i].ac)).multiplyScalar(haze[i]);
        mat.needsUpdate=true;
        cl.visible=!!maps.cloud;cl.material.alphaMap=maps.cloud||null;cl.material.needsUpdate=true;
        rg.visible=!!maps.ring;rg.material.map=maps.ring||null;rg.material.needsUpdate=true;
        grp.rotation.z=tilts[i];
        mesh.rotation.y=cl.rotation.y=i===2?-1.85:i===4?-.92:0;
        piv.visible=true;onReady(true);
      }catch(err){
        if(current===i){release(i);current=-1;onReady(false,true);console.warn("Planet texture unavailable",err)}
      }
    }
    return {piv,grp,spin,cl,set,sc:1,tsc:1,tx:0};
  }
  return {create,light,acquire,release};
})();

var GL3=null;
function initGlobe(){
  if(!window.THREE)return;
  var cv=document.createElement("canvas"),ren;cv.id="gl";cv.setAttribute("aria-hidden","true");
  try{ren=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){return}
  var dpr=Math.min(devicePixelRatio||1,2),lw=0,lh=0;
  ren.setPixelRatio(dpr);ren.setClearColor(0x000000,0);ren.outputEncoding=THREE.sRGBEncoding;

  var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1.35,.1,50);cam.position.set(0,0,6.34);
  const sun=planetModels.light(sc);
  let explorer;
  var pitch=.2;
  var rig=planetModels.create(sc,pitch,(ready,failed)=>{
    $("pl").classList.toggle("d3",ready);
    cv.hidden=!ready;
    if(failed&&cp==="eksplorasi")showFlat("Tekstur tidak tersedia. Kamu bisa menjelajah dalam 2D atau mencoba lagi.");
    if(ready&&cp==="eksplorasi"&&wants3D(cp))$("focus-fallback").hidden=true;
  });
  var piv=rig.piv,spin=rig.spin,clouds=rig.cl;
  document.body.appendChild(cv);
  var drag=false,lx=0,ly=0,yaw=0,sv=.002,def=reduce?0:.002;
  $("mid").addEventListener("pointerdown",function(e){if(!e.isPrimary||!wants3D(cp)){drag=false;return}drag=true;lx=e.clientX;ly=e.clientY;try{e.currentTarget.setPointerCapture(e.pointerId)}catch(x){}});
  addEventListener("pointermove",function(e){if(!drag)return;var dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;yaw+=dx*.008;sv=dx*.008;pitch=Math.max(.05,Math.min(.9,pitch+dy*.004));piv.rotation.x=pitch});
  addEventListener("pointerup",function(){drag=false});addEventListener("pointercancel",function(){drag=false});
  function loop(){
    requestAnimationFrame(loop);
    if(!GL3||!rig.piv.visible||!wants3D(cp)||!["beranda","eksplorasi"].includes(cp))return;
    var w=innerWidth,h=innerHeight;
    if(w!==lw||h!==lh){lw=w;lh=h;ren.setSize(w,h,false)}
    if(explorer?.active){cv.style.opacity=1;explorer.render(w,h);return}
    const view=homeView(w,h);
    cam.aspect=w/h;cam.fov=view.fov;
    cam.position.set(view.x,view.y,6.34);cam.updateProjectionMatrix();
    cv.style.opacity=getComputedStyle($("pl")).opacity;
    if(!drag&&!reduce){yaw+=sv;sv+=(def-sv)*.03}
    spin.rotation.y=yaw;clouds.rotation.y+=reduce?0:.0005;
    ren.render(sc,cam);
  }
  function homeView(w,h){
    const rc=$("pl").getBoundingClientRect(),ppu=Math.max(rc.width/2,4);
    return {fov:2*Math.atan(h/(2*6.34*ppu))*57.29578,
      x:-(rc.left+rc.width/2-w/2)/ppu,y:(rc.top+rc.height/2-h/2)/ppu};
  }
  explorer=window.createPlanetFocus?.({
    planetIcon,
    homeView,acquire:planetModels.acquire,release:planetModels.release,
    rig,cam,ren,scene:sc,sun,planets:P,current:()=>cur,reduced:()=>reduce,
    choose(i){clearTimeout(timer);document.body.classList.remove("sw");cur=i;apply()},
    onClose(){yaw=spin.rotation.y;sv=def}
  });
  GL3={set:rig.set,explorer,ren};requestAnimationFrame(loop);
}

/* pengaturan aksesibilitas */
var SET={graphics:"auto",quality:"auto",density:1,sz:0,hc:0,lite:0,toast:1,stars:1,names:1,motion:reduce?1:0,spacing:0};
try{var s0=JSON.parse(localStorage.getItem("sinyal-set"));if(s0&&typeof s0==="object")Object.assign(SET,s0)}catch(e){}
function sapply(){
  root.style.fontSize=["100%","112.5%","125%"][SET.sz||0];
  document.body.classList.toggle("hc",!!SET.hc);document.body.classList.toggle("lite",!!SET.lite);
  try{localStorage.setItem("sinyal-set",JSON.stringify(SET))}
  catch(e){if($("pref-status"))$("pref-status").textContent="Hanya berlaku selama sesi ini"}
  document.body.classList.toggle("wide-text",!!SET.spacing);
  document.body.classList.toggle("calm",!!SET.motion);
  var changed=reduce!==!!SET.motion;reduce=!!SET.motion;
  cancelAnimationFrame(starFrame);size();draw();
  if(changed){paused=reduce;orbitPlayState()}
  if(cp==="setting"){
    $("stsz").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.sz===SET.sz));
    syncGraphicChoices();
    $("strst").dataset.ok="0";$("strst").textContent="Reset progres";
  }
}
addEventListener("keydown",function(e){if(e.key==="Escape")navClose()});
sapply();

/* misi komando */
var MS=[
{t:"Rapat awal kru",s:"Wahana Sinyal-1 menuju Mars membawa empat awak dari empat negara. Saat briefing, dua orang tampak bingung dengan istilah yang dipakai, tetapi tidak ada yang bertanya.",o:[
 {t:"Langsung bagi tugas tanpa diskusi supaya cepat.",d:[-10,0,-5],w:"Cepat tanpa memastikan semua paham justru memicu kesalahan."},
 {t:"Minta tiap awak menyampaikan pandangan, lalu ulangi instruksi dengan kata sederhana.",d:[15,-5,10],w:"Komunikasi lintas bahasa dan budaya butuh kejelasan serta ruang untuk bertanya."},
 {t:"Biarkan awak menyelesaikan kebingungannya sendiri.",d:[-5,-5,-10],w:"Pemimpin yang pasif membiarkan masalah kecil membesar."}]},
{t:"Kebocoran oksigen kecil",s:"Sensor mendeteksi kebocoran oksigen kecil di modul belakang. Cadangan masih cukup beberapa hari, tetapi awak bisa panik jika mengetahuinya.",o:[
 {t:"Rahasiakan dulu supaya awak tidak panik.",d:[-15,-10,-15],w:"Menyembunyikan informasi merusak kepercayaan dan memperbesar risiko."},
 {t:"Umumkan dengan tenang, lalu bagi tugas perbaikan sesuai keahlian tiap awak.",d:[10,-5,15],w:"Transparansi dan pendelegasian sesuai keahlian membuat tim bergerak bersama."},
 {t:"Perbaiki sendiri diam-diam tanpa melibatkan siapa pun.",d:[-5,-10,-5],w:"Memikul semuanya sendirian membuat pemimpin kelelahan dan tim tidak belajar."}]},
{t:"Dua awak berselisih",s:"Dua awak berselisih soal jadwal pemakaian laboratorium. Suasana mulai tegang dan memengaruhi awak lain.",o:[
 {t:"Putuskan sepihak siapa yang menang agar cepat selesai.",d:[-10,0,0],w:"Keputusan sepihak mungkin cepat, tetapi meninggalkan rasa tidak adil."},
 {t:"Dengarkan keduanya, lalu susun jadwal bergantian yang adil.",d:[15,-5,5],w:"Mendengarkan dan mencari solusi bersama menumbuhkan kepedulian dan kolaborasi."},
 {t:"Abaikan, nanti juga reda sendiri.",d:[-15,-5,-5],w:"Konflik yang dibiarkan biasanya membesar."}]},
{t:"Awak kelelahan",s:"Seorang awak tampak sangat lelah, padahal target kerja hari ini masih padat.",o:[
 {t:"Minta ia tetap lanjut karena target harus tercapai.",d:[-20,5,-15],w:"Mengabaikan kondisi orang demi target merusak keselamatan dan semangat."},
 {t:"Atur ulang beban kerja, minta awak lain membantu, dan beri ia waktu istirahat.",d:[10,-5,10],w:"Kepedulian dan berbagi beban menjaga tim tetap kuat dalam jangka panjang."},
 {t:"Hentikan seluruh pekerjaan tim sehari penuh.",d:[5,-15,0],w:"Peduli, tetapi tanpa perencanaan keputusan ini terlalu boros sumber daya."}]},
{t:"Peluang di luar rencana",s:"Teleskop menangkap fenomena menarik di luar rencana. Mengamatinya butuh waktu dan sedikit sumber daya tambahan.",o:[
 {t:"Abaikan, ikuti rencana awal saja.",d:[-5,5,0],w:"Aman, tetapi melewatkan kesempatan belajar yang bisa bermanfaat bagi banyak orang."},
 {t:"Ajak awak memutuskan bersama, ambil data singkat, lalu kirim ke ilmuwan di Bumi untuk dianalisis bersama.",d:[15,-5,5],w:"Partisipasi tim dan berbagi data memperluas dampak penemuan."},
 {t:"Ubah rute seluruh misi sendirian demi fenomena itu.",d:[-10,-10,-10],w:"Keputusan besar tanpa melibatkan tim dan tanpa perhitungan membahayakan misi."}]}
],mi=0,mv=[60,60,60],mlog=[],MN=["Moral awak","Sumber daya","Keselamatan"];
// Each reply follows its original option, even when the UI shuffles choices.
const crewBriefings=[
  {phase:"Lepas dari orbit Bumi",crew:"Nara · Pilot",call:"Komandan, dua awak belum mengonfirmasi tugasnya. Boleh kita ulangi instruksinya?",
   replies:["Dua orang menuju panel yang sama. Pos navigasi masih kosong.","Semua awak sudah mengulangi tugas masing-masing. Kita siap berangkat.","Kami baru tahu ada dua versi instruksi saat pemeriksaan terakhir."]},
  {phase:"Pemeriksaan sistem",crew:"Raka · Teknisi",call:"Tekanan di modul belakang terus turun. Saya menunggu perintah untuk memeriksa sambungan.",
   replies:["Kru melihat alarm tanpa penjelasan. Sekarang mereka meragukan laporan kita.","Sambungan yang bocor sudah ditemukan. Tim kedua sedang memeriksa tekanan.","Kebocoran tertangani, tapi kami tak punya catatan perbaikan untuk giliran berikutnya."]},
  {phase:"Transit antarplanet",crew:"Mei · Peneliti",call:"Dua eksperimen perlu ruang yang sama. Kami belum sepakat siapa yang masuk dulu.",
   replies:["Satu tim sudah masuk. Tim lain membatalkan persiapan tanpa tahu alasannya.","Jadwal baru sudah dipasang. Kedua tim punya waktu untuk mengambil sampel.","Kedua tim masih menunggu. Alat menyala, tapi belum ada data yang masuk."]},
  {phase:"Pendekatan ke Mars",crew:"Leo · Dokter awak",call:"Satu awak melewatkan dua pemeriksaan rutin. Saya khawatir konsentrasinya menurun.",
   replies:["Target tercapai, tapi kami harus mengulang pemeriksaan karena ada angka yang tertukar.","Pengganti sudah mengambil alih. Rekan kita akhirnya bisa tidur.","Semua awak bisa pulih. Kita perlu memakai cadangan untuk mengejar jadwal."]},
  {phase:"Memasuki orbit Mars",crew:"Mei · Peneliti",call:"Sinyal itu akan segera menghilang dari jangkauan teleskop. Kita hanya punya satu kesempatan.",
   replies:["Lintasan tetap sesuai rencana. Sinyal sudah hilang dari pandangan.","Data singkat sudah terkirim ke Bumi. Tim navigasi mengonfirmasi jalur kita tetap aman.","Kita mendapat rekaman, tapi pilot harus memakai cadangan untuk mengoreksi arah."]}
];
const flightHistory=$("flight-history");
$("departure").innerHTML=planetIcon(P[2])+"Bumi";
$("destination").innerHTML=planetIcon(P[3])+"Mars";
$("trajectory").setAttribute("aria-valuemax",MS.length);
$("waypoints").innerHTML=MS.map((_,i)=>`<i style="left:${(i+1)*100/MS.length}%"></i>`).join("");
$("meters").innerHTML=MN.map(n=>`<div class="mt"><span>${n}</span><div class="bar"><i></i></div><b></b></div>`).join("");
function effectChips(delta){
  return delta.map((n,i)=>`<span class="change ${n>0?"gain":n<0?"loss":""}">${MN[i]} ${n>0?"+":""}${n}</span>`).join("");
}
function telemetry(){
  var finished=mi>=MS.length,steps=mlog.length;
  Array.from($("meters").children).forEach((row,i)=>{
    row.querySelector("i").style.width=mv[i]+"%";
    row.querySelector("b").textContent=mv[i];
    row.classList.toggle("critical",mv[i]<35);
  });
  var low=MN.filter((_,i)=>mv[i]<35);
  $("flight-status").textContent=low.length?"Perhatian · "+low.join(", ")+" di bawah 35":finished?"Simulasi selesai":"Semua indikator stabil";
  $("flight-status").classList.toggle("critical",!!low.length);
  $("phase-name").textContent=finished?"Tiba di orbit Mars":crewBriefings[mi].phase;
  $("step-label").textContent=steps+"/"+MS.length+" keputusan";
  $("trajectory").style.setProperty("--flight",steps/MS.length*100+"%");
  $("trajectory").setAttribute("aria-valuenow",steps);
  Array.from($("waypoints").children).forEach((dot,i)=>dot.classList.toggle("passed",i<steps));
  flightHistory.hidden=!steps;
  $("log-count").textContent=steps;
}
var commandProfile=PD;
function resetCommand(){
  commandProfile=PD;mi=0;mv=[60,60,60];mlog=[];
  $("flight-log").replaceChildren();flightHistory.open=false;mk();
}
$("restart-command").onclick=resetCommand;
function finishCommand(el){
  var avg=Math.round((mv[0]+mv[1]+mv[2])/3),sty=avg>=70?"Pemimpin kolaboratif":avg>=45?"Pemimpin yang berkembang":"Pemimpin yang perlu lebih banyak mendengar";
  PD.k.n++;PD.k.s=sty;PD.k.a=avg;psave();xp(60,"Misi Komando selesai");
  var tx="Aku jadi "+sty+" di Misi Komando NEXITA. Moral "+mv[0]+", sumber daya "+mv[1]+", keselamatan "+mv[2]+". Coba juga!";
  var weakest=mv.indexOf(Math.min(...mv));
  var advice=["Di penerbangan berikutnya, beri awak kesempatan menyampaikan keberatan sebelum membagi tugas.","Coba sisakan lebih banyak cadangan ketika menentukan prioritas kerja dan jadwal pengamatan.","Coba utamakan pemeriksaan risiko dan kondisi awak sebelum mengejar target."][weakest];
  el.innerHTML=`<div class="card debrief"><div class="command-meta"><span>Laporan akhir · Sinyal-1</span><b>+60 XP</b></div>
    <h3>${sty}</h3><p>Rata-rata akhir <strong>${avg}/100</strong>. Berikut perubahan sejak keberangkatan.</p>
    <div class="eff">${effectChips(mv.map(n=>n-60))}</div>
    <p>${advice}</p><div class="nv"><button class="btn" id="mr">Terbang lagi</button><button class="ghost" id="mc">Salin hasil</button></div><p class="note" id="mn"></p></div>`;
  flightHistory.open=true;
  $("mc").onclick=async function(){
    try{await navigator.clipboard.writeText(tx);$("mn").textContent="Hasil disalin."}
    catch(e){$("mn").textContent=tx}
  };
  $("mr").onclick=resetCommand;
}
function mk(){
  telemetry();
  var el=$("mk");
  if(mi>=MS.length)return finishCommand(el);
  var scene=MS[mi],brief=crewBriefings[mi],options=shuf(scene.o);
  el.innerHTML=`<div class="card decision">
    <div class="command-meta"><span>Keputusan 0${mi+1} / 0${MS.length}</span><b>Menunggu perintah</b></div>
    <h3 class="qq" tabindex="-1">${scene.t}</h3><p>${scene.s}</p>
    <div class="transmission"><span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
      <div><b>${brief.crew}</b><p id="crew-message">${brief.call}</p></div></div>
    <div class="opts">${options.map((o,i)=>`<button class="opt" data-i="${i}"><span>${"ABC"[i]}</span>${o.t}</button>`).join("")}</div>
    <div id="mf" hidden></div></div>`;
  el.querySelectorAll(".opt").forEach(b=>b.onclick=function(){
    if(mlog.length!==mi)return;
    var o=options[+b.dataset.i],before=mv.slice();
    mv=mv.map((v,i)=>Math.max(0,Math.min(100,v+o.d[i])));
    var delta=mv.map((v,i)=>v-before[i]);
    mlog.push({choice:o,delta});
    $("flight-log").insertAdjacentHTML("beforeend",`<li><strong>${scene.t}</strong><p>${o.t}</p><div class="eff">${effectChips(delta)}</div><p>${o.w}</p></li>`);
    telemetry();
    el.querySelector(".command-meta b").textContent="Perintah diterima";
    $("crew-message").textContent=brief.replies[scene.o.indexOf(o)];
    el.querySelectorAll(".opt").forEach(x=>{x.disabled=true;x.hidden=x!==b});
    b.classList.add("ok");b.querySelector("span").textContent="✓";
    $("mf").hidden=false;
    $("mf").innerHTML=`<strong>Dampak keputusan</strong><div class="eff">${effectChips(delta)}</div>
      <p>${o.w}</p><button class="btn" id="mx">${mi+1<MS.length?"Keputusan berikutnya →":"Lihat hasil →"}</button>`;
    $("mx").onclick=function(){
      this.disabled=true;mi++;mk();
      var title=el.querySelector("h3");title.tabIndex=-1;title.focus({preventScroll:true});
      if(title.getBoundingClientRect().top<100)$("trajectory").scrollIntoView({block:"center"});
    };
    $("mx").focus({preventScroll:true});
    if($("mx").getBoundingClientRect().bottom>innerHeight)$("mx").scrollIntoView({block:"nearest",behavior:reduce?"instant":"smooth"});
  });
}
mk();

/* halaman profil */
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return"&#"+c.charCodeAt(0)+";"})}
function av(){var a=pact(),b=$("av");if(b){b.textContent=a.id==="guest"?"?":a.n.charAt(0).toUpperCase();b.style.background=a.c;b.title="Profil dan progres: "+a.n}xpchip();badges();sgnUI()}
function pswitch(id){PF.a=id;pload();done=PD.l;psave();av();lprog();lshow();prof()}
var COLS=["#f6c98f","#6fb6ff","#8fe3e6","#f08a5d","#b8a4ff","#9be28f"],pcol=COLS[0],pmsg="",pdel=false;
function mergeIn(x){
  var n=norm(x);
  if(n.quizDeck){
    PD.quizDeck??={};
    for(const {id} of quizLevels){
      const incoming=n.quizDeck[id];
      if(incoming && (!PD.quizDeck[id] || n.q.n>PD.q.n))PD.quizDeck[id]=incoming;
    }
  }
  PD.journey=[...new Set(PD.journey.concat(n.journey))];n.l.forEach(function(i){if(PD.l.indexOf(i)<0)PD.l.push(i)});
  for(const field in PD.q)PD.q[field]=Math.max(PD.q[field],n.q[field]);
  PD.x=Math.max(PD.x,n.x);n.b.forEach(function(i){if(PD.b.indexOf(i)<0)PD.b.push(i)});var ms=Math.max(PD.s.m,n.s.m);if(n.s.d>PD.s.d)PD.s=n.s;PD.s.m=ms;
  if(n.k.n>PD.k.n)PD.k=n.k;
  if(n.dq.d===today()){
    dq();
    PD.dq.planets|=n.dq.planets;
    ["rounds","correct","done"].forEach(k=>PD.dq[k]=Math.max(PD.dq[k],n.dq[k]));
  }
  psave();
}
function archiveCount(){return PD.journey.filter(key=>/^archive-[0-8]$/.test(key)).length}
let profileTab="Ringkasan";
function awardIcon(id){
  const paths={
    b1:"M3 20 9 5l2 7 7 2Z M17 3v6m-3-3h6",
    b2:"M3 10l15-7 3 6-15 7z M12 13l-4 8m4-8 5 8",
    b3:"M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
    b4:"M5 7h14l-4-4m4 14H5l4 4 M19 7v5M5 17v-5",
    history:"M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14",
    b6:"M3 6l5 5 4-8 4 8 5-5-2 12H5z M6 21h12",
    b7:"M12 2C14 9 5 9 6 16a6 6 0 0 0 12 0Q19 9 12 2Z",
    b8:"M10 2Q22 9 19 17a8 8 0 0 1-15-4l3 2z M12 11q-6 10 0 10t0-10",
    b9:"M3 18l9-7 9 7M3 11l9-7 9 7",
    b12:"M14 2 4 14h7l-1 8 10-12h-7z",
  };
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`;
}
function awards(preview){
  const values={
    b1:[PD.l.length,1],b2:[PD.l.length,6],b3:[PD.q.b,5],b4:[PD.q.n,3],
    history:[archiveCount(),9],b6:[PD.k.n,1],b7:[PD.s.m,3],b8:[PD.s.m,7],
    b9:[lvl(PD.x),5],b12:[PD.x,1000]
  };
  const earned=BDG.filter(([id])=>PD.b.includes(id));
  const list=preview?[...earned.reverse(),...BDG.filter(([id])=>!PD.b.includes(id))].slice(0,3):BDG;
  return `<section class="pf-box pf-awards">
    <div class="pf-head"><h3>Penghargaan <small>${earned.length}/${BDG.length}</small></h3>
    ${preview?'<button class="pf-link" data-section="Penghargaan">Lihat semua →</button>':
    '<div class="mission-filters">'+["Semua","Diraih","Terkunci"].map((t,i)=>`<button data-badge="${i}" aria-pressed="${!i}">${t}</button>`).join("")+'</div>'}</div>
    <div class="pf-medals">${list.map(([id,title,desc])=>{
      const has=PD.b.includes(id),[n,total]=values[id],value=Math.min(total,Math.floor(n));
      return `<div data-earned="${has}"><i>${awardIcon(id)}</i><strong>${title}</strong><span>${desc}</span>
        <small>${has?"✓ Diraih":`Terkunci · ${value}/${total}`}</small></div>`;
    }).join("")}</div>
    ${preview?"":'<p id="badge-empty" role="status" hidden>Belum ada penghargaan di kategori ini.</p>'}
  </section>`;
}
function profileOverview(){
  const rows=[["Materi selesai",PD.l.length,L.length,"belajar"],["Skor kuis terbaik",PD.q.b,5,"kuis"],["Arsip sejarah",archiveCount(),9,"sejarah"],["Misi Komando",Math.min(PD.k.n,1),1,"komando"]];
  return `<div class="pf-grid">
    <section class="pf-box"><div class="pf-head"><h3>Progres belajar</h3><button class="pf-link" id="profile-continue">${PD.l.length===L.length?"Mulai kuis":"Lanjut belajar"} →</button></div>
    ${rows.map(([label,n,total,page])=>`<a class="pf-row" href="#${page}">${label}<span class="pf-track"><i style="width:${n/total*100}%"></i></span><b>${n} / ${total}</b></a>`).join("")}
    <p class="pf-detail">${PD.q.n} kali kuis · ${PD.k.n} misi Komando selesai${PD.k.s?" · "+esc(PD.k.s):""}</p></section>
    ${awards(true)}
  </div>`;
}
function prof(){
  const a=pact(),u=authUser(),level=lvl(PD.x),current=PD.x%150;
  const initial=Array.from(a.n.trim())[0]||"?";
  const stats=[["Total XP",PD.x.toLocaleString("id-ID")],["Streak aktif",curStreak()+" hari"],["Streak terbaik",PD.s.m+" hari"],["Penghargaan",BDG.filter(([id])=>PD.b.includes(id)).length+" / "+BDG.length]];
  $("pfv").innerHTML=`
    <section class="pf-hero">
    <div class="pf-identity"><div class="pf-avatar" aria-hidden="true">${esc(initial.toUpperCase())}${a.photo?`<img alt="" referrerpolicy="no-referrer" src="${esc(a.photo)}">`:""}</div>
        <div><span class="pf-eyebrow">${onlineUser?"Akun online":a.id==="guest"?"Mode tamu":"Profil lokal"}</span>
        <h2>${esc(a.n)}</h2>
        ${onlineUser?'<span id="sync-state" role="status">'+esc(syncText)+'</span>':'<span>Progres tersimpan di browser ini.</span>'}</div>
      </div>
      <div class="pf-rank"><div><strong>${ttl(level)} · Level ${level}</strong><span>${150-current} XP menuju level ${level+1}</span></div>
        <div class="pf-track" role="progressbar" aria-label="XP level ini" aria-valuenow="${current}" aria-valuemin="0" aria-valuemax="150"><i style="width:${current/1.5}%"></i></div>
      </div>
      <div class="pf-stats">${stats.map(([label,v])=>`<div><b>${v}</b><span>${label}</span></div>`).join("")}</div>
    </section>
    <div class="pf-head pf-nav"><div>${["Ringkasan","Penghargaan","Kelola akun"].map(t=>`<button data-section="${t}" aria-pressed="${t===profileTab}">${t}</button>`).join("")}</div>
      ${!u?'<button class="btn" data-act="masuk">Masuk atau daftar</button>':'<a class="pf-link" href="#setting">Pengaturan ↗</a>'}</div>
    ${onlineUser?`<div class="pf-alert" id="pf-conflict" ${account.conflict?"":"hidden"}>Ada perubahan di perangkat lain.<button class="ghost" data-act="reconcile">Gabungkan perubahan</button></div>`:""}
    ${guestCopy?`<div class="pf-alert">Progres tamu tersedia di perangkat ini (${guestCopy.x} XP).<button class="ghost" data-act="importGuest">Gabungkan ke akun</button></div>`:""}
    ${profileTab==="Ringkasan"?profileOverview():profileTab==="Penghargaan"?awards(false):accountSettings()}
    <p id="zm" role="status">${esc(pmsg)}</p>`;
  const photo=$("pfv").querySelector(".pf-avatar img");
  if(photo)photo.onerror=()=>photo.remove();
  pmsg="";
}
function accountSettings(){
  const a=pact();
  return '<div class="pfg">'+acctCard()+
   (onlineUser?'':'<div class="card"><div><h3>Profil di perangkat ini</h3>'+(a.id==="guest"?'<p class="note">Kamu masuk sebagai Tamu. Buat akun agar progres tersimpan atas namamu. Progres tamu akan dibawa.</p>':'')+
   '<div class="ph" style="margin-bottom:1rem">'+PF.l.map(function(x){return'<div class="gi"><div><b>'+esc(x.n)+'</b><span>'+(x.id===PF.a?"Sedang dipakai":x.id==="guest"?"Tanpa akun":"Akun lokal")+'</span></div>'+(x.id===PF.a?'':'<button class="sy" data-u="'+x.id+'">Pakai</button>')+'</div>'}).join("")+'</div>'+
   '<input id="zn" class="srch" maxlength="20" placeholder="Nama untuk akun baru" aria-label="Nama akun baru"><div class="cols" id="zc">'+COLS.map(function(c){return'<button class="sw2" data-c="'+c+'" aria-label="Warna '+c+'" aria-pressed="'+(c===pcol)+'" style="background:'+c+'"></button>'}).join("")+'</div>'+
   '<div class="nv" style="margin-top:0"><button class="btn" id="zb">Buat profil lokal</button>'+(a.id==="guest"?'':'<button class="ghost" id="zx">Keluar ke Tamu</button><button class="ghost" id="zd">'+(pdel?"Klik lagi untuk menghapus":"Hapus akun ini")+'</button>')+'</div></div></div>')+
   '</div>';
}
$("pfv").addEventListener("click",function(e){
  var t=e.target.closest("button");if(!t)return;
  if(t.dataset.section){
    profileTab=t.dataset.section;pdel=false;prof();
    const selected=$("pfv").querySelector('.pf-nav [aria-pressed=true]');
    selected.focus({preventScroll:true});
    if(selected.getBoundingClientRect().top<90)selected.scrollIntoView({block:"center"});
    return;
  }
  if(t.dataset.act){authAct(t.dataset.act);return}
  if(t.dataset.u){var pu=PF.l.filter(function(x){return x.id===t.dataset.u})[0],cu=authUser();if(pu&&pu.auth&&!(cu&&cu.id===pu.id)){authOpen("lokal",{email:(aload().users.filter(function(x){return x.id===pu.id})[0]||{}).email});return}pdel=false;pswitch(t.dataset.u);return}
  if(t.dataset.c){pcol=t.dataset.c;[].forEach.call($("zc").children,function(x){x.setAttribute("aria-pressed",x===t)});return}
  if(t.id==="zb"){
    var nm=$("zn").value.trim();if(!nm){$("zm").textContent="Isi nama dulu.";return}
    var was=PF.a==="guest",g=was?JSON.parse(JSON.stringify(PD)):null,id="u"+Date.now().toString(36);
    PF.l.push({id:id,n:nm,c:pcol});PF.a=id;pload();
    if(g)PD=g;
    done=PD.l;psave();av();lprog();lshow();pmsg="Akun dibuat"+(was?", progres tamu dibawa ke akun ini.":".");prof();return;
  }
  if(t.id==="zx"){pdel=false;if(pact().auth)authAct("out");else pswitch("guest");return}
  if(t.id==="zd"){
    if(pact().auth){authAct("hapus");return}
    if(!pdel){pdel=true;prof();return}
    var gone=PF.a;PF.l=PF.l.filter(function(x){return x.id!==gone});try{localStorage.removeItem("sinyal-d-"+gone)}catch(x){}
    pdel=false;pmsg="Akun dihapus.";pswitch("guest");return;
  }
  if(t.id==="profile-continue"){
    var next=L.findIndex((_,i)=>!PD.l.includes(i));
    if(next<0)location.hash="kuis";else openLesson(next);
    return;
  }
  if(t.dataset.badge!==undefined){
    var filter=+t.dataset.badge;
    $("pfv").querySelectorAll("[data-badge]").forEach(b=>b.setAttribute("aria-pressed",b===t));
    $("pfv").querySelectorAll("[data-earned]").forEach(card=>{
      card.hidden=!!filter && (card.dataset.earned==="true")!==(filter===1);
    });
    $("badge-empty").hidden=!!$("pfv").querySelector("[data-earned]:not([hidden])");
    return;
  }
});
av();

/* Progres harian lintas halaman */
function visitedToday(){
  return P.filter((p,i)=>PD.dq.planets&(1<<i)).length;
}
function dq(){
  var q=PD.dq,t=today();
  if(q.d!==t){PD.dq=q={d:t,rounds:0,correct:0,planets:0,done:0};psave()}
  if(!q.done&&q.rounds>=1&&q.correct>=5&&visitedToday()>=3){
    q.done=1;psave();xp(40,"Misi harian selesai");
  }
}
/* banding planet 3D */
var CMP3=null;
function initComparison3D(){
  var cv=$("cmpgl"),box=$("cmp3"),ren;
  if(!cv||!box||!window.THREE){if(box)box.classList.add("no3d");return null}
  try{ren=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){box.classList.add("no3d");return null}
  var dpr=Math.min(devicePixelRatio||1,2),lw=0,lh=0;
  ren.setPixelRatio(dpr);ren.setClearColor(0x000000,0);ren.outputEncoding=THREE.sRGBEncoding;
  var sc=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,100);
  cam.position.z=10;
  planetModels.light(sc);
  function updateVisibility(){
    box.classList.toggle("no3d",!(A.piv.visible&&B.piv.visible));
  }
  var A=planetModels.create(sc,.2,updateVisibility),B=planetModels.create(sc,.2,updateVisibility);
  var curA=0,curB=4,mode="real",drag=false,lx=0,ly=0,yaw=0,sv=.0025,def=reduce?0:.0025,pitch=.2;
  box.addEventListener("pointerdown",function(e){drag=true;lx=e.clientX;ly=e.clientY;try{box.setPointerCapture(e.pointerId)}catch(x){}});
  addEventListener("pointermove",function(e){if(!drag)return;var dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;yaw+=dx*.009;sv=dx*.009;pitch=Math.max(.05,Math.min(.9,pitch+dy*.004));A.piv.rotation.x=B.piv.rotation.x=pitch});
  addEventListener("pointerup",function(){drag=false});addEventListener("pointercancel",function(){drag=false});
  function set(a,b,m){
    curA=a;curB=b;mode=m;
    A.set(a);B.set(b);
    const [ra,rb]=comparisonRadii(a,b,m);
    A.tsc=ra;B.tsc=rb;
    // Clamp immediately when a ringed planet replaces a larger sphere.
    if(P[a].ring)A.sc=Math.min(A.sc,ra);
    if(P[b].ring)B.sc=Math.min(B.sc,rb);
  }
  function ret(el,x,rPx,col){
    if(!el)return;
    el.style.left=x+"px";el.style.top=(lh/2)+"px";el.style.borderColor=col;
    el.classList.toggle("on",rPx>0&&rPx<16);
  }
  function loop(){
    requestAnimationFrame(loop);
    if(document.body.dataset.p!=="banding"||document.body.classList.contains("lite")||box.classList.contains("no3d"))return;
    const w=cv.clientWidth,h=cv.clientHeight;
    if(!w||!h)return;
    // Orthographic projection keeps both diameters on one scale.
    const lane=$("cmptags").firstElementChild?.offsetWidth;
    if(!lane)return;
    const ppu=Math.min(lane,h)*.46;
    if(w!==lw||h!==lh){
      lw=w;lh=h;ren.setSize(w,h,false);
      cam.right=w/(2*ppu);cam.left=-cam.right;
      cam.top=h/(2*ppu);cam.bottom=-cam.top;
      cam.updateProjectionMatrix();
      A.tx=A.piv.position.x=-(w-lane)/2/ppu;
      B.tx=B.piv.position.x=-A.tx;
    }
    A.sc+=(A.tsc-A.sc)*(reduce?1:.14);B.sc+=(B.tsc-B.sc)*(reduce?1:.14);
    A.piv.scale.setScalar(A.sc);B.piv.scale.setScalar(B.sc);
    if(!drag&&!reduce){yaw+=sv;sv+=(def-sv)*.03}
    A.spin.rotation.y=yaw;B.spin.rotation.y=yaw+.7;
    A.cl.rotation.y+=reduce?0:.0005;B.cl.rotation.y+=reduce?0:.0005;
    ren.render(sc,cam);
    ret($("cmpreta"),w/2+A.tx*ppu,A.sc*ppu,P[curA].ac);
    ret($("cmpretb"),w/2+B.tx*ppu,B.sc*ppu,P[curB].ac);
  }
  requestAnimationFrame(loop);
  return{set,ren,clear(){A.set(-1);B.set(-1)}};
}

var cmpScale="equal",cmpTab="ringkas";
function dn(i){return +P[i].d.replace(/[^0-9]/g,"")}
function comparisonRadii(a,b,scale){
  const max=Math.max(dn(a),dn(b));
  const radii=scale==="equal"?[1,1]:[dn(a)/max,dn(b)/max];
  const extent=Math.max(radii[0]*(P[a].ring?2.28:1),radii[1]*(P[b].ring?2.28:1));
  return radii.map(r=>r/Math.max(1,extent));
}
function fitComparison(){
  if(cp!=="banding")return;
  const page=document.querySelector(".cmp-pg"),panel=page.querySelector(".cmp-panel");
  const gap=innerHeight<700?10:Math.min(36,Math.max(22,innerHeight*.038));
  page.style.paddingTop=Math.ceil($("pill").getBoundingClientRect().bottom+gap)+"px";
  panel.style.zoom=1;
  const available=page.clientHeight-parseFloat(page.style.paddingTop)-parseFloat(getComputedStyle(page).paddingBottom);
  const stacked=matchMedia("(max-width: 760px) and (orientation: portrait)").matches;
  const room=available-page.querySelector(".cmp-bar").offsetHeight-(stacked?Math.min(innerWidth*.56,innerHeight*.245):0)-16;
  if(panel.offsetHeight>room)panel.style.zoom=Math.max(.35,(room-4)/panel.offsetHeight);
}
addEventListener("resize",fitComparison);
document.fonts.ready.then(fitComparison);
function cmpShow(){initComparison();cmpRender();fitComparison()}
function planetPicker(select){
  var wrapper=select.parentElement;
  var trigger=document.createElement("button"),list=document.createElement("div");
  trigger.type="button";
  trigger.className="planet-trigger";
  trigger.setAttribute("aria-haspopup","listbox");
  trigger.setAttribute("aria-expanded","false");
  list.id=select.id+"-list";
  list.className="planet-list";
  list.hidden=true;
  list.setAttribute("role","listbox");
  list.setAttribute("aria-label",select.getAttribute("aria-label"));
  trigger.setAttribute("aria-controls",list.id);
  list.innerHTML=P.map((p,i)=>`<div role="option" tabindex="-1" data-value="${i}">${planetIcon(p)}${esc(p.n)}</div>`).join("");
  wrapper.append(trigger,list);
  select.hidden=true;
  function close(focus){
    list.hidden=true;
    trigger.setAttribute("aria-expanded","false");
    if(focus)trigger.focus({preventScroll:true});
  }
  function open(){
    list.hidden=false;
    trigger.setAttribute("aria-expanded","true");
    list.children[select.selectedIndex].focus({preventScroll:true});
    list.children[select.selectedIndex].scrollIntoView({block:"nearest"});
  }
  function choose(index){
    select.selectedIndex=index;
    close(true);
    select.dispatchEvent(new Event("change",{bubbles:true}));
  }
  trigger.onclick=()=>list.hidden?open():close(false);
  trigger.onkeydown=function(e){
    if(["ArrowDown","ArrowUp"].includes(e.key)){e.preventDefault();open()}
  };
  list.onclick=function(e){
    var option=e.target.closest('[role="option"]');
    if(option)choose(+option.dataset.value);
  };
  list.onkeydown=function(e){
    var i=+e.target.dataset.value;
    if(e.key==="Tab"){close(true);return}
    e.preventDefault();
    if(e.key==="Escape")return close(true);
    if(e.key==="Enter"||e.key===" ")return choose(i);
    if(e.key==="ArrowDown")i=(i+1)%P.length;
    else if(e.key==="ArrowUp")i=(i+P.length-1)%P.length;
    else if(e.key==="Home")i=0;
    else if(e.key==="End")i=P.length-1;
    else if(e.key.length===1)i=P.findIndex(p=>p.n.toLowerCase().startsWith(e.key.toLowerCase()));
    if(i>=0)list.children[i].focus();
  };
  wrapper.addEventListener("focusout",e=>{if(!wrapper.contains(e.relatedTarget))close(false)});
  document.addEventListener("pointerdown",e=>{if(!wrapper.contains(e.target))close(false)});
  window.addEventListener("hashchange",()=>close(false));
  return function(){
    var name=P[select.selectedIndex].n;
    trigger.textContent=name;
    trigger.setAttribute("aria-label",select.getAttribute("aria-label")+", "+name);
    Array.from(list.children).forEach((item,i)=>item.setAttribute("aria-selected",i===select.selectedIndex));
  };
}
var syncPickers=[];
function initComparison(){
  var o=P.map(function(p,i){return'<option value="'+i+'">'+p.n+"</option>"}).join("");
  if(!$("ca").options.length){
    $("ca").innerHTML=o;$("cb").innerHTML=o;$("ca").value=0;$("cb").value=4;
    syncPickers=[$("ca"),$("cb")].map(planetPicker);
    $("ca").onchange=$("cb").onchange=cmpRender;
    $("cs").onclick=function(){var t=$("ca").value;$("ca").value=$("cb").value;$("cb").value=t;cmpRender()};
    $("cmpm").addEventListener("click",function(e){
      var b=e.target.closest("button");if(!b)return;
      cmpScale=b.dataset.m;
      [].forEach.call($("cmpm").children,function(x){x.setAttribute("aria-pressed",x===b)});
      cmpRender();
    });
    $("cmptabs").addEventListener("click",function(e){
      var b=e.target.closest("button");if(!b)return;
      cmpTab=b.dataset.ct;
      [].forEach.call($("cmptabs").children,function(x){x.setAttribute("aria-selected",x===b)});
      cmpCard();
    });
  }
}
function cmpCard(){
  $("cmp-summary").hidden=cmpTab!=="ringkas";
  $("cmpcard").hidden=cmpTab==="ringkas";
  if(cmpTab==="ringkas"){fitComparison();return}
  var a=+$("ca").value,b=+$("cb").value,A=P[a],B=P[b],da=dn(a),db=dn(b);
  function row(lbl,va,vb,na,nb){
    var mx=Math.max(na,nb,1e-6),wa=Math.max(4,Math.round(na/mx*100)),wb2=Math.max(4,Math.round(nb/mx*100));
    return'<div class="cmp-row"><div class="cmp-rh"><b>'+va+'</b><span>'+lbl+'</span><b>'+vb+'</b></div><div class="cmp-bars"><i class="bl" style="width:'+wa+'%;background:'+A.ac+'"></i><i class="br" style="width:'+wb2+'%;background:'+B.ac+'"></i></div></div>';
  }
  var h="";
  if(cmpTab==="fisik"){
    var volR=Math.pow(da/Math.min(da,db),3),volR2=Math.pow(db/Math.min(da,db),3);
    h='<div class="cmp-rows">'+
      row("Diameter",A.d,B.d,da,db)+
      row("Volume relatif",Math.round(volR).toLocaleString("id-ID")+"×",Math.round(volR2).toLocaleString("id-ID")+"×",volR,volR2)+
      row("Gravitasi",num(A.g,2)+" g",num(B.g,2)+" g",A.g,B.g)+
      '<div class="cmp-rh"><b>'+A.tp+'</b><span>Suhu</span><b>'+B.tp+'</b></div>' +
    '</div>';
  }else if(cmpTab==="orbit"){
    var ma=parseInt(A.mo,10)||0,mb=parseInt(B.mo,10)||0;
    h='<div class="cmp-rows">'+
      row("Jarak Matahari",A.km,B.km,A.au,B.au)+
      row("Lama setahun",A.yr,B.yr,PER[a],PER[b])+
      row("Kecepatan orbit",num(VEL[a],1)+" km/s",num(VEL[b],1)+" km/s",VEL[a],VEL[b])+
      row("Jumlah bulan",A.mo,B.mo,ma,mb)+
      row("Cahaya dari Matahari",dur(A.au*499),dur(B.au*499),A.au,B.au)+
    '</div>';
  }else{
    h='<div class="cmp-kg"><label>Beratmu di Bumi (kg)<input id="cmpkg" type="number" min="1" max="300" value="'+kg+'" inputmode="numeric"></label></div>'+
      '<div class="cmp-rows" id="cmpw"></div>';
  }
  $("cmpcard").innerHTML='<div>'+h+'</div>';
  requestAnimationFrame(fitComparison);
  if(cmpTab==="berat"){
    var upd=function(){
      var v=Math.max(1,Math.min(300,+$("cmpkg").value||1));kg=v;
      $("cmpw").innerHTML=
        row("Berat badanmu",num(v*A.g,1)+" kg",num(v*B.g,1)+" kg",A.g,B.g)+
        row("Tinggi lompat (50 cm)",Math.round(50/A.g)+" cm",Math.round(50/B.g)+" cm",1/A.g,1/B.g);
    };
    $("cmpkg").addEventListener("input",upd);upd();
  }
}
function cmpRender(){
  syncPickers.forEach(sync=>sync());
  var a=+$("ca").value,b=+$("cb").value,A=P[a],B=P[b],da=dn(a),db=dn(b),mx=Math.max(da,db);
  if(a!==b && [a,b].includes(2)){
    recordStep("earth");
    if([a,b].includes(5))recordStep("pair");
  }
  $("cda").innerHTML=planetIcon(A);
  $("cdb").innerHTML=planetIcon(B);
  $("cmptitle").innerHTML='<span style="color:var(--tx)">'+A.n+'</span><span class="cmp-vs">vs</span><span style="color:var(--ac)">'+B.n+'</span>';
  var big=da>=db?A:B,sm=da>=db?B:A,r=Math.max(da,db)/Math.min(da,db);
  $("cmplead").textContent=a===b?"Pilih dua planet berbeda untuk membandingkan ukuran, gravitasi, dan orbitnya.":"Diameter "+big.n+" sekitar "+num(r,1)+"× diameter "+sm.n+". Volumenya sekitar "+Math.round(Math.pow(r,3)).toLocaleString("id-ID")+"× volume "+sm.n+".";
  var gr=Math.max(A.g,B.g)/Math.min(A.g,B.g),yr=Math.max(PER[a],PER[b])/Math.min(PER[a],PER[b]),dkm=Math.abs(A.au-B.au)*149.6;
  $("cmpstats").innerHTML=
    "<div><dd>"+num(r,1)+"×</dd><dt>Rasio diameter</dt></div>"+
    "<div><dd>"+num(gr,2)+"×</dd><dt>Rasio gravitasi</dt></div>"+
    "<div><dd>"+(dkm>=1000?num(dkm/1000,2)+" mlr km":Math.round(dkm).toLocaleString("id-ID")+" jt km")+"</dd><dt>Selisih jarak</dt></div>"+
    "<div><dd>"+(yr>=100?Math.round(yr)+"×":num(yr,1)+"×")+"</dd><dt>Rasio lama tahun</dt></div>";
  $("cmptags").innerHTML='<div class="cmp-tag"><b style="color:var(--tx)">'+A.n+'</b><span>'+A.d+'</span></div><div class="cmp-tag"><b style="color:var(--ac)">'+B.n+'</b><span>'+B.d+'</span></div>';
  const sizes=comparisonRadii(a,b,cmpScale);
  $("cmpfb").innerHTML=[A,B].map((p,i)=>{
    const size=sizes[i]*(p.ring?1.5:1);
    return `<div class="cb2" style="--ratio:${size}">${planetIcon(p)}</div>`;
  }).join("");
  if(CMP3&&wants3D("banding"))CMP3.set(a,b,cmpScale);
  cmpCard();
}

/* papan peringkat */
var lbMode="lokal";
function lbRowsLocal(){return PF.l.map(function(a){var d=a.id===PF.a?PD:norm((function(){try{return JSON.parse(localStorage.getItem("sinyal-d-"+a.id))}catch(e){return null}})());return{n:a.n,x:d.x,me:a.id===PF.a}})}
function lbHtml(rows){
  rows.sort((a,b)=>b.x-a.x);
  return '<div class="ph">'+rows.slice(0,20).map(function(r,i){var v=r.x+" XP";return'<div class="gi'+(r.me?" me":"")+'"><div><b>'+(i+1)+". "+esc(r.n||"?")+(r.me?" (kamu)":"")+"</b></div><b>"+v+"</b></div>"}).join("")+"</div>";
}
async function lbOnline(){
  var el=$("lbv"),db=null,user=null;
  try{if(window.claude&&claude.use){db=await claude.use("db");user=await claude.use("user")}}catch(e){}
  if(!db||!user){el.innerHTML='<p class="note">Papan online tidak tersedia di sini. Fitur ini hanya aktif jika halaman dibuka lewat claude.ai oleh pengguna yang diizinkan pemilik halaman. Gunakan tab Perangkat ini.</p>';return}
  var uid=await user.id();
  el.innerHTML='<div class="nv" style="margin-top:0"><button class="btn" id="lbs">Kirim skor saya</button></div><p class="note" id="lbm" role="status"></p><div id="lbl"></div>';
  async function load(){
    try{var q=await db.collection("lb").orderBy("x","desc").limit(20).get();
      var rows=q.docs.map(function(d){var x=d.data()||{};return{n:String(x.n||"?").slice(0,20),x:+x.x||0,me:d.id===uid}});
      $("lbl").innerHTML=rows.length?lbHtml(rows):'<p class="note">Belum ada skor. Jadilah yang pertama.</p>';
    }catch(e){$("lbl").innerHTML='<p class="note">Gagal memuat papan online.</p>'}
  }
  $("lbs").onclick=async function(){
    var a=pact();
    try{await db.collection("lb").doc(uid).set({n:a.id==="guest"?"Tamu":a.n,x:PD.x,at:Date.now()});$("lbm").textContent="Skor terkirim.";load()}
    catch(e){$("lbm").textContent=e&&e.code==="not_granted"?"Kamu belum punya izin menulis di papan ini (butuh peran Contributor).":"Gagal mengirim skor."}
  };
  load();
}
function lbDraw(){if(lbMode==="lokal")$("lbv").innerHTML=lbHtml(lbRowsLocal());else lbOnline()}
$("lbt").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;lbMode=b.dataset.v;[].forEach.call($("lbt").children,function(x){x.setAttribute("aria-selected",x===b)});lbDraw()});

/* menu lainnya (sidebar kanan) */
function rsOpen(){
  $("rsb").hidden=false;$("rside").hidden=false;
  requestAnimationFrame(function(){$("rside").classList.add("open")});
  $("mb").setAttribute("aria-expanded","true");
  $("bg").setAttribute("aria-expanded","true");$("bg").setAttribute("aria-label","Tutup menu");
}
document.addEventListener("click",function(e){if(!e.target.closest("#rside,#mb,#bg"))navClose()});

/* layar selamat datang */
const reloading=performance.getEntriesByType("navigation")[0]?.type==="reload";
const authReturn=new URLSearchParams(location.search);
const fromGoogle=authReturn.has("code")||authReturn.has("error");
const replayIntro=reloading && history.state?.replayIntro===true;
if(replayIntro)history.replaceState({...history.state,replayIntro:false},"");
let showIntro=replayIntro || (!reloading && !location.hash && !fromGoogle);
try{
  // Older installations may already have a session but no welcome preference.
  // Only the Supabase client decides whether the session is actually valid.
  if(!replayIntro && (localStorage.getItem("nx-intro-seen") || pact().auth ||
      Object.keys(localStorage).some(key=>/^sb-[\w-]+-auth-token$/.test(key))))showIntro=false;
  if(showIntro || fromGoogle)localStorage.setItem("nx-intro-seen","1");
}catch{}
if(showIntro)$("ws").hidden=false;
else $("ws").remove();
var holdLd=!!$("ws"),wsc=$("wsc"),wcx=wsc?wsc.getContext("2d"):null,wW=0,wH=0,wwarp=0,wwt=0,wt=0,wrun=false,wskip=false,wdone=false,wfast=false;
if(holdLd)document.body.classList.add("nxi");
function tm(ms){return wfast?1:ms}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
function WA(el,kf,o){return el.animate(kf,Object.assign({fill:"both"},o)).finished}
function wdraw(){
  if(!wcx||!wW||!wH)return;
  var cs=getComputedStyle(root),ac=cs.getPropertyValue("--ac").trim()||"#f6c98f",ac2=cs.getPropertyValue("--ac2").trim()||"#e39a5b",tx=cs.getPropertyValue("--tx").trim()||"#f3efe8";
  var N=wW<700?32:46,step=wW<700?14:12,amp=wH*.24,t=wt;
  wcx.clearRect(0,0,wW,wH);
  wcx.lineWidth=.8;
  for(var i=0;i<N;i++){
    var u=(i/(N-1))*2-1,fade=1-Math.abs(u)*.68;
    wcx.strokeStyle=i%5===0?ac:i%3===0?ac2:tx;
    wcx.globalAlpha=(i%5===0?.15:i%3===0?.11:.09)*fade;
    wcx.beginPath();
    for(var x=-step;x<=wW+step;x+=step){
      var nx=x/wW;
      var spine=wH*(.51+.13*Math.sin(nx*4.1-.7+t*.34)+.075*Math.cos(nx*7.4+t*.21)-.06*(nx-.5));
      var pinch=.58+.42*Math.cos(nx*2.7+t*.24);
      var twist=1.85*Math.sin(nx*3.2+t*.27)+1.05*Math.cos(nx*5.9-t*.18);
      var y=spine+amp*(u*pinch+.42*Math.sin(u*2.4+twist)+.16*Math.cos(u*4.3-nx*4.4+t*.29));
      if(x<0)wcx.moveTo(x,y);else wcx.lineTo(x,y);
    }
    wcx.stroke();
  }
  wcx.globalAlpha=1;
}
function wsz(){var d=Math.min(devicePixelRatio||1,2);wW=wsc.clientWidth||innerWidth;wH=wsc.clientHeight||innerHeight;wsc.width=wW*d;wsc.height=wH*d;wcx.setTransform(d,0,0,d,0,0);if(wfast&&wrun)wdraw()}
function wloop(){
  if(!wrun)return;
  wwarp+=(wwt-wwarp)*.05;wt+=.0055+wwarp*.032;
  wdraw();
  if(!wfast)requestAnimationFrame(wloop);
}
function quickAccount(nm){if(onlineUser)return;
  var ex=PF.l.filter(function(x){return x.n.toLowerCase()===nm.toLowerCase()})[0];
  if(ex){pswitch(ex.id);return}
  var g=JSON.parse(JSON.stringify(PD)),id="u"+Date.now().toString(36);
  PF.l.push({id:id,n:nm,c:COLS[PF.l.length%COLS.length]});PF.a=id;pload();
  if(g.l.length||g.q.n||g.k.n||g.x)PD=g;
  done=PD.l;psave();av();lprog();lshow();
}
function wAuthUI(){var u=authUser();if(!$("wsg"))return;$("wsg").textContent=u?"Halo, "+u.name:"Masuk";$("wgreet").textContent=u?"Masuk sebagai "+u.email:"atau lanjut sebagai tamu"}
var wSmRaf=0;
function wInitScroll(){
  var wc=$("wc");if(!wc)return;
  if(!wfast){
    var targetY=wc.scrollTop,currY=wc.scrollTop,active=false;
    function tick(){
      currY+=(targetY-currY)*0.095;
      if(Math.abs(targetY-currY)<0.4){currY=targetY;wc.scrollTop=currY;active=false;if(window.ScrollTrigger)ScrollTrigger.update();return}
      wc.scrollTop=currY;
      if(window.ScrollTrigger)ScrollTrigger.update();
      wSmRaf=requestAnimationFrame(tick);
    }
    wc.addEventListener("wheel",function(e){
      if(wdone||e.ctrlKey)return;
      e.preventDefault();
      if(!active)currY=wc.scrollTop;
      var maxY=wc.scrollHeight-wc.clientHeight;
      targetY=Math.max(0,Math.min(maxY,(active?targetY:wc.scrollTop)+e.deltaY));
      if(!active){active=true;wSmRaf=requestAnimationFrame(tick)}
    },{passive:false});
  }
  if(!window.gsap||!window.ScrollTrigger)return;
  gsap.registerPlugin(ScrollTrigger);
  [].forEach.call(wc.querySelectorAll(".w-split"),function(el){
    var txt=el.textContent.trim();if(!txt)return;
    el.innerHTML=txt.split(/\s+/).map(function(w){return'<span class="w-word-wrap"><span class="w-word">'+esc(w)+'</span></span>'}).join(" ");
    var words=el.querySelectorAll(".w-word");
    if(wfast){gsap.set(words,{yPercent:0,opacity:1});return}
    gsap.fromTo(words,{yPercent:110,opacity:0,filter:"blur(6px)"},{
      yPercent:0,opacity:1,filter:"blur(0px)",duration:0.72,stagger:0.065,ease:"power3.out",
      scrollTrigger:{trigger:el,scroller:wc,start:"top 86%",once:true}
    });
  });
  [].forEach.call(wc.querySelectorAll(".w-fade"),function(el){
    if(wfast){gsap.set(el,{y:0,opacity:1});return}
    gsap.fromTo(el,{y:28,opacity:0},{
      y:0,opacity:1,duration:0.75,ease:"power3.out",
      scrollTrigger:{trigger:el,scroller:wc,start:"top 88%",once:true}
    });
  });
  var orb=$("wplanet-orb");
  if(orb&&!wfast){
    gsap.fromTo(orb,{scale:0.86,x:50,rotate:-4},{
      scale:1.03,x:-10,rotate:3,ease:"none",
      scrollTrigger:{trigger:orb,scroller:wc,start:"top 92%",end:"bottom 15%",scrub:1.1}
    });
  }
  ScrollTrigger.refresh();
}
function wreveal(){
  if(wdone)return;
  var wc=$("wc");wc.hidden=false;$("ws").classList.add("won");wAuthUI();wInitScroll();
  [].forEach.call(wc.querySelectorAll(".wl1,.wl2"),function(e,i){WA(e,[{transform:"translateY(105%)",opacity:0,filter:"blur(8px)"},{transform:"translateY(0)",opacity:1,filter:"blur(0px)"}],{duration:tm(950),delay:wfast?0:i*170,easing:"cubic-bezier(.2,.8,.2,1)"})});
  [].forEach.call(wc.querySelectorAll(".wi"),function(e,i){WA(e,[{opacity:0,transform:"translateY(22px)"},{opacity:1,transform:"none"}],{duration:tm(700),delay:wfast?0:350+i*140,easing:"cubic-bezier(.2,.8,.2,1)"})});
  setTimeout(function(){var f=$("wgo");if(f)f.focus()},wfast?0:1100);
}
function wfin(){
  if(wdone)return;wdone=true;wskip=true;
  if(wSmRaf)cancelAnimationFrame(wSmRaf);
  if(window.ScrollTrigger)ScrollTrigger.getAll().forEach(function(t){t.kill()});
  var ws=$("ws"),d=wfast?1:800;
  document.body.classList.remove("nxi");wwt=1;
  WA($("wsc"),[{transform:"scale(1)"},{transform:"scale(1.4)"}],{duration:d,easing:"cubic-bezier(.5,0,.2,1)"});
  ws.animate([{opacity:1},{opacity:0}],{duration:d,easing:"cubic-bezier(.5,0,.2,1)",fill:"forwards"}).finished.then(function(){
    wrun=false;ws.remove();removeEventListener("resize",wsz);
    document.body.style.overflow="";[].forEach.call(document.querySelectorAll("header,main,.pick,.hint"),function(e){e.inert=false});
  });
  holdLd=false;document.body.classList.remove("ld");wb=1;
  if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
}
async function wgo(){
  if(wdone)return;
  var cd=$("wcd");$("wgo").disabled=true;
  WA($("wc"),[{opacity:1},{opacity:0,transform:"scale(.96)"}],{duration:tm(350)});
  wwt=1;
  if(!wfast){for(var n=3;n>0;n--){if(wdone)return;cd.textContent=n;await WA(cd,[{opacity:0,transform:"scale(1.7)"},{opacity:1,transform:"scale(1)",offset:.35},{opacity:0,transform:"scale(.7)"}],{duration:520,easing:"ease-out"})}}
  wfin();
}
async function nxIntro(){
  var ws=$("ws");if(!ws)return;
  window.__nx=true;
  try{
    wfast=reduce||!!(SET&&SET.lite);
    document.body.style.overflow="hidden";
    [].forEach.call(document.querySelectorAll("header,main,.pick,.hint"),function(e){e.inert=true});
    wsz();addEventListener("resize",wsz);wrun=true;requestAnimationFrame(wloop);
    var wOrb=[
      {tag:"Planet 01 \u2022 0,39 SA",name:"Merkurius",desc:"Lintasan terdalam dan tercepat, menyelesaikan satu orbit hanya dalam 88 hari Bumi.",vel:"47,4 km/s",per:"88 hari"},
      {tag:"Planet 02 \u2022 0,72 SA",name:"Venus",desc:"Berputar searah jarum jam dengan atmosfer tebal dan lintasan nyaris berbentuk lingkaran.",vel:"35,0 km/s",per:"224,7 hari"},
      {tag:"Planet 03 \u2022 1,00 SA",name:"Bumi",desc:"Orbit stabil di zona layak huni dengan satu siklus penuh mengelilingi Matahari.",vel:"29,8 km/s",per:"365,2 hari"},
      {tag:"Planet 04 \u2022 1,52 SA",name:"Mars",desc:"Planet merah dengan tahun hampir dua kali lebih panjang daripada tahun di Bumi.",vel:"24,1 km/s",per:"687 hari"},
      {tag:"Planet 05 \u2022 5,20 SA",name:"Jupiter",desc:"Raksasa gas di luar sabuk asteroid yang membutuhkan hampir 12 tahun untuk satu orbit.",vel:"13,1 km/s",per:"11,9 tahun"}
    ];
    [].forEach.call(document.querySelectorAll(".wo-chip"),function(btn){
      btn.addEventListener("click",function(){
        var idx=+btn.dataset.wo,d=wOrb[idx];if(!d)return;
        [].forEach.call(document.querySelectorAll(".wo-chip"),function(c){c.classList.toggle("is-active",c===btn)});
        [].forEach.call(document.querySelectorAll(".worbit-radar .wring"),function(r){r.classList.toggle("is-active",+r.dataset.wo===idx)});
        if($("wo-tag"))$("wo-tag").textContent=d.tag;
        if($("wo-name"))$("wo-name").textContent=d.name;
        if($("wo-desc"))$("wo-desc").textContent=d.desc;
        if($("wo-vel"))$("wo-vel").textContent=d.vel;
        if($("wo-per"))$("wo-per").textContent=d.per;
      });
    });
    $("wgo").onclick=wgo;
    var wPol={
      privacy:{t:"Privacy Policy",b:"NEXITA menyimpan progres belajar, XP, dan preferensi tampilan secara lokal di browser Anda (localStorage). Email buletin yang dimasukkan hanya disimpan secara lokal untuk simulasi pendaftaran."},
      terms:{t:"Terms of Service",b:"NEXITA adalah platform edukasi tata surya gratis untuk pembelajaran mandiri. Seluruh simulasi orbit, data planet, dan kuis disediakan untuk keperluan edukasi."},
      cookies:{t:"Cookies",b:"NEXITA menggunakan penyimpanan lokal browser untuk menjaga sesi belajar, pengaturan aksesibilitas, dan progres misi Anda tetap tersimpan."}
    };
    [].forEach.call(document.querySelectorAll("[data-wpolicy]"),function(a){
      a.addEventListener("click",function(e){
        e.preventDefault();
        var item=wPol[a.dataset.wpolicy];if(!item)return;
        var msg=$("wfmsg");if(msg)msg.textContent=item.t+" — "+item.b;
      });
    });
    if($("wfform"))$("wfform").addEventListener("submit",function(e){
      e.preventDefault();
      var inp=$("wfemail"),msg=$("wfmsg"),v=(inp?inp.value:"").trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){if(msg)msg.textContent="Masukkan alamat email yang valid.";return}
      try{localStorage.setItem("nx-news-email",v)}catch(err){}
      if(msg)msg.textContent="Terima kasih! Email kamu terdaftar untuk buletin kosmos.";
      if(inp)inp.value="";
    });
    $("wc").addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.id==="wnm")wgo()});
    addEventListener("keydown",function(e){if(e.key==="Escape"&&!wdone&&$("am").hidden){wfin()}});
    var wl=$("wl"),lgo=$("wlg"),tx=$("wtx");
    lgo.innerHTML=document.querySelector(".brand svg").outerHTML;
    tx.innerHTML=Array.prototype.map.call("NEXITA",function(c){return'<span class="wch">'+c+"</span>"}).join("");
    try{await Promise.race([document.fonts.ready,sleep(1500)])}catch(e){}
    if(wdone)return;
    var svg=lgo.firstChild,pth=svg.querySelector(".nxp"),dots=svg.querySelectorAll(".nxd"),chs=tx.children;
    if(wfast){
      lgo.style.opacity=1;tx.style.maxWidth="none";tx.style.marginLeft=".4em";[].forEach.call(chs,function(c){c.style.opacity=1});
      var a0=wl.getBoundingClientRect(),b0=document.querySelector(".brand").getBoundingClientRect();
      wl.style.transform="translate("+(b0.left+b0.width/2-a0.left-a0.width/2)+"px,"+(b0.top+b0.height/2-a0.top-a0.height/2)+"px) scale("+(b0.width/a0.width)+")";
      wreveal();return;
    }
    var tw=tx.scrollWidth,gap=parseFloat(getComputedStyle(wl).fontSize)*.4,L=pth.getTotalLength?pth.getTotalLength():110;
    pth.style.strokeDasharray=L;
    WA(pth,[{strokeDashoffset:L},{strokeDashoffset:0}],{duration:1100,delay:500,easing:"ease-in-out"});
    [].forEach.call(dots,function(d,i){d.style.transformBox="fill-box";d.style.transformOrigin="center";WA(d,[{transform:"scale(0)"},{transform:"scale(1.7)",offset:.6},{transform:"scale(1)"}],{duration:520,delay:700+i*160})});
    await WA(lgo,[{transform:"scale(.12) rotate(-18deg)",opacity:0,filter:"blur(10px)"},{transform:"scale(1.18) rotate(4deg)",opacity:1,filter:"blur(0px)",offset:.72},{transform:"scale(1) rotate(0deg)",opacity:1,filter:"blur(0px)"}],{duration:1900,easing:"cubic-bezier(.22,.8,.2,1)"});
    if(wskip)return;
    await sleep(200);if(wskip)return;
    WA(tx,[{maxWidth:"0px",marginLeft:"0px"},{maxWidth:(tw+4)+"px",marginLeft:gap+"px"}],{duration:1000,easing:"cubic-bezier(.65,0,.2,1)"});
    [].forEach.call(chs,function(c,i){WA(c,[{opacity:0,transform:"translateY(55%) scale(.85)",filter:"blur(10px)"},{opacity:1,transform:"none",filter:"blur(0px)"}],{duration:800,delay:250+i*95,easing:"cubic-bezier(.2,.8,.2,1)"})});
    await sleep(250+5*95+800+350);if(wskip)return;
    var a=wl.getBoundingClientRect(),b=document.querySelector(".brand").getBoundingClientRect(),k=b.width/a.width,dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
    wwt=.35;
    await WA(wl,[{transform:"translate(0,0) scale(1)"},{transform:"translate("+dx+"px,"+dy+"px) scale("+k+")"}],{duration:1150,easing:"cubic-bezier(.65,0,.2,1)"});
    if(wskip)return;
    wreveal();
  }catch(e){wfin()}
}

/* transisi halaman */
let pageAnimations=[];
const motionQuery=matchMedia("(prefers-reduced-motion: reduce)");
function stopTransition(){
  for(const animation of pageAnimations)animation.cancel();
  pageAnimations=[];
}
function transitionPage(page,entering){
  const timing={duration:entering?220:130,easing:entering?"cubic-bezier(.2,.75,.25,1)":"ease-in",fill:"both"};
  const start=entering?{opacity:0,translate:"0 12px"}:getComputedStyle(page);
  const opacity=[start.opacity,entering?1:0];
  const translate=[start.translate,entering?"0 0":"0 -8px"];
  // Start an interrupted exit at the currently visible position.
  stopTransition();
  const main=page.animate({opacity,translate},timing);
  pageAnimations.push(main);
  // The home camera already follows the translated planet container.
  const canvas=$("gl");
  if(canvas&&(page.id==="stage"||page.id==="planet-focus")){
    pageAnimations.push(canvas.animate({opacity},timing));
  }
  return main;
}

/* navbar kapsul & sidebar kanan */
function navClose(){
  var rs=$("rside"),rb=$("rsb");
  if(rs)rs.classList.remove("open");
  if(rb)rb.hidden=true;
  if($("mb"))$("mb").setAttribute("aria-expanded","false");
  if($("bg")){$("bg").setAttribute("aria-expanded","false");$("bg").setAttribute("aria-label","Buka menu")}
}
var indInit=false;
function navInd(){
  var act=document.querySelector(".links a[aria-current=page]"),ind=$("ind");
  $("mb").classList.toggle("on",!!document.querySelector('#rside a[aria-current=page]:not(.rs-p)'));
  if(!act||!act.offsetWidth){ind.style.opacity=0;return}
  if(!indInit)ind.style.transition="none";
  ind.style.opacity=1;ind.style.width=act.offsetWidth+"px";ind.style.transform="translateX("+act.offsetLeft+"px)";
  if(!indInit){indInit=true;void ind.offsetWidth;ind.style.transition=""}
}
$("rside").innerHTML=
  '<div class="rs-hd"><b>Menu NEXITA</b><button class="rs-x" id="rsx" aria-label="Tutup menu">✕</button></div>'+
  '<div class="rs-sec rs-mob"><span class="rs-lbl">Utama</span>'+
    [].map.call(document.querySelectorAll(".links a[data-p]"),function(a){return'<a class="rs-p" href="'+a.getAttribute("href")+'" data-p="'+a.dataset.p+'">'+a.textContent+"</a>"}).join("")+
  '</div>'+
  '<div class="rs-sec"><span class="rs-lbl">Eksplorasi &amp; Latihan</span>'+
    '<a href="#misi" data-p="misi"><span>Misi</span><small>Target XP</small></a><a href="#sejarah" data-p="sejarah"><span>Sejarah</span><small>Arsip</small></a>'+
    '<a href="#kuis" data-p="kuis"><span>Kuis</span><small>Uji ilmu</small></a>'+
    '<a href="#komando" data-p="komando"><span>Komando</span><small>Simulasi</small></a>'+
    '<a href="#lab" data-p="lab"><span>Lab</span><small>Riset & eksperimen</small></a>'+
    '<a href="#tentang" data-p="tentang"><span>Tentang</span><small>Riset</small></a>'+
  '</div>'+
  '<div class="rs-sec"><span class="rs-lbl">Akun &amp; Sistem</span>'+
    '<a href="#profil" data-p="profil"><span>Akun &amp; Penghargaan</span><small>XP</small></a>'+
    '<a href="#setting" data-p="setting"><span>Pengaturan</span><small>Tema &amp; Data</small></a>'+
  '</div>'+
  '<div class="rs-ft"><div class="rs-sec"><button id="mps">Masuk / Akun</button></div></div>';
function rsToggle(e){e.stopPropagation();var o=!$("rside").classList.contains("open");navClose();if(o)rsOpen()}
$("mb").addEventListener("click",rsToggle);
$("bg").addEventListener("click",rsToggle);
$("rsx").addEventListener("click",navClose);
$("rsb").addEventListener("click",navClose);
$("rside").addEventListener("click",function(e){if(e.target.closest("a"))navClose()});
$("mps").onclick=function(e){e.stopPropagation();navClose();authOpen("masuk")};
addEventListener("scroll",function(){$("pill").classList.toggle("sc",scrollY>12)},{passive:true});
addEventListener("resize",function(){navInd()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(navInd);

/* halaman misi antariksa */
var MISI=[
  {yr:"1957",era:"awal",t:"Sputnik 1",ag:"Uni Soviet (OKB-1)",dt:"4 Oktober 1957",tg:"Orbit Bumi Rendah",short:"Satelit buatan pertama yang membuka era antariksa.",
   img:"https://commons.wikimedia.org/wiki/Special:FilePath/Sputnik_asm.jpg?width=900",
   ds:"Sputnik 1 adalah bola logam berdiameter 58 cm dengan massa 83,6 kg yang dilengkapi empat antena radio. Peluncurannya membuktikan manusia mampu menempatkan objek buatan ke orbit dan memancarkan sinyal radio dari luar angkasa.",
   fact:"Sputnik 1 mengelilingi Bumi setiap ~96 menit dan memancarkan bunyi 'bip' radio selama 21 hari sebelum baterainya habis.",
   cap:"Foto replika Sputnik 1 (NASA / Smithsonian National Air and Space Museum)",
   svg:'<svg viewBox="0 0 240 140" role="img" aria-label="Ilustrasi Sputnik 1"><circle class="w" cx="128" cy="70" r="26"/><path class="a" d="M104 62L18 26M104 68L10 62M104 74L10 80M104 80L18 114"/><circle class="f" cx="119" cy="61" r="3"/></svg>'},
  {yr:"1961",era:"awal",t:"Yuri Gagarin (Vostok 1)",ag:"Uni Soviet",dt:"12 April 1961",tg:"Orbit Bumi (~327 km)",short:"Manusia pertama yang mengorbit Bumi.",
   img:"https://commons.wikimedia.org/wiki/Special:FilePath/Yuri_Gagarin_(1961)_-_Restoration.jpg?width=900",
   ds:"Kosmonaut Yuri Gagarin mengorbit Bumi satu kali dalam wahana Vostok 1 selama 108 menit. Keberhasilan ini membuktikan bahwa tubuh manusia dapat bertahan saat peluncuran roket, kondisi tanpa bobot (mikrogravitasi), dan kembali menembus atmosfer.",
   fact:"Pada akhir penerbangan, Gagarin keluar dari kapsul dan mendarat dengan parasutnya sendiri.",
   cap:"Potret resmi Yuri Gagarin tahun 1961 (Wikimedia Commons)",
   svg:'<svg viewBox="0 0 240 140" role="img" aria-label="Ilustrasi helm kosmonaut"><path class="w" d="M68 122V72a52 52 0 0 1 104 0v50z"/><rect class="m" x="86" y="66" width="68" height="36" rx="15"/><text x="120" y="48" text-anchor="middle">СССР</text><rect class="w" x="60" y="118" width="120" height="11" rx="4"/></svg>'},
  {yr:"1969",era:"awal",t:"Apollo 11",ag:"NASA (AS)",dt:"20 Juli 1969 (mendarat)",tg:"Mare Tranquillitatis, Bulan",short:"Pendaratan manusia pertama di permukaan Bulan.",
   img:"https://commons.wikimedia.org/wiki/Special:FilePath/Aldrin_Apollo_11_original.jpg?width=900",
   ds:"Dengan modul pendarat Eagle, Neil Armstrong dan Buzz Aldrin menjejakkan kaki di Bulan sementara Michael Collins tetap mengorbit di modul komando Columbia. Misi ini menjadi puncak perlombaan antariksa abad ke-20.",
   fact:"Awak Apollo 11 membawa pulang 21,5 kg sampel batuan Bulan yang hingga kini masih diteliti untuk memahami asal-usul Bumi dan Bulan.",
   cap:"Foto asli Buzz Aldrin di permukaan Bulan oleh Neil Armstrong (NASA, AS11-40-5903)",
   svg:'<svg viewBox="0 0 240 140" role="img" aria-label="Ilustrasi Apollo 11"><circle class="w" cx="40" cy="30" r="12"/><path class="a" style="opacity:.5" d="M0 126H240"/><path class="w" d="M96 56h48l8 26H88z"/><rect class="w" x="92" y="82" width="56" height="16"/><path class="a" d="M94 98L70 124M146 98L170 124M120 98V124M60 124h20M160 124h20"/><path class="a" d="M208 126V84"/><path class="f" d="M208 84h22v14h-22z"/></svg>'},
  {yr:"1977",era:"jauh",t:"Voyager 1 dan 2",ag:"NASA / JPL",dt:"Agu & Sep 1977",tg:"Planet Luar & Antarbintang",short:"Penjelajah planet luar yang kini melintasi ruang antarbintang.",
   img:"https://commons.wikimedia.org/wiki/Special:FilePath/Voyager_spacecraft.jpg?width=900",
   ds:"Voyager 1 dan 2 memanfaatkan bantuan gravitasi untuk menjelajahi Jupiter dan Saturnus. Voyager 1 melintas dekat Titan, sementara Voyager 2 melanjutkan perjalanan ke Uranus dan Neptunus.",
   fact:"Masing-masing wahana membawa piringan emas (Golden Record) berisi rekaman suara alam, musik, dan salam dalam 55 bahasa—termasuk bahasa Indonesia.",
   cap:"Visual resmi wahana Voyager di Tata Surya luar (NASA / JPL)",
   svg:'<svg viewBox="0 0 240 140" role="img" aria-label="Ilustrasi Voyager"><circle class="w" cx="120" cy="52" r="40"/><circle class="f" cx="120" cy="52" r="4"/><path class="a" d="M120 52L92 26M120 52L148 26M120 52V94"/><rect class="m" x="100" y="94" width="40" height="22" rx="3"/><path class="a" d="M100 105H20M20 96v18M140 105H222"/><circle class="f" cx="222" cy="105" r="3"/></svg>'},
  {yr:"1990",era:"jauh",t:"Teleskop Hubble",ag:"NASA & ESA",dt:"24 April 1990",tg:"Orbit Bumi (~540 km)",short:"Teleskop optik luar angkasa yang merevolusi astronomi.",
   img:"https://commons.wikimedia.org/wiki/Special:FilePath/HST-SM4.jpeg?width=900",
   ds:"Berada di atas atmosfer Bumi yang kerap mengaburkan cahaya bintang, Hubble dengan cermin 2,4 meternya mampu memotret galaksi ribuan juta tahun cahaya jauhnya. Data Hubble membantu para astronom menghitung usia alam semesta (~13,8 miliar tahun).",
   fact:"Foto legendaris Hubble Deep Field memperlihatkan ribuan galaksi di sepetak langit gelap yang luasnya tak lebih besar dari sebutir pasir di ujung jari.",
   cap:"Foto Teleskop Luar Angkasa Hubble di orbit Bumi saat misi STS-125 (NASA)",
   svg:'<svg viewBox="0 0 240 140" role="img" aria-label="Ilustrasi Hubble"><rect class="m" x="102" y="10" width="24" height="38"/><rect class="m" x="102" y="92" width="24" height="38"/><path class="a" style="opacity:.5" d="M114 10v38M102 29h24M114 92v38M102 111h24"/><rect class="w" x="54" y="50" width="116" height="40" rx="7"/><rect class="m" x="170" y="55" width="24" height="30" rx="4"/><path class="a" d="M54 50L38 34"/></svg>'},
  {yr:"1998",era:"jauh",t:"Stasiun Luar Angkasa Internasional",ag:"5 Badan Antariksa",dt:"20 November 1998",tg:"Orbit Bumi (~400 km)",short:"Laboratorium orbit hasil kerja sama internasional.",
   img:"https://commons.wikimedia.org/wiki/Special:FilePath/STS-133_International_Space_Station_after_undocking_(closeup).jpg?width=900",
   ds:"Dimulai dari peluncuran modul Zarya, ISS dibangun bertahap di orbit oleh NASA, Roscosmos, ESA, JAXA, dan CSA. Stasiun ini menjadi rumah dan laboratorium riset mikrogravitasi tempat astronot tinggal berbulan-bulan.",
   fact:"ISS melaju ~28.000 km/jam mengelilingi Bumi setiap ~90 menit, sehingga astronot di dalamnya menyaksikan 16 kali matahari terbit setiap hari.",
   cap:"Foto Stasiun Luar Angkasa Internasional (ISS) dari wahana antariksa (NASA)",
   svg:'<svg viewBox="0 0 240 140" role="img" aria-label="Ilustrasi ISS"><path class="a" d="M24 70H216"/><rect class="m" x="20" y="20" width="32" height="42"/><rect class="m" x="20" y="78" width="32" height="42"/><rect class="m" x="188" y="20" width="32" height="42"/><rect class="m" x="188" y="78" width="32" height="42"/><rect class="w" x="94" y="58" width="52" height="24" rx="5"/><rect class="w" x="108" y="38" width="24" height="20" rx="3"/><rect class="w" x="108" y="82" width="24" height="20" rx="3"/></svg>'},
  {yr:"2012",era:"modern",t:"Rover Curiosity",ag:"NASA / JPL",dt:"6 Agustus 2012 (mendarat)",tg:"Kawah Gale, Mars",short:"Penjelajah seukuran mobil yang meneliti kelayakhunian Mars.",
   img:"https://commons.wikimedia.org/wiki/Special:FilePath/PIA19808-MarsCuriosityRover-AeolisMons-BuckskinRock-20150805.jpg?width=900",
   ds:"Diturunkan ke Mars dengan manuver derek langit (sky crane), Curiosity membawa laboratorium kimia lengkap di tubuhnya. Rover bertenaga nuklir ini menganalisis batuan dan tanah untuk mencari jejak lingkungan layak huni di masa lalu Mars.",
   fact:"Curiosity menemukan bukti bahwa Kawah Gale miliaran tahun lalu merupakan danau air tawar dengan senyawa kimia pendukung kehidupan mikroba.",
   cap:"Swafoto asli Rover Curiosity di permukaan Mars, Kawah Gale (NASA / JPL-Caltech)",
   svg:'<svg viewBox="0 0 240 140" role="img" aria-label="Ilustrasi Curiosity"><path class="a" style="opacity:.5" d="M0 120H240"/><rect class="w" x="78" y="50" width="86" height="28" rx="4"/><path class="a" d="M148 50V26"/><rect class="m" x="138" y="16" width="24" height="11" rx="2"/><path class="a" d="M78 64L48 82M72 92L120 80L168 92"/><circle class="m" cx="72" cy="104" r="13"/><circle class="m" cx="120" cy="104" r="13"/><circle class="m" cx="168" cy="104" r="13"/></svg>'},
  {yr:"2021",era:"modern",t:"Perseverance & James Webb",ag:"NASA, ESA & CSA",dt:"Feb & Des 2021",tg:"Mars & Titik Lagrange L2",short:"Pencarian tanda kehidupan Mars dan teleskop inframerah terdalam.",
   img:"https://commons.wikimedia.org/wiki/Special:FilePath/James_Webb_Space_Telescope_2009_top.jpg?width=900",
   ds:"Tahun 2021 ditandai dua lompatan besar: Perseverance mendarat di Kawah Jezero Mars bersama helikopter Ingenuity, sementara Teleskop James Webb (JWST) meluncur sejauh 1,5 juta km dengan 18 segmen cermin emas berdiameter 6,5 meter.",
   fact:"Ingenuity mencatat penerbangan bertenaga pertama di planet lain, sedangkan JWST mampu menembus debu kosmik untuk melihat galaksi paling awal.",
   cap:"Teleskop Luar Angkasa James Webb (NASA / ESA / CSA)",
   svg:'<svg viewBox="0 0 240 140" role="img" aria-label="Ilustrasi James Webb"><defs><path id="hx" d="M16 0L8 13.9L-8 13.9L-16 0L-8 -13.9L8 -13.9Z"/></defs><use href="#hx" class="w" x="120" y="52"/><use href="#hx" class="w" x="147.7" y="52"/><use href="#hx" class="w" x="92.3" y="52"/><use href="#hx" class="w" x="133.9" y="28"/><use href="#hx" class="w" x="106.1" y="28"/><use href="#hx" class="w" x="133.9" y="76"/><use href="#hx" class="w" x="106.1" y="76"/><path class="a" style="opacity:.6" d="M36 118L120 102L204 118L120 132Z"/></svg>'},
  {yr:"2022",era:"modern",t:"Artemis I",ag:"NASA (SLS & Orion)",dt:"16 November 2022",tg:"Orbit Mengelilingi Bulan",short:"Uji terbang kapsul Orion menuju kembalinya manusia ke Bulan.",
   img:"https://commons.wikimedia.org/wiki/Special:FilePath/Artemis_I_Liftoff.jpg?width=900",
   ds:"Roket raksasa Space Launch System (SLS) meluncurkan kapsul Orion tanpa awak dalam perjalanan 25,5 hari mengelilingi Bulan. Misi ini menguji sistem navigasi, komunikasi, dan ketahanan perisai panas saat kembali ke Bumi dengan kecepatan ~40.000 km/jam.",
   fact:"Orion mencapai jarak ~432.000 km dari Bumi—rekor terjauh yang pernah ditempuh oleh wahana antariksa rancangan untuk manusia.",
   cap:"Foto peluncuran roket SLS Artemis I dari Kennedy Space Center (NASA)",
   svg:'<svg viewBox="0 0 240 140" role="img" aria-label="Ilustrasi Artemis I"><rect class="w" x="91" y="52" width="14" height="58" rx="6"/><rect class="w" x="135" y="52" width="14" height="58" rx="6"/><path class="w" d="M120 14L131 40V110H109V40Z"/><path class="m" d="M120 4L128 22H112Z"/><path class="f" style="opacity:.85" d="M110 112Q120 138 130 112Z"/></svg>'}
];
var msEra="all";
var archiveIndex=0;
function recordStep(key){
  if(!PD.journey.includes(key)){PD.journey.push(key);psave()}
}
function trackPlanet(i){
  dq();
  PD.dq.planets|=1<<i;
  psave();dq();
  if(i===5)recordStep("saturn");
  if(i===3)recordStep("mars");
}
function openLesson(i){
  li=i;lreadMode=true;lshow();location.hash="belajar";
}
function archiveEntries(){
  return MISI.map((m,i)=>i).filter(i=>msEra==="all"||MISI[i].era===msEra);
}
function readingLink(i){
  return "#sejarah/"+historyReadings[MISI[i].yr].slug;
}
function markArchiveRead(i){
  recordStep("archive-"+i);
  badges();
}
function archivePicture(root,m){
  const img=root.querySelector(".chr-vis img");
  img.onerror=function(){
    img.hidden=true;
    img.nextElementSibling.hidden=false;
    img.parentElement.querySelector("figcaption").textContent="Ilustrasi · "+m.t;
  };
  if(img.complete&&!img.naturalWidth)img.onerror();
}
function showHistoryReading(index){
  archiveIndex=index;
  const m=MISI[index],story=historyReadings[m.yr],reader=$("history-reader");
  if(msEra!=="all"&&msEra!==m.era)msEra="all";
  const list=archiveEntries(),at=list.indexOf(index);
  const learned=PD.journey.includes("archive-"+index);
  document.title=m.t+" · Sejarah | NEXITA";
  function adjacent(i,label){
    return i==null?"":`<a href="${readingLink(i)}"><small>${label}</small>${MISI[i].yr} · ${esc(MISI[i].t)}</a>`;
  }
  reader.innerHTML=`
    <div class="history-tools">
      <a class="ghost" href="#sejarah">← Kembali ke Sejarah</a>
      <span id="history-state" role="status">${learned?"✓ Dipelajari":"Belum dipelajari"}</span>
    </div>
    <header>
      <span class="eyebrow">Sejarah antariksa · ${m.yr}</span>
      <h2 id="history-title" tabindex="-1">${esc(story.title)}</h2>
      <p>${esc(story.lead)}</p>
    </header>
    <figure class="chr-vis"><img src="${m.img}" alt="${esc(m.cap)}"><div hidden>${m.svg}</div><figcaption>${esc(m.cap)}</figcaption></figure>
    <dl>${[["Tanggal",m.dt],["Pelaksana",m.ag],["Tujuan",m.tg]].map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    ${story.sections.map(([heading,body])=>`<section><h3>${esc(heading)}</h3><p>${esc(body)}</p></section>`).join("")}
    <aside><strong>Inti materi</strong><p>${esc(story.takeaway)}</p></aside>
    <div class="history-sources"><strong>Sumber bacaan</strong>
      ${story.sources.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join("")}
    </div>
    <div class="history-actions">
      <button class="btn" id="history-done" ${learned?"disabled":""}>${learned?"✓ Dipelajari":"Tandai dipelajari"}</button>
      <span id="history-count">${archiveCount()} dari ${MISI.length} arsip dipelajari</span>
    </div>
    <nav aria-label="Navigasi materi sejarah">
      ${adjacent(list[at-1],"← Sebelumnya")}
      ${adjacent(list[at+1],"Berikutnya →")||'<a href="#sejarah"><small>Akhir daftar</small>Kembali ke Sejarah →</a>'}
    </nav>`;
  archivePicture(reader,m);
  $("history-title").focus({preventScroll:true});
  $("history-done").onclick=function(){
    markArchiveRead(index);
    this.disabled=true;
    this.textContent=$("history-state").textContent="✓ Dipelajari";
    $("history-count").textContent=archiveCount()+" dari "+MISI.length+" arsip dipelajari";
  };
}
function misiShow(){
  var list=archiveEntries();
  if(!list.includes(archiveIndex))archiveIndex=list[0];
  var m=MISI[archiveIndex],pos=list.indexOf(archiveIndex);
  var read=i=>PD.journey.includes("archive-"+i),count=MISI.filter((m,i)=>read(i)).length;
  $("archive-count").textContent=count+"/"+MISI.length+" arsip";
  $("archive-progress").style.width=count/MISI.length*100+"%";
  var eras={all:"Semua (9)",awal:"Era Awal (1957–1969)",jauh:"Eksplorasi Jauh (1977–1998)",modern:"Era Modern (2012–2022)"};
  $("msv").innerHTML=`<div class="mission-filters">${Object.keys(eras).map(e=>`<button data-era="${e}" aria-pressed="${msEra===e}">${eras[e]}</button>`).join("")}
    <div class="archive-nav"><button aria-label="Sebelumnya" data-archive="${list[(pos+list.length-1)%list.length]}">←</button> ${pos+1} / ${list.length} <button aria-label="Berikutnya" data-archive="${list[(pos+1)%list.length]}">→</button></div></div>
    <article class="archive-card">
    <div><small>Misi #0${archiveIndex+1} · ${esc(m.ag)}</small>
    <figure class="chr-vis"><img src="${m.img}" alt="${esc(m.cap)}"><div hidden>${m.svg}</div><figcaption>${esc(m.short)}</figcaption></figure></div>
    <div aria-live="polite"><small>${m.yr} · ${eras[m.era]}</small><h3>${esc(m.t)}</h3><p>${esc(m.ds)}</p>
    <dl>${[["Tanggal",m.dt],["Pelaksana",m.ag],["Target / Lokasi",m.tg]].map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    <aside><b>Dampak &amp; Fakta Menarik</b><p>${esc(m.fact)}</p></aside>
    <div class="lesson-actions"><button class="btn" id="mark-read" ${read(archiveIndex)?"disabled":""}>${read(archiveIndex)?"✓ Dipelajari":"Tandai dipelajari"}</button><a class="ghost" id="related" href="${readingLink(archiveIndex)}">Baca materi <span aria-hidden="true">→</span></a></div></div></article>
    <h3>Daftar Tonggak</h3><div class="archive-list">${list.map(i=>`<button data-archive="${i}" aria-pressed="${i===archiveIndex}"><small>${MISI[i].yr} ${read(i)?"✓":""}</small><strong>${esc(MISI[i].t)}</strong>${esc(MISI[i].short)}</button>`).join("")}</div>`;
  archivePicture($("msv"),m);
}
$("msv").onclick=function(e){
  var b=e.target.closest("button");if(!b)return;
  if(b.id==="mark-read")markArchiveRead(archiveIndex);
  if(b.dataset.era){msEra=b.dataset.era;archiveIndex=-1}
  if(b.dataset.archive!==undefined)archiveIndex=+b.dataset.archive;
  misiShow();
  if(b.closest(".archive-list"))scrollTo(0,0);
};
var missionFilter="all";
var MISSION_CARDS=[
 {id:"apollo-11",era:"1969 · Bulan",title:"Jejak Apollo 11: Bumi ke Bulan",desc:"Pelajari pengaruh Bulan terhadap Bumi dan bandingkan gravitasi antarplanet.",checks:[["moon","Selesaikan materi Bulan"],["earth","Bandingkan Bumi dengan planet lain"],["quiz","Selesaikan 1 sesi kuis"]],xp:40},
 {id:"cassini",era:"1997–2017 · Saturnus",title:"Ekspedisi Cassini ke Cincin Saturnus",desc:"Amati orbit Saturnus dan bandingkan ukurannya dengan planet batuan.",checks:[["saturn","Pilih Saturnus di Orbit"],["pair","Bandingkan Saturnus dan Bumi"],["planets","Selesaikan materi Planet Dalam & Luar"]],xp:50},
 {id:"rover",era:"1996–Kini · Mars",title:"Misi Rover ke Planet Merah",desc:"Periksa kecepatan Mars dan pelajari pendaratan Curiosity di Kawah Gale.",checks:[["mars","Pilih Mars di Orbit"],["year","Jalankan simulasi hingga 1 tahun"],["archive-6","Tandai arsip Curiosity dipelajari"]],xp:45},
 {id:"komando",era:"Simulasi · Sinyal-1",title:"Operasi Misi Komando Tata Surya",desc:"Pimpin awak wahana dan pertimbangkan dampak setiap keputusan terhadap tim.",checks:[["command","Buka Komando"],["scenario","Selesaikan skenario"]],xp:60},
 {id:"voyager",era:"1977–Kini · Tata Surya Luar",title:"Voyager: Menembus Heliopause",desc:"Lanjutkan ekspedisi ke batas tata surya setelah menyelesaikan misi Cassini.",checks:[["cassini","Selesaikan Ekspedisi Cassini"],["level","Capai Level 2 (150 XP)"],["study","Selesaikan 4 dari 6 materi"]],xp:80}
];
function missionState(){
  var flags={moon:PD.l.includes(5),planets:PD.l.includes(1),quiz:PD.q.n>0,command:PD.k.n>0,scenario:PD.k.n>0,level:PD.x>=150,study:PD.l.length>=4};
  return MISSION_CARDS.map(m=>{
    var checks=m.checks.map(([key,label])=>({key,label,met:flags[key]||PD.journey.includes(key)}));
    var claimed=PD.journey.includes("reward-"+m.id);
    var next=checks.find(c=>!c.met);
    flags[m.id]=claimed||!next;
    var status=flags[m.id]?"completed":m.id==="voyager"&&!flags.cassini?"locked":"active";
    return {...m,checks,claimed,next,status};
  });
}
function renderMissionCards(){
  var items=missionState(),count=status=>items.filter(m=>status==="all"||m.status===status).length;
  $("mission-count").textContent=count("completed")+"/5 misi";
  $("mission-progress").style.width=count("completed")*20+"%";
  document.querySelectorAll("[data-mfilter]").forEach(b=>{
    var key=b.dataset.mfilter;
    b.setAttribute("aria-pressed",key===missionFilter);
    b.removeAttribute("aria-selected");
    b.textContent=({all:"Semua",active:"Tersedia",completed:"Selesai",locked:"Terkunci"})[key]+" ("+count(key)+")";
  });
  $("mission-cards").innerHTML=items.filter(m=>missionFilter==="all"||missionFilter===m.status).map(m=>{
    var n=m.checks.filter(c=>c.met).length,total=m.checks.length,locked=m.status==="locked",ready=m.status==="completed";
    return `<article class="mission-card ${m.status}">
      <div class="mission-icon" aria-hidden="true">${ready?"✓":locked?"◇":"✦"}</div>
      <div class="mission-copy"><div class="mission-meta"><span>${m.era}</span><b>${ready?"Selesai":locked?"Terkunci":"Tersedia"}</b></div>
      <h3>${m.title}</h3><p>${m.desc}</p>
      <ul>${m.checks.map(c=>`<li class="${c.met?"checked":""}">${c.label}</li>`).join("")}</ul></div>
      <div class="mission-aside"><div><span>Progres syarat</span><b>${n}/${total} · +${m.xp} XP</b></div>
      <i><span style="width:${n/total*100}%"></span></i>
      <button class="btn" data-mission="${m.id}" ${locked||m.claimed?"disabled":""}>${m.claimed?"✓ XP diterima":ready?"Klaim +"+m.xp+" XP":locked?"Terkunci":"Lanjutkan misi →"}</button></div></article>`;
  }).join("")||'<p class="note">Belum ada misi pada filter ini.</p>';
}
document.querySelector('[data-page="misi"]').onclick=function(e){
  var b=e.target.closest("button");if(!b)return;
  if(b.id==="mission-timeline-toggle"){location.hash="sejarah";return}
  if(b.dataset.mfilter){missionFilter=b.dataset.mfilter;renderMissionCards();return}
  var m=missionState().find(m=>m.id===b.dataset.mission);
  if(!m||m.claimed||m.status==="locked")return;
  if(!m.next){recordStep("reward-"+m.id);xp(m.xp,m.title);renderMissionCards();return}
  var k=m.next.key;
  if(k==="moon"||k==="planets")return openLesson(k==="moon"?5:1);
  if(k==="pair"||k==="earth"){
    initComparison();$("ca").value=2;$("cb").value=k==="pair"?5:3;
    location.hash="banding";
  }else if(["saturn","mars","year"].includes(k)){
    osel(k==="saturn"?5:3);location.hash="orbit";
  }else if(k==="archive-6"){
    archiveIndex=6;msEra="all";location.hash="sejarah";
  }else if(k==="command"||k==="scenario")location.hash="komando";
  else if(k==="quiz"||k==="level")location.hash="kuis";
  else{lreadMode=false;lshow();location.hash="belajar"}
};


/* halaman pengaturan */
function syncGraphicChoices(){
  $("stars").disabled=!!SET.lite;
  $("setv").querySelectorAll("[data-choice]").forEach(input=>{
    input.disabled=!!SET.lite||(input.dataset.choice==="density"&&!SET.stars);
  });
}
function settingShow(){
  function toggle(id,key,title,detail){
    return `<label class="set-row"><span><strong>${title}</strong><small>${detail}</small></span>
      <input id="${id}" type="checkbox" role="switch" data-pref="${key}" ${SET[key]?"checked":""}></label>`;
  }
  function choice(key,title,items){
    return '<label class="set-row"><strong>'+title+'</strong><select data-choice="'+key+'">'+items.map(([value,name])=>'<option value="'+value+'" '+(String(SET[key])===value?'selected':'')+'>'+name+'</option>').join("")+'</select></label>';
  }
  $("setv").innerHTML=`
    <section class="card graphics-settings"><h3>Grafis &amp; Performa</h3>
      <p>Preferensi disimpan di perangkat ini. Mode otomatis memakai 2D di ponsel dan 3D di tablet serta desktop.</p>
      ${choice("graphics","Mode grafis",[["auto","Otomatis"],["2d","2D"],["3d","3D"]])}
      ${choice("quality","Kualitas tekstur 3D",[["auto","Otomatis"],["low","Rendah"],["medium","Sedang"],["high","Tinggi"]])}
      ${toggle("motion","motion","Kurangi animasi","Hentikan rotasi otomatis dan kurangi transisi.")}
      ${choice("density","Kepadatan bintang",[["0.5","Rendah"],["1","Sedang"],["1.75","Tinggi"]])}
      ${toggle("stlite","lite","Hemat daya","Gunakan 2D tanpa bintang dan efek berat.")}
    </section>
    <section class="card"><h3>Tampilan &amp; Simulasi</h3>
      ${toggle("stars","stars","Partikel bintang latar belakang","Tampilkan bintang saat mode hemat nonaktif.")}
      ${toggle("orbit-names","names","Label nama planet otomatis","Tampilkan nama planet setiap kali Orbit dibuka.")}

      ${toggle("sttoast","toast","Notifikasi XP &amp; lencana","Tampilkan pesan saat mendapat penghargaan.")}
      <div class="set-row"><span><strong>Panduan pembuka</strong><small>Putar ulang pengenalan NEXITA.</small></span><button class="ghost" id="stintro">Lihat panduan</button></div>
    </section>
    <section class="card"><div class="library-heading"><h3>Aksesibilitas</h3><small id="pref-status" role="status">Tersimpan otomatis</small></div>
      <div class="set-row"><span><strong>Ukuran teks</strong><small>Sesuaikan ukuran teks di seluruh halaman.</small></span>
        <div class="seg" id="stsz">${["Normal","Besar","Ekstra"].map((label,i)=>`<button data-sz="${i}" aria-pressed="${SET.sz===i}">${label}</button>`).join("")}</div></div>
      ${toggle("sthc","hc","Kontras tinggi","Pertegas garis panel dan teks sekunder.")}

      ${toggle("spacing","spacing","Jarak huruf &amp; baris lebar","Tambahkan ruang saat membaca materi.")}
      <div class="read-preview"><small>Pratinjau keterbacaan</small><p>Saturnus mengorbit Matahari pada jarak rata-rata 9,54 AU dengan periode 29,5 tahun Bumi.</p></div>
    </section>
    <section class="card"><h3>Data &amp; Progres</h3>
      <div class="set-row"><span><strong>${esc(pact().n)} · Level ${lvl(PD.x)}</strong><small>${PD.x} XP · ${PD.l.length}/6 materi selesai</small></span><a class="ghost" href="#profil">Kelola profil</a></div>
      <span role="status" id="reset-status"></span>
      <div class="set-row"><span><strong>Reset progres ${onlineUser?"akun online":"lokal"}</strong><small>Hapus XP, lencana, dan riwayat belajar ${onlineUser?"akun ini di semua perangkat":"profil aktif di perangkat ini"}.</small></span><button class="ghost" id="strst">Reset progres</button></div>
    </section>`;
  syncGraphicChoices();
  $("setv").onchange=function(e){
    const choice=e.target.dataset.choice;
    if(choice){SET[choice]=choice==="density"?Number(e.target.value):e.target.value;sapply();return}
    var key=e.target.dataset.pref;if(!key)return;
    SET[key]=+e.target.checked;sapply();
  };
  $("stsz").onclick=function(e){var b=e.target.closest("[data-sz]");if(b){SET.sz=+b.dataset.sz;sapply()}};
  $("stintro").onclick=()=>{
    history.replaceState({...history.state,replayIntro:true},"");
    location.reload();
  };
  $("strst").onclick=function(){
    if(this.dataset.ok!=="1"){this.dataset.ok="1";this.textContent="Klik lagi untuk menghapus";return}
    PD=emp();done=PD.l;li=0;lreadMode=false;psave();av();lshow();resetCommand();
    settingShow();$("reset-status").textContent="Progres profil ini telah direset.";
  };
}

var account,onlineUser,guestCopy,syncText,otpTimer,hideAuth;
const accountUI = {
  notice:toast,
  status(message){
    syncText=message;
    if($("sync-state"))$("sync-state").textContent=message;
    if($("pf-conflict"))$("pf-conflict").hidden=!account.conflict;
  },
  merge(progress){
    mergeIn(progress);done=PD.l;av();lprog();lshow();
    if(cp==="profil")prof();
  },
  enter(user,progress){
    try{localStorage.setItem("nx-intro-seen","1")}catch{}
    const wasOpen=!$("am").hidden;
    if(wasOpen)authClose();
    guestCopy=PF.a==="guest" && (PD.x||PD.l.length||PD.q.n||PD.journey.length||PD.k.n) ? PD : null;
    clearSess();
    onlineUser={id:user.id,n:user.name,name:user.name,email:user.email,c:COLS[0],created:user.created,photo:user.photo};
    PF.a=user.id;
    PD=norm(progress);
    if(guestCopy && !hasGuestProgress(guestCopy,PD))guestCopy=null;
    done=PD.l;
    syncText="Progres tersimpan di akunmu.";
    if(!progress)psave();
    av();lprog();lshow();afterAuth();
    if(cp==="setting")settingShow();
    if(cp==="misi")renderMissionCards();
    if(cp==="kuis")quizSetup();
    if(cp==="komando" && commandProfile!==PD){resetCommand();recordStep("command")}
    if(cp==="orbit")trackPlanet(sel);
    if(cp==="banding")cmpRender();
    if(wasOpen){
      if($("ws"))wfin();
      toast("Selamat datang, "+user.name);
      if(guestCopy && cp!=="profil")toast("Progres tamu bisa digabungkan melalui Profil.");
    }
  },
  leave(){
    onlineUser=null;guestCopy=null;profileTab="Ringkasan";
    pswitch("guest");afterAuth();
    if(cp==="kuis")quizSetup();
    if(cp==="setting")settingShow();
    toast("Kamu sudah keluar.");
  }
};
function hasGuestProgress(guest,saved){
  return guest.x>saved.x || guest.k.n>saved.k.n || guest.s.m>saved.s.m ||
    ["l","b","journey"].some(key=>guest[key].some(item=>!saved[key].includes(item))) ||
    Object.keys(guest.q).some(field=>guest.q[field]>saved.q[field]);
}
function importGuest(){
  if(!guestCopy)return;
  mergeIn(guestCopy);
  guestCopy=null;
  done=PD.l;av();lprog();lshow();prof();
  toast("Progres digabungkan. Salinan tamu tetap tersedia.");
}

let nextSend=0;
function renderOnline(){
  const verify=amMode==="otp";
  $("amc").innerHTML=`
    <div class="auth-sky">
      <span class="kicker">NEXITA</span>
      <button class="amx" id="amx" type="button" aria-label="Tutup">×</button>
      <h2 id="amt">${verify?"Periksa emailmu":"Masuk atau daftar"}</h2>
    </div>
    <form id="amf">
    ${verify?`
      <p>Ketik kode 6 digit yang dikirim ke <strong>${esc(amOpts.email)}</strong>.</p>
      <label class="fl"><span>Kode verifikasi</span>
      <input id="aotp" type="text" required autocomplete="one-time-code" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" placeholder="000000"></label>`:`
      <p>Simpan progres dan lanjutkan belajar di perangkat lain.</p>
      <button type="button" class="ghost wide google-login" data-login="google">Lanjutkan dengan Google</button>
      <div class="auth-divider">atau</div>
      ${fld("ae","Alamat email","email","email","nama@email.com",amOpts.email)}`}
      <p id="aerr" role="alert"></p>
      <button type="submit" class="btn wide" id="asb">${verify?"Verifikasi dan masuk":"Kirim kode OTP"} →</button>
      ${verify?`<div class="auth-links"><button class="lk" type="button" data-m="masuk">Ubah email</button>
        <button type="button" id="aresend" class="lk" data-login="send">Kirim ulang</button></div>`:`
        <small>Jika email belum terdaftar, akun dibuat setelah verifikasi.</small>
        <button type="button" class="lk" id="agst">Lanjut sebagai tamu</button>
        ${aload().users.length?'<button type="button" class="lk" data-m="lokal">Masuk ke akun lokal lama</button>':""}`}
    </form>`;
  if(verify){
    const tick=()=>{
      const left=Math.max(0,Math.ceil((nextSend-Date.now())/1000));
      $("aresend").disabled=left>0;
      $("aresend").textContent=left?"Kirim ulang ("+left+" dtk)":"Kirim ulang";
      if(!left)clearInterval(otpTimer);
    };
    otpTimer=setInterval(tick,1000);tick();
    $("aotp").focus();
  }
}
async function onlineSubmit(method){
  const form=$("amf"),err=$("aerr");
  if(form.ariaBusy==="true")return;
  const email=($("ae")?.value||amOpts.email||"").trim().toLowerCase();
  if(method!=="google"&&!okEmail(email)){err.textContent="Masukkan alamat email yang valid.";return}
  if(method==="send"&&Date.now()<nextSend&&amOpts.email===email){
    err.textContent="Tunggu sebentar sebelum meminta kode baru.";return;
  }
  err.textContent="";
  form.setAttribute("aria-busy","true");
  const buttons=[...form.querySelectorAll("button:not(:disabled)")];
  buttons.forEach(b=>b.disabled=true);
  try{
    await account.login(method,email,$("aotp")?.value);
    if(method==="send"&&form.isConnected&&!$("am").hidden){
      amMode="otp";amOpts={email};nextSend=Date.now()+60000;amRender();
    }
  }catch(e){err.textContent=e.message}
  finally{form.removeAttribute("aria-busy");buttons.forEach(b=>b.disabled=false)}
}
/*AUTH-CORE-START*/
var AK="nexita-auth",SK="nexita-sess",AT="nexita-att",SESS_DAYS=30;
function aload(){try{var a=JSON.parse(localStorage.getItem(AK));if(a&&Array.isArray(a.users))return a}catch(e){}return{v:1,users:[]}}
function asave(a){try{localStorage.setItem(AK,JSON.stringify(a))}catch(e){}}
function b64(buf){var s="",b=new Uint8Array(buf);for(var i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return btoa(s)}
function unb64(t){var s=atob(t),b=new Uint8Array(s.length);for(var i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return b}
function rnd(n){return crypto.getRandomValues(new Uint8Array(n))}
async function hpw(pw,salt,it){var k=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveBits"]);return b64(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:salt,iterations:it||150000},k,256))}
function rcode(){var al="ABCDEFGHJKMNPQRSTVWXYZ23456789",b=rnd(12),s="";for(var i=0;i<12;i++){s+=al[b[i]%al.length];if(i%4===3&&i<11)s+="-"}return"NX-"+s}
function normCode(c){var n=String(c).toUpperCase().replace(/[^A-Z0-9]/g,"");if(n.length===12)n="NX"+n;return n}
function sess(){var r=null;try{r=JSON.parse(sessionStorage.getItem(SK)||localStorage.getItem(SK))}catch(e){}if(r&&Date.now()-r.t>SESS_DAYS*864e5)return null;return r}
function authUser(){if(onlineUser)return onlineUser;var s=sess();if(!s)return null;return aload().users.filter(function(x){return x.id===s.uid})[0]||null}
function setSess(uid,remember){try{sessionStorage.removeItem(SK);localStorage.removeItem(SK);(remember?localStorage:sessionStorage).setItem(SK,JSON.stringify({uid:uid,t:Date.now()}))}catch(e){}}
function clearSess(){try{sessionStorage.removeItem(SK);localStorage.removeItem(SK)}catch(e){}}
function attGet(){try{return JSON.parse(localStorage.getItem(AT))||{}}catch(e){return{}}}
function attPut(a){try{localStorage.setItem(AT,JSON.stringify(a))}catch(e){}}
function attFail(k){var a=attGet(),r=a[k]||{c:0,u:0};if(r.u&&Date.now()>r.u)r={c:0,u:0};r.c++;if(r.c>=5){r.u=Date.now()+30000;r.c=0}a[k]=r;attPut(a)}
function attLeft(k){var r=attGet()[k];return r&&r.u>Date.now()?Math.ceil((r.u-Date.now())/1000):0}
function attOk(k){var a=attGet();delete a[k];attPut(a)}
function okEmail(e){return/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)}
function pwErr(p){if(p.length<8)return"Kata sandi minimal 8 karakter.";if(!/[A-Za-z]/.test(p)||!/\d/.test(p))return"Gunakan kombinasi huruf dan angka.";return""}
function pwScore(p){if(!p)return 0;var n=(p.length>=8?1:0)+(p.length>=12?1:0)+(/[a-z]/.test(p)&&/[A-Z]/.test(p)?1:0)+(/\d/.test(p)?1:0)+(/[^A-Za-z0-9]/.test(p)?1:0);return n<=1?1:n===2?2:n===3?3:4}
async function aSignin(email,pw,remember){
  email=email.trim().toLowerCase();var w=attLeft(email);
  if(w)throw new Error("Terlalu banyak percobaan. Coba lagi dalam "+w+" detik.");
  var u=aload().users.filter(function(x){return x.email===email})[0],ok=false;
  if(u)ok=(await hpw(pw,unb64(u.salt)))===u.hash;else await hpw(pw,rnd(16));
  if(!ok){attFail(email);throw new Error("Email atau kata sandi salah.")}
  attOk(email);setSess(u.id,remember);
  if(!PF.l.some(function(x){return x.id===u.id}))PF.l.push({id:u.id,n:u.name,c:COLS[PF.l.length%COLS.length],auth:1});
  pswitch(u.id);return u;
}
async function aReset(email,code,pw){
  email=email.trim().toLowerCase();var k="r:"+email,w=attLeft(k);
  if(w)throw new Error("Terlalu banyak percobaan. Coba lagi dalam "+w+" detik.");
  var a=aload(),u=a.users.filter(function(x){return x.email===email})[0],ok=false;
  if(u)ok=(await hpw(normCode(code),unb64(u.rsalt),100000))===u.rhash;else await hpw(String(code),rnd(16),100000);
  if(!ok){attFail(k);throw new Error("Email atau kode pemulihan tidak cocok.")}
  attOk(k);var salt=rnd(16),rs=rnd(16),rc=rcode();
  u.salt=b64(salt);u.hash=await hpw(pw,salt);u.rsalt=b64(rs);u.rhash=await hpw(normCode(rc),rs,100000);asave(a);
  return rc;
}
async function aChangePw(oldp,newp){
  var a=aload(),s=sess(),u=a.users.filter(function(x){return s&&x.id===s.uid})[0];
  if(!u)throw new Error("Kamu belum masuk.");
  if((await hpw(oldp,unb64(u.salt)))!==u.hash)throw new Error("Kata sandi lama salah.");
  var salt=rnd(16);u.salt=b64(salt);u.hash=await hpw(newp,salt);asave(a);
}
function aRename(nm){
  var a=aload(),s=sess(),u=a.users.filter(function(x){return s&&x.id===s.uid})[0];if(!u)return;
  u.name=nm.trim().slice(0,20);asave(a);
  PF.l.forEach(function(x){if(x.id===u.id)x.n=u.name});psave();av();
}
async function aDelete(pw){
  var a=aload(),s=sess(),u=a.users.filter(function(x){return s&&x.id===s.uid})[0];
  if(!u)throw new Error("Kamu belum masuk.");
  if((await hpw(pw,unb64(u.salt)))!==u.hash)throw new Error("Kata sandi salah.");
  a.users=a.users.filter(function(x){return x.id!==u.id});asave(a);
  PF.l=PF.l.filter(function(x){return x.id!==u.id});try{localStorage.removeItem("sinyal-d-"+u.id)}catch(e){}
  clearSess();pswitch("guest");
}
function aSignout(){clearSess();pswitch("guest")}
/*AUTH-CORE-END*/

/* akun: antarmuka */
var amMode="masuk",amOpts={},amPrev=null,amInert=[],amBusy=false;
function fld(id,label,type,ac,ph,val){return`<label class="fl"><span>${label}</span><input id="${id}" type="${type}" autocomplete="${ac}" placeholder="${ph||""}" value="${esc(val||"")}"></label>`}
function pwf(id,label,ac){return`<label class="fl"><span>${label}</span><div class="pw"><input id="${id}" type="password" autocomplete="${ac}"><button type="button" class="pwt" data-t="${id}" aria-label="Tampilkan kata sandi">Lihat</button></div></label>`}
function strengthHtml(){return'<div class="pwm"><i id="pwi"></i></div><div class="pwl" id="pwl"></div>'}
function amRender(){
  clearInterval(otpTimer);
  $("amc").classList.toggle("cloud",["masuk","otp"].includes(amMode));
  if(["masuk","otp"].includes(amMode))return renderOnline();
  var m=amMode,o=amOpts,h="",T={lokal:"Akun lokal lama",lupa:"Atur ulang kata sandi",kode:"Simpan kode pemulihan",ubah:"Ubah nama",sandi:"Ubah kata sandi",hapus:"Hapus akun"},cu=authUser();
  if(m==="lokal")h='<button class="lk" type="button" data-m="masuk">&larr; Masuk dengan Google atau email</button>'+'<form id="amf" novalidate>'+fld("ae","Email","email","email","nama@email.com",o.email)+pwf("ap","Kata sandi","current-password")+'<div class="frow"><label class="ckb"><input type="checkbox" id="ar" checked> Ingat saya</label><button type="button" class="lk" data-m="lupa">Lupa kata sandi?</button></div><p class="fe" id="aerr" role="alert"></p><button class="btn wide" type="submit" id="asb">Masuk</button><button class="ghost wide" type="button" id="agst">Lanjut sebagai tamu</button></form>';
  else if(m==="lupa")h='<form id="amf" novalidate><p class="note" style="margin:0 0 1rem">Masukkan email dan kode pemulihan yang kamu simpan saat mendaftar. Tidak ada email yang dikirim karena akun tersimpan di perangkat ini.</p>'+fld("ae","Email","email","email","nama@email.com",o.email)+fld("ak","Kode pemulihan","text","off","NX-XXXX-XXXX-XXXX")+pwf("ap","Kata sandi baru","new-password")+strengthHtml()+pwf("ap2","Ulangi kata sandi baru","new-password")+'<p class="fe" id="aerr" role="alert"></p><button class="btn wide" type="submit" id="asb">Atur ulang</button><button class="ghost wide" type="button" data-m="lokal">Kembali ke Masuk</button></form>';
  else if(m==="kode")h='<p class="note" style="margin:0">'+(o.kind==="reset"?"Kata sandi diperbarui. Kode lama tidak berlaku lagi, simpan kode baru ini.":"Akun berhasil dibuat.")+' Simpan kode ini di tempat aman. Kode dipakai jika kamu lupa kata sandi dan hanya ditampilkan sekali.</p><div class="rcode" id="rcd">'+esc(o.code||"")+'</div><button class="ghost wide" type="button" id="acp">Salin kode</button><label class="ckb" style="margin-top:.8rem"><input type="checkbox" id="ack"> Saya sudah menyimpan kode ini</label><button class="btn wide" type="button" id="aok" disabled>Lanjut</button>';
  else if(m==="ubah")h='<form id="amf" novalidate>'+fld("an","Nama panggilan","text","nickname","",cu?cu.name:"")+'<p class="fe" id="aerr" role="alert"></p><button class="btn wide" type="submit" id="asb">Simpan</button></form>';
  else if(m==="sandi")h='<form id="amf" novalidate>'+pwf("ao","Kata sandi lama","current-password")+pwf("ap","Kata sandi baru","new-password")+strengthHtml()+pwf("ap2","Ulangi kata sandi baru","new-password")+'<p class="fe" id="aerr" role="alert"></p><button class="btn wide" type="submit" id="asb">Perbarui kata sandi</button></form>';
  else if(m==="hapus")h='<form id="amf" novalidate><p class="note" style="margin:0 0 1rem">Akun, kata sandi, dan seluruh progres akun ini akan dihapus dari perangkat ini dan tidak bisa dikembalikan. Masukkan kata sandi untuk melanjutkan.</p>'+pwf("ap","Kata sandi","current-password")+'<p class="fe" id="aerr" role="alert"></p><button class="btn wide" type="submit" id="asb">Hapus akun permanen</button></form>';
  $("amc").innerHTML='<div class="amh"><div class="amt" id="amt">'+T[m]+'</div><button class="amx" id="amx" type="button" aria-label="Tutup">×</button></div>'+h;
}
function authOpen(mode,o){
  if(!(window.crypto&&crypto.subtle)){toast("Browser ini tidak mendukung penyimpanan akun yang aman. Buka lewat https.");return}
  clearTimeout(hideAuth);amMode=mode;amOpts=o||{};amPrev=document.activeElement;amRender();
  var am=$("am");am.hidden=false;
  amInert=[];[].forEach.call(document.querySelectorAll("header,main,.pick,.hint,#ws"),function(e){if(!e.inert){e.inert=true;amInert.push(e)}});
  requestAnimationFrame(function(){am.classList.add("open");var f=$("amc").querySelector("input:not([type=checkbox]),button.btn");if(f)f.focus()});
}
function authClose(){
  clearInterval(otpTimer);
  var am=$("am");am.classList.remove("open");
  amInert.forEach(function(e){e.inert=false});amInert=[];
  hideAuth=setTimeout(function(){am.hidden=true},300);
  if(amPrev&&amPrev.focus&&document.contains(amPrev))amPrev.focus();
}
function sgnUI(){var u=authUser();if($("sgn"))$("sgn").hidden=!!u;if($("mps"))$("mps").hidden=!!u}
function afterAuth(){sgnUI();wAuthUI();if(cp==="profil")prof()}
function authAct(a){
  if(onlineUser){if(a==="out")account.logout();else if(a==="importGuest")importGuest();else if(a==="rename")authOpen("ubah");else if(a==="reconcile")account.reconcile();return}
  if(a==="rename")authOpen("ubah");else if(a==="pw")authOpen("sandi");else if(a==="hapus")authOpen("hapus");
  else if(a==="masuk")authOpen("masuk");
  else if(a==="out"){aSignout();toast("Kamu sudah keluar.");afterAuth()}
}
function acctCard(){
  var u=authUser();

  if(!u)return '<div class="card"><div><h3>Akun NEXITA</h3><p class="note">Gunakan Google atau kode email untuk melanjutkan belajar di perangkat lain.</p><button class="btn" data-act="masuk">Masuk atau daftar &rarr;</button></div></div>';
  if(onlineUser)return `<section class="pf-box pf-settings"><h3>Informasi akun</h3>
    <ul class="kv"><li><span>Nama tampilan</span><b>${esc(u.name)}</b></li><li><span>Email</span><b>${esc(u.email)}</b></li>
    ${u.created?'<li><span>Bergabung</span><b>'+new Date(u.created).toLocaleDateString("id-ID",{dateStyle:"long"})+'</b></li>':""}</ul>
    <div class="nv"><button class="btn" data-act="rename">Ubah nama</button><button class="ghost" data-act="out">Keluar</button></div>
    </section><section class="pf-box"><h3>Sinkronisasi perangkat</h3><p class="note">Masuk dengan akun yang sama di perangkat lain untuk memuat progres terakhir yang sudah tersimpan.</p><a href="#setting" class="pf-link">Buka pengaturan →</a></section>`;
  return'<div class="card"><div><h3>Akun NEXITA</h3><ul class="kv"><li><span>Nama</span><b>'+esc(u.name)+'</b></li><li><span>Email</span><b>'+esc(u.email)+'</b></li><li><span>Dibuat</span><b>'+new Date(u.created).toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"})+'</b></li></ul><div class="nv"><button class="ghost" data-act="rename">Ubah nama</button><button class="ghost" data-act="pw">Ubah kata sandi</button><button class="ghost" data-act="out">Keluar</button><button class="ghost" data-act="hapus">Hapus akun</button></div><p class="note">Akun tersimpan di perangkat ini (kata sandi di-hash), bukan di server.</p></div></div>';
}
async function amSubmit(){
  if(amBusy)return;
  var m=amMode,err=$("aerr"),btn=$("asb"),label=btn?btn.textContent:"",v=function(id){return $(id)?$(id).value:""};
  err.textContent="";
  function bad(t){err.textContent=t}
  function pwCheck(){var e=pwErr(v("ap"));if(e){bad(e);return false}if(v("ap")!==v("ap2")){bad("Kata sandi tidak sama.");return false}return true}
  try{
    if(m==="lokal"){
      if(!okEmail(v("ae").trim()))return bad("Masukkan email yang valid.");
      if(!v("ap"))return bad("Masukkan kata sandi.");
      amBusy=true;btn.disabled=true;btn.textContent="Memproses...";
      var u=await aSignin(v("ae"),v("ap"),$("ar").checked);
      amBusy=false;authClose();toast("Selamat datang kembali, "+u.name);afterAuth();
    }else if(m==="lupa"){
      if(!okEmail(v("ae").trim()))return bad("Masukkan email yang valid.");
      if(normCode(v("ak")).length!==14)return bad("Kode pemulihan tidak lengkap.");
      if(!pwCheck())return;
      amBusy=true;btn.disabled=true;btn.textContent="Memproses...";
      var nc=await aReset(v("ae"),v("ak"),v("ap"));
      amBusy=false;amMode="kode";amOpts={code:nc,kind:"reset"};amRender();
    }else if(m==="ubah"){
      if(v("an").trim().length<2)return bad("Nama minimal 2 karakter.");
      const name=v("an").trim();
      if(name.length>20)return bad("Nama maksimal 20 karakter.");
      if(onlineUser){
        amBusy=true;btn.disabled=true;
        const user=onlineUser;
        await account.rename(name);
        amBusy=false;
        if(onlineUser!==user)return;
        user.name=user.n=name;av();
      }else aRename(name);
      authClose();toast("Nama diperbarui.");afterAuth();
    }else if(m==="sandi"){
      if(!v("ao"))return bad("Masukkan kata sandi lama.");
      if(!pwCheck())return;
      amBusy=true;btn.disabled=true;btn.textContent="Memproses...";
      await aChangePw(v("ao"),v("ap"));
      amBusy=false;authClose();toast("Kata sandi diperbarui.");
    }else if(m==="hapus"){
      if(!v("ap"))return bad("Masukkan kata sandi.");
      amBusy=true;btn.disabled=true;btn.textContent="Menghapus...";
      await aDelete(v("ap"));
      amBusy=false;authClose();toast("Akun dihapus.");afterAuth();
    }
  }catch(e){
    amBusy=false;if(btn){btn.disabled=false;btn.textContent=label}bad(e&&e.message?e.message:"Terjadi kesalahan.");
  }
}
$("am").addEventListener("click",function(e){
  var t=e.target;
  const action=t.closest("[data-login]");if(action){onlineSubmit(action.dataset.login);return}
  if(t.classList.contains("amb")||t.closest("#amx")){authClose();return}
  var b=t.closest("[data-m]");if(b){amMode=b.dataset.m;amOpts={};amRender();var f=$("amc").querySelector("input:not([type=checkbox])");if(f)f.focus();return}
  var pt=t.closest(".pwt");if(pt){var i=$(pt.dataset.t),sh=i.type==="password";i.type=sh?"text":"password";pt.textContent=sh?"Sembunyi":"Lihat";return}
  if(t.id==="agst"){authClose();return}
  if(t.id==="acp"){var c=$("rcd").textContent,ok=function(){toast("Kode disalin.")},no=function(){toast("Salin kode secara manual dari kotak di atas.")};try{navigator.clipboard.writeText(c).then(ok,no)}catch(x){no()}return}
  if(t.id==="aok"){authClose();afterAuth()}
});
$("am").addEventListener("submit",function(e){e.preventDefault();if(amMode==="masuk"||amMode==="otp")onlineSubmit(amMode==="otp"?"verify":"send");else amSubmit()});
$("am").addEventListener("input",function(e){
  if(e.target.id==="ap"&&$("pwi")){var sc=pwScore(e.target.value),L=["","Lemah","Cukup","Baik","Kuat"],C=["","#ff7a6b","#ffb454","#b9d96b","#7bd88f"];$("pwi").style.width=sc*25+"%";$("pwi").style.background=C[sc];$("pwl").textContent=sc?"Kekuatan: "+L[sc]:""}
});
$("am").addEventListener("change",function(e){if(e.target.id==="ack")$("aok").disabled=!e.target.checked});
$("am").addEventListener("keydown",function(e){
  if(e.key==="Escape"){authClose();return}
  if(e.key!=="Tab")return;
  var f=[].filter.call($("amc").querySelectorAll("button,input"),function(x){return!x.disabled&&x.offsetParent});if(!f.length)return;
  var a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){z.focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===z){a.focus();e.preventDefault()}
});
$("sgn").onclick=function(){authOpen("masuk")};
if($("wsg"))$("wsg").onclick=function(){var u=authUser();if(u){wfin();location.hash="#profil"}else authOpen("masuk")};
if(pact().auth&&!authUser()){PF.a="guest";pload();done=PD.l;psave();av();lprog();lshow()}
sgnUI();

/* router */
var cp="",pages=document.querySelectorAll("[data-page]"),TT={beranda:"NEXITA: Jelajah Tata Surya",orbit:"Orbit | NEXITA",sejarah:"Sejarah | NEXITA","materi-sejarah":"Materi Sejarah | NEXITA",misi:"Misi | NEXITA",kuis:"Kuis | NEXITA",belajar:"Belajar | NEXITA",komando:"Komando | NEXITA",tentang:"Tentang | NEXITA",profil:"Akun | NEXITA",setting:"Pengaturan | NEXITA",banding:"Banding | NEXITA",peringkat:"Peringkat | NEXITA",lab:"Lab | NEXITA"};
TT.eksplorasi="Eksplorasi | NEXITA";
// Device-local graphics. An explicit exploration session never enables WebGL elsewhere.
const phone=matchMedia("(max-width: 760px), (pointer: coarse) and (max-height: 540px)");
const dock=document.createElement("nav");
dock.id="mobile-dock";
dock.setAttribute("aria-label","Navigasi utama");
const symbols=[
  "M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
  "M12 2a10 10 0 1 0 .01 0M16 8l-2.5 5.5L8 16l2.5-5.5Z",
  "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14",
  "M19 9a8 8 0 1 0 1 5M5 12C-9 26 30 10 21 7l-4 1",
  "M6 7a5 5 0 1 0 .01 10A5 5 0 0 0 6 7M18 7a5 5 0 1 0 .01 10A5 5 0 0 0 18 7"
];
document.querySelectorAll("#pill .links a").forEach((link,i)=>{
  const item=link.cloneNode(true);
  item.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+symbols[i]+'"/></svg>');
  dock.append(item);
});
$("nav").after(dock);
const pickerHome=document.createComment("planet picker");
const compactHome=matchMedia("(max-width: 1150px)");
pick.before(pickerHome);
function positionPicker(){
  if(compactHome.matches||phone.matches)$("mid").after(pick);
  else pickerHome.after(pick);
}
positionPicker();
compactHome.addEventListener("change",positionPicker);
phone.addEventListener("change",positionPicker);
const tablet=matchMedia("(max-width: 1150px), (pointer: coarse)");
let manual3D=false,flatReading=false,engineRequest,graphicsVersion=0;
function quality(){
  return SET.quality==="auto"?(phone.matches?"low":tablet.matches?"medium":"high"):SET.quality;
}
function wants3D(page){
  return !SET.lite&&(SET.graphics==="3d"||(SET.graphics==="auto"&&!phone.matches)||
    (page==="eksplorasi"&&manual3D));
}
function loadEngine(){
  if(window.THREE)return Promise.resolve();
  if(!engineRequest)engineRequest=new Promise((resolve,reject)=>{
    const script=document.createElement("script");
    script.src="js/vendor/three.r128.min.js";
    script.onload=()=>window.THREE?resolve():reject();
    script.onerror=reject;
    document.head.append(script);
  }).catch(error=>{engineRequest=null;throw error});
  return engineRequest;
}
function renderFlat(message=""){
  const p=P[cur];
  $("flat-image").innerHTML=planetIcon(p);
  $("flat-name").textContent=p.n;
  $("flat-description").textContent=p.ds;
  $("flat-stats").innerHTML=[["Diameter",p.d],["Gravitasi",num(p.g,2)+" g"],["Lama setahun",p.yr],["Jumlah bulan",p.mo]].map(([label,value])=>"<div><dd>"+value+"</dd><dt>"+label+"</dt></div>").join("");
  $("flat-info").hidden=!flatReading;
  $("flat-stay").hidden=flatReading;
  $("flat-enable").hidden=!!SET.lite;
  $("flat-status").textContent=message||(SET.lite?"Hemat daya aktif. Nonaktifkan di Pengaturan untuk menggunakan 3D.":flatReading?"":"Mode 3D mengunduh tekstur tambahan dan menggunakan lebih banyak daya.");
}
function showFlat(message){
  graphicsVersion++;
  manual3D=false;
  document.body.classList.add("flat-mode");
  GL3?.explorer.close();
  GL3?.set(-1);
  $("focus-fallback").hidden=false;
  $("flat-enable").disabled=false;
  renderFlat(message);
}
$("flat-stay").onclick=()=>{flatReading=true;renderFlat()};
$("flat-enable").onclick=()=>{manual3D=true;syncGraphics()};
$("flat-exit").onclick=()=>{flatReading=true;showFlat()};
for(const [id,dir] of [["flat-prev",-1],["flat-next",1]]){
  $(id).onclick=()=>{
    cur=(cur+dir+P.length)%P.length;
    history.replaceState(history.state,"","#eksplorasi/"+P[cur].n.toLowerCase());
    apply();renderFlat();
  };
}
$("fold-tools").onclick=()=>{
  const folded=$("planet-focus").classList.toggle("fold-tools");
  $("fold-tools").setAttribute("aria-expanded",String(!folded));
};
async function syncGraphics(){
  const version=++graphicsVersion,enabled=wants3D(cp);
  document.body.classList.toggle("flat-mode",!enabled);
  if(cp!=="banding"||!enabled)CMP3?.clear();
  if(!enabled||!["beranda","eksplorasi"].includes(cp))GL3?.set(-1);
  if(cp==="banding"&&(!enabled||!CMP3))$("cmp3").classList.add("no3d");
  if(cp==="eksplorasi"){
    if(!enabled){showFlat();return}
    $("flat-enable").disabled=true;
    $("flat-exit").hidden=!manual3D&&!phone.matches;
    if(!GL3?.explorer.active){
      $("focus-fallback").hidden=false;
      renderFlat("Memuat planet 3D...");
    }
  }
  if(!enabled||!["beranda","eksplorasi","banding","lab"].includes(cp))return;
  try{
    await loadEngine();
    if(version!==graphicsVersion||(cp==="eksplorasi"&&!location.hash.startsWith("#eksplorasi")))return;
    const ratio=Math.min(devicePixelRatio||1,{low:1,medium:1.5,high:2}[quality()]);
    if(cp==="lab"){window.dispatchEvent(new Event("probe-ready"));return}
    if(cp==="banding"){
      CMP3 ||= initComparison3D();
      if(!CMP3)return;
      CMP3.ren.setPixelRatio(ratio);
      CMP3.set(+$("ca").value,+$("cb").value,cmpScale);
      return;
    }
    if(!GL3)initGlobe();
    if(!GL3)throw new Error("WebGL unavailable");
    GL3.ren.setPixelRatio(ratio);
    if(cp==="eksplorasi"){
      GL3.explorer.open(cur);
      if($("pl").classList.contains("d3"))$("focus-fallback").hidden=true;
    }else GL3.set(cur);
  }catch(error){
    if(version!==graphicsVersion)return;
    if(cp==="eksplorasi")showFlat("3D belum tersedia. Lanjutkan dalam 2D atau coba lagi.");
    if(cp==="banding")$("cmp3").classList.add("no3d");
    console.warn("NEXITA 3D",error);
  }
}
function deviceChanged(){
  if(!cp)return;
  GL3?.set(-1);CMP3?.clear();
  syncGraphics();
}
phone.addEventListener("change",deviceChanged);
tablet.addEventListener("change",deviceChanged);

async function route(){
  var h=location.hash.slice(1),ref=/^ref-\d+$/.test(h)?$(h):null;
  const planetSlug=h.split("/")[1];
  if(h.startsWith("eksplorasi/"))h="eksplorasi";
  const storyIndex=h.startsWith("sejarah/")?MISI.findIndex((m,i)=>readingLink(i)===location.hash):-1;
  if(h.startsWith("sejarah/")||h==="materi-sejarah")h=storyIndex>=0?"materi-sejarah":"sejarah";
  if(ref)h="tentang";
  if(!TT[h])h="beranda";
  const pv=cp,previous=document.querySelector("main[data-page]:not([hidden])");
  const changed=pv!==h||(h==="materi-sejarah"&&storyIndex!==archiveIndex);
  const animate=pv&&changed&&previous?.animate&&!reduce&&!motionQuery.matches&&
    !document.body.classList.contains("lite")&&!$("planet-focus").classList.contains("leaving");
  if(animate){
    navClose();
    const hash=location.hash;
    const exit=transitionPage(previous,false);
    try{await exit.finished}catch{return}
    if(pageAnimations[0]!==exit)return;
    if(location.hash!==hash){stopTransition();return}
  }
  stopTransition();
  cp=h;document.body.dataset.p=h;document.title=TT[h];
  if(h!=="eksplorasi"){GL3?.explorer?.close();manual3D=false;flatReading=false}
  [].forEach.call(pages,function(m){m.hidden=m.dataset.page!==h});
  if(h==="eksplorasi"){
    clearTimeout(timer);document.body.classList.remove("sw");
    const index=P.findIndex(p=>p.n.toLowerCase()===planetSlug);
    if(index>=0)cur=index;
    apply();
  }
  [].forEach.call(document.querySelectorAll(".nav a[data-p],#rside a[data-p],#mobile-dock a[data-p]"),function(a){a.setAttribute("aria-current",a.dataset.p===(h==="materi-sejarah"?"sejarah":h)?"page":"false")});
  scrollTo(0,0);
  navInd();
  if(h!=="belajar" && $("lesson-video")?.firstChild)$("lvidb").click();
  if(h==="belajar"&&lreadMode)requestAnimationFrame(readingProgress);
  if(h==="profil"){if(pv)profileTab="Ringkasan";prof()}
  if(h==="misi")renderMissionCards();
  if(h==="sejarah")misiShow();
  if(h==="materi-sejarah")showHistoryReading(storyIndex);
  if(h==="kuis")quizSetup();
  if(h==="komando"){if(commandProfile!==PD)resetCommand();recordStep("command")}
  if(h==="orbit")trackPlanet(sel);

  if(h==="setting")settingShow();
  if(h==="banding")cmpShow();
  syncGraphics();
  if(h==="peringkat")lbDraw();
  navClose();
  if(h==="orbit"){labels=$("lb").checked=!!SET.names;osize();run=true;last=performance.now();requestAnimationFrame(oloop)}else run=false;
  if(animate){
    const entry=transitionPage(document.querySelector("main[data-page]:not([hidden])"),true);
    entry.onfinish=()=>{if(pageAnimations[0]===entry)stopTransition()};
  }
  if(ref){ref.focus({preventScroll:true});ref.scrollIntoView({block:"center"})}
}
// Keep navigation context in this tab only. Never store passwords or OTP digits.
const viewKey="nx-current-view";
addEventListener("pagehide",()=>{
  const view={hash:location.hash||"#beranda",scroll:scrollY,profileTab,planet:cur,planetTab:T,
    orbit:sel,lesson:lreadMode?li:null,filter:lessonFilter,archive:archiveIndex,
    comparison:[$("ca").selectedIndex,$("cb").selectedIndex],cmpScale,cmpTab};
  if(!$("am").hidden && $("am").classList.contains("open") && !authUser()){
    if(amMode==="otp")view.otp={email:amOpts.email,until:nextSend};
    else if(amMode==="masuk")view.login=true;
  }
  try{sessionStorage.setItem(viewKey,JSON.stringify(view))}catch{}
});
function resumeView(){
  let state;
  try{
    state=JSON.parse(sessionStorage.getItem(viewKey));
    sessionStorage.removeItem(viewKey);
  }catch{return}
  if(!state || (!reloading&&!fromGoogle) || state.hash!==(location.hash||"#beranda"))return;
  if(["Ringkasan","Penghargaan","Kelola akun"].includes(state.profileTab))profileTab=state.profileTab;
  if(Number.isInteger(state.planet)&&P[state.planet])cur=state.planet;
  if(["info","berat","sinyal","fakta"].includes(state.planetTab)){
    T=state.planetTab;
    document.querySelectorAll(".tabs [data-tab]").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===T));
  }
  if(Number.isInteger(state.orbit)&&P[state.orbit])osel(state.orbit);
  if(Number.isInteger(state.archive)&&MISI[state.archive])archiveIndex=state.archive;
  if(state.hash==="#belajar"){
    if(Number.isInteger(state.filter))lessonFilter=state.filter;
    if(Number.isInteger(state.lesson)&&L[state.lesson]){li=state.lesson;lreadMode=true}
    lshow();
  }
  if(state.hash==="#banding" && state.comparison?.every(i=>Number.isInteger(i)&&P[i])){
    initComparison();
    [$("ca").selectedIndex,$("cb").selectedIndex]=state.comparison;
    cmpScale=state.cmpScale==="equal"?"equal":"real";
    cmpTab=["ringkas","fisik","berat","orbit"].includes(state.cmpTab)?state.cmpTab:"ringkas";
    for(const b of $("cmpm").children)b.setAttribute("aria-pressed",b.dataset.m===cmpScale);
    for(const b of $("cmptabs").children)b.setAttribute("aria-selected",b.dataset.ct===cmpTab);
  }
  return state;
}
addEventListener("hashchange",route);
addEventListener("resize",function(){if(cp==="orbit")osize();});
account=window.NexitaAccount(accountUI);
const restored=resumeView();
route();

apply();
if(restored && !replayIntro){
  if(restored.scroll>0)scrollTo(0,restored.scroll);
  if(!fromGoogle && !authUser()){
    const otp=restored.otp;
    if(otp && okEmail(otp.email) && otp.until+540000>Date.now()){
      nextSend=otp.until;
      authOpen("otp",{email:otp.email});
    }else if(restored.login||otp)authOpen("masuk");
  }
}
requestAnimationFrame(function(){requestAnimationFrame(function(){if(!holdLd)document.body.classList.remove("ld");else setTimeout(nxIntro,40)})});
})();
