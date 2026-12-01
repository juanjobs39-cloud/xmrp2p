---
key: trust
lang: id
title: "Apakah MoneroP2P legit dan aman? Cara memverifikasinya sendiri"
description: "Yang bisa Anda periksa sendiri sebelum memercayai MoneroP2P: kontrak, kode, biaya, dan batas. Serta yang masih kurang, seperti audit eksternal."
updated: 2026-12-01
faq:
  - q: "Apakah MoneroP2P legit?"
    a: "MoneroP2P adalah platform sumber terbuka dan non-kustodian yang berjalan dengan uang sungguhan sejak 26 Oktober 2026. Kontrak swap-nya tidak memiliki fungsi admin dan kodenya terverifikasi di Sourcify, sehingga klaim utamanya dapat dicek di sumber publik. Ini proyek muda yang belum diaudit pihak eksternal, karena itu setiap atomic swap dibatasi 100 USDT."
  - q: "Bisakah MoneroP2P mengambil dana saya?"
    a: "Tidak dalam atomic swap: USDT berada di kontrak tanpa fungsi admin, jeda, atau upgrade, dan XMR berada di alamat yang memerlukan kedua separuh kunci. Di P2P Fiat, XMR berada di escrow multisig 2-dari-3 di mana tidak ada satu pihak pun, termasuk MoneroP2P, yang bisa memindahkannya sendiri. Exchange instan lewat Trocador berbeda: exchange yang Anda pilih memegang koin selama swap."
  - q: "Apakah MoneroP2P sudah diaudit?"
    a: "Belum oleh perusahaan eksternal. Kontrak lolos verifikasi otomatis dengan Halmos (7/7 properti terbukti), Aderyn (0 temuan tinggi), dan Slither (tanpa temuan sedang atau tinggi), dan laporan serta hasil eksekusinya publik. Sampai ada audit eksternal, kontrak membatasi setiap swap 100 USDT."
---

**Jawaban singkat:** MoneroP2P adalah platform sumber terbuka dan non-kustodian yang berjalan dengan uang sungguhan sejak 26 Oktober 2026. Anda tidak perlu percaya begitu saja: setiap klaim di bawah dapat dicek di sumber publik. Ini juga proyek muda yang belum diaudit pihak eksternal, jadi batasnya sengaja dibuat rendah.

## Yang bisa Anda verifikasi sendiri

| Klaim | Cara mengeceknya |
|---|---|
| Tidak ada yang memegang USDT Anda dalam atomic swap | Kontrak tidak memiliki fungsi admin, jeda, atau upgrade. Baca kode terverifikasinya di [Sourcify](https://repo.sourcify.dev/42161/0x88fc05Cb07C5b69fbed1F7B1c1F784Cd26e99535) (kecocokan persis) atau di [Arbiscan](https://arbiscan.io/address/0x88fc05Cb07C5b69fbed1F7B1c1F784Cd26e99535). |
| Kontrak sudah diperiksa | Halmos membuktikan 7 dari 7 properti, Aderyn menemukan 0 masalah tinggi, dan Slither tidak menemukan masalah sedang atau tinggi. Lihat [laporannya](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/docs/AUDITORIA-GRATUITA.md) dan [eksekusi publiknya](https://github.com/juanjobs39-cloud/xmrp2p/actions/workflows/auditoria.yml). |
| Batas dan biaya tidak bisa dinaikkan | Maksimal 100 USDT per swap dan batas biaya 1% adalah konstanta di kontrak. Biaya saat ini 0,5%, dibayar maker. |
| Situs menjalankan kode yang dipublikasikan | Semua kode ada di [GitHub](https://github.com/juanjobs39-cloud/xmrp2p) dengan AGPL-3.0. Setiap rilis memublikasikan [SHA256SUMS](/SHA256SUMS) agar Anda bisa membandingkan file yang dimuat dengan build Anda sendiri. |
| P2P Fiat tidak bisa memindahkan XMR Anda sendiri | Setiap order memakai multisig Monero 2-dari-3: pembeli, penjual, dan arbiter masing-masing memegang satu kunci dan dibutuhkan dua. Lihat [cara kerja P2P Fiat](https://fiat.monerop2p.app/en/how-it-works/). |
| Kunci tetap di tangan Anda | Kunci dibuat di browser Anda. Aplikasi swap tidak memakai akun, dan halaman aplikasi menerapkan Content Security Policy ketat yang bisa Anda baca di sumber halaman. |
| Sudah bekerja dengan dana sungguhan | Swap mainnet pertama selesai pada 26 Oktober 2026. Setiap swap membuat kontraknya sendiri lewat factory, terlihat di Arbiscan. |

## Batasan dan yang belum kami miliki

- **Belum ada audit eksternal.** Pemeriksaan di atas adalah alat otomatis, bukan tinjauan perusahaan audit. Karena itu kontrak membatasi setiap swap 100 USDT.
- **Proyek muda.** Diluncurkan Oktober 2026. Volumenya kecil, dan P2P Fiat memiliki sedikit iklan di beberapa mata uang.
- **Exchange instan bersifat kustodian.** Swap dari BTC, ETH, dan koin lain melewati exchange pihak ketiga lewat Trocador: exchange yang Anda pilih memegang koin selama beberapa menit, dan penawarannya sudah termasuk margin 1% untuk MoneroP2P.
- **P2P Fiat melindungi XMR, bukan pembayaran bank.** Pembayaran fiat terjadi di luar platform. Metode yang bisa dibatalkan seperti PayPal atau kartu lebih berisiko, dan sengketa diputuskan oleh arbiter, yang kami operasikan.
- **Anda bertanggung jawab atas kunci Anda.** Jika Anda kehilangan file pemulihan atau kata sandi akun, kami tidak dapat memulihkannya.
- **Jaminan hanya untuk tukar instan.** Tukar instan dan iklan resmi dilindungi [Jaminan MoneroP2P](/id/terms/#guarantee): jika Anda tidak menerima yang dibeli dan exchange tidak mengembalikan dana, kami mengembalikan yang Anda kirim. Atomic swap dan order P2P antarpengguna dilindungi kontrak atau escrow, bukan asuransi. Tidak ada asuransi simpanan; dukungan lewat [Telegram](https://t.me/MoneroP2PFiatBot?start=support). Baca [pemberitahuan risiko](/id/risk-notice/).

## Siapa di baliknya dan cara menghubungi kami

MoneroP2P adalah proyek sumber terbuka independen. Protokolnya dibangun di atas atomic swap AthanorLabs. Anda bisa menghubungi kami lewat [halaman kontak](/id/contact/) dan melaporkan kerentanan secara privat lewat tab Security di repositori. Kami tidak akan pernah meminta seed, file pemulihan, atau pembayaran untuk "membuka" swap.

## Sebelum menggunakannya

1. Mulai dengan jumlah kecil.
2. Baca [cara kerja](/id/how-it-works/) dan [halaman keamanan](/id/security/).
3. Jangan pernah bertransaksi di luar platform, meskipun ada yang memintanya.
