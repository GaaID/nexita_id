# Mengaktifkan akun NEXITA

Front-end menggunakan Supabase JS 2.121.0 dari paket resmi `@supabase/supabase-js` dengan lisensi di `js/vendor`. Fungsi Vercel `/api/account-config` hanya mengirim URL dan publishable key. Tanpa konfigurasi, hanya mode tamu yang tersedia. Membuka HTML langsung atau memakai Live Server saja tidak menjalankan fungsi Vercel.

## 1. Supabase

- Buat atau pilih proyek Supabase untuk NEXITA. Jalankan [migrasi progres](supabase/migrations/202612260001_progress.sql) satu kali di SQL Editor. Periksa bahwa tabel `public.nexita_progress` memiliki RLS aktif dan kebijakan `own_progress`.
- Di Authentication → URL Configuration, isi Site URL dengan alamat HTTPS utama NEXITA. Tambahkan alamat yang sama dengan garis miring akhir ke Redirect URLs. Untuk pengujian lokal, tambahkan `http://localhost:3000/` bila memakai port 3000. Jika membuka lewat `/index.html`, tambahkan URL lengkap itu juga. Gunakan origin yang konsisten selama login.
- Aktifkan pendaftaran pengguna baru dan provider Email. Atur panjang OTP menjadi 6 digit, masa berlaku misalnya 10 menit dan jeda permintaan minimal 60 detik. Pertahankan batas laju di server.
- Di Email Templates, gunakan kode di template Magic Link atau OTP dan Confirm signup. Contoh isi email berikut bisa dipakai untuk keduanya.

```html
<h2>Kode masuk NEXITA</h2>
<p>Masukkan kode ini di halaman NEXITA untuk melanjutkan.</p>
<p style="font-size:28px;letter-spacing:5px"><strong>{{ .Token }}</strong></p>
<p>Jangan bagikan kode ini. Abaikan email jika kamu tidak meminta kode.</p>
```

## 2. Pengiriman email ke pengguna umum

- Verifikasi domain pengirim atau subdomain khusus di Resend dengan catatan DNS yang ditampilkan Resend. Pertahankan catatan layanan email lain yang masih dipakai.
- Aktifkan Custom SMTP di Supabase, lalu isi alamat pengirim terverifikasi, nama NEXITA, server, port, username dan password dari penyedia SMTP. Simpan kredensial SMTP hanya di pengaturan Supabase.
- Uji ke alamat di luar tim proyek. [Panduan SMTP Supabase](https://supabase.com/docs/guides/auth/auth-smtp)

## 3. Google

- Di Google Auth Platform, atur branding dan audiens. Buat OAuth client bertipe Web application. Tambahkan origin HTTPS utama ke Authorized JavaScript origins dan origin lokal untuk pengujian.
- Salin callback dari provider Google di Supabase ke Authorized redirect URIs di Google. Biasanya berbentuk `https://PROJECT_REF.supabase.co/auth/v1/callback`.
- Tempel Client ID dan Client Secret di provider Google pada Supabase dan aktifkan providernya. Jika aplikasi Google masih dalam mode pengujian, tambahkan akun penguji sesuai pengaturan audiens. [Panduan Google Supabase](https://supabase.com/docs/guides/auth/social-login/auth-google)

## 4. Vercel

Pastikan root proyek memuat `index.html` dan folder `api`. Atur dua variabel di Settings → Environment Variables untuk lingkungan yang ingin diuji.

| Nama | Isi |
| --- | --- |
| `SUPABASE_URL` | URL proyek, misalnya `https://PROJECT_REF.supabase.co` |
| `SUPABASE_PUBLISHABLE_KEY` | Publishable key yang berawalan `sb_publishable_` |

Jangan tambahkan service role, secret key, password database, atau rahasia OAuth ke kode browser. Lakukan deployment baru setelah variabel disimpan. Untuk menjalankan lokal gunakan `vercel dev` dari proyek yang sudah ditautkan dengan variabel Development yang sesuai.

## 5. Pemeriksaan sebelum diluncurkan

1. Periksa `/api/account-config`. Jika respons berisi `configured: false`, periksa format kedua variabel dan deployment aktif.
2. Uji Google, OTP pengguna baru, OTP salah, kirim ulang, masuk kembali, dan keluar. Gunakan browser yang sama selama pengalihan Google.
3. Selesaikan materi, tunggu status tersimpan di Profil, lalu masuk di perangkat kedua. Pastikan progres kembali dan tidak muncul pada akun lain.
4. Tamu bisa membaca materi dan berlatih kuis tanpa XP. Misi, lencana, dan penyimpanan progres memerlukan akun online. Data profil lokal lama tidak dibaca, dihapus, atau diunggah.
5. Bila dua perangkat mengubah progres bersamaan, buka Profil dan pilih Gabungkan perubahan sebelum menutup halaman. Penggabungan memakai nilai tertinggi untuk XP dan statistik, serta gabungan daftar materi dan lencana.

Pengaturan tampilan tetap lokal. Progres berasal dari browser pengguna dan tidak ditujukan sebagai bukti skor kompetisi. Nama tampilan bisa diubah di Kelola akun. Penghapusan akun online belum disediakan.
