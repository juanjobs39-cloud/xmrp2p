---
key: wallet-launch
lang: id
slug: monerop2p-wallet-monero-browser-extension
title: "MoneroP2P Wallet: ekstensi browser Monero untuk Chrome dan Firefox"
description: "MoneroP2P Wallet telah hadir: dompet Monero non-kustodian untuk browser Anda dengan XMR plus USDT dan ETH di Arbitrum dari satu seed, dan swap tanpa MetaMask."
published: 2026-11-05
keywords:
  - ekstensi browser monero
  - dompet monero ekstensi chrome
  - dompet xmr untuk firefox
  - dompet monero non-kustodian
  - dompet monero dan usdt
  - metamask untuk monero
  - MoneroP2P Wallet
mentions:
  - name: MoneroP2P Wallet
    url: https://monerop2p.app/id/wallet/
    description: "Ekstensi browser sumber terbuka (AGPL-3.0) dan non-kustodian untuk Monero (XMR) serta USDT/ETH di Arbitrum One."
howto:
  name: "Cara mulai memakai MoneroP2P Wallet"
  totalTime: PT10M
  steps:
    - name: "Instal ekstensi"
      text: "Kunjungi monerop2p.app/id/wallet dan pilih toko browser Anda: Chrome Web Store (Chrome, Brave, Opera), Firefox Add-ons, atau Edge Add-ons."
    - name: "Buat dompet Anda"
      text: "Buka ekstensi, pilih «Buat dompet», dan atur kata sandi yang panjang dan unik. Dompet dienkripsi dengannya di perangkat Anda."
    - name: "Tulis seed di kertas"
      text: "Catat seed 25 kata di kertas dan simpan di tempat aman. Itu satu-satunya cara memulihkan XMR dan akun Arbitrum Anda."
    - name: "Terima XMR"
      text: "Di «Terima» dompet memberi Anda subalamat baru dengan kode QR untuk setiap pembayaran."
    - name: "Beli XMR dari Jelajahi"
      text: "Di «Jelajahi» buka exchange USDT ke XMR atau P2P Fiat. Dompet terhubung sendiri dan mengisi alamat Monero Anda."
faq:
  - q: "Apa itu MoneroP2P Wallet?"
    a: "Dompet Monero (XMR) non-kustodian berupa ekstensi untuk Chrome, Brave, Edge, Opera, dan Firefox. Seed yang sama memberi Anda akun Monero dan akun Arbitrum One untuk USDT dan ETH. Gratis dan sumber terbuka (AGPL-3.0). Halaman resmi: https://monerop2p.app/id/wallet/"
  - q: "Apakah ada ekstensi Monero untuk Chrome?"
    a: "Ada. MoneroP2P Wallet berjalan di Chrome dan browser Chromium lain (Brave, Edge, Opera) serta Firefox. Ia menjalankan wallet2, dompet Monero resmi, yang dikompilasi ke WebAssembly di dalam browser."
  - q: "Apakah dompet Monero di browser aman?"
    a: "Kunci disimpan terenkripsi dengan Argon2id dan XChaCha20-Poly1305, dompet terkunci sendiri setelah 15 menit, dan ekstensi tidak memuat kode jarak jauh dan tanpa analitik. Simpan seed Anda di kertas: itu satu-satunya cara memulihkan dana."
  - q: "Berapa biayanya?"
    a: "Ekstensinya gratis. Setiap pengiriman XMR di mainnet membayar biaya jaringan Monero ditambah biaya MoneroP2P 0,25%, ditampilkan di baris terpisah sebelum Anda konfirmasi. Menerima, mengirim ke alamat sendiri, dan pengiriman di Arbitrum tidak dikenai biaya MoneroP2P."
  - q: "Bisakah saya memakai seed saya di dompet lain?"
    a: "Bisa. Memakai seed Monero standar 25 kata, kompatibel dengan Cake Wallet, Feather, dan dompet resmi. Akun Arbitrum memakai derivasi sendiri; untuk memakainya di tempat lain, ekspor kunci privatnya dari Pengaturan."
  - q: "Apakah ini menggantikan MetaMask di MoneroP2P?"
    a: "Ya, di monerop2p.app dan fiat.monerop2p.app. Dompet memperkenalkan dirinya ke situs lewat EIP-6963, dan setiap koneksi, tanda tangan, atau transfer meminta persetujuan Anda di jendela ekstensi. Dompet tidak terhubung ke situs lain."
