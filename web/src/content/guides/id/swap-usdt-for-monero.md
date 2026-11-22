---
key: swap-usdt-xmr
lang: id
slug: how-to-swap-usdt-for-monero-without-intermediaries
title: Cara menukar USDT ke Monero tanpa perantara
description: "Langkah demi langkah: tukar USDT ke XMR dengan atomic swap dari browser Anda, tanpa akun dan tanpa ada yang memegang dana Anda."
published: 2026-10-24
updated: 2026-10-24
order: 1
related: [atomic-swap, monero-wallet, closed-tab, common-mistakes]
howto:
  name: Menukar USDT ke Monero dengan atomic swap
  totalTime: PT1H
  steps:
    - name: Siapkan dompet Monero
      text: Buat dompet Monero dan salin alamat penerimaan Anda. Dalam mode latihan harus berupa alamat stagenet.
    - name: Buka aplikasi dan pilih penawaran
      text: Pilih penawaran maker, masukkan jumlah USDT dan alamat Monero Anda.
    - name: Atur kata sandi dan unduh file pemulihan
      text: Pilih kata sandi minimal 10 karakter dan unduh file terenkripsi. Wajib sebelum menyetor.
    - name: Setor USDT
      text: Hubungkan dompet Anda (MetaMask atau kompatibel) dan tanda tangani setoran ke kontrak.
    - name: Tunggu dan konfirmasi
      text: Aplikasi memverifikasi XMR yang dikunci maker. Setelah terverifikasi, konfirmasi dengan setReady.
    - name: Terima XMR
      text: Saat maker mengklaim, aplikasi menggabungkan kedua separuh kunci dan mengirim XMR ke alamat Anda.
---

**Jawaban singkat:** buka aplikasi, pilih penawaran, masukkan alamat Monero, unduh file pemulihan, setor USDT dari dompet Anda, dan tunggu. Aplikasi memverifikasi XMR, meminta Anda konfirmasi, dan akhirnya mengirim XMR ke alamat Anda. Jika ada yang gagal, aplikasi meminta Anda refund USDT. Seluruh proses biasanya memakan 30 sampai 60 menit.

> MoneroP2P berjalan dengan uang sungguhan di **Arbitrum One + Monero** (maksimal 100 USDT per swap) dan memiliki mode latihan di **testnet** (Arbitrum Sepolia dan Monero stagenet). Langkahnya sama di keduanya.

## Sebelum mulai

| Anda perlu | Dari mana |
|---|---|
| Dompet browser berisi USDT | MetaMask atau dompet yang kompatibel dengan EVM |
| Sedikit ETH di jaringan yang sama | Untuk membayar gas 2 atau 3 transaksi |
| Alamat Monero | [Cara membuat dompet Monero](/id/guides/how-to-create-a-monero-wallet/) |
| 30 sampai 60 menit dengan tab terbuka | Atau file pemulihan untuk kembali nanti |

## Langkah demi langkah

### Langkah 1: Pilih penawaran

Aplikasi menampilkan penawaran maker: harga USDT per XMR serta jumlah minimum dan maksimum. Setiap maker menentukan harganya sendiri dan berubah mengikuti pasar; aplikasi menampilkan jumlah XMR yang tepat sebelum Anda menyetor.

### Langkah 2: Masukkan alamat dan kata sandi

- **Alamat Monero:** tempat Anda menerima XMR. Periksa dua kali; transfer tidak dapat dibatalkan.
- **Kata sandi:** melindungi file pemulihan. Jika lupa, tidak ada yang bisa memulihkannya.

### Langkah 3: Unduh file pemulihan

Aplikasi tidak mengizinkan setoran tanpa file ini. File berisi separuh kunci Anda, terenkripsi. Dengannya Anda bisa melanjutkan swap dari browser mana pun ([apa yang harus dilakukan jika Anda menutup tab](/id/guides/what-to-do-if-you-closed-the-tab/)).

### Langkah 4: Setor USDT

Hubungkan dompet Anda. Jika token mendukung, Anda menandatangani otorisasi dan menyetor dalam satu transaksi; jika tidak, Anda menyetujui jumlahnya dulu. USDT masuk ke kontrak yang hanya melepaskannya sesuai aturan swap.

### Langkah 5: Tunggu verifikasi dan konfirmasi

Maker mengunci XMR di alamat bersama dan mengirim bukti pembayaran. Aplikasi memeriksa jumlah dan konfirmasi jaringan Monero. Jika semuanya beres, tombol **Konfirmasi** muncul. Setelah Anda konfirmasi, maker dapat mengklaim.

Jika XMR tidak datang atau jumlahnya kurang, aplikasi meminta Anda **refund** sebelum tenggat t0. Lakukan: setelah tenggat itu Anda tidak dapat refund sampai tenggat akhir.

### Langkah 6: Terima XMR Anda

Saat maker mengklaim USDT, mereka mengungkapkan separuh kuncinya. Aplikasi menggabungkannya dengan milik Anda dan mengirim XMR ke alamat Anda. Dompet menampilkannya setelah beberapa konfirmasi.

## Biaya

- **Biaya platform:** persentase USDT yang dipungut kontrak saat swap selesai, maksimal 1%.
- **Gas** di jaringan USDT untuk setor dan konfirmasi (dan refund jika perlu).
- **Biaya jaringan Monero** saat mengirim XMR ke alamat Anda.
- **Margin maker**, sudah termasuk dalam harganya.

Biaya jaringan berubah sesuai kemacetan; cek di dompet Anda sebelum menandatangani.

## Jika ada masalah

| Masalah | Yang dilakukan |
|---|---|
| Maker tidak menjawab | Anda belum menyetor apa pun: pilih penawaran lain |
| Anda menutup tab | Buka kembali aplikasi dan gunakan file pemulihan |
| XMR tidak datang | Tunggu; jika t0 mendekat, aplikasi akan meminta Anda refund |
| Gas habis | Dapatkan sedikit ETH di jaringan itu dan coba lagi |

Sebelum memakai layanan, baca [pemberitahuan risiko](/id/risk-notice/).
