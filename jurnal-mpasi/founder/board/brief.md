# Brief untuk dewan: Jurnal MPASI

Dewan menilai BISNIS/PRODUK ini. Anda tidak bisa melihat percakapan; semua yang perlu ada di sini. Konteks lokal: pasar Indonesia (Rupiah; orang tua bayi 6–24 bulan; WhatsApp, Instagram, TikTok, Google Play, Shopee/Tokopedia relevan; sensitif harga; posyandu dan Buku KIA adalah rujukan resmi; konten kesehatan anak punya risiko tanggung jawab).

# Jurnal MPASI (judul di file: "Jurnal MPASI Anti-GTM")

- Apa: web app satu file HTML (PWA-style, tanpa server) untuk orang tua mencatat makan MPASI bayi, mengenalkan bahan baru satu per satu, memantau alergi dan berat badan, dan menganalisis pola GTM (gerakan tutup mulut).
- Untuk siapa: ibu/orang tua bayi 6–24 bulan di Indonesia (asumsi: ibu muda urban/semi-urban pengguna HP Android, pasar domestik).
- Jual apa, harga berapa: HARGA BELUM DITETAPKAN. Versi sekarang gratis, tanpa iklan, tanpa akun, tanpa monetisasi. Model uang belum ada (asumsi kerja: gratis dulu, opsi premium/iklan/B2B dipertimbangkan nanti).
- Di mana dan bagaimana: file HTML dibuka di browser HP; data di localStorage; cadangan manual via file .json. Belum ada hosting, domain, PWA manifest, atau service worker. Cara distribusi belum diputuskan.
- Anggaran dan batasan: belum disebut. Dibuat sebagai produk digital; biaya utama waktu pengembangan.

Fitur nyata (diverifikasi dari kode): catat makan (bahan, porsi, reaksi, gejala), 100 bahan dengan usia minimal dan penanda alergen, tantangan 100 bahan, grafik BB vs median/-2SD WHO 0–24 bln, menu 7 hari otomatis dari bahan yang sudah dicoba, "Detektif GTM" (pola bahan/waktu makan), laporan cetak untuk dokter, multi-anak, backup/restore JSON.

## Fakta hasil uji teknis (sudah diverifikasi dengan browser, bukan opini)
- Aplikasi berjalan tanpa error saat pemakaian normal; ukuran 70 KB; offline; tanpa pelacak; data tidak keluar dari HP.
- Satu catatan makan berisi 4 bahan dengan 1 gejala ruam membuat SEMUA 4 bahan berstatus "ada reaksi"; menu 7 hari lalu kosong untuk bahan itu. Pengguna baru yang belum punya catatan melihat menu 7 hari kosong (peringatan "bahan masih sedikit").
- Daftar gejala tidak memuat sesak napas/mengi, BAB berdarah, lemas; peringatan IGD hanya muncul sebagai teks.
- Data hanya di localStorage; hilang jika cache dihapus/ganti HP; iOS Safari menghapus data situs yang tidak dibuka ~7 hari; file HTML yang dikirim lewat WhatsApp punya origin file:// yang tidak stabil. Backup manual.
- Ada celah injeksi script lewat file backup yang dimodifikasi (id anak masuk ke atribut onclick tanpa escape). Dampak: self-XSS, rendah.
- Grafik BB memakai tabel WHO BB/U 0–24 bulan; nilai median dan -2SD cocok dengan tabel WHO yang saya kenal. Tidak ada TB/U (stunting), BB/TB, z-score, atau grafik KMS posyandu. Tinggi badan disimpan tapi tidak dipakai.
- Konten: protein hewani tiap makan, tambah lemak, jeda 3 hari bahan baru; sejalan dengan arahan Kemenkes (protein hewani setiap hari, pantau tumbuh tiap bulan). Menu tidak punya resep, takaran, atau tekstur per hari.
- Persaingan yang ditemukan lewat pencarian publik: aplikasi resep MPASI Indonesia berbasis iklan (mis. "Menu Mpasi 6-13 bulan", ~17 ribu unduhan menurut situs agregator https://appgoblin.info/apps/com.FadlilahSoft.menu_mpasi_6_13_bulan), tracker alergi/solids berbahasa Inggris berlangganan (Baby: Starting Solids https://play.google.com/store/apps/details?id=com.bitemix.app , TinyPlate https://play.google.com/store/apps/details?id=app.tinyplate , BabyPlate https://apps.apple.com/app/id6744701507). Pencarian tidak menemukan satu aplikasi yang menggabungkan tracker + resep + berbahasa Indonesia; ini belum diverifikasi di toko aplikasi langsung.
- Belum ada pengguna nyata, tidak ada data retensi, tidak ada harga.