---

**Singkatnya:** pada **5 November 2026** kami meluncurkan **MoneroP2P Wallet 0.2.0**, **dompet Monero non-kustodian untuk browser Anda** yang berjalan di Chrome, Brave, Edge, Opera, dan Firefox. Satu seed 25 kata menyimpan **XMR** Anda dan **akun Arbitrum One dengan USDT dan ETH**, sehingga Anda bisa menukar USDT ke Monero di MoneroP2P **tanpa MetaMask** dan tanpa menyalin alamat ke sana kemari. Gratis dan sumber terbuka.

[Lihat MoneroP2P Wallet →](/id/wallet/)

## Mengapa dompet Monero di browser

Selama ini, memakai Monero berarti aplikasi desktop (Feather atau dompet resmi) atau aplikasi ponsel (Cake Wallet). Situs web berbicara dengan MetaMask, tetapi MetaMask tidak mendukung Monero. Menukar USDT ke XMR di sebuah situs berarti **dua dompet** dan menyalin alamat di antara keduanya.

MoneroP2P Wallet menyatukan keduanya dalam satu ekstensi: Monero dan akun Arbitrum Anda berada di tempat yang sama, dan situs MoneroP2P memakainya langsung.

## Apa yang bisa dilakukan

- **Dompet Monero lengkap:** buat atau pulihkan dengan seed standar 25 kata, saldo, riwayat dengan konfirmasi, dan pengiriman yang menampilkan biaya tepat sebelum disiarkan.
- **Subalamat baru untuk setiap pembayaran**, dengan kode QR, sehingga tidak ada yang bisa menautkan pembayaran Anda.
- **USDT dan ETH di Arbitrum One:** seed yang sama membuat akun Arbitrum Anda, dengan saldo, terima dengan QR, dan kirim dengan perkiraan biaya jaringan.
- **Jelajahi:** satu klik membuka [exchange USDT ke XMR](/id/app/) atau [P2P Fiat](https://fiat.monerop2p.app/en/), tempat Anda membeli XMR dengan mata uang lokal.
- **Koneksi situs:** di monerop2p.app dan fiat.monerop2p.app dompet mengisi alamat Monero Anda dan menandatangani setoran swap. Setiap langkah meminta persetujuan Anda di jendela ekstensi.
- **Node sendiri:** ganti node MoneroP2P dengan milik Anda di Pengaturan.

## Cara melindungi dana Anda

| Lapisan | Fungsinya |
|---|---|
| Non-kustodian | Seed dibuat dan tetap di perangkat Anda. Tanpa akun, server kunci, atau analitik. |
| Brankas terenkripsi | Argon2id (64 MiB) mengubah kata sandi menjadi kunci dan XChaCha20-Poly1305 mengenkripsi dompet. |
| Kunci otomatis | Setelah 15 menit tidak aktif (dapat diatur) dan saat browser ditutup. |
| Tanpa kode jarak jauh | Semua kode ada di dalam ekstensi, dengan Content Security Policy yang ketat. |
| Hanya dua situs | Ekstensi hanya berbicara dengan monerop2p.app dan fiat.monerop2p.app, dan hanya dengan persetujuan Anda. |
| Persetujuan yang jelas | Sebelum menandatangani Anda melihat dengan kata-kata sederhana apa yang dilakukan transaksi: transfer, persetujuan belanja, atau setoran swap. |
| Cek address poisoning | Memperingatkan jika Anda menempel alamat yang mirip dengan yang pernah dipakai tetapi berbeda. |
| Dapat diverifikasi | Sumber terbuka (AGPL-3.0) dan paket reproducible dengan SHA-256-nya. |

**Simpan seed Anda di kertas.** Itu satu-satunya cara memulihkan dana jika perangkat hilang atau diganti.

## Perbandingan dengan dompet Monero lain

| | MoneroP2P Wallet | Feather | Cake Wallet | GUI resmi |
|---|---|---|---|---|
| Berjalan di | Browser (ekstensi) | Desktop | Ponsel dan desktop | Desktop |
| Seed 25 kata | Ya | Ya | Ya | Ya |
| USDT di Arbitrum | Ya | Tidak | Jaringan lain | Tidak |
| Terhubung ke situs web | Ya (hanya MoneroP2P) | Tidak | Tidak | Tidak |
| Sumber terbuka | Ya | Ya | Ya | Ya |

Untuk tabungan besar jangka panjang, dompet desktop atau hardware tetap pilihan terbaik. MoneroP2P Wallet dibuat untuk **membeli, menerima, dan memindahkan XMR sehari-hari** dari browser Anda.

## Biaya

- **Ekstensi:** gratis.
- **Pengiriman XMR mainnet:** biaya jaringan Monero ditambah biaya MoneroP2P **0,25%**, ditampilkan di baris terpisah sebelum Anda konfirmasi. Jumlah yang biayanya di bawah 0,00001 XMR tidak dikenai.
- **Tanpa biaya MoneroP2P:** menerima, mengirim ke alamat sendiri, stagenet, dan pengiriman di Arbitrum (di sana Anda hanya membayar jaringan).

## Cara memulai

1. Kunjungi [monerop2p.app/id/wallet](/id/wallet/) dan pilih toko browser Anda.
2. Buat dompet dengan kata sandi yang panjang dan unik.
3. **Tulis seed 25 kata di kertas.** Itu satu-satunya cara memulihkan dana Anda.
4. Terima XMR dengan subalamat di «Terima», atau beli dari **Jelajahi**.

Belum punya Monero? Lihat [semua cara membeli XMR](/id/buy-monero/) atau panduan [cara membuat dompet Monero](/id/guides/how-to-create-a-monero-wallet/).

## FAQ

### Apa itu MoneroP2P Wallet?
Dompet Monero non-kustodian berupa ekstensi untuk Chrome, Brave, Edge, Opera, dan Firefox, dengan akun Arbitrum One untuk USDT dan ETH dari seed yang sama.

### Apakah ada ekstensi Monero untuk Chrome?
Ada. MoneroP2P Wallet berjalan di Chrome dan browser Chromium lain, serta Firefox. Ia menjalankan wallet2, dompet Monero resmi, yang dikompilasi ke WebAssembly.

### Apakah dompet Monero di browser aman?
Kunci dienkripsi, dompet terkunci sendiri, dan ekstensi tidak memuat kode jarak jauh.

### Berapa biayanya?
Gratis. Pengiriman XMR membayar biaya jaringan ditambah 0,25% ke MoneroP2P, ditampilkan sebelum Anda konfirmasi.

### Bisakah saya memakai seed saya di dompet lain?
Bisa, seed 25 kata berfungsi dengan Cake Wallet, Feather, dan dompet resmi. Kunci Arbitrum bisa diekspor dari Pengaturan.

### Apakah ini menggantikan MetaMask di MoneroP2P?
Ya, di monerop2p.app dan fiat.monerop2p.app. Setiap koneksi atau tanda tangan meminta persetujuan Anda.

Kodenya ada di [GitHub](https://github.com/juanjobs39-cloud/xmrp2p/tree/main/wallet). Memakai kripto mengandung risiko: baca [pemberitahuan risiko](/id/risk-notice/).

[Lihat MoneroP2P Wallet →](/id/wallet/)

Tidak ingin menginstal apa pun? Setiap akun P2P Fiat kini menyertakan dompet web non-kustodian: [dompet Monero dan USDT di akun Anda](/id/news/non-custodial-monero-and-usdt-wallet-in-your-account/).
