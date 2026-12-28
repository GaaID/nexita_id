# Peta planet NEXITA

Peta dari [Solar System Scope](https://www.solarsystemscope.com/textures/) digunakan berdasarkan [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Peta ini merupakan visualisasi dengan warna yang disesuaikan. Sumber peta Bumi mencakup NASA Blue Marble.

Paket JavaScript per planet menyimpan data gambar sebagai URL base64 agar WebGL dapat memuatnya saat index.html dibuka langsung dari perangkat. Gambar diambil dari https://www.solarsystemscope.com/textures/download/ dengan nama berikut.

- 8k_mercury.jpg, 8k_earth_daymap.jpg, 8k_mars.jpg, 8k_jupiter.jpg, 8k_saturn.jpg dikonversi menjadi JPEG 4096 × 2048.
- 4k_venus_atmosphere.jpg, 2k_uranus.jpg, 2k_neptune.jpg dipertahankan pada ukuran asal.
- 2k_earth_normal_map.tif dan 2k_earth_specular_map.tif dikonversi ke PNG.
- 2k_earth_clouds.jpg, 2k_earth_nightmap.jpg dan 2k_saturn_ring_alpha.png digunakan pada ukuran asal.

Pencahayaan, orientasi, pergerakan awan dan bayangan dihasilkan oleh renderer NEXITA.

Varian low dan medium berasal dari peta yang sama, diperkecil hingga lebar maksimum 1024 dan 2048 piksel. Peta yang diperkecil dikodekan ulang sebagai WebP.
Gambar WebP transparan di assets/flat adalah hasil render model NEXITA dari peta ini untuk tampilan 2D.
