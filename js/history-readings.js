// Keys are the years of the matching entries in the historical archive.
const historyReadings = {
  1957: {
    slug: "sputnik-1",
    title: "Sputnik 1 dan bunyi yang mengubah dunia",
    lead: "Pada Oktober 1957, orang di Bumi bisa mendengar benda buatan manusia melintas jauh di atas kepala mereka. Petunjuknya hanya bunyi bip yang berulang.",
    sections: [
      ["Sebuah bola dengan empat antena", "Di tengah persaingan teknologi antara Uni Soviet dan Amerika Serikat, Uni Soviet meluncurkan Sputnik 1. Satelit itu hampir sebesar bola pantai. Di dalam selubung logamnya terdapat baterai dan pemancar radio. Empat antena panjang menjulur dari tubuhnya untuk mengirim sinyal ke Bumi."],
      ["Mengapa satelit tidak jatuh?", "Roket memberi Sputnik kecepatan mendatar yang cukup besar. Gravitasi terus menariknya ke arah Bumi, tetapi permukaan Bumi juga melengkung menjauh di bawah lintasannya. Sputnik pun terus jatuh mengitari Bumi. Satu putaran memakan waktu sekitar 96 menit."],
      ["Ketika radio akhirnya senyap", "Setelah sekitar tiga minggu, baterai pemancar habis. Sputnik masih mengorbit meski sinyalnya menghilang. Hambatan dari lapisan atmosfer yang sangat tipis perlahan mengurangi kecepatannya hingga ia masuk kembali ke atmosfer pada Januari 1958. Keberhasilannya mempercepat persaingan antariksa dan ikut mendorong pembentukan NASA pada 1958."]
    ],
    takeaway: "Sinyal radio berhenti ketika baterai habis. Gerak orbitnya terus berlangsung karena satelit sudah memiliki kecepatan mendatar.",
    sources: [["NASA · Sputnik dan awal era antariksa","https://www.nasa.gov/history/sputnik/"]]
  },
  1961: {
    slug: "vostok-1",
    title: "108 menit bersama Yuri Gagarin",
    lead: "Sebelum Vostok 1 lepas landas, belum ada manusia yang pernah melihat Bumi dari orbit. Pada 12 April 1961, Yuri Gagarin menjadi orang pertama yang melakukannya.",
    sections: [
      ["Pintu yang harus diperiksa ulang", "Menjelang peluncuran, tim teknis mendapati penutup kapsul belum tersegel sempurna. Mereka membuka kembali pengencangnya dan memasang ulang penutup itu. Di luar atmosfer, kebocoran sekecil apa pun dapat membahayakan penumpang kapsul bertekanan."],
      ["Satu putaran mengelilingi Bumi", "Setelah roket membawanya ke orbit, Gagarin melaporkan keadaan dirinya dan wahana melalui radio. Ia mengalami sensasi melayang karena kapsul dan tubuhnya sama-sama jatuh bebas mengelilingi Bumi. Dalam kondisi ini, lantai kapsul hampir tidak menekan kakinya."],
      ["Pulang dengan parasut", "Untuk kembali, Vostok menyalakan mesin pengerem agar lintasannya turun memasuki atmosfer. Pada tahap akhir Gagarin keluar dari kapsul dengan kursi lontar dan mendarat memakai parasutnya sendiri. Penerbangan itu menunjukkan bahwa manusia dapat melewati peluncuran, berada di orbit, dan kembali dengan selamat."]
    ],
    takeaway: "Gravitasi tetap bekerja di orbit. Gagarin melayang karena ia dan kapsulnya mengalami percepatan yang hampir sama.",
    sources: [["ESA · Penerbangan Vostok 1","https://www.esa.int/articles/about-us/who-we-are/history/the-flight-of-vostok-1"]]
  },
  1969: {
    slug: "apollo-11",
    title: "Apollo 11 dan perjalanan pulang dari Bulan",
    lead: "Dua astronaut berjalan di Bulan. Seorang lagi menunggu di orbit. Perjalanan pulang ketiganya bergantung pada keberhasilan dua wahana bertemu kembali.",
    sections: [
      ["Tiga astronaut, dua wahana", "Pada 16 Juli 1969, Neil Armstrong, Buzz Aldrin, dan Michael Collins berangkat dengan roket Saturn V. Setelah tiba di orbit Bulan, Armstrong dan Aldrin berpindah ke modul pendarat Eagle. Collins tetap berada di modul komando Columbia dan mengorbit Bulan sendirian."],
      ["Di Laut Ketenangan", "Eagle mendarat pada 20 Juli di Mare Tranquillitatis, dataran yang namanya berarti Laut Ketenangan. Armstrong turun lebih dahulu, disusul Aldrin. Mereka memotret permukaan, memasang alat ilmiah, serta mengumpulkan batu dan tanah untuk diteliti di Bumi."],
      ["Menemukan Columbia", "Bagian atas Eagle membawa kedua astronaut beserta sampel mereka kembali ke orbit. Mereka harus menyamakan lintasan dan kecepatan dengan Columbia agar kedua wahana bisa merapat. Setelah bergabung dengan Collins, ketiganya pulang dan mendarat di Samudra Pasifik pada 24 Juli."]
    ],
    takeaway: "Dengan meninggalkan Columbia di orbit, tim hanya perlu membawa modul pendarat yang lebih ringan turun ke permukaan dan terbang kembali.",
    sources: [["NASA · Apollo 11","https://www.nasa.gov/mission/apollo-11/"]]
  },
  1977: {
    slug: "voyager",
    title: "Dua Voyager, dua jalur ke planet luar",
    lead: "Voyager 2 berangkat lebih dahulu. Namun Voyager 1 mengambil jalur yang lebih cepat dan tiba lebih dulu di Jupiter. Nama kedua wahana itu menyimpan petunjuk tentang rute mereka.",
    sections: [
      ["Kesempatan yang langka", "Pada akhir 1970-an, posisi planet-planet luar memungkinkan sebuah wahana terbang dari satu planet ke planet berikutnya dengan bantuan gravitasi. NASA meluncurkan Voyager 2 pada Agustus 1977 dan Voyager 1 pada September tahun yang sama."],
      ["Berbelok di dekat planet", "Saat melintas dekat planet, lintasan wahana membelok karena tarikan gravitasi. Planet itu sendiri bergerak mengitari Matahari. Dengan memilih arah pendekatan yang tepat, tim bisa meningkatkan kecepatan wahana relatif terhadap Matahari dan mengarahkannya menuju sasaran berikutnya."],
      ["Berpisah di Saturnus", "Kedua wahana mengunjungi Jupiter dan Saturnus. Jalur Voyager 1 membawanya dekat Titan, lalu keluar dari bidang orbit planet. Voyager 2 melanjutkan perjalanan ke Uranus pada 1986 dan Neptunus pada 1989. Puluhan tahun kemudian keduanya melintasi heliopause, batas wilayah yang didominasi angin Matahari."]
    ],
    takeaway: "Hanya Voyager 2 yang mengunjungi keempat planet raksasa. Voyager 1 mengambil jalur lain agar dapat mengamati Titan dari dekat.",
    sources: [["NASA · Misi Voyager","https://science.nasa.gov/mission/voyager/"],["NASA · Cara kerja bantuan gravitasi","https://science.nasa.gov/learn/basics-of-space-flight/primer/"]]
  },
  1990: {
    slug: "hubble",
    title: "Bagaimana Hubble kembali melihat dengan tajam",
    lead: "Membawa teleskop ke luar atmosfer mengatasi gangguan udara Bumi. Namun ketika Hubble mengirim gambar pertamanya, para astronom justru melihat masalah baru.",
    sections: [
      ["Cahaya yang gagal bertemu", "Pesawat ulang-alik Discovery membawa Hubble ke orbit pada April 1990. Cermin utamanya berdiameter 2,4 meter. Kesalahan kecil pada bentuk cermin membuat cahaya dari bagian tepi dan tengah berkumpul di titik berbeda. Akibatnya, citra bintang tampak kabur."],
      ["Perbaikan di orbit", "Pada Desember 1993, astronaut memasang kamera baru dan perangkat optik korektif. Tim di Bumi sudah mengukur kesalahan pada cermin utama, sehingga mereka dapat merancang optik yang mengimbangi kesalahan itu tanpa mengganti seluruh cermin."],
      ["Menatap langit yang tampak kosong", "Pada 1995, tim Hubble mengarahkan teleskop selama berhari-hari ke sepetak kecil langit yang tampak sepi. Dengan menggabungkan banyak pengamatan, mereka menangkap cahaya redup ribuan galaksi. Citra Hubble Deep Field memberi astronom kesempatan mempelajari galaksi dari berbagai masa dalam sejarah alam semesta."]
    ],
    takeaway: "Cahaya membutuhkan waktu untuk sampai ke Bumi. Ketika mengamati galaksi yang sangat jauh, kita melihatnya sebagaimana keadaannya di masa lalu.",
    sources: [["NASA · Misi perbaikan pertama Hubble","https://science.nasa.gov/mission/hubble/observatory/missions-to-hubble/servicing-mission-1/"],["NASA · Hubble Deep Field","https://science.nasa.gov/missions/hubble/hubbles-deepest-view-of-the-universe-unveils-bewildering-galaxies-across-billions-of-years/"]]
  },
  1998: {
    slug: "iss",
    title: "Merakit rumah di orbit Bumi",
    lead: "Pada 20 November 1998, sebuah modul bernama Zarya terbang ke orbit. Modul itu menjadi bagian pertama dari Stasiun Luar Angkasa Internasional atau ISS.",
    sections: [
      ["Satu modul setiap pengiriman", "Ukuran ISS membuat seluruh bangunan sulit diluncurkan sekaligus. Tim mengirim bagian-bagiannya secara terpisah. Pada Desember 1998, astronaut menghubungkan modul Unity dengan Zarya. Sambungan itu menjadi awal rangkaian ruang kerja, tempat tinggal, dan laboratorium."],
      ["Bekerja bersama di atas Bumi", "Lima badan antariksa bekerja sama membangun dan menjalankan stasiun. Perangkat buatan berbagai negara harus bisa saling terhubung, mulai dari sambungan mekanis hingga jalur listrik dan data. Sejak November 2000, awak bergantian tinggal di ISS secara berkelanjutan."],
      ["Laboratorium yang jatuh bebas", "ISS menyelesaikan satu orbit dalam sekitar 90 menit. Di dalamnya, awak dan peralatan sama-sama jatuh bebas. Peneliti memanfaatkan kondisi mikrogravitasi ini untuk mengamati perilaku cairan, pertumbuhan tanaman, serta perubahan otot dan tulang selama perjalanan panjang."]
    ],
    takeaway: "Dalam 24 jam, ISS mengorbit sekitar 16 kali. Itulah sebabnya awaknya dapat melihat banyak matahari terbit dalam satu hari di Bumi.",
    sources: [["NASA · Fakta dan sejarah ISS","https://www.nasa.gov/international-space-station/space-station-facts-and-figures/"]]
  },
  2012: {
    slug: "curiosity",
    title: "Curiosity membaca jejak danau purba di Mars",
    lead: "Di tengah permukaan Mars yang kering, Curiosity mencari petunjuk tentang air. Salah satu petunjuk terpenting justru tersembunyi di dalam batu.",
    sections: [
      ["Turun dengan kabel", "Pada Agustus 2012, Curiosity mendarat di Kawah Gale. Pada tahap akhir pendaratan, wahana bermesin roket melayang di atas permukaan dan menurunkan rover dengan kabel. Setelah roda menyentuh tanah, kabel dilepas dan wahana pengantar terbang menjauh."],
      ["Mengapa batu lumpur penting?", "Di wilayah Yellowknife Bay, Curiosity menemukan batuan yang terbentuk dari endapan halus. Partikel sekecil itu dapat mengendap di dasar perairan yang tenang. Bentuk lapisan batu membantu ilmuwan menyusun gambaran tentang danau yang dahulu pernah ada di sana."],
      ["Laboratorium di atas roda", "Bor Curiosity mengambil serbuk dari bagian dalam batu yang lebih terlindung dari kondisi permukaan. Instrumennya menemukan mineral lempung dan unsur kimia yang penting bagi kehidupan. Temuan itu mendukung dugaan bahwa lingkungan purba di Gale pernah cocok untuk mikroba."]
    ],
    takeaway: "Lingkungan yang pernah layak huni belum membuktikan bahwa ada makhluk hidup di sana. Untuk menjawabnya, peneliti masih memerlukan bukti biologis.",
    sources: [["NASA · Temuan ilmiah Curiosity","https://science.nasa.gov/mission/msl-curiosity/science-highlights/"],["NASA · Pengeboran batu lumpur di Mars","https://science.nasa.gov/resource/view-into-john-klein-drill-hole-in-martian-mudstone/"]]
  },
  2021: {
    slug: "perseverance-webb",
    title: "Dua cara menelusuri masa lalu pada 2021",
    lead: "Perseverance menelusuri permukaan Mars. James Webb mengumpulkan cahaya dari ruang angkasa. Keduanya mencari jejak peristiwa yang terjadi jauh sebelum manusia ada.",
    sections: [
      ["Mencari jejak di delta sungai", "Pada Februari 2021, Perseverance mendarat di Kawah Jezero. Di sana, sebuah sungai purba pernah membawa sedimen ke danau dan membentuk delta. Endapan ini menarik bagi para peneliti karena dapat menyimpan jejak lingkungan masa lalu. Rover mengebor batuan dan menyimpan sampel dalam tabung."],
      ["Penerbangan di udara tipis", "Helikopter kecil Ingenuity ikut menumpang di bawah rover. Pada April 2021, Ingenuity berhasil lepas landas, melayang, lalu mendarat. Ini merupakan penerbangan bertenaga dan terkendali pertama di planet lain. Di udara Mars yang tipis, baling-baling harus berputar sangat cepat untuk menghasilkan gaya angkat yang cukup."],
      ["Mengumpulkan cahaya purba", "Pada Desember 2021, teleskop James Webb diluncurkan dari Bumi. Cermin utamanya terdiri dari 18 segmen berlapis emas yang bersama-sama membentuk bentang 6,5 meter. Webb mengamati cahaya inframerah, termasuk cahaya dari galaksi jauh yang panjang gelombangnya telah meregang akibat pemuaian alam semesta."]
    ],
    takeaway: "Batuan menyimpan rekaman lingkungan ketika terbentuk. Cahaya membawa informasi tentang keadaan objek saat cahaya itu dipancarkan.",
    sources: [["NASA · Perseverance","https://science.nasa.gov/mission/mars-2020-perseverance/"],["NASA · Teleskop James Webb","https://science.nasa.gov/mission/webb/"]]
  },
  2022: {
    slug: "artemis-1",
    title: "Artemis I menguji jalan pulang dari Bulan",
    lead: "Kursi awak Orion kosong ketika roket meluncur pada November 2022. Sebelum membawa manusia, tim ingin menguji perjalanan penuh dari peluncuran hingga pendaratan kembali.",
    sections: [
      ["Uji terbang terpadu", "Pada 16 November 2022, roket Space Launch System membawa kapsul Orion dari Kennedy Space Center. Artemis I memberi tim kesempatan menguji kerja roket, wahana, dan sistem pendukung di darat dalam satu misi tanpa awak."],
      ["Mengitari Bulan", "Orion melintas dekat Bulan dan memasuki orbit jauh dengan arah gerak berlawanan terhadap arah Bulan mengitari Bumi. Dalam perjalanan ini, tim memeriksa kemampuan navigasi, pasokan daya, dan komunikasi wahana pada jarak yang jauh dari Bumi."],
      ["Ujian terakhir di atmosfer", "Sekembalinya dari Bulan, Orion memasuki atmosfer Bumi dengan kecepatan mendekati 40.000 kilometer per jam. Udara yang tertekan di depan kapsul menjadi sangat panas. Perisai panas melindungi bagian dalamnya, lalu parasut memperlambat penurunan hingga Orion mendarat di Samudra Pasifik pada 11 Desember 2022."]
    ],
    takeaway: "Perisai panas dan parasut bekerja pada tahap berbeda. Perisai melindungi kapsul saat masuk atmosfer, lalu parasut mengurangi kecepatan menjelang pendaratan.",
    sources: [["NASA · Artemis I","https://www.nasa.gov/mission/artemis-i/"]]
  }
};
