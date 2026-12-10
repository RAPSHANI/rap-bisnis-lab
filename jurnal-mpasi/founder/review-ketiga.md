# Jurnal MPASI: review ketiga (v3), target harga Rp100rb ke atas

## Kesimpulan

**Fitur tambahan tidak membuat produk ini layak Rp129rb. Yang menggeser harga wajar hanyalah ahli gizi bernama dengan STR, lalu testimoni asli.** Keyakinan: sedang. Panel adalah simulasi LLM, n=10 per skenario, tetapi arahnya konsisten di semua ukuran.

- Tambah 4 fitur (resep di app, daftar belanja ke WA, ringkasan ke pengasuh, kartu alergi) tanpa ahli gizi: median "mulai mahal" hanya naik dari Rp75rb ke Rp79rb. 6 dari 10 orang menyebut Rp129rb "terlalu mahal".
- Fitur yang sama ditambah ahli gizi bernama: "mulai mahal" naik ke Rp99rb, "terlalu mahal" naik ke Rp150rb. Alasan "tidak percaya" turun dari 8 ke 4 dari 10.
- Tetap 0 dari 30 yang membeli. Penghalang terakhirnya testimoni ibu sungguhan dan rasa takut data hilang, bukan fitur.

**Rekomendasi: luncurkan dengan ahli gizi + 3 tambahan kecil di Rp99rb, sebagai harga perkenalan yang jujur ("Rp99rb untuk 100 pembeli pertama, lalu Rp129rb").** Tambahkan order bump Rp35rb. Naikkan ke Rp129rb setelah ada ≥10 testimoni asli dan CPA di Rp99rb ≤Rp60rb. Keyakinan: sedang.

Skor dengan lensa yang sama ("produk digital sekali bayar yang diuji lewat iklan"): **6,5/10** (review kedua 6/10). Produknya hampir siap. Penawarannya belum: masalah kepercayaan belum terjawab dan masih ada placeholder.

---

## 1. Kondisi sekarang

### Yang saya uji langsung (Chromium, file://, 0 error JS)

| Uji | Hasil |
|---|---|
| Rencana awal user 6 bulan | LULUS. Hari 1 beras + hati ayam, hari 3 labu, banner menjelaskan |
| Reaksi tertunda (udang kemarin, ruam hari ini) | LULUS. Udang terpilih otomatis sebagai tersangka, beras/labu tetap "suka" |
| Petunjuk darurat saat chip sesak/bengkak/lemas/muntah berulang | LULUS. Teks 🚨 muncul di bawah chip |
| Validasi BB 1,5–25 kg, PB 40–130 cm | LULUS. 665 cm dan 78 kg ditolak |
| Restore file jahat (XSS, `__proto__`, PB 1e9) | LULUS. Tidak ada eksekusi, kunci berbahaya dibuang, PB jadi null |
| Mode `?demo` | LULUS. Data contoh lengkap, terpisah dari data asli, direset saat dibuka ulang |

### Bug dan risiko baru

1. **Bug sedang: alur awal yang direkomendasikan app sendiri bisa mengunci menu.** Beras dan hati ayam dikenalkan di hari yang sama. Ruam keesokan harinya membuat keduanya terpilih otomatis sebagai tersangka, sehingga keduanya ditandai "reaksi". Akibatnya menu tidak punya karbo dan protein ("tambahkan protein hewani yang sudah dikenalkan" di setiap jam makan), sementara bahan baru berikutnya labu, bukan protein. Perbaikan (±1 jam dengan AI):
   - Jangan pilih otomatis kalau ada ≥2 bahan baru di hari yang sama. Minta ibu memilih.
   - Kalau belum ada protein hewani yang aman, dahulukan protein hewani berikutnya di antrean (misalnya daging sapi atau dada ayam).
   - Pertimbangkan hari 1 = beras saja, hari 2 = hati ayam. Tetap pantau gejala, dan biarkan ahli gizi yang memutuskan.
2. **Placeholder:** `LP_URL` di bar demo (tautan "Dapatkan versi lengkap" saat ini mengarah ke teks "LP_URL"). Juga `CHECKOUT_URL`, `DEMO_URL`, `WA_ADMIN` di LP. Ini penghalang iklan nomor satu.
3. **Belum saya uji:** `manifest.webmanifest` dan `sw.js` tidak ikut diunggah, jadi offline dan "tambah ke layar utama" belum saya verifikasi. Uji di 1 Android dan 1 iPhone setelah deploy.
4. **Klaim yang berisiko untuk review iklan Meta (LP ikut diperiksa):**
   - Label tab app "Grafik panjang/tinggi badan (cek stunting)" → ganti menjadi "Grafik panjang badan (acuan WHO)".
   - LP: "tanda risiko stunting" dan mode/label resep "BB naik" → "Mode tinggi energi (lemak & protein tambahan)" dan "resep padat energi".
   - Peringatan di dalam app yang menyarankan ke dokter/puskesmas sudah tepat; pertahankan.
