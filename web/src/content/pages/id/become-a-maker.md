---
key: maker
lang: id
title: Jadi maker
description: "Maker menyediakan XMR dan mendapat margin di atas harga pasar. Lakukan dari browser tanpa instalasi apa pun, atau 24/7 dengan server Anda sendiri."
updated: 2026-10-26
---

**Jawaban singkat:** maker memegang XMR dan menawarkannya untuk USDT, dengan margin di atas harga acuan. Anda bisa melakukannya **dari browser tanpa instalasi apa pun** (tab yang terbuka berfungsi sebagai server Anda), atau **24/7 dengan server atau komputer Anda sendiri**. Dengan cara mana pun, tidak ada yang memegang dana Anda. Berjalan dengan uang sungguhan di Arbitrum One (maksimal 100 USDT per swap), dan ada juga mode latihan di testnet.

## Dua cara menjadi maker

| | Di browser (disarankan) | Server sendiri 24/7 |
|---|---|---|
| Untuk | Siapa saja | Maker teknis |
| Penyiapan | Tidak ada: buka [halaman maker](/id/maker/) | Python, `monero-wallet-rpc`, dan daemon ([panduan](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/maker/README.md)) |
| Kapan menawarkan | Selama tab terbuka di komputer | Sepanjang waktu |
| Kunci Anda | Di browser Anda, dienkripsi dengan kata sandi dan ada cadangannya | Di server Anda |
| Pembayaran USDT | Langsung ke MetaMask Anda | Ke alamat yang Anda atur |

**Mulai di sini:** [Jadi maker dari browser Anda →](/id/maker/)

## Yang Anda perlukan di browser

| Syarat | Detail |
|---|---|
| Komputer dengan tab terbuka | Ponsel menidurkan tab |
| XMR untuk ditawarkan | Kirim ke alamat yang diberikan halaman; terbuka setelah 10 konfirmasi |
| Sedikit ETH untuk gas | Untuk mengklaim; isi dengan satu klik dari MetaMask |
| Kata sandi dan file cadangan | Tanpa cadangan, Anda tidak dapat memulihkan maker di browser lain |

## Cara harga ditentukan

Daemon mengambil median dari beberapa sumber publik (Kraken, CoinGecko, dan KuCoin), membuang penawaran jika ada sumber yang terlalu jauh dari median, lalu menerapkan margin Anda. Anda menentukan:

- margin di atas harga acuan,
- jumlah minimum dan maksimum per swap,
- eksposur maksimum (XMR yang dikomitmenkan sekaligus),
- jumlah swap bersamaan.

## Aturan keamanan (browser dan server)

- Tidak pernah mengirim XMR tanpa setoran on-chain yang valid.
- Tidak pernah mengklaim jika belum mengunci XMR.
- Tidak mencoba mengklaim pada menit-menit terakhir sebelum t1.
- Menyimulasikan setiap transaksi sebelum mengirimnya.
- Jika taker melakukan refund, XMR dipulihkan otomatis.

## Risiko bagi maker

- **Volatilitas:** harga dapat bergerak antara penawaran dan klaim.
- **Ketersediaan:** jika Anda menutup tab (atau server mati) antara t0 dan t1, Anda tidak dibayar; taker akan refund dan Anda harus kembali untuk memulihkan XMR.
- **Cadangan:** file cadangan (atau basis data daemon) menyimpan separuh kunci setiap swap; tanpanya Anda tidak dapat memulihkan XMR.
- **Regulasi:** menjadi maker mungkin memiliki implikasi hukum di negara Anda. Periksa sebelum mulai.

Tidak ada dari semua ini yang menjamin keuntungan. Panduan instalasi lengkap ada di [maker/README.md](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/maker/README.md).
