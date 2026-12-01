---
key: terms
lang: id
title: Ketentuan penggunaan
description: "Ketentuan MoneroP2P: swap tanpa kustodi, tukar instan dengan jaminan MoneroP2P, P2P Fiat, biaya dan tanggung jawab."
updated: 2026-12-01
---

**Ringkasan:** MoneroP2P menyediakan tiga layanan: atomic swap tanpa kustodi, tukar instan dengan exchange mitra lewat Trocador, dan pasar P2P Fiat. Tukar instan dilindungi **Jaminan MoneroP2P**: jika Anda tidak menerima yang dibeli dan exchange tidak mengembalikan dana, kami mengembalikan yang Anda kirim. Anda bertanggung jawab atas kunci, alamat Anda, dan kepatuhan pada hukum negara Anda. Jika ada perbedaan, versi bahasa Inggris yang berlaku.

## Layanan

- **Atomic swap (USDT ↔ XMR).** Antarmuka web dan perangkat lunak sumber terbuka untuk bertukar dengan pihak independen (maker). Kami bukan pihak dalam pertukaran, tidak menyimpan dana, dan tidak dapat membatalkan transaksi.
- **Tukar instan (kripto ↔ XMR).** Kami meminta penawaran dari exchange mitra lewat Trocador dan membuat pertukaran untuk Anda. Exchange yang Anda pilih menerima setoran dan mengirim koin; selama beberapa menit dana dipegang exchange, bukan MoneroP2P.
- **P2P Fiat (fiat.monerop2p.app).** Pasar antarorang untuk membeli dan menjual XMR dengan uang lokal. Setiap order memakai escrow multisig Monero 2 dari 3 dengan arbiter yang dioperasikan MoneroP2P. Pembayaran uang terjadi di luar platform. Tidak ada batas per order: setiap iklan menetapkan minimum dan maksimumnya sendiri. Iklan resmi MoneroP2P di pasar itu memakai tukar instan.

## Status pengujian

Atomic swap berjalan dengan uang nyata di Arbitrum One (USDT) dan Monero, maksimal 100 USDT per swap yang diterapkan kontrak. Ada juga mode latihan di jaringan uji (testnet); token uji tidak bernilai. Kontrak diperiksa dengan alat otomatis (Halmos, Aderyn, Slither) tetapi belum diaudit pihak luar.

<a id="guarantee"></a>

## Jaminan MoneroP2P

**Yang dicakup.** Tukar instan yang dibuat di exchange monerop2p.app dan di iklan resmi MoneroP2P di P2P Fiat.

**Kapan berlaku.** Jika Anda mengirim setoran sesuai petunjuk pertukaran, tidak menerima yang dibeli, dan exchange tidak mengembalikan dana, MoneroP2P mengembalikan yang Anda kirim. Tidak ada batas maksimum. Kami membayar dengan koin yang sama atau setaranya dalam koin lain yang disepakati dengan Anda, ke alamat milik Anda.

**Cara mengajukan klaim.**

1. Hubungi kami dalam **30 hari** sejak pertukaran dibuat lewat [dukungan Telegram](https://t.me/MoneroP2PFiatBot?start=support) (perintah /support).
2. Sertakan **ID pertukaran** dan, jika ada, hash setoran Anda.
3. Kami lebih dulu mengurus kasus dengan exchange dan Trocador. Jika exchange tidak mengirim maupun mengembalikan dana, kami yang membayar.

**Yang tidak dicakup.**

- Alamat tujuan atau pengembalian yang salah Anda ketik.
- Setoran dengan koin atau jaringan lain, dikirim setelah kedaluwarsa atau dengan jumlah berbeda, bila exchange tidak bisa mengembalikannya karena hal itu.
- Dana yang ditahan selama exchange menjalankan pemeriksaannya sendiri (misalnya kepatuhan). Kami menunggu hingga selesai; jika akhirnya tidak dikirim maupun dikembalikan, jaminan berlaku.
- Dana dari sumber ilegal, orang atau alamat yang terkena sanksi, atau upaya penyalahgunaan.
- Atomic swap dan order P2P antarpengguna, yang dilindungi kontrak atau escrow dan bandingnya, bukan oleh jaminan ini.

## Data tukar instan

Exchange yang terdaftar di Trocador mewajibkan kami, saat pertukaran dibuat, menyimpan alamat IP, bahasa, dan data browser Anda yang terkait dengan ID pertukaran. Rinciannya ada di [kebijakan privasi](/id/privacy/).

## Tanggung jawab Anda

- Menyimpan file pemulihan dan kata sandinya.
- Memeriksa alamat yang Anda masukkan.
- Bertindak dalam batas waktu kontrak, pertukaran, atau order.
- Mematuhi hukum negara Anda, termasuk pajak dan pengendalian devisa.
- Tidak menggunakan layanan untuk kegiatan ilegal.

## Biaya

- **Atomic swap:** kontrak memungut biaya persentase pada setiap swap yang selesai, maksimal 1 % menurut kode.
- **Tukar instan:** penawaran sudah termasuk biaya exchange dan margin 1 % untuk MoneroP2P. Jumlah yang Anda lihat adalah yang Anda terima (perkiraan bila kurs mengambang).
- Jaringan juga memungut biayanya sendiri.

## Tidak ada jaminan lain

Selain Jaminan MoneroP2P di atas, perangkat lunak disediakan "apa adanya", tanpa jaminan apa pun. Bisa mengandung kesalahan. Harga ditetapkan maker, pengiklan, atau exchange dan dapat berubah.

## Batasan tanggung jawab

Selain Jaminan MoneroP2P, dan sejauh diizinkan hukum, kami tidak bertanggung jawab atas kerugian akibat penggunaan perangkat lunak, kesalahan pengguna, batas waktu yang terlewat, pembekuan dana oleh penerbit USDT, gangguan jaringan atau node, maupun tindakan maker, pengiklan, atau pihak ketiga lain.

## Pembatasan wilayah

Kami dapat memblokir akses dari negara tertentu karena alasan hukum.

## Perubahan

Kami dapat memperbarui ketentuan ini. Tanggal "Terakhir diperbarui" menunjukkan versi yang berlaku. Perubahan tidak pernah mengurangi jaminan pertukaran yang dibuat sebelumnya.

## Kontak

[Dukungan Telegram](https://t.me/MoneroP2PFiatBot?start=support) atau [halaman kontak](/id/contact/).
