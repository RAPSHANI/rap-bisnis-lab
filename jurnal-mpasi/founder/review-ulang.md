# Review ulang: Jurnal MPASI (versi perbaikan + LP)

Tanggal: 10 Des 2026. Lensa: produk digital sekali bayar Rp99rb yang diuji lewat iklan Meta, bukan pendanaan startup.

## Kesimpulan
**Skor ulang 6/10: uji iklan layak dijalankan setelah 5 perbaikan kecil. LP versi sekarang kemungkinan besar belum lulus.** Keyakinan: sedang.

- Perbaikan app sebagian besar berhasil dan sudah saya uji langsung. Masih ada 3 bug sedang dan 3 bug ringan.
- Rintangan terbesar sekarang bukan di app, tapi di **kepercayaan pada LP**. 17 dari 20 pembeli simulasi menolak karena pembuatnya tidak jelas, tidak ada testimoni, dan harga coret terasa gimmick.
- Matematika uang lebih ketat dari hitungan awal. Setelah PPN 11% atas iklan Meta, **CPA impas di Ads Manager sekitar Rp83rb, bukan Rp94rb**.
- Kerugian maksimal uji tetap kecil (Rp300-500rb + waktu). Itu alasan utama skor naik dari 3,3: risiko turun drastis setelah model bisnisnya jelas.

## Yang saya uji langsung vs yang saya asumsikan
- **Diuji langsung (Chromium/Playwright):** semua skenario app di bagian 1, termasuk restore backup berbahaya dan crash grafik.
- **Dijalankan (simulasi):** panel konsumen 20 persona dan alat CFO. Panel adalah simulasi LLM, bukan pembeli nyata.
- **Asumsi/pengetahuan saya, belum diverifikasi di sesi ini:** PPN 11% atas iklan Meta, kebijakan Vercel Hobby non-komersial, angka CPM/CTR/konversi LP, isi pedoman alergen dan BB. Semua ditandai di teks.

## 1. Uji ulang app: hasil

### Perbaikan yang terbukti berhasil
| Skenario | Hasil |
| --- | --- |
| 4 bahan lama (beras, hati ayam, wortel, butter) + ruam | keempatnya tetap "suka"; modal bilang "tidak ada bahan baru, penyebab belum jelas" |
| Telur baru + ruam | hanya telur "ada reaksi", beras tetap "suka"; menu tetap terisi |
| Sesak napas dicentang lalu simpan | modal 🚨 IGD di atas, banner merah di beranda |
| Grafik panjang badan | tampil, tanpa NaN, masuk laporan dokter; tabel WHO PB/U cocok dengan yang saya kenal |
| Restore backup berbahaya (id dengan injeksi `onclick`, nama `<img onerror>`, menu `<script>`) lewat input file dan lewat localStorage | tidak ada satu pun yang tereksekusi; id diganti otomatis |
| Error JavaScript selama semua skenario normal | nol |