5. **Takut data hilang** muncul di 8 dari 30 jawaban panel. Backup sudah ada (tombol + pengingat 7 hari), tetapi berupa file unduhan. Ibu tidak tahu file itu ke mana.
6. `COOK[12]` "Garam/gula sangat sedikit boleh" harus sama dengan isi bonus resep. Minta ahli gizi menyeragamkan.

---

## 2. Tambahan yang dipilih (dampak ke keputusan beli per jam kerja)

Prinsip dari panel: fitur menambah alasan memakai, bukan alasan membeli. Pilih yang murah, mudah didemokan di iklan, dan menjawab keberatan yang muncul.

| # | Tambahan | Keberatan yang dijawab | Jam penjual (dibantu AI) | Risiko | Tempat |
|---|---|---|---|---|---|
| 1 | **Peninjau ahli gizi bernama + STR**, tampil di LP, di app (halaman "Tentang"), dan di sampul bonus. Ideal: 1 video 30–60 detik dari ahlinya | "Siapa yang bikin?", "Takut info tidak akurat" (alasan utama 8/10 di Rp99rb) | 1–2 jam (cari, brief, kirim bahan). Tunggu 3–7 hari | Jalur kritis: mulai hari 1. Fee ESTIMASI Rp1,5–3jt. Kontrak harus jelas: apa yang ditinjau, izin nama tampil, tidak menjanjikan hasil | LP + app + bonus |
| 2 | **Backup 1 ketuk ke WhatsApp/Drive** (Web Share API dengan file; di iPhone atau browser lama tetap unduh) + teks LP "Data aman: backup sekali ketuk ke WA sendiri" | "Datanya hilang nggak?" | 0,5–1 jam | Rendah. Uji di Android dan iPhone | App + LP |
| 3 | **Modul "Kirim ke WA"**: (a) daftar belanja minggu ini dari menu 7 hari, (b) ringkasan makan hari ini untuk pengasuh/nenek. Keduanya cukup teks `wa.me/?text=` | "Nggak sempat mencatat" (pengasuh ikut), "suami tidak tahu harus beli apa". Juga bahan iklan yang mudah divisualkan | 1–1,5 jam | Rendah. Tanpa server | App |
| 4 | **Kartu tindakan alergi** 1 halaman (gejala ringan vs darurat, apa yang dilakukan, nomor darurat diisi sendiri), bisa dicetak atau disimpan sebagai gambar | Cemas soal alergen | 1 jam + tinjauan ahli | Sedang: isi kesehatan. Wajib ditinjau. Bahasa "segera ke IGD/fasilitas kesehatan", bukan tata laksana | App (tombol cetak) |
| 5 | **Resep di dalam app** terhubung ke menu dan bahan aman. **Tunda** kecuali ebook 50 resep sudah selesai dan ditinjau | "Resep bisa cari gratis" (panel tetap bilang gratis) | 2–3 jam jika ebook sudah jadi | Sedang: isi resep harus ditinjau | App (fase 2) |

Total untuk #1–#4: ±4–5,5 jam penjual. Cukup untuk 7 hari bersama perbaikan bug dan LP.

