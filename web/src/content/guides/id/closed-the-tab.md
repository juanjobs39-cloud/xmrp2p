---
key: closed-tab
lang: id
slug: what-to-do-if-you-closed-the-tab
title: Apa yang harus dilakukan jika Anda menutup tab di tengah swap
description: "Cara melanjutkan swap MoneroP2P dengan file pemulihan, apa yang terjadi dengan tenggat t0 dan t1, dan kapan Anda harus refund."
published: 2026-10-24
updated: 2026-10-24
order: 6
related: [swap-usdt-xmr, atomic-swap]
howto:
  name: Melanjutkan swap dengan file pemulihan
  totalTime: PT5M
  steps:
    - name: Buka aplikasi
      text: Buka aplikasi MoneroP2P di browser mana pun, sebaiknya di perangkat yang sama.
    - name: Pilih Lanjutkan
      text: Klik "Lanjutkan" dan unggah file pemulihan Anda (atau gunakan salinan di browser ini jika Anda menyimpannya di sini).
    - name: Masukkan kata sandi
      text: Ketik kata sandi yang Anda pakai untuk mengenkripsi file.
    - name: Ikuti tindakan yang ditampilkan aplikasi
      text: Aplikasi membaca status kontrak dan memberi tahu apakah Anda harus konfirmasi, menunggu, refund, atau menerima XMR.
---

**Jawaban singkat:** buka kembali aplikasi, klik "Lanjutkan", unggah file pemulihan, dan masukkan kata sandi. Aplikasi akan membaca kontrak dan memberi tahu apa yang harus dilakukan. **Lakukan secepatnya:** jika XMR belum terverifikasi dan tenggat t0 sudah dekat, Anda harus refund tepat waktu.

## Apa yang terjadi saat tab tertutup

Tidak ada yang langsung hilang, tetapi jam kontrak terus berjalan:

| Momen | Yang bisa terjadi | Yang Anda lakukan saat kembali |
|---|---|---|
| Sebelum t0 | Maker mungkin sudah mengunci XMR | Aplikasi memverifikasinya; Anda konfirmasi atau refund |
| Antara t0 dan t1 | Maker bisa mengklaim (jika sudah mengunci XMR) | Jika sudah diklaim, aplikasi mengirim XMR kepada Anda |
| Setelah t1 | Jika maker belum mengklaim | Anda refund USDT Anda |

**Risikonya:** jika Anda tidak kembali sebelum t0 dan maker *tidak* mengunci XMR, kontrak tetap mengizinkan mereka mengklaim antara t0 dan t1. Karena itu penting untuk segera kembali, atau tidak menutup tab.

## Jika maker sudah mengklaim

Saat mengklaim, maker mengungkapkan separuh kuncinya on-chain. Dengan file pemulihan, aplikasi menyusun ulang kunci lengkap dan mengirim XMR ke alamat Anda, bahkan berhari-hari kemudian. Tidak ada tenggat untuk ini.

## Jika Anda kehilangan file

- Jika Anda memakai **browser yang sama** dan belum menghapus datanya, aplikasi menyimpan salinan terenkripsi: klik "Lanjutkan" dan masukkan kata sandi tanpa mengunggah file.
- Jika Anda kehilangan file **dan** browser, tidak ada cara memulihkan separuh kunci Anda. Kami tidak memilikinya.

## Tips

- Simpan file di dua tempat (misalnya komputer dan flashdisk).
- Gunakan kata sandi yang bisa Anda ingat.
- Jika bisa, biarkan tab terbuka sampai swap selesai.

Berikutnya: [cara menukar USDT ke Monero tanpa perantara](/id/guides/how-to-swap-usdt-for-monero-without-intermediaries/).
