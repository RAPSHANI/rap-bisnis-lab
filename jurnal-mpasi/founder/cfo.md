# Catatan CFO: Jurnal MPASI

**Kesimpulan:** satu penjualan Rp99.000 menyisakan sekitar Rp92.000 sebelum iklan. Setelah PPN 11% atas belanja iklan Meta dan cadangan refund 2%, **CPA impas di Ads Manager kira-kira Rp83.000, bukan Rp94.000** seperti hitungan awal. Bisnis ini hidup atau mati di satu angka: CPA. Biaya tetap kecil (estimasi Rp315rb/bulan), jadi kas yang dipertaruhkan hanya anggaran uji. Keyakinan: tinggi untuk aritmetika, rendah untuk CPA yang akan terjadi (belum ada data iklan).

Semua tanda ESTIMASI di bawah adalah perkiraan saya, bukan kutipan. Potongan Scalev 5% adalah angka dari penjual dan belum dicek ke tarif resmi Scalev. Ini bukan nasihat pajak; cek PPN iklan dan PPh final UMKM (0,5% omzet, ada batas bebas untuk perorangan) ke konsultan pajak.

## Koreksi atas hitungan penjual
- **PPN 11% atas iklan Meta.** Tagihan iklan Meta di Indonesia dikenai PPN PMSE. CPA yang tampil di Ads Manager belum termasuk pajak ini. Jadi CPA impas di Ads Manager = (99.000 - 4.950 - 1.980) / 1,11 ≈ **Rp82.900**. ROAS impas di Ads Manager ≈ **1,19**, bukan 1,05. Cek di faktur iklanmu sendiri.
- **Vercel Hobby bukan untuk penggunaan komersial** menurut kebijakan Vercel. Pakai Cloudflare Pages atau Netlify (paket gratis) atau Vercel Pro. Cek syarat terbaru masing-masing.
- **Target sehat CPA ≤ Rp50.000** masuk akal: kontribusi Rp36.500 per penjualan (37%).

## CPA vs hasil (dihitung, bukan ditebak)
| CPA di Ads Manager | Sisa per penjualan | ROAS di Ads Manager | Penjualan/bulan untuk menutup biaya tetap |
| ---: | ---: | ---: | ---: |
| Rp40.000 | Rp47.700 | 2,48 | 7 |
| Rp50.000 | Rp36.600 | 1,98 | 9 |
| Rp60.000 | Rp25.500 | 1,65 | 12 |
| Rp70.000 | Rp14.400 | 1,41 | 22 |
| Rp83.000 | Rp0 | 1,19 | tidak pernah |
| Rp100.000 | -Rp18.900 | 0,99 | tidak pernah |

## CPA yang realistis
Saya tidak punya data CPA produk parenting Rp99rb di Meta Indonesia yang bisa diverifikasi. Kamu praktisi Meta Ads, jadi angka akun-akunmu sendiri lebih kuat dari tebakan saya. Yang bisa saya berikan adalah rumus corongnya: CPA = CPM / (1000 × CTR × tingkat landing page view × konversi LP).

| CPM | CTR link | LPV | Konversi LP | CPA |
| ---: | ---: | ---: | ---: | ---: |
| Rp30.000 | 1,0% | 80% | 1,5% | Rp250.000 |
| Rp30.000 | 1,5% | 80% | 2,0% | Rp125.000 |
| Rp25.000 | 2,0% | 80% | 3,0% | Rp52.000 |
| Rp20.000 | 2,0% | 85% | 4,0% | Rp29.000 |

Semua angka corong ini ESTIMASI. Pesannya: CPA ≤ Rp50rb butuh CTR sekitar 2% **dan** konversi LP sekitar 3% sekaligus. Panel konsumen (lihat `panel/results.md`) menunjukkan rintangan terbesar ada di konversi LP (kepercayaan), bukan di klik.

## Aturan lulus/gagal uji Rp300-500rb
Rp500rb terlalu kecil untuk memastikan "sehat", tapi cukup untuk mendeteksi "jelas gagal". Dengan CPA sebenarnya Rp120rb (rugi), peluang tetap dapat 6 penjualan atau lebih dari Rp500rb sekitar 1 banding 4 (hitungan Poisson). Hasil bagus di uji kecil bisa saja kebetulan.

| Hasil dari Rp500rb (sebelum PPN) | Artinya | Keputusan |
| --- | --- | --- |
| 0-3 penjualan (CPA > Rp125rb) | gagal | Stop atau ganti sudut/LP total; jangan tambah anggaran di versi yang sama |
| 4-5 penjualan (CPA Rp100-125rb) | lemah | Bedah corong: CTR < 1,5% = masalah kreatif; konversi LP < 2% = masalah kepercayaan/harga |
| 6-9 penjualan (CPA Rp55-83rb) | abu-abu, di sekitar impas | Tambah Rp500rb-1jt sebelum menyimpulkan |
| ≥ 10 penjualan (CPA ≤ Rp50rb) | lulus awal | Skala bertahap (+20-30%/hari), pantau CPA 7 hari |

