(() => {
  const byId=id=>document.getElementById(id);
  const sections=document.querySelectorAll(".lab-switch button");
  sections.forEach(button=>button.onclick=()=>{
    sections.forEach(item=>{
      const active=item===button;
      item.setAttribute("aria-pressed",String(active));
      byId(item.getAttribute("aria-controls")).hidden=!active;
    });
  });

  const studies=[
    {
      topic:"Mars", mission:"Perseverance · Mastcam-Z", question:"Pernahkah sungai mengalir di Mars?",
      image:"jezero.jpg",caption:"Sisa delta di Kawah Jezero · NASA/JPL-Caltech/ASU/MSSS",
      evidence:"Di tengah citra tampak batuan gelap yang menjulang dari dasar kawah. Bentuk endapan yang melebar seperti kipas memberi petunjuk bahwa aliran sungai pernah membawa sedimen ke sebuah danau.",
      method:"Peneliti membandingkan bentuk endapan dengan delta di Bumi. Ketika air sungai memasuki danau, alirannya melambat dan butiran yang dibawanya mengendap. Jejak air purba saja belum membuktikan adanya kehidupan.",
      source:"https://science.nasa.gov/resource/perseverance-view-of-the-delta-in-jezero-crater/",
      test:"Mengirim perintah ke penjelajah",prompt:"Jika penjelajah berhenti di tepi batuan, seberapa cepat tim di Bumi bisa menerima konfirmasi perintah?",
      input:"Jarak Bumi–Mars",unit:"juta km",range:[55,400,5,225],result:"Waktu pulang pergi",suffix:"menit",
      calc:x=>2*x*1e6/299792.458/60,
      model:"Waktu = 2 × jarak ÷ laju cahaya. Sinyal radio menempuh sekitar 299.792 km per detik. Simulasi mengabaikan waktu pemrosesan dan penantian satelit relai."
    },
    {
      topic:"Jupiter",mission:"Voyager · Pengamatan atmosfer",question:"Seberapa besar badai di Jupiter?",
      image:"focus/PIA01370.jpg",caption:"Bintik Merah Besar · NASA/JPL",source:"https://science.nasa.gov/jupiter/jupiter-facts/",
      evidence:"Oval kemerahan di antara pita awan adalah badai raksasa. Lebarnya melampaui diameter Bumi. Pola awan yang melengkung membantu peneliti menelusuri aliran di sekitarnya.",
      method:"Dengan membandingkan citra berurutan, peneliti melacak gerak awan. Skala gambar mengubah jarak dalam piksel menjadi kilometer. Sudut pandang kamera perlu diperhitungkan, terutama di tepi planet.",
      test:"Mengukur badai dari citra",prompt:"Misalkan satu piksel mewakili 100 km. Berapa kali diameter Bumi lebar badai yang kamu ukur?",
      input:"Lebar pada citra contoh",unit:"piksel",range:[50,300,1,160],result:"Perbandingan lebar",suffix:"× diameter Bumi",calc:x=>x*100/12756,
      model:"Lebar dalam piksel × 100 km per piksel ÷ 12.756 km. Skala ini hanya contoh untuk latihan, sehingga hasilnya bukan ukuran terkini badai."
    },
    {
      topic:"Saturnus",mission:"Cassini · Dinamika orbit",question:"Apakah cincin Saturnus berputar serempak?",
      image:"rings.jpg",caption:"Ilustrasi sistem cincin Saturnus · NASA",source:"https://science.nasa.gov/saturn/facts/",
      evidence:"Cincin tersusun dari banyak partikel es dan batuan yang masing-masing mengorbit Saturnus. Partikel di sisi dalam menyelesaikan putaran lebih cepat daripada partikel di sisi luar.",
      method:"Citra cincin memperlihatkan pita dan celah yang berbeda. Dengan membandingkan posisi pola dari waktu ke waktu, ilmuwan dapat mempelajari interaksi partikel dengan gravitasi satelit di sekitarnya.",
      test:"Menguji hukum ketiga Kepler",prompt:"Bandingkan periode orbit partikel pilihanmu dengan partikel acuan yang berjarak 80.000 km dari pusat Saturnus.",
      input:"Jarak dari pusat planet",unit:"ribu km",range:[75,140,1,120],result:"Periode relatif",suffix:"× periode acuan",calc:x=>(x/80)**1.5,
      model:"Rasio periode = (jarak ÷ jarak acuan) pangkat 1,5. Model menganggap orbit melingkar dan mengabaikan tarikan satelit serta tumbukan antarpartikel."
    },
    {
      topic:"Matahari",mission:"Parker Solar Probe · Heliofisika",question:"Apa yang mengalir keluar dari Matahari?",
      image:"sun.jpg",caption:"Matahari · Citra ilustratif",source:"https://science.nasa.gov/mission/parker-solar-probe/",
      evidence:"Matahari terus melepaskan aliran partikel bermuatan yang disebut angin surya. Wahana Parker mendekati Matahari untuk mempelajari bagaimana partikel memperoleh energi dan bergerak keluar dari korona.",
      method:"Instrumen wahana mengukur partikel serta medan listrik dan magnet di sepanjang lintasannya. Pengukuran langsung ini melengkapi citra jarak jauh yang hanya menunjukkan sebagian struktur korona.",
      test:"Menaksir waktu tempuh angin surya",prompt:"Berapa lama partikel menempuh jarak rata-rata Matahari ke Bumi jika kecepatannya tetap?",
      input:"Kecepatan partikel",unit:"km/detik",range:[250,850,10,400],result:"Durasi perjalanan",suffix:"hari",calc:x=>149600000/x/86400,
      model:"Jarak 149,6 juta km dibagi kecepatan, lalu dikonversi ke hari. Lintasan dan kecepatan di ruang angkasa bisa berubah. Hasil ini tidak memprediksi cuaca antariksa."
    },
    {
      topic:"Eksoplanet",mission:"Fotometri · Metode transit",question:"Bagaimana menemukan planet yang tak terlihat?",
      caption:"Simulasi transit · Ukuran planet mengikuti penggeser",source:"https://science.nasa.gov/exoplanets/whats-a-transit/",
      evidence:"Saat sebuah planet melintas di depan bintang, sebagian cahaya bintang terhalang. Redupan kecil yang berulang dengan selang waktu teratur dapat menandai keberadaan planet.",
      method:"Teleskop mengukur kecerlangan bintang dari waktu ke waktu. Jarak waktu antartransit memberi petunjuk tentang periode orbit. Peneliti juga memeriksa penyebab lain seperti pasangan bintang yang saling menutupi.",
      test:"Mengukur kedalaman transit",prompt:"Gandakan jari-jari planet. Apakah cahaya yang terhalang juga menjadi dua kali lipat?",
      input:"Jari-jari planet relatif terhadap bintang",unit:"%",range:[1,30,1,10],result:"Cahaya yang terhalang",suffix:"%",calc:x=>x*x/100,
      model:"Fraksi cahaya yang hilang sama dengan kuadrat rasio jari-jari. Jika jari-jari digandakan, luas yang tertutup menjadi empat kali lipat. Model menganggap permukaan bintang seragam dan seluruh siluet planet berada di depannya."
    },
    {
      topic:"Galaksi",mission:"James Webb · NIRSpec",question:"Bagaimana cahaya mengungkap masa lalu?",
      image:"jades.jpg",caption:"Spektrum JADES-GS-z14-0 · NASA, ESA, CSA, STScI",source:"https://science.nasa.gov/asset/webb/galaxy-jades-gs-z14-0-spectrum-nirspec/",
      evidence:"Pada spektrum galaksi JADES-GS-z14-0, kecerlangan berubah tajam di sekitar 1,9 mikrometer. Tim Webb mengenali pola serapan hidrogen yang biasanya muncul di ultraviolet, tetapi kini teramati di inframerah.",
      method:"Selama cahaya menempuh ruang yang mengembang, panjang gelombangnya ikut meregang. Peneliti membandingkan posisi pola spektrum dengan nilai acuannya. Untuk mengubah pergeseran ini menjadi usia alam semesta diperlukan model kosmologi.",
      test:"Menggeser spektrum cahaya",prompt:"Gunakan nilai z sebesar 14,32 dari grafik Webb. Di mana batas spektrum hidrogen akan muncul?",
      input:"Pergeseran merah",unit:"",range:[0,16,.01,14.32],result:"Panjang gelombang teramati",suffix:"µm",calc:x=>.1216*(1+x),
      model:"Panjang gelombang teramati = 0,1216 µm × (1 + z). Nilai 0,1216 µm adalah panjang gelombang acuan Lyman alfa. Grafik sumber di kiri menunjukkan pengamatan Webb, sedangkan kurva simulasi memperlihatkan hasil rumus."
    }
  ];
  const topics=byId("lab-topics"),study=byId("lab-study");
  const fmt=n=>n.toLocaleString("id-ID",{maximumFractionDigits:3});
  function openStudy(i){
    const s=studies[i], [min,max,step,start]=s.range;
    Array.from(topics.children).forEach((button,j)=>button.setAttribute("aria-pressed",String(i===j)));
    study.innerHTML=`
      <article class="lab-evidence">
        <figure>${s.image?`<img src="assets/${s.image}" alt="${s.caption}">`:
          '<div class="lab-transit" role="img" aria-label="Planet gelap menutupi sebagian bintang"><i></i></div>'}
          <figcaption>${s.caption}</figcaption></figure>
        <div><small>${s.mission}</small><h3>${s.question}</h3><p>${s.evidence}</p>
        <details><summary>Cara peneliti membaca bukti</summary><p>${s.method}</p></details>
        <a href="${s.source}" target="_blank" rel="noopener noreferrer">Buka sumber NASA ↗</a></div>
      </article>
      <section class="lab-model" aria-label="Simulasi">
        <small>Simulasi interaktif</small><h3>${s.test}</h3><p>${s.prompt}</p>
        <label for="lab-variable">${s.input}<b id="lab-input-value"></b></label>
        <input id="lab-variable" type="range" min="${min}" max="${max}" step="${step}" value="${start}">
        <div class="lab-chart">
          <span>${s.result}</span><output for="lab-variable" id="lab-result"></output>
          <svg viewBox="0 0 360 88" aria-hidden="true">
            <path d="M6 7H354M6 44H354M6 81H354" stroke="var(--line)"/>
            <polyline fill="none" stroke="var(--ac)" stroke-width="2" points="${Array.from({length:101},(_,j)=>[6+3.48*j,y(min+j*(max-min)/100)].join(",")).join(" ")}"/>
            <line id="lab-guide" stroke="var(--ac)" stroke-dasharray="3 3" y2="81"/>
            <circle id="lab-point" r="5" fill="var(--ac)" stroke="var(--bg)" stroke-width="2"/>
          </svg>
          <div><span>${fmt(min)} ${s.unit}</span><span>${fmt(max)} ${s.unit}</span></div>
        </div>
        <details><summary>Rumus dan batas simulasi</summary><p>${s.model}</p></details>
        <div class="lab-actions"><button class="ghost" id="lab-reset">Atur ulang</button><button class="btn" id="lab-next">Riset berikutnya →</button></div>
      </section>`;
    function y(v){return 81-74*s.calc(v)/Math.max(s.calc(min),s.calc(max))}
    const slider=byId("lab-variable");
    function update(){
      const v=slider.valueAsNumber,x=6+348*(v-min)/(max-min);
      const input=fmt(v)+" "+s.unit;
      byId("lab-input-value").textContent=input;
      slider.setAttribute("aria-valuetext",input);
      byId("lab-result").textContent=fmt(s.calc(v))+" "+s.suffix;
      byId("lab-point").setAttribute("cx",x);
      byId("lab-point").setAttribute("cy",y(v));
      const guide=byId("lab-guide");
      guide.setAttribute("x1",x);guide.setAttribute("x2",x);guide.setAttribute("y1",y(v));
      if(!s.image)study.style.setProperty("--transit-size",v+"%");
    }
    slider.oninput=update;
    byId("lab-reset").onclick=()=>{slider.value=start;update()};
    byId("lab-next").onclick=()=>{
      const next=topics.children[(i+1)%studies.length];
      next.click();next.focus({preventScroll:true});
      if(topics.getBoundingClientRect().top<90)window.scrollTo(0,0);
    };
    update();
  }
  studies.forEach((s,i)=>{
    const button=document.createElement("button");
    button.innerHTML=`<span>0${i+1}</span>${s.topic}`;
    button.onclick=()=>openStudy(i);
    topics.append(button);
  });
  openStudy(0);
})();
