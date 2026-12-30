# NEXITA — Jelajah Tata Surya

NEXITA adalah aplikasi web belajar astronomi dalam Bahasa Indonesia dan Inggris. Pelajar bisa menjelajahi delapan planet, mencoba eksperimen, dan menguji pemahaman lewat kuis dan misi. Aplikasi dapat digunakan di desktop, tablet, dan ponsel.

[Buka NEXITA](https://www.nexita.my.id/) · [Jalankan secara lokal](#menjalankan-secara-lokal) · [Panduan akun](AKUN.md)

## Mulai menjelajah

Pilih **ID** atau **EN** di layar sambutan, lalu tekan **Mulai**. Pada kunjungan pertama, kamu bisa mengikuti tur delapan langkah atau memilih **Lewati**. Tur bisa dibuka lagi lewat **Pengaturan → Ulangi tur**.

Untuk percobaan pertama, buka **Banding**, pilih Bumi dan Jupiter, lalu ganti **Seukuran** ke **Skala asli**. Perhatikan perubahan ukuran Bumi. Setelah itu, buka **Orbit** dan percepat waktu untuk melihat perbedaan lama revolusi kedua planet.

## Halaman dan fitur

| Halaman | Yang bisa dilakukan |
| --- | --- |
| Beranda | Pilih planet, baca fakta singkat, hitung berat badan, dan coba simulasi pengiriman sinyal. |
| Eksplorasi | Lihat planet dalam 2D atau 3D. Dalam mode 3D, putar dan perbesar planet, tampilkan sumbu atau khatulistiwa, lalu pilih titik info untuk melihat gambar dan penjelasan. |
| Belajar | Pelajari enam bab astronomi melalui bacaan, video, dan latihan di akhir bab. |
| Orbit | Amati pergerakan planet, ubah kecepatan waktu, jeda simulasi, dan periksa data planet. |
| Banding | Bandingkan dua planet berdasarkan ukuran, ciri fisik, orbit, berat badan, dan tinggi lompatan. |
| Lab | Coba eksperimen energi wahana, gerhana Matahari, dan lemparan gravitasi. |
| Sejarah | Baca sembilan kisah penjelajahan antariksa, dari Sputnik 1 hingga Artemis I. |
| Komando | Pimpin empat awak menuju Mars dan ambil keputusan yang memengaruhi persediaan, keselamatan, dan semangat kru. |
| Kuis | Pilih tingkat Mudah, Sedang, atau Sulit sebelum memulai latihan dari bank berisi 75 soal. |
| Misi | Cari 10 misi berdasarkan nama, tujuan, atau langkah. Filter berdasarkan kesulitan dan lihat estimasi waktu 8–30 menit. |
| Akun | Atur nama pengguna dan foto profil, pantau progres belajar, serta lihat XP, level, dan penghargaan. |
| Peringkat | Lihat tiga peserta teratas dan daftar peringkat. Pemilik akun bisa memilih untuk ikut tampil atau keluar dari peringkat. |
| Tentang | Kenali tujuan NEXITA, pengalaman belajar yang tersedia, dan sumber materi. |
| Pengaturan | Ubah bahasa, mode grafis, kualitas tekstur, animasi, kepadatan bintang, label orbit, suara penghargaan, dan notifikasi. |

Di ponsel, gunakan navigasi bawah untuk membuka lima halaman utama. Halaman lain tersedia di menu **Lainnya**. Mode grafis **Otomatis** mengutamakan 2D di layar kecil. Jika perangkat mendukung, kamu bisa mengaktifkan 3D di Eksplorasi. **Hemat daya** memakai 2D dan menonaktifkan efek berat.

## Mode tamu dan akun online

- **Tamu** bisa menjelajahi planet, membaca materi, mencoba simulasi, dan berlatih kuis. Progres latihan tamu tidak disimpan sebagai progres akun.
- **Pengguna yang masuk** dengan Google atau kode OTP email bisa mengerjakan misi, memperoleh XP dan lencana, serta melanjutkan progres di perangkat lain dengan akun yang sama. Preferensi tampilan tetap tersimpan di browser masing-masing.
- **Masukan** bisa dikirim dari bagian bawah layar sambutan. Saat layanan online aktif, tamu dapat mengirim masukan secara anonim. Masukan pengguna yang masuk terhubung dengan akunnya.

## Menjalankan secara lokal

Jalankan perintah dari folder yang berisi `index.html` dan `api/`. Antarmuka dapat dijalankan tanpa proses build.

### Pratinjau sebagai tamu

Gunakan ekstensi Live Server di VS Code atau jalankan server statis dengan Python 3.

```sh
python -m http.server 8000
```

Buka [localhost:8000](http://localhost:8000/). Untuk langsung menguji suatu halaman, gunakan alamat seperti [#orbit](http://localhost:8000/#orbit) atau [#eksplorasi/bumi](http://localhost:8000/#eksplorasi/bumi).

Server statis tidak menjalankan fungsi `/api/account-config`. Untuk menguji login, sinkronisasi, peringkat, dan pengiriman masukan, gunakan konfigurasi berikut.

### Fitur online dengan Supabase dan Vercel

1. Siapkan proyek Supabase. Untuk basis data baru, jalankan migrasi di bawah secara berurutan melalui SQL Editor. Untuk proyek yang sudah berjalan, periksa migrasi yang sudah diterapkan sebelum menjalankan sisanya.
2. Aktifkan Google OAuth dan OTP email **6 digit**. Sesuaikan URL pengalihan dengan alamat aplikasi. Ikuti [panduan autentikasi dan SMTP](AKUN.md) dan gunakan [template OTP](supabase/templates/otp.html) untuk email pendaftaran dan masuk.
3. Tautkan folder proyek ke Vercel. Isi kedua variabel berikut untuk lingkungan yang digunakan, termasuk **Development** untuk pengujian lokal.
4. Dengan Vercel CLI terpasang, jalankan `vercel dev` dan buka alamat yang ditampilkan di terminal. Untuk pengujian lokal, pastikan alamat tersebut terdaftar di konfigurasi pengalihan Supabase.

| Variabel | Nilai |
| --- | --- |
| `SUPABASE_URL` | URL proyek seperti `https://PROJECT_REF.supabase.co` |
| `SUPABASE_PUBLISHABLE_KEY` | Kunci publik proyek berawalan `sb_publishable_` |

Fungsi [account-config.js](api/account-config.js) meneruskan URL dan kunci publik ke browser. Jika `/api/account-config` mengembalikan `{"configured":false}`, periksa nama, nilai, dan lingkungan kedua variabel. Jangan gunakan kunci `service_role`, kata sandi basis data, atau rahasia OAuth di frontend.

### Urutan migrasi

| Urutan | Skrip | Fungsi |
| --- | --- | --- |
| 1 | [progress.sql](supabase/migrations/202612260001_progress.sql) | Progres belajar per akun |
| 2 | [profiles.sql](supabase/migrations/202612280001_profiles.sql) | Profil dan penyimpanan foto |
| 3 | [rankings.sql](supabase/migrations/202612290001_rankings.sql) | Keikutsertaan dan daftar peringkat |
| 4 | [ranking_avatars.sql](supabase/migrations/202612290002_ranking_avatars.sql) | Foto profil peserta di peringkat |
| 5 | [feedback.sql](supabase/migrations/202612300001_feedback.sql) | Penyimpanan masukan dan pembatasan frekuensi pengiriman |

## Struktur dan teknologi

NEXITA menggunakan HTML, CSS, dan JavaScript dengan navigasi berbasis hash. Three.js r128 dan Supabase JS 2.121.0 tersedia secara lokal di [js/vendor/](js/vendor/). Tailwind CSS, GSAP, ScrollTrigger, Google Fonts, dan video YouTube memerlukan koneksi internet untuk dimuat.

| Lokasi | Isi |
| --- | --- |
| [index.html](index.html), [css/](css/) | Struktur halaman, tampilan responsif, dan animasi |
| [js/app.js](js/app.js), [js/tour.js](js/tour.js) | Navigasi, simulasi, misi, pengaturan, dan tur pengenalan |
| [js/focus.js](js/focus.js), [assets/](assets/) | Eksplorasi 3D, tekstur, gambar 2D, dan foto titik info |
| [js/lab.js](js/lab.js), [js/experiments.js](js/experiments.js), [js/lab-probe.js](js/lab-probe.js) | Materi dan simulasi Lab |
| [js/quiz-bank.js](js/quiz-bank.js), [js/history-readings.js](js/history-readings.js) | Bank soal dan bacaan sejarah |
| [js/account.js](js/account.js), [js/profile.js](js/profile.js), [js/rewards.js](js/rewards.js) | Autentikasi, profil, progres, peringkat, dan penghargaan |
| [js/i18n.js](js/i18n.js), [js/i18n-en.js](js/i18n-en.js) | Pergantian bahasa dan terjemahan Inggris |
| [api/](api/), [supabase/](supabase/) | Fungsi Vercel, migrasi SQL, dan template email |

## Sumber dan atribusi

Rujukan materi astronomi dan misi antariksa tersedia di halaman **Tentang**. Tekstur planet dari Solar System Scope digunakan dengan lisensi CC BY 4.0. Lihat [kredit tekstur planet](assets/maps/CREDITS.md) untuk rincian aset dan [lisensi pustaka lokal](js/vendor/) untuk Three.js dan Supabase JS.