**Ditunda atau dibuang dari daftar A–K:**
- **I. Mode "BB seret 30 hari": jangan dibuat.** Berisiko klaim kesehatan dan iklan, dan bisa membuat orang tua menunda ke dokter. Kalau BB seret, app cukup menyarankan ke nakes (sudah ada).
- **H. Notifikasi PWA:** tanpa server tidak andal (iOS terbatas). Ganti dengan pengingat "simpan ke layar utama" dan backup.
- **D. "Kode titip"/sinkron antar-HP:** risiko konflik data 6–10 jam. Versi teks ke WA (#3) sudah menjawab 80% kebutuhannya.
- **G. Pelacak minum/BAB:** menambah layar, tidak menambah alasan membeli.
- **F. Finger food/milestone:** cocok untuk produk upsell, bukan produk utama.
- **C. Batch & freezer:** jadikan order bump PDF (lihat §5).

---

## 3. Yang perlu dibuang atau disembunyikan

- **Placeholder** `LP_URL`, `CHECKOUT_URL`, `DEMO_URL`, `WA_ADMIN`.
- **Kata "stunting" dan "BB naik" di judul, label tab, dan headline LP.** Ganti dengan "acuan WHO", "padat energi", "pantau bersama nakes".
- **Bagian peninjau yang di-comment di LP:** aktifkan hanya setelah ahli gizi setuju dan namanya resmi. Jangan pakai nama sementara.
- **Fitur yang jarang dipakai di menu utama:** sembunyikan di "Lainnya" agar layar pertama hanya berisi Catat makan, Menu, dan Grafik. Panel menilai "takut ribet mencatat" sebagai keberatan nyata.
- **Jangan tampilkan testimoni buatan atau angka pembeli yang tidak nyata.** Lebih baik kosong daripada palsu; satu temuan palsu menghancurkan kepercayaan, dan itu keberatan utama di produk ini.

---

## 4. Harga

### Panel: 3 skenario × 10 pembeli (persona sama, seed 2026)

| Skenario | Beli | Alasan menolak | "Murah" | "Mulai mahal" | "Terlalu mahal" | "Terlalu mahal" ≤ harga |
|---|---:|---|---:|---:|---:|---:|
| Rp99rb, LP sekarang | 0/10 | trust 8, price 1, need 1 | 35rb | 75rb | 124,5rb | 2/10 |
| Rp129rb + 4 tambahan, penjual anonim | 0/10 | trust 6, price 3, need 1 | 39rb | 79rb | 129rb | 6/10 |
| Rp129rb + 4 tambahan + ahli gizi bernama | 0/10 | trust 4, price 3, need 2, habit 1 | 49rb | 99rb | 150rb | 4/10 |

Cara membacanya:
- 0 dari 30 tidak berarti 0 penjualan nyata. Panel cenderung rasional dan berhati-hati, sedangkan iklan Meta menangkap pembeli impulsif yang sedang panik GTM. Pesaing ebook anonim tetap berjualan. Pakai panel untuk **arah** dan **keberatan**, bukan perkiraan konversi.
- Ahli gizi adalah satu-satunya perubahan yang menggeser semua titik harga ke atas.
- Yang membalik "tidak" di semua skenario: testimoni ibu asli (29 dari 30 jawaban), promo atau voucher (14), dan cara backup yang jelas (8).
- Keberatan baru di skenario ahli gizi: "ahlinya cuma meninjau, bukan membuat" dan "saya tidak kenal ahlinya". Jawabannya video singkat ahli gizi dan nomor STR yang bisa dicek sendiri.

### Ekonomi (detail di `cfo-harga.md`, semua ESTIMASI)

| | Rp99rb | Rp129rb | Rp149rb |
|---|---:|---:|---:|
| CPA impas (Ads Manager) | Rp82.946 | Rp108.081 | Rp124.838 |
| CPA sehat | ≤Rp50rb | ≤Rp65rb | ≤Rp75rb |
| Harga lebih tinggi untung lebih besar jika konversi LP turun kurang dari | – | 29,5% | 41% |
| Uji Rp500rb: stop / rugi / sekitar impas / sehat | 0–3 / 4–5 / 6–9 / ≥10 | 0–2 / 3–4 / 5–7 / ≥8 | 0–2 / 3 / 4–6 / ≥7 |

### Pilihan

1. **Rp99rb harga perkenalan jujur → Rp129rb setelah bukti (pilihan saya).** Risiko konversi paling kecil, sambil mengumpulkan testimoni. Order bump Rp35rb dengan pengambilan 25% (ESTIMASI) menaikkan CPA impas ke ±Rp90rb, efeknya mirip kenaikan harga tetapi tanpa menekan konversi halaman utama. Trade-off: margin per penjualan tipis di awal, dan Anda harus benar-benar menaikkan harga setelah 100 pembeli (hitung manual dari Scalev). Kalau tidak, urgensinya palsu.
2. **Langsung Rp129rb dengan ahli gizi.** Menang hanya jika konversi turun kurang dari 30% dibanding Rp99rb. Panel menunjukkan 4/10 masih menganggapnya "terlalu mahal" walau ada ahli gizi, jadi penurunan >30% masuk akal. Pilih ini hanya jika uji Rp99rb sudah stabil ≥10 penjualan per Rp500rb.
3. **Bertingkat Rp99rb / Rp149rb.** Paket Rp149rb bisa membuat Rp99rb terlihat wajar (efek umpan). Tetapi dengan 1 jam/hari, dua paket menggandakan pesan, kreatif, dan kerja Scalev, dan persona ini hampir tidak ada yang mau Rp149rb. Tidak sekarang.

**Rp149rb: tidak masuk akal untuk persona ini sekarang** (median "terlalu mahal" Rp124,5–150rb). Keyakinan: sedang.

---

## 5. Order bump dan upsell

| Produk | Posisi | Harga | Alasan | Catatan |
|---|---|---:|---|---|
| **Planner Masak Batch & Stok Freezer MPASI 7 hari** (jadwal masak 1×/minggu, cara simpan/cairkan, label tanggal, daftar belanja) | Order bump di checkout Scalev | Rp35rb | Menjawab "nggak sempat masak" (ibu bekerja, 40% persona). Mudah dibuat dari isi yang sudah ada | Keamanan pangan wajib ditinjau ahli gizi. Pengambilan 15–35% = ESTIMASI |
| Alternatif bump: **Panduan Finger Food & Tekstur 9–18 bulan** | Order bump | Rp29–39rb | Menjawab peralihan tekstur, salah satu pemicu GTM | Bahaya tersedak: perlu tinjauan |
| **Rapor Tumbuh Kembang 0–5 Tahun** (catatan perkembangan, imunisasi, grafik lanjut 2–5 tahun) | Upsell setelah beli (halaman terima kasih + WA hari ke-7) | Rp49–59rb untuk pembeli | Memperpanjang umur pakai melewati 18 bulan | Buat setelah ≥30 penjualan. Sebut "catatan", bukan "skrining". Jangan meniru alat skrining resmi |

Jangan menaruh lebih dari 1 bump. Pembeli di HP mudah ragu di checkout.

---

## 6. Urutan kerja 7 hari (±1 jam/hari penjual, AI yang menulis kode/teks)

| Hari | Kerja (±1 jam) | Hasil |
|---|---|---|
| 1 | Hubungi 3–5 ahli gizi (S.Gz + STR) lewat IG/LinkedIn/rekomendasi. Kirim brief: tinjau app, 4 bonus, kartu alergi, bump; izin nama dan foto; 1 video 30–60 detik; fee dan tenggat 5 hari | Jalur kritis dimulai |
| 2 | Perbaiki bug C, ganti label "stunting"/"BB naik", isi `LP_URL`. Deploy ke Cloudflare Pages, uji PWA di Android + iPhone | App bersih dan online |
| 3 | Backup ke WA/Drive + modul "Kirim ke WA" (daftar belanja, ringkasan pengasuh) | 2 fitur baru, bisa didemokan |
| 4 | Kartu tindakan alergi (draf AI) + planner batch (bump). Kirim keduanya ke ahli gizi | Bahan tinjauan lengkap |
| 5 | LP: isi `CHECKOUT_URL`/`DEMO_URL`/`WA_ADMIN`, ganti klaim, tambahkan blok "Data aman", harga perkenalan + hitungan 100 pembeli, pasang bump di Scalev. Uji checkout sungguhan Rp99rb sendiri | Funnel jalan ujung ke ujung |
| 6 | Kreatif iklan: 3 sudut (GTM detektif / daftar belanja ke WA suami / backup aman + demo gratis), masing-masing video layar 15–20 detik | 3–6 iklan siap |
| 7 | Masukkan hasil tinjauan ahli gizi, aktifkan blok peninjau. Kalau ahli belum selesai: **jangan tampilkan nama**, luncurkan uji Rp500rb tanpa blok peninjau, dan anggap hasilnya batas bawah | Iklan berjalan |

Kalau ahli gizi belum ketemu di hari 7, tetap uji. Jangan menunda iklan lebih dari 14 hari demi kesempurnaan.

---

## Yang diuji vs diasumsikan

**Diuji langsung:** seluruh tabel uji app di §1, bug C, isi placeholder, kata berisiko di LP/app, panel 30 jawaban (simulasi), hitungan CFO dari input.

**Diasumsikan (ESTIMASI):**
- CPA Rp60rb di Rp99rb, Rp75rb di Rp129rb, Rp90rb di Rp149rb
- PPN 11% iklan Meta dan potongan Scalev 5%
- Fee ahli gizi Rp1,5–3jt
- Pengambilan order bump 15–35%
- Jam kerja per tugas
- Web Share API dengan file berjalan di Android Chrome; di iPhone perilakunya beragam, jadi tetap sediakan unduhan
- PWA offline berjalan (file tidak diunggah)

**Perizinan yang perlu dicek** (konfirmasi ke konsultan/dinas, bukan kepastian hukum): NIB/OSS untuk penjualan produk digital, kewajiban pajak penghasilan UMKM, dan apakah konten gizi yang ditinjau tenaga kesehatan perlu perjanjian tertulis soal tanggung jawab isi.
