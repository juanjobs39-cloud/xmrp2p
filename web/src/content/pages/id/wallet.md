---
key: wallet
lang: id
title: "MoneroP2P Wallet: dompet Monero (XMR) non-kustodian untuk browser Anda"
description: "Ekstensi gratis untuk Chrome, Brave, Edge, dan Firefox. Kunci Monero Anda tidak pernah keluar dari perangkat; beli XMR dengan USDT atau mata uang lokal tanpa keluar dari dompet."
updated: 2026-11-05
keywords:
  - dompet monero
  - dompet xmr
  - ekstensi monero chrome
  - dompet monero browser
  - dompet monero firefox
  - dompet monero non-kustodian
faq:
  - q: "Apakah MoneroP2P Wallet menyimpan kunci saya di server?"
    a: "Tidak. Seed dan kunci dibuat dan disimpan, terenkripsi, hanya di browser Anda. Tidak ada akun, pendaftaran, maupun analitik. Node MoneroP2P hanya menerima kueri blockchain dan transaksi yang sudah ditandatangani."
  - q: "Bagaimana jika perangkat saya hilang atau ekstensi saya hapus?"
    a: "Pulihkan dompet dengan seed 25 kata di MoneroP2P Wallet atau dompet Monero lain yang kompatibel, seperti Cake Wallet, Feather, atau dompet resmi."
  - q: "Apakah kompatibel dengan dompet Monero lain?"
    a: "Ya. Memakai seed 25 kata standar Monero, jadi Anda bisa mengimpornya ke dompet lain dan sebaliknya."
  - q: "Bisakah saya memakai node sendiri?"
    a: "Bisa. Di Pengaturan Anda dapat memasukkan URL node Anda (https, atau http://127.0.0.1 untuk node lokal)."
  - q: "Berapa biayanya?"
    a: "Ekstensinya gratis dan sumber terbuka (AGPL-3.0). Setiap transfer XMR membayar biaya jaringan Monero ditambah biaya MoneroP2P 0,25%, ditampilkan terpisah sebelum Anda konfirmasi. Menerima dan mengirim ke alamat Anda sendiri tidak dikenai biaya MoneroP2P."
---

**MoneroP2P Wallet** adalah dompet Monero (XMR) yang berjalan sebagai ekstensi browser. Kunci Anda dibuat dan tetap berada di perangkat Anda, terenkripsi dengan kata sandi. Dari dompet yang sama Anda bisa membeli XMR dengan USDT atau mata uang lokal di layanan MoneroP2P.

## Yang bisa Anda lakukan

- **Membuat atau memulihkan** dompet dengan seed 25 kata standar Monero.
- **Menerima** dengan subalamat baru untuk setiap pembayaran, lengkap dengan kode QR, sehingga tidak ada yang bisa menautkan pembayaran Anda.
- **Mengirim** dengan biaya tepat yang ditampilkan sebelum konfirmasi dan ringkasan tujuan yang jelas.
- **Jelajahi:** buka [exchange USDT ke XMR](/id/app/) (alamat Anda sudah terisi) dan [P2P Fiat](https://fiat.monerop2p.app/en/app/) dengan satu klik, untuk membeli lewat transfer bank, tunai, atau metode lokal lainnya.
- **USDT dan ETH di Arbitrum:** akun Arbitrum One berasal dari seed yang sama. Di monerop2p.app dan P2P Fiat dompet terhubung sendiri (tanpa MetaMask) dan mengisi alamat Monero Anda; setiap tanda tangan atau transfer meminta persetujuan Anda di jendela ekstensi.

## Cara dompet melindungi Anda

| Perlindungan | Fungsinya |
|---|---|
| Non-kustodian | Seed tidak pernah keluar dari perangkat; tidak ada orang lain yang bisa memindahkan XMR Anda. |
| Enkripsi kuat | Kata sandi diubah menjadi kunci dengan Argon2id (64 MiB) dan dompet dienkripsi dengan XChaCha20-Poly1305. |
| Kunci otomatis | Terkunci sendiri setelah 15 menit tidak aktif (dapat diatur) dan saat browser ditutup. |
| Tanpa kode jarak jauh | Semua kode ada di dalam ekstensi, dengan kebijakan keamanan (CSP) yang ketat. |
| Anti-poisoning | Memperingatkan jika Anda menempel alamat yang mirip dengan alamat yang pernah dipakai tetapi tidak sama. |
| Dapat diverifikasi | Paket dibangun secara reproducible: siapa pun dapat memeriksa bahwa paket cocok dengan kode sumber. |

## Sebelum mulai

1. Tulis seed **di kertas** dan simpan dengan aman: itu satu-satunya cara memulihkan uang Anda.
2. Gunakan kata sandi yang panjang dan unik untuk ekstensi.
3. Coba dengan jumlah kecil dulu.

Belum punya XMR? Lihat [semua cara membeli Monero](/id/buy-monero/).
