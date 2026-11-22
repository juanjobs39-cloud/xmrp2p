---
key: real-money-launch
lang: id
slug: monerop2p-is-live-with-real-money
title: MoneroP2P kini berjalan dengan uang sungguhan
description: "Sejak 26 Oktober 2026 Anda bisa menukar USDT ke Monero dengan uang sungguhan di Arbitrum One: non-kustodian, tanpa akun, hingga 100 USDT per swap."
published: 2026-10-30
---

**Singkatnya:** sejak **26 Oktober 2026** MoneroP2P berjalan dengan uang sungguhan. Anda bisa menukar USDT (USD₮0 di Arbitrum One) ke Monero lewat atomic swap yang berjalan di browser Anda, tanpa akun dan tanpa ada yang memegang dana Anda. Setiap swap dibatasi **100 USDT**, ditegakkan oleh kontrak itu sendiri.

## Apa yang berubah

Sebelumnya platform hanya berjalan di jaringan uji. Swap uang sungguhan pertama selesai dari awal sampai akhir pada 26 Oktober: pembeli menyetor USDT, maker mengunci XMR, pembeli konfirmasi dan menerima Monero-nya, dan kontrak membayar maker. Sejak hari itu mode uang sungguhan menjadi bawaan situs.

Mode latihan di testnet tetap tersedia bagi yang ingin mencoba tanpa risiko.

## Cara kami melindungi uang Anda

- **Tidak ada yang memegang dana.** USDT Anda berada di kontrak khusus untuk swap Anda, tanpa fungsi admin. Kontrak membayar maker setelah Anda bisa mengambil XMR, atau mengembalikan USDT Anda jika ada masalah.
- **Kontrak terverifikasi.** Lolos verifikasi simbolik dengan **Halmos** (7 dari 7 properti terbukti untuk semua input) dan analisis statis dengan **Aderyn** (0 temuan tinggi) dan **Slither** (tanpa temuan sedang atau tinggi). Kodenya terverifikasi di **Sourcify**: [`0x88fc05Cb07C5b69fbed1F7B1c1F784Cd26e99535`](https://arbiscan.io/address/0x88fc05Cb07C5b69fbed1F7B1c1F784Cd26e99535).
- **Batas 100 USDT per swap.** Belum ada audit eksternal, jadi kami membatasi jumlah yang bisa dipertaruhkan satu swap. Batasnya ada di dalam kontrak dan tidak bisa dinaikkan siapa pun tanpa men-deploy kontrak baru.
- **Sumber terbuka** (AGPL-3.0) di [GitHub](https://github.com/juanjobs39-cloud/xmrp2p); hash SHA-256 setiap file situs dipublikasikan agar Anda bisa memverifikasi apa yang Anda muat.

## Biayanya

Biaya platform **0,5%** dan dibayar maker saat mengklaim. Anda hanya membayar gas Arbitrum untuk setoran dan konfirmasi, serta biaya jaringan Monero saat menerima. Harga setiap maker sudah termasuk marginnya; aplikasi menampilkan XMR yang tepat sebelum Anda menyetor.

## Kabar lain beberapa minggu ini

- **Tampilan sederhana:** ketik berapa USDT yang Anda kirim, tekan "Tukar", dan lihat semua penawaran diurutkan menurut XMR yang Anda terima.
- **Lebih dari 100 USDT atau tidak ada maker:** aplikasi menampilkan penawaran exchange instan lewat Trocador. Opsi ini bekerja berbeda (exchange yang memegang transaksi); kami menjelaskannya di [kebijakan privasi](/id/privacy/).
- **Jadi maker dari browser**, tanpa instalasi: tab yang terbuka berfungsi sebagai server Anda. [Cara menjadi maker](/id/become-a-maker/).
- **Banyak bahasa**, kini termasuk bahasa Indonesia.

## Selanjutnya

- Audit kontrak eksternal yang memungkinkan kami menaikkan batas per swap.
- Lebih banyak maker agar selalu ada penawaran.
- Evaluasi jaringan USDT lain seperti Tron.
