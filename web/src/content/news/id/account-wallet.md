---
key: account-wallet
lang: id
slug: non-custodial-monero-and-usdt-wallet-in-your-account
title: "Dompet Monero dan USDT non-kustodian di akun MoneroP2P Anda"
description: "Akun MoneroP2P Anda kini menyertakan dompet untuk Monero (XMR), USDT, dan ETH di Arbitrum: tanpa KYC, non-kustodian, kirim lewat @nama, dan cadangan 12 kata."
published: 2026-11-15
keywords:
  - dompet monero non-kustodian
  - dompet web monero
  - dompet monero dan usdt
  - dompet xmr tanpa kyc
  - kirim monero lewat nama pengguna
  - dompet monero browser
  - dompet usdt arbitrum tanpa daftar
  - tukar usdt ke monero dari dompet
  - akun MoneroP2P
mentions:
  - name: MoneroP2P Fiat
    url: https://fiat.monerop2p.app/en/
    description: "Pasar P2P untuk membeli dan menjual Monero (XMR) dengan mata uang lokal, dengan escrow multisig 2-dari-3 dan tanpa KYC. Setiap akun menyertakan dompet non-kustodian untuk Monero, USDT, dan ETH di Arbitrum."
  - name: MoneroP2P
    url: https://monerop2p.app/id/app/
    description: "Exchange tanpa akun untuk menukar USDT, BTC, ETH, dan kripto lain ke Monero (XMR)."
howto:
  name: "Cara membuat dompet Monero dan USDT di MoneroP2P"
  totalTime: PT5M
  steps:
    - name: "Buka aplikasi dan ketuk “Buat akun”"
      text: "Kunjungi fiat.monerop2p.app/en/app/. Strip akun di bagian atas punya tombol “Buat akun”. Tidak diminta email, telepon, atau identitas."
    - name: "Pilih nama panggilan dan kata sandi"
      text: "Nama panggilan bersifat publik; kata sandi (minimal 10 karakter) mengenkripsi akun Anda di browser. Tidak bisa dipulihkan jika lupa."
    - name: "Simpan cadangan Anda"
      text: "Unduh file cadangan terenkripsi dan simpan di luar perangkat. Dengan file itu dan kata sandi, Anda memulihkan akun di ponsel atau komputer lain."
    - name: "Salin alamat penerimaan"
      text: "Di “Dompet” Anda mendapat alamat Monero dan alamat Arbitrum (sama untuk USDT dan ETH), masing-masing dengan kode QR."
    - name: "Kirim, minta, atau tukar"
      text: "Kirim ke alamat atau ke pengguna lain lewat @nama, buat tautan pembayaran, atau ketuk “Tukar koin” untuk beralih dari USDT ke XMR tanpa menyalin alamat."
faq:
  - q: "Apakah MoneroP2P memegang dana atau kunci saya?"
    a: "Tidak. Kunci dibuat di browser Anda dari seed 12 kata dan disimpan terenkripsi dengan kata sandi Anda. Server tidak pernah menerimanya, jadi MoneroP2P tidak bisa melihat, memindahkan, atau membekukan dana Anda, dan tidak bisa memulihkannya jika Anda kehilangan cadangan dan kata sandi sekaligus."
  - q: "Koin apa saja yang didukung dompet akun?"
    a: "Monero (XMR) di mainnet, serta USDT dan ETH di Arbitrum One. Alamat Arbitrum adalah akun tipe Ethereum standar: alamat yang sama berlaku untuk USDT dan ETH."
  - q: "Berapa biaya dompet ini?"
    a: "Membuat akun, menerima, dan mengirim ke pengguna lain lewat @nama tidak dikenai biaya platform. Menarik ke alamat eksternal dikenai 0,5%, ditampilkan di baris terpisah sebelum Anda konfirmasi. Penarikan sangat kecil (di bawah sekitar 0,002 XMR, 10 USDT, atau 0,004 ETH) tidak dikenai biaya, begitu juga setoran ke escrow order P2P atau ke swap. Biaya jaringan dibayar terpisah."
  - q: "Bagaimana memulihkan dompet jika ponsel saya hilang?"
    a: "Dengan file cadangan dan kata sandi Anda, atau dengan 12 kata akun. 12 kata memulihkan nama panggilan dan dompet; kunci escrow order yang masih terbuka hanya ada di file cadangan, jadi unduh lagi setelah setiap order."
  - q: "Bisakah saya membawa kunci ke dompet lain?"
    a: "Bisa. Di Dompet → Opsi lain Anda bisa mengekspor 12 kata akun, seed Monero 25 kata (untuk Cake Wallet, Feather, atau dompet resmi), dan kunci privat Arbitrum (untuk MetaMask dan sejenisnya)."
  - q: "Apakah saya perlu akun untuk menukar kripto ke Monero?"
    a: "Tidak. Exchange tanpa akun di monerop2p.app tetap berjalan seperti sebelumnya. Akun bersifat opsional: membuat hasil tukar langsung masuk ke dompet Anda tanpa menyalin alamat."
  - q: "Seberapa privat mengirim lewat @nama?"
    a: "Jika Anda menyalakan “Terima lewat nama panggilan”, alamat Anda ditautkan ke nama panggilan dan siapa pun bisa mencarinya. Di Monero hal itu tidak mengungkapkan apa yang Anda terima; di Arbitrum mengungkapkan, karena jaringan itu publik. Fitur ini mati sampai Anda menyalakannya."
