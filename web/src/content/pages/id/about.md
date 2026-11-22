---
key: about
lang: id
title: Tentang MoneroP2P
description: "Apa itu MoneroP2P, statusnya saat ini, dan bagaimana proyek ini didanai (biaya pada setiap swap yang selesai)."
updated: 2026-10-24
---

**Jawaban singkat:** MoneroP2P adalah proyek sumber terbuka untuk menukar USDT ke Monero tanpa perantara, menggunakan atomic swap yang berjalan di browser. Berjalan dengan uang sungguhan di Arbitrum One + Monero (maksimal 100 USDT per swap); kontraknya diverifikasi dengan Halmos, Aderyn, dan Slither dan belum memiliki audit eksternal.

## Apa yang kami bangun

Aplikasi web, kontrak pintar, inti kriptografi, dan program yang dijalankan para maker. Kami tidak memegang dana dan tidak menyimpan kunci pengguna.

## Cara pendanaan

Kontrak memungut biaya persentase saat swap selesai. Persentasenya ditetapkan saat kontrak di-deploy dan dibatasi 1% di dalam kode, yang tidak dapat diubah siapa pun. Refund tidak dikenai biaya. Swap instan lewat Trocador menyertakan margin 1% untuk MoneroP2P di dalam penawaran yang Anda lihat; tidak ada biaya terpisah.

## Status

- Berjalan dengan uang sungguhan sejak Oktober 2026 (maksimal 100 USDT per swap), dengan mode latihan di testnet.
- Kontrak diverifikasi dengan Halmos, Aderyn, dan Slither dan dipublikasikan di Sourcify.
- Belum: audit eksternal.

## Kredit

Protokol ini dibangun di atas karya AthanorLabs serta riset sebelumnya dari COMIT dan proyek Farcaster. Bukti DLEQ memakai konstruksi yang sama dengan eigenwallet.

## Kode

[github.com/juanjobs39-cloud/xmrp2p](https://github.com/juanjobs39-cloud/xmrp2p) (lisensi AGPL-3.0).