Aturan per kreatif: matikan kreatif yang sudah belanja sekitar Rp125rb (1,5 × CPA impas) tanpa penjualan. Ukur juga sinyal awal: CTR link, biaya per LPV, dan rasio initiate checkout ke purchase. Kalau checkout dimulai tapi tidak dibayar, masalahnya di checkout/metode bayar, bukan di LP.

## Yang paling menggerakkan hasil
1. **Konversi LP.** Dari 2% ke 3% menurunkan CPA sepertiga (Rp125rb → Rp83rb pada CPM dan CTR yang sama). Ini tuas terbesar, dan panel bilang yang menahan adalah kepercayaan.
2. **Order bump/upsell.** Satu tambahan Rp29-49rb yang diambil 20-30% pembeli menaikkan pendapatan per pembeli tanpa menaikkan CPA. Ini lebih cepat daripada menunggu produk kedua.
3. **Harga.** Tabel di bawah: harga -10% menurunkan laba tahun 1 dari Rp24,5jt ke Rp13,5jt pada CPA yang sama. Jangan turunkan harga tanpa bukti bahwa CPA ikut turun.

## Syarat uang dari dewan
Syarat dewan soal "tentukan siapa yang membayar dan berapa" sudah terjawab (ibu, Rp99rb, sekali bayar). Syarat "uji dengan uang nyata" baru terpenuhi setelah uji iklan berjalan.

---

## Hasil alat (skenario dasar: CPA Rp60rb, 4 penjualan/hari setelah ramp, semua ESTIMASI)

# Unit economics: Jurnal MPASI (web app + 4 bonus PDF, dijual lewat iklan Meta ke LP Scalev)

Every number below comes from the input file. Nothing is looked up or guessed.

## One penjualan

| line | per penjualan |
| --- | ---: |
| Price | Rp99.000 |
| Biaya iklan per penjualan (CPA Ads Manager Rp60.000 + PPN 11% atas belanja iklan Meta) - ESTIMASI skenario dasar | -Rp66.600 |
| Potongan Scalev + payment gateway (~5%, angka dari penjual, belum dicek) | -Rp4.950 |
| Cadangan refund/komplain (2% omzet) - ESTIMASI | -Rp1.980 |
| **Contribution** (what each penjualan leaves to pay the fixed costs) | **Rp25.470** (26%) |

## The margin that matters

Fixed costs: Rp315.000 a month (Langganan tools AI/desain untuk konten iklan - ESTIMASI Rp300.000, Domain (Rp180.000/tahun) - ESTIMASI Rp15.000, Hosting statis (Cloudflare Pages/Netlify gratis; Vercel Hobby tidak untuk komersial) Rp0).

- **Break-even: 1 penjualans a day.** Below that you lose money every month.
- **Profit margin at your plan** (4 a day): **23%** of every sale, after every cost.

## Year 1, month by month

| month | penjualans a day | revenue | profit | cumulative (after Rp480.000 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | Rp2.970.000 | Rp449.100 | -Rp30.900 |
| 2 | 2 | Rp5.940.000 | Rp1.213.200 | Rp1.182.300 |
| 3 | 3 | Rp8.910.000 | Rp1.977.300 | Rp3.159.600 |
| 4 | 3 | Rp8.910.000 | Rp1.977.300 | Rp5.136.900 |
| 5 | 4 | Rp11.880.000 | Rp2.741.400 | Rp7.878.300 |
| 6 | 4 | Rp11.880.000 | Rp2.741.400 | Rp10.619.700 |
| 7 | 4 | Rp11.880.000 | Rp2.741.400 | Rp13.361.100 |
| 8 | 4 | Rp11.880.000 | Rp2.741.400 | Rp16.102.500 |
| 9 | 3 | Rp8.910.000 | Rp1.977.300 | Rp18.079.800 |
| 10 | 3 | Rp8.910.000 | Rp1.977.300 | Rp20.057.100 |
| 11 | 3 | Rp8.910.000 | Rp1.977.300 | Rp22.034.400 |
| 12 | 3 | Rp8.910.000 | Rp1.977.300 | Rp24.011.700 |

- **Year 1 operating profit: Rp24.491.700** on Rp109.890.000 of revenue.
- After the Rp480.000 startup spend: Rp24.011.700.
- Startup money earned back: month 2.
- Cash you need before it pays for itself: **Rp480.000**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 23% | 1 | Rp24.491.700 |
| Price -10% | 15% | 1 | Rp13.502.700 |
| Volume -20% | 22% | 1 | Rp18.837.360 |
| Unit costs +15% | 12% | 1 | Rp12.248.955 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.