### Bug yang tersisa (paling berbahaya dulu)
1. **Reaksi tertunda tidak terhubung ke bahan baru (sedang-tinggi).** Udang dikenalkan kemarin, hari ini ruam + gatal di menu beras + labu (tanpa udang). Hasil: udang tetap "sudah dicoba", modal bilang "tidak ada bahan baru di menu ini, penyebabnya belum jelas". Padahal banner beranda di saat yang sama menulis "masa pantau udang". Aturan 3 hari justru ada untuk reaksi tertunda. Perbaikan: di modal "Bahan mana yang dicurigai?", tampilkan juga bahan yang pertama dikenalkan ≤3 hari terakhir walau tidak ada di menu ini, dan pilih otomatis.
2. **Menu pengguna baru: 3 hari hanya beras (sedang).** Untuk bayi 6 bulan, hari 1-3 isinya "Beras putih" saja, dan 9 dari 9 makan diberi catatan "(belum ada protein hewani yang dikenalkan, prioritaskan)". Hati ayam baru muncul hari ke-4, dan hanya di makan pagi. Aplikasi menegur hal yang diciptakannya sendiri, dan ini kesan pertama pembeli. Perbaikan: masukkan protein hewani di hari 1 (misal hati ayam atau ayam di hari 1 bersama beras), dan pertimbangkan jeda 3 hari ketat hanya untuk alergen utama. Soal pedoman pastinya (menu tunggal vs langsung lengkap), minta ahli gizi yang meninjau memutuskan. Keyakinan: sedang.
3. **Panjang badan tanpa validasi (sedang).** Salah ketik "665" (maksudnya 66,5) diterima dan dilaporkan "**Panjang badan 665 cm, dalam rentang normal**". Nilai ekstrem (100000000) membuat halaman BB crash (`Invalid string length`) **dan tombol hapus tidak tampil**, jadi pengguna terjebak. Perbaikan: batasi PB 40-130 cm dan BB 1,5-25 kg di input dan di `sanitize()`.
4. **Peringatan darurat baru muncul setelah tombol simpan (ringan).** Saat chip "Sesak napas" diketuk, belum ada peringatan apa pun di layar. Tampilkan banner IGD langsung saat chip darurat dipilih. "Muntah" sendiri tidak memicu banner 🚨, padahal muntah berulang 1-4 jam setelah makan bisa tanda reaksi serius pada bayi. Pertimbangkan chip terpisah "Muntah berulang".
5. **`sanitize()` meloloskan id bahan `__proto__` dan `constructor` (ringan).** `FOOD` adalah objek biasa, jadi `FOOD['__proto__']` bernilai benar. Tidak ada crash di uji saya. Perbaikan: `Object.hasOwn(FOOD,f)`.
6. **Belum ada manifest dan service worker (tinggi untuk peluncuran, bukan bug kode).** FAQ LP sudah menulis "Butuh internet? Hanya untuk membuka link pertama kali". Tanpa service worker, klaim itu belum benar. Selesaikan sebelum iklan jalan, atau ubah teks FAQ. Di iPhone, data situs yang tidak ditambahkan ke layar utama bisa dihapus Safari setelah sekitar 7 hari tidak dibuka (asumsi saya tentang kebijakan Safari, cek ulang), jadi arahkan pembeli untuk "Tambahkan ke layar utama" di halaman terima kasih.

### Risiko produk di luar kode
- **Link bisa dibagikan.** Satu pembeli bisa menempel link di grup WA berisi ratusan ibu. Ini bukan masalah besar di awal, tapi untuk produk berbasis link tanpa login, kebocoran menekan konversi iklan di komunitas yang sama. Mitigasi murah: kode aktivasi per pembeli yang dicek di sisi klien. Mudah dibobol, tapi menambah gesekan untuk berbagi. Putuskan setelah ada penjualan.
- **Vercel Hobby dibatasi untuk penggunaan non-komersial** (pengetahuan saya, cek syarat terbaru). Untuk produk berbayar pakai Cloudflare Pages atau Netlify, atau Vercel Pro.

## 2. Panel konsumen cepat (20 persona)
Detail: `panel/results.md`, `customer.json`, `pitch.md`.

**0 beli · 20 tidak.** Jangan baca ini sebagai "tidak ada yang akan beli". Dua catatan:
- Pitch yang dilihat panel jujur menyebut apa yang **tidak ada** di LP (nama pembuat, testimoni). Itu sengaja, karena LP memang begitu. Akibatnya keberatan kepercayaan menonjol.
- Bukti dari Ad Library (5 pengiklan ebook MPASI aktif 10-52 hari) lebih kuat dari panel untuk soal **ada atau tidaknya** pembeli impulsif. Panel berguna untuk **keberatan dan bahasa pembeli**, bukan angka konversi.

