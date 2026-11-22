---
key: monero-wallet
lang: id
slug: how-to-create-a-monero-wallet
title: Cara membuat dompet Monero
description: "Pilihan dompet Monero untuk ponsel dan desktop, cara membuatnya, menyimpan seed dengan aman, dan mendapatkan alamat. Termasuk stagenet untuk uji coba."
published: 2026-10-24
updated: 2026-10-24
order: 4
related: [what-is-monero, swap-usdt-xmr, common-mistakes]
howto:
  name: Membuat dompet Monero
  steps:
    - name: Pilih dompet
      text: Unduh dompet dari situs resminya atau dari daftar di getmonero.org.
    - name: Buat dompet baru
      text: Pilih membuat dompet baru dan atur kata sandi lokal.
    - name: Cadangkan seed phrase
      text: Tulis seed phrase di kertas, berurutan, dan simpan di tempat aman dan offline.
    - name: Salin alamat Anda
      text: Di bagian Terima, salin alamat Anda. Untuk mencoba MoneroP2P gunakan dompet stagenet.
---

**Jawaban singkat:** unduh dompet Monero dari situs resminya, buat dompet baru, tulis seed phrase di kertas, dan salin alamat Anda dari "Terima". Untuk mode latihan MoneroP2P Anda memerlukan dompet **stagenet** (jaringan uji Monero), yang bisa dipilih di beberapa dompet desktop.

## Pilihan yang dikenal

| Dompet | Platform | Catatan |
|---|---|---|
| Monero GUI dan CLI (resmi) | Windows, macOS, Linux | Dari proyek Monero; mendukung stagenet |
| Feather Wallet | Windows, macOS, Linux | Dompet desktop ringan; mendukung stagenet |
| Cake Wallet | Android, iOS, desktop | Populer di ponsel |
| Lainnya | Beragam | Cek daftar terbaru di getmonero.org |

> Selalu unduh dari situs resmi setiap dompet dan verifikasi tanda tangan jika proyeknya memublikasikannya. Waspadai aplikasi tiruan di toko aplikasi.

## Langkah demi langkah

1. **Instal dompet** dari situs resminya.
2. **Buat dompet baru.** Dompet meminta kata sandi: kata sandi ini melindungi file di perangkat ini, bukan seed Anda.
3. **Cadangkan seed phrase.** Berupa daftar kata (25 kata dalam format klasik, 16 dalam format Polyseed yang dipakai beberapa dompet). Tulis di kertas, berurutan. Siapa pun yang memilikinya mengendalikan dana Anda.
4. **Catat restore height** jika dompet menampilkannya: mempercepat pemulihan.
5. **Salin alamat Anda** dari "Terima". Alamat utama Monero di jaringan sungguhan diawali `4`; subalamat diawali `8`. Di stagenet diawali `5` atau `7`.

## Untuk mencoba MoneroP2P (stagenet)

- Di Monero GUI atau Feather, pilih **stagenet** saat membuat dompet (di pengaturan atau saat mulai).
- XMR stagenet tidak bernilai; Anda mendapatkannya dari faucet stagenet.
- Dalam mode latihan, aplikasi MoneroP2P hanya menerima alamat stagenet.

## Praktik yang baik

- Jangan pernah membagikan seed, bahkan kepada tim dukungan.
- Gunakan alamat atau subalamat baru untuk setiap swap jika ingin privasi lebih.
- Saat menerima XMR, jaringan membutuhkan sekitar 10 konfirmasi (sekitar 20 menit) sebelum bisa dibelanjakan.

Berikutnya: [apa itu Monero dan bedanya dengan Bitcoin](/id/guides/what-is-monero/).
