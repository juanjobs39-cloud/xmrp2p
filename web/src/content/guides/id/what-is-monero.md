---
key: what-is-monero
lang: id
slug: what-is-monero
title: Apa itu Monero dan bedanya dengan Bitcoin
description: "Monero (XMR) privat secara bawaan: menyembunyikan pengirim, penerima, dan jumlah. Perbedaan dengan Bitcoin dalam privasi, penerbitan, dan penggunaan."
published: 2026-10-24
updated: 2026-10-24
order: 5
related: [monero-wallet, atomic-swap]
---

**Jawaban singkat:** Monero (XMR) adalah kripto yang secara bawaan menyembunyikan siapa yang mengirim, siapa yang menerima, dan berapa jumlahnya. Sebaliknya, di Bitcoin setiap alamat dan jumlah bersifat publik dan siapa pun bisa melacak dana. Monero ada sejak 2014 dan bersifat sumber terbuka.

## Perbedaan utama

| | Monero (XMR) | Bitcoin (BTC) |
|---|---|---|
| Pengirim | Tersembunyi (ring signature) | Publik |
| Penerima | Tersembunyi (alamat sekali pakai) | Publik |
| Jumlah | Tersembunyi (RingCT) | Publik |
| Privasi | Selalu aktif | Opsional dan terbatas |
| Waktu blok | Sekitar 2 menit | Sekitar 10 menit |
| Penerbitan | Emisi ekor kecil permanen sejak 2022 | Batas 21 juta |
| Kontrak pintar | Tidak | Skrip terbatas |

## Cara mencapai privasi

- **Ring signature:** transaksi Anda dicampur dengan output lain dari rantai, sehingga yang asli tidak diketahui.
- **Stealth address:** setiap pembayaran menuju alamat sekali pakai; alamat publik Anda tidak pernah muncul on-chain.
- **RingCT:** jumlah dienkripsi, namun jaringan tetap memverifikasi tidak ada uang yang tercipta dari ketiadaan.

## Fungibilitas

Karena riwayat tidak terlihat, setiap XMR dapat dipertukarkan dengan XMR lain. Pada koin transparan, sebagian unit bisa ditolak karena riwayatnya.

## View key

Monero memungkinkan Anda membagikan **view key**, yang memperlihatkan pembayaran masuk tanpa memungkinkan belanja. MoneroP2P memakainya agar pembeli bisa memverifikasi XMR sudah masuk ke alamat bersama.

## Yang perlu diingat

- Beberapa exchange terpusat telah menghapus Monero di yurisdiksi tertentu. Karena itu metode tanpa perantara, seperti atomic swap, penting.
- Privasi tidak membebaskan Anda dari hukum negara Anda.

Berikutnya: [cara membuat dompet Monero](/id/guides/how-to-create-a-monero-wallet/).
