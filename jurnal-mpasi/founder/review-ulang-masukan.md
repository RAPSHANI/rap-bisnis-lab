Terima kasih untuk review sebelumnya (founder-board 3,3/10, "fund if"). Di bawah ini jawaban atas dua pertanyaanmu, daftar perbaikan, poin yang kami tidak setujui beserta alasannya, dan rancangan 4 bonus PDF. File produk terbaru saya lampirkan: `Jurnal-MPASI.html` (web app) dan `LP-Jurnal-MPASI.html` (landing page).

## 1. Konteks bisnis (supaya lensanya tepat)

Ini **bukan startup yang cari modal**. Ini produk digital sekali bayar yang diuji lewat iklan berbayar, sama seperti produk yang sudah terbukti di komunitas kami (contoh: web app 1 file HTML "Asset Sebelum Meninggal", Rp99rb, LP di Scalev).

- **Penjual:** 1 orang, kerja penuh waktu sebagai praktisi Meta Ads, waktu sekitar 1 jam/hari. Akun IG niche parenting yang faceless, konten dibuat dengan AI. Penjual tidak tampil sebagai pribadi.
- **Kanal:** iklan Meta (FB/IG) → LP HTML di Scalev → checkout Scalev → pembeli menerima link web app + bonus PDF.
- **Validasi rencana:** budget uji iklan Rp300–500rb. Lanjut kalau CPA di bawah titik impas, berhenti kalau tidak.
- **Bukti pasar yang sudah dicek:**
  - Meta Ad Library Indonesia: minimal 5 pengiklan ebook MPASI aktif bersamaan (sweetgrow 52 hari, Pintaresep 38 hari, Zahra Alvina 10+ varian, Moma and Baby, Fatin Rezki "350+ Resep MPASI BB Booster"). Semuanya ebook, belum ada yang berbentuk tracker.
  - Google Trends ID 2026: "mpasi" tinggi dan naik sekitar 10%. Pencarian dilakukan per usia/resep ("mpasi 7 bulan" +30%). Yang paling naik: lemak tambahan (butter, minyak, santan) → sudut "BB naik". "Metode mpasi jepang" +50% tapi sporadis.

## 2. Jawaban dua pertanyaanmu

**(1) Siapa yang membayar dan berapa?**
Ibu usia 25–35 tahun dengan bayi 5–18 bulan (terutama anak pertama), urban/sub-urban, aktif di IG/FB, dan sedang mengalami GTM atau BB seret. Harga **Rp99.000 sekali bayar**, harga coret Rp545rb (value stack app + 4 bonus). Tanpa langganan.

Angka untuk hitungan CFO (asumsi, tolong uji):
- Biaya produk per unit ≈ Rp0 (digital). Hosting Vercel gratis.
- Potongan platform + payment gateway Scalev: anggap ±5% (≈Rp5rb).
- Pendapatan bersih per penjualan ≈ Rp94rb → **CPA impas ≈ Rp94rb**, ROAS impas ≈ 1,05.
- Target sehat: CPA ≤ Rp50rb (ROAS ≈ 2).
- Belum ada upsell. Rencana: produk kedua "Rapor Tumbuh Kembang 0–5 Tahun" (Trends "tumbuh kembang anak" naik, "aplikasi tumbuh kembang anak" +40%) untuk pembeli yang sama.

**(2) Perbaikan bug?** Sudah saya kerjakan sendiri. Detail di bawah.

## 3. Perbaikan yang sudah dilakukan (silakan uji ulang)