Yang dikatakan panel (persona Indonesia, harga dalam Rupiah):
1. **Kepercayaan (17 dari 20).** "Saya cuma percaya info MPASI dari dokter anak atau ahli gizi, ini akun parenting tanpa nama pembuat dan belum ada testimoni sama sekali." Keluhan yang berulang: siapa pembuatnya, tidak ada testimoni, harga coret "total nilai Rp545rb" terasa lebay atau mengingatkan pada ebook yang mengecewakan, takut link tidak dikirim, checkout di luar Shopee berarti tanpa perlindungan pembeli.
2. **Merasa tidak butuh (2).** "Anak saya GTM karena lagi tumbuh gigi, saya sudah tahu penyebabnya." Ini keberatan yang bisa dijawab di LP: "GTM karena gigi biasanya lewat dalam beberapa hari. Kalau lebih dari 2 minggu, atau BB ikut seret, catatan membantu Bunda dan dokter."
3. **Harga (1 utama, tapi sinyalnya luas).** Semua 20 menyebut titik "mulai mahal" di bawah atau sama dengan Rp99rb (median Rp77rb). Median "terlalu mahal" Rp120rb; 7 dari 20 menaruhnya di Rp99rb atau lebih rendah. Pembanding mereka: ebook MPASI Rp30-50rb.
4. **Beban mencatat.** Ibu bekerja ragu pengasuh/nenek mau mencatat setiap makan; ingin bisa diisi dari HP lain.

Yang membalik "tidak" (diulang hampir semua persona):
1. Ahli gizi atau dokter anak yang **bernama jelas** menyusun atau meninjau isi.
2. Testimoni ibu sungguhan (idealnya video TikTok atau cerita di grup).
3. **Coba gratis dulu** beberapa hari.
4. Bisa dibeli di Shopee/TikTok Shop (voucher, perlindungan pembeli), atau garansi uang kembali dan admin WA yang bisa dihubungi.

Perbaikan yang sesuai model faceless 1 jam/hari (saya pilih semua kecuali Shopee):
- **Demo langsung di LP.** Tombol "Coba dulu dengan data contoh" yang membuka app berisi data dummy. Produkmu justru bukti terkuatnya, dan ini menjawab "coba gratis" tanpa mengorbankan penjualan. Biaya: beberapa jam kerja.
- **Bayar ahli gizi untuk meninjau isi**, tampilkan nama, gelar, dan nomor STR-nya di LP. Penjual tetap tidak perlu tampil. Biaya: belum ada data, tanyakan langsung ke beberapa ahli gizi lepas.
- **Garansi 7 hari uang kembali** ("kalau dalam 7 hari Bunda merasa tidak terbantu, uang kembali"). Untuk produk Rp99rb dengan biaya produksi nol, garansi murah dan langsung menjawab takut tertipu. Pantau refund di CFO (saya pakai cadangan 2%).
- **Ganti harga coret.** Hapus "total nilai Rp545rb". Panel paling sering menyebut ini, dan klaim harga coret yang tidak pernah berlaku berisiko dianggap menyesatkan (cek ke aturan perlindungan konsumen). Ganti dengan pembanding jujur: "sekali bayar, lebih murah dari satu kali konsultasi".
- **Testimoni nyata, bukan buatan.** Beri akses gratis ke 10-20 ibu (beta) dengan imbalan ulasan jujur, lalu pasang dengan izin mereka. Jangan membuat testimoni palsu.
- **Kontak admin WA dan halaman terima kasih** yang jelas ("link dikirim ke WA & email dalam 5 menit").

## 3. CFO
Detail: `cfo.md`, `numbers.json`, `cfo-sources.md`.