---

**Singkatnya:** setiap akun [MoneroP2P Fiat](https://fiat.monerop2p.app/en/) kini menyertakan **dompet non-kustodian untuk Monero (XMR), USDT, dan ETH di Arbitrum**. Dompet dibuat di browser Anda dengan nama panggilan dan kata sandi, **tanpa email dan tanpa KYC**; kuncinya tidak pernah keluar dari perangkat. Anda bisa menerima, mengirim ke alamat atau ke pengguna lain lewat **@nama**, mendanai escrow order P2P, dan menukar antarkoin tanpa menyalin alamat.

[Buat akun dan dompet saya →](https://fiat.monerop2p.app/en/app/#/cuenta)

## Apa yang dilakukan dompet akun?

| Fitur | Cara kerjanya |
|---|---|
| **Terima** | Satu alamat Monero dan satu alamat Arbitrum (USDT dan ETH), masing-masing dengan kode QR. |
| **Kirim** | Ke alamat atau @nama. Selalu ada layar tinjauan dengan jumlah, biaya, dan total sebelum Anda konfirmasi. |
| **Kirim lewat @nama** | Ketik `@nama` alih-alih alamat panjang. Tanpa biaya platform. |
| **Tautan pembayaran** | Buat tautan atau QR dengan koin dan jumlah; yang membukanya dengan akunnya cukup meninjau dan konfirmasi. |
| **Tukar** | Beralih dari USDT ke XMR (dan sebaliknya) antardompet Anda sendiri: setoran dikirim untuk Anda dan yang Anda beli masuk ke dompet Anda. |
| **Danai escrow** | Jika Anda menjual XMR di pasar P2P, setor ke escrow dari dompet dengan satu tombol. |
| **Riwayat** | Transaksi Monero dengan konfirmasi dan tautan ke explorer. |
| **Ekspor kunci** | 12 kata akun, seed Monero 25 kata, dan kunci privat Arbitrum. |

## Siapa yang memegang kunci saya?

Anda. Akun berawal dari **seed 12 kata** yang dibuat di browser Anda. Kunci akun, dompet Monero, dan akun Arbitrum semuanya diturunkan darinya. Semuanya disimpan **terenkripsi dengan kata sandi Anda** di browser dan di file cadangan.

- Server tidak pernah menerima kata sandi, seed, atau kunci Anda.
- MoneroP2P **tidak bisa memindahkan atau membekukan** dana Anda.
- Karena alasan yang sama, **tidak ada yang bisa memulihkannya** jika Anda kehilangan cadangan dan kata sandi sekaligus. Simpan cadangan di luar perangkat.

Untuk melihat atau mengekspor kunci, aplikasi meminta kata sandi lagi, sehingga orang yang menemukan tab terbuka tidak bisa melihatnya.

## Bagaimana mengirim Monero atau USDT ke pengguna lain lewat @nama?

1. Di “Dompet”, buka tab **Kirim** Monero atau Arbitrum.
2. Masukkan `@nama` sebagai tujuan, dan jumlahnya.
3. Tinjau dan konfirmasi.

Alamat setiap pengguna **ditandatangani dengan kunci akunnya**, dan browser Anda memeriksa tanda tangan itu sebelum mengirim. Jadi baik server maupun pihak yang membobolnya tidak bisa menukar alamat seseorang dengan alamat lain. Aplikasi mengingat kepada siapa Anda pernah mengirim dan **memblokir transfer jika nama panggilan itu kini milik akun lain**.

Menerima lewat nama panggilan mati sampai Anda menyalakannya di Dompet → Opsi lain.

## Berapa biayanya?

| Operasi | Biaya MoneroP2P |
|---|---|
| Membuat akun dan menerima | 0 |
| Mengirim ke pengguna lain lewat @nama | 0 |
| Setor ke escrow order P2P | 0 |
| Setor ke swap | 0 |
| Tarik ke alamat eksternal | **0,5%** |
| Penarikan sangat kecil (di bawah sekitar 0,002 XMR, 10 USDT, atau 0,004 ETH) | 0 |

Biaya ditampilkan **di baris terpisah** pada layar tinjauan, bersama total yang keluar dari dompet Anda. Biaya jaringan (Monero atau Arbitrum) dibayar terpisah; untuk mengirim USDT Anda perlu sedikit ETH di Arbitrum.

## Apakah saya perlu akun untuk menukar kripto ke Monero?

Tidak. [Exchange tanpa akun](/id/app/) berjalan seperti sebelumnya: Anda memilih koin, memasukkan alamat, dan mengirim setoran dari dompet Anda sendiri.

Dengan akun lebih praktis: di “Tukar koin” Anda memilih dompet asal dan tujuan, dan aplikasi mengirim setoran setelah layar tinjauan. Swap itu melewati **exchange instan** yang dipilih dengan daftar perbandingan (hanya rating KYC A atau B): selama beberapa menit swap berlangsung, exchange memegang koinnya. Dompetnya non-kustodian; swap-nya tidak.

## Yang perlu diketahui sebelum memakainya

- **Masih baru.** Mulai dengan jumlah kecil sampai Anda percaya.
- **Dompet Monero disinkronkan di browser Anda.** Pertama kali bisa memakan beberapa menit.
- **Monero yang baru diterima butuh sekitar 20 menit** (10 konfirmasi) untuk bisa dibelanjakan.
- **Arbitrum adalah jaringan publik:** siapa pun yang tahu alamat Anda bisa melihat apa yang Anda terima di sana. Monero tidak.
- **Gunakan hanya jaringan Arbitrum** untuk USDT dan ETH. Jika Anda mengirim lewat jaringan lain, dana hilang.

Lebih suka dompet yang diinstal di browser? Lihat [MoneroP2P Wallet, ekstensi untuk Chrome dan Firefox](/id/news/monerop2p-wallet-monero-browser-extension/) atau perbandingan [dompet Monero terbaik 2026](/id/news/best-monero-wallets-2026/).

## Pertanyaan umum

### Apakah MoneroP2P memegang dana atau kunci saya?
Tidak. Kunci dibuat dan tetap di browser Anda, terenkripsi dengan kata sandi Anda.

### Koin apa saja yang didukung dompet?
Monero (XMR), serta USDT dan ETH di Arbitrum One.

### Berapa biayanya?
Menerima dan mengirim lewat @nama tidak dikenai biaya platform. Menarik ke alamat eksternal dikenai 0,5%, ditampilkan sebelum Anda konfirmasi.

### Bagaimana memulihkannya jika ponsel saya hilang?
Dengan file cadangan dan kata sandi Anda, atau dengan 12 kata akun.

### Bisakah saya membawa kunci ke dompet lain?
Bisa: Anda bisa mengekspor 12 kata, seed Monero 25 kata, dan kunci privat Arbitrum.

### Apakah saya perlu akun untuk menukar kripto ke Monero?
Tidak. [Exchange tanpa akun](/id/app/) tetap tersedia.

Memakai kripto mengandung risiko: baca [pemberitahuan risiko](/id/risk-notice/).

[Buat akun dan dompet saya →](https://fiat.monerop2p.app/en/app/#/cuenta) · [Beli Monero dengan mata uang lokal →](https://fiat.monerop2p.app/en/app/)

Pakai Telegram? Pasar juga terbuka di sana, dengan notifikasi untuk order Anda: [jual beli Monero di Telegram](/id/news/buy-monero-on-telegram-bot/).
