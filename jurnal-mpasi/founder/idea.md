# Jurnal MPASI (judul di file: "Jurnal MPASI Anti-GTM")

- Apa: web app satu file HTML (PWA-style, tanpa server) untuk orang tua mencatat makan MPASI bayi, mengenalkan bahan baru satu per satu, memantau alergi dan berat badan, dan menganalisis pola GTM (gerakan tutup mulut).
- Untuk siapa: ibu/orang tua bayi 6–24 bulan di Indonesia (asumsi: ibu muda urban/semi-urban pengguna HP Android, pasar domestik).
- Jual apa, harga berapa: HARGA BELUM DITETAPKAN. Versi sekarang gratis, tanpa iklan, tanpa akun, tanpa monetisasi. Model uang belum ada (asumsi kerja: gratis dulu, opsi premium/iklan/B2B dipertimbangkan nanti).
- Di mana dan bagaimana: file HTML dibuka di browser HP; data di localStorage; cadangan manual via file .json. Belum ada hosting, domain, PWA manifest, atau service worker. Cara distribusi belum diputuskan.
- Anggaran dan batasan: belum disebut. Dibuat sebagai produk digital; biaya utama waktu pengembangan.

Fitur nyata (diverifikasi dari kode): catat makan (bahan, porsi, reaksi, gejala), 100 bahan dengan usia minimal dan penanda alergen, tantangan 100 bahan, grafik BB vs median/-2SD WHO 0–24 bln, menu 7 hari otomatis dari bahan yang sudah dicoba, "Detektif GTM" (pola bahan/waktu makan), laporan cetak untuk dokter, multi-anak, backup/restore JSON.