- **CPA impas di Ads Manager ≈ Rp83rb** (99.000 - 5% Scalev - 2% refund, dibagi 1,11 untuk PPN iklan). ROAS impas di Ads Manager ≈ 1,19, bukan 1,05. Cek PPN di faktur iklanmu sendiri.
- **CPA ≤ Rp50rb** menyisakan sekitar Rp36,5rb per penjualan (37%). Target sehatmu masuk akal.
- **CPA realistis:** saya tidak punya data terverifikasi untuk produk parenting Rp99rb di Meta Indonesia, dan angkamu sebagai praktisi lebih kuat. Dari rumus corong: CPA ≤ Rp50rb butuh CTR link sekitar 2% **dan** konversi LP sekitar 3%. Dengan konversi LP 2% (lebih mungkin untuk LP tanpa bukti sosial) CPA ada di kisaran Rp80-125rb, artinya di sekitar atau di atas impas. Keyakinan: rendah.
- **Aturan uji Rp500rb:**
  - 0-3 penjualan: gagal, ganti sudut atau LP, jangan tambah anggaran di versi yang sama.
  - 4-5: lemah, bedah corong (CTR < 1,5% = kreatif; konversi LP < 2% = kepercayaan/harga).
  - 6-9: abu-abu di sekitar impas, tambah Rp500rb-1jt sebelum menyimpulkan.
  - ≥10: lulus awal, skala bertahap.
  - Rp500rb tidak cukup untuk memastikan "sehat". Kalau CPA sebenarnya Rp120rb, peluang tetap dapat ≥6 penjualan sekitar 1 banding 4.
- **Tuas terbesar:** konversi LP (2% → 3% memotong CPA sepertiga), lalu order bump Rp29-49rb di checkout. Order bump ini lebih cepat menaikkan nilai per pembeli daripada menunggu produk kedua.

## 4. Review 4 bonus PDF
Prinsip umum: isi buatan AI tentang makanan bayi **wajib ditinjau manusia yang kompeten** sebelum dijual. Itu bisa ahli gizi yang sama dengan yang meninjau app. Ini sekaligus menjawab keberatan nomor 1 di panel. Pastikan isi bonus tidak bertentangan dengan app (misal: app bilang garam hanya mulai 12 bulan; resep tidak boleh menambah garam untuk 6-11 bulan).

### Bonus 1: 120 resep (nilai Rp99rb)
- **Risiko:** resep AI sering memasukkan hal yang tidak sesuai untuk bayi: madu sebelum 12 bulan, garam/gula/kecap/kaldu bubuk sebelum 12 bulan, kacang atau anggur utuh (tersedak), telur setengah matang, keju tidak dipasteurisasi, ikan bermerkuri tinggi, susu sapi sebagai minuman sebelum 12 bulan. Takaran AI juga sering tidak realistis.
- **Saran:** pangkas ke **40-60 resep yang benar-benar dimasak dan difoto sendiri**. Pakai takaran gram dan sendok. Tambahkan tanda "BB naik" sebagai label di dalamnya, sehingga Bonus 3 bisa digabung ke sini.

### Bonus 2: "Lepas dari GTM dalam 14 Hari" (nilai Rp79rb)
- **Risiko:** nama berisi janji hasil dan waktu. Ini berlawanan dengan keputusanmu menghapus "Anti-GTM", berisiko di kebijakan iklan Meta, dan memicu komplain kalau tidak terjadi.
- **Saran:** ganti nama jadi "Protokol 14 Hari Menghadapi GTM". Isi responsive feeding sudah tepat. Tambahkan tanda bahaya yang perlu dirujuk: BB tidak naik, tersedak/sulit menelan berulang, muntah berulang, menolak semua tekstur di atas usia 9 bulan. **Larang AI menyarankan** vitamin, suplemen, atau herbal "penambah nafsu makan".

### Bonus 3: Menu tinggi lemak & protein untuk BB naik (nilai Rp69rb)
- **Risiko paling tinggi dari sisi kesehatan.** Orang tua yang BB anaknya seret bisa memakai PDF ini untuk menunda ke puskesmas. "Tabel perkiraan energi per porsi" buatan AI hampir pasti tidak akurat.
- **Saran:** angka energi hanya dari sumber yang bisa dicek (misal Tabel Komposisi Pangan Indonesia) atau hapus tabelnya. Buka dengan kotak tegas: "Kalau BB tidak naik 2 bulan berturut-turut atau di bawah garis merah/−2SD, periksa dulu ke puskesmas/dokter; menu ini pendamping, bukan pengobatan." Pertimbangkan menggabungnya ke Bonus 1.