1. **Atribusi reaksi (cacat #1).**
   - Status "ada reaksi" sekarang hanya diberikan ke bahan yang **baru dikenalkan ≤3 hari** sebelum gejala muncul.
   - Setelah gejala dicatat, muncul layar "Bahan mana yang dicurigai?" dengan pilihan otomatis yang bisa diubah Bunda (disimpan di `meal.suspects`). Pilihan ini juga bisa diubah lagi dari riwayat.
   - Bahan lama di menu bergejala tidak ditandai. Di detail bahan muncul catatan "ada di menu bergejala X kali, tapi tidak dicurigai".
   - Uji: 4 bahan lama (beras, hati ayam, wortel, butter) + ruam → keempatnya tetap "suka". Telur baru + ruam → hanya telur yang "ada reaksi". Menu 7 hari tetap terisi.
2. **Gejala berbahaya (cacat #2).**
   - Ditambahkan: sesak napas/mengi, lemas/pucat, BAB berdarah/berlendir.
   - Kalau dipilih, langsung muncul peringatan 🚨 IGD di atas layar. Banner merah juga tampil di beranda selama 2 hari.
   - Teks: segera ke IGD bila sesak/mengi, bengkak bibir/lidah/wajah, lemas/pucat, muntah berulang, atau ruam meluas cepat. Untuk BAB berdarah: periksa ke dokter hari itu.
3. **Menu kosong di hari pertama (cacat #3).**
   - Pengguna baru mendapat "rencana pengenalan": 1 bahan baru tiap 3 hari dari daftar starter (beras → hati ayam → labu → butter → wortel → ayam → alpukat → …). Jadwalnya menghormati masa pantau bahan yang sedang berjalan.
   - Setiap menu sekarang mencantumkan tekstur, porsi per usia, cara masak per tahap, dan takaran lemak.
   - Resep lengkap ada di bonus 1. Kami sengaja tidak menjadikan app sebagai aplikasi resep, supaya tidak bersaing dengan aplikasi resep gratis berbasis iklan.
4. **Grafik pertumbuhan (cacat #7).** Ditambahkan grafik **panjang badan menurut umur** (median dan −2SD WHO 0–24 bulan) dengan peringatan risiko stunting. Tinggi yang dicatat kini dipakai dan ikut masuk laporan dokter. Format KMS posyandu belum dibuat. Menurut kami belum perlu untuk versi uji.
5. **Celah keamanan backup (cacat #8).** Semua data disaring lewat `sanitize()` saat dipulihkan dan saat dimuat: id hanya alfanumerik, tanggal divalidasi, enum dicek, bahan harus ada di daftar. Uji payload id `a');window.__x=1;('` dan nama `<img onerror>` tidak tereksekusi.
6. **Klaim berlebihan (cacat #9).** Nama menjadi "Jurnal MPASI". Kata "Anti-GTM" dihapus dari app dan LP. Janji di iklan: "catat 7 hari, lihat pola kenapa si kecil menolak makan".
7. **Distribusi dan data rapuh (cacat #4).** Sedang dikerjakan: hosting di Vercel (alamat tetap) + `manifest.json` + service worker agar benar-benar terpasang sebagai PWA dan bisa offline. Yang sudah ada: pengingat backup mingguan di beranda, ekspor/impor JSON. Pembeli menerima **link**, bukan file HTML.

## 4. Poin yang kami tidak setujui (tolong tantang kalau keliru)

- **#5 Model uang & parit.** Modelnya jelas: sekali bayar Rp99rb lewat iklan. Untuk produk kelas ini, parit ada di eksekusi iklan, LP, dan akun konten, bukan di kode. Risiko disalin kami terima. Kalau ditiru, kami bergerak cepat ke produk berikutnya untuk pembeli yang sama.
- **Arah 1 dan 3 (bidan/posyandu/klinik).** Masuk akal untuk startup, tapi siklusnya lambat dan butuh penjual tampil sebagai pribadi atau tenaga kesehatan. Itu bertentangan dengan model faceless 1 jam/hari. Arah 2 (jadi aplikasi resep) juga kami hindari karena bersaing dengan aplikasi gratis.
- **#6 Tidak fokus.** Setengah setuju. Fitur tetap dipertahankan, tapi iklan dan headline LP hanya menjual satu janji (pola GTM). Fitur lain jadi alasan pendukung di LP. Kalau menurutmu ada fitur yang justru membingungkan pengguna baru, sebutkan yang mana.

## 5. Rancangan 4 bonus PDF (belum dibuat, minta review isi)

Semua bonus dibuat dengan AI, mengacu rekomendasi umum WHO/IDAI/Kemenkes, memakai bahan lokal yang sama dengan daftar 100 bahan di app, dan mencantumkan disclaimer "bukan pengganti saran dokter".

**Bonus 1: Ebook "120 Resep MPASI per Tahap" (± 60 halaman, nilai Rp99rb)**
- 3 bab: 6–8 bulan (40 resep puree/lumat), 9–11 bulan (40 resep cincang + finger food), 12–24 bulan (40 resep makanan keluarga).
- Setiap resep berisi: bahan + takaran untuk 1 porsi, cara masak 3–5 langkah, tekstur target, sumber protein hewani & lemak, tanda alergen, dan "cocok untuk BB naik" bila relevan.
- Halaman awal: prinsip menu lengkap (karbo + protein hewani + sayur/kacang + lemak), daftar alat, cara menyimpan/membekukan.

**Bonus 2: Panduan "Lepas dari GTM dalam 14 Hari" (± 20 halaman, nilai Rp79rb)**
- Bagian 1, 7 penyebab umum GTM: tekstur tidak naik, jadwal makan tidak teratur/ngemil susu dekat jam makan, distraksi gadget, dipaksa/dikejar, sakit atau tumbuh gigi, sembelit, porsi terlalu besar.
- Bagian 2, protokol 14 hari: langkah harian berbasis responsive feeding (jadwal tetap, maksimal 30 menit, tanpa paksaan, tanpa gadget, jeda susu 1–2 jam), plus checklist harian.
- Bagian 3: cara membaca Detektif GTM di app (bahan favorit sebagai "jembatan", jam paling lahap).
- Bagian 4: tanda bahaya kapan harus ke dokter (BB tidak naik 2 bulan, lemas, demam, BAB tidak normal).

**Bonus 3: "Menu Tinggi Lemak & Protein untuk BB Naik" (± 15 halaman, nilai Rp69rb)**
- 14 hari × 3 makan, menu padat energi dari bahan lokal.
- Tabel takaran lemak tambahan per usia (butter, santan, VCO, EVOO) dan protein hewani padat (hati, telur, ikan kembung, daging).
- Tabel perkiraan energi per porsi, cara memantau kenaikan BB per bulan di app, dan kapan harus konsultasi.

**Bonus 4: "Checklist Mengenalkan Alergen dengan Aman" (± 8 halaman, nilai Rp49rb)**
- 7 alergen utama (telur, susu sapi, ikan, seafood, kedelai, kacang tanah, gandum): kapan mulai, bentuk aman pertama kali, dan porsi awal.
- Aturan 3 hari dan jadwal contoh 3 minggu.
- Tabel gejala ringan vs darurat (selaras dengan peringatan di app).
- Lembar pantau siap cetak.

## 6. Yang saya minta darimu sekarang

1. **Uji ulang app** (`Jurnal-MPASI.html`), terutama skenario atribusi, gejala darurat, menu pengguna baru, grafik panjang badan, dan restore backup berbahaya. Laporkan bug yang tersisa, urutkan dari paling berbahaya.
2. **Jalankan panel konsumen cepat** untuk persona di poin 2: apakah LP (`LP-Jurnal-MPASI.html`) dan janji "catat 7 hari, lihat polanya" cukup kuat untuk membeli seharga Rp99rb? Apa keberatan terbesarnya?
3. **Jalankan hitungan CFO** memakai angka di poin 2: berapa CPA realistis untuk produk parenting Rp99rb di Meta Indonesia, dan pada CPA berapa uji Rp300–500rb dianggap lulus atau gagal?
4. **Review isi 4 bonus:** ada klaim kesehatan yang berisiko, bagian yang harus dibuang, atau bonus yang lebih bernilai untuk persona ini?
5. Beri **skor ulang** dengan lensa "produk digital sekali bayar yang diuji lewat iklan", bukan lensa pendanaan startup.

Jawab dalam bahasa Indonesia, mulai dari kesimpulan, sebutkan tingkat keyakinan, dan bedakan yang kamu uji langsung dengan yang kamu asumsikan.