### Bonus 4: Checklist alergen (nilai Rp49rb)
- **Risiko:** jadwal dan "porsi awal" alergen yang terlalu spesifik tanpa sumber.
- **Wajib ada:** (a) bayi dengan eksim berat atau sudah alergi telur sebaiknya konsultasi dokter **sebelum** mengenalkan kacang tanah (pengetahuan saya tentang pedoman alergi umum; minta peninjau mengonfirmasi); (b) kacang tanah hanya dalam bentuk selai encer atau bubuk, tidak pernah utuh; (c) tabel gejala yang **sama persis** dengan app, termasuk muntah berulang; (d) bantah mitos "tes oles alergi di kulit" yang sering beredar di grup ibu.
- Ini bonus paling bernilai dan paling selaras dengan app. Pertahankan, tapi tinjau.

### Bonus yang lebih bernilai untuk persona ini (dari keberatan panel)
1. **Garansi 7 hari uang kembali.** Bukan PDF, tapi lebih kuat dari semua PDF untuk keberatan nomor 1.
2. **Lembar catatan cetak untuk pengasuh/nenek** (diisi di kertas, Bunda pindahkan ke app malam hari). Menjawab keberatan ibu bekerja dengan biaya hampir nol.
3. **Video 60 detik cara pakai** di halaman terima kasih. Mengurangi refund karena bingung.
4. **Kontak admin WA** untuk bantuan link dan backup.

Usul susunan: (1) resep 40-60 teruji dengan label BB naik, (2) checklist alergen, (3) protokol 14 hari GTM, (4) lembar catatan pengasuh, ditambah garansi 7 hari. Hapus angka "nilai" per bonus.

## 5. Skor ulang (lensa produk digital sekali bayar via iklan)
| Kriteria | Nilai | Catatan |
| --- | ---: | --- |
| Bukti permintaan | 7 | pengiklan ebook MPASI bertahan 10-52 hari; tren naik (data dari penjual, belum saya cek) |
| Kualitas dan keamanan produk | 7 | perbaikan besar terbukti; tersisa 3 bug sedang |
| Kekuatan penawaran/LP | 4 | kepercayaan jadi penghalang utama; harga coret merugikan |
| Unit economics | 6 | impas Rp83rb; sehat hanya jika konversi LP ~3% |
| Risiko kerugian | 9 | maksimal anggaran uji + waktu |
| Risiko klaim/komplain | 5 | nama bonus 2, harga coret, bonus 3 tanpa sumber |
| Daya tahan (salinan, link dibagikan) | 4 | diterima penjual sebagai bagian model |
| **Rata-rata** | **6,0** | |

Soal ketidaksetujuanmu:
- **Parit di eksekusi iklan, bukan kode:** setuju untuk model ini. Satu koreksi: parit eksekusi hanya bertahan kalau CPA-mu memang lebih rendah dari peniru. Uji ini yang membuktikannya.
- **Menolak arah bidan/klinik:** setuju, tidak cocok dengan model faceless 1 jam/hari. Tapi meminjam kredibilitas tenaga kesehatan (peninjau berbayar yang namanya tampil) tetap cocok dan justru yang paling diminta panel.
- **Fitur yang membingungkan pengguna baru:** "Tantangan 100 bahan" dan "Menu 7 hari" di hari pertama. Progres 0/100 dan menu berisi beras saja membuat app terasa kosong. Di hari pertama, tampilkan satu langkah saja: "Catat makan pertama si kecil", lalu buka fitur lain setelah 3-5 catatan.

## Urutan kerja sebelum iklan jalan
1. Perbaiki bug 1-3 (reaksi tertunda, menu hari 1, validasi PB/BB).
2. Selesaikan PWA (manifest + service worker + hosting komersial) atau ubah FAQ.
3. LP: tombol demo, hapus harga coret, garansi 7 hari, kontak admin WA, ganti nama bonus 2.
4. Ahli gizi meninjau app + bonus; tampilkan nama dan STR.
5. Beta gratis 10-20 ibu untuk testimoni asli (bisa paralel).
6. Uji iklan Rp500rb dengan aturan lulus/gagal di atas.
