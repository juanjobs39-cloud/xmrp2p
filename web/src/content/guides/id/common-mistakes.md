---
key: common-mistakes
lang: id
slug: common-mistakes-when-sending-crypto
title: Kesalahan umum saat mengirim kripto (dan cara menghindarinya)
description: "Jaringan salah, memo atau tag terlupa, jumlah minimum, kehabisan gas, alamat beracun, dan persetujuan tanpa batas: cara agar tidak kehilangan dana."
published: 2026-10-24
updated: 2026-10-24
order: 7
related: [usdt-networks, monero-wallet, swap-usdt-xmr]
---

**Jawaban singkat:** kesalahan paling mahal adalah mengirim di jaringan yang salah, lupa memo atau tag yang diminta exchange, mengirim di bawah minimum, kehabisan gas, dan menyalin alamat palsu. Periksa jaringan, alamat lengkap, dan jumlah sebelum menandatangani: transaksi tidak dapat dibatalkan.

## Kesalahan 1: Mengirim di jaringan yang salah

Token yang sama ada di beberapa jaringan (misalnya USDT di Tron, Ethereum, dan Arbitrum). Jika Anda mengirim di jaringan yang tidak didukung penerima, dana bisa hilang atau memerlukan penyelamatan yang mahal.

**Cara menghindari:** konfirmasi jaringan dengan penerima. Aplikasi MoneroP2P hanya menampilkan jaringan yang aktif.

## Kesalahan 2: Lupa memo, tag, atau payment ID

Beberapa exchange memakai satu alamat untuk banyak pelanggan dan mengenali Anda lewat memo atau tag. Tanpanya, setoran bisa tidak teralokasi.

**Cara menghindari:** jika exchange menampilkan memo atau tag, selalu sertakan. Di Monero, exchange biasanya memberi Anda subalamat sendiri dan Anda tidak perlu payment ID.

## Kesalahan 3: Mengirim di bawah minimum

Exchange dan layanan punya jumlah setoran minimum. Di bawahnya, setoran mungkin tidak dikreditkan. Di MoneroP2P setiap penawaran menampilkan minimum dan maksimumnya.

## Kesalahan 4: Kehabisan gas

Untuk memindahkan USDT Anda perlu koin jaringan (ETH, TRX…). Tanpanya, Anda tidak bisa menyetor atau refund.

**Cara menghindari:** sebelum swap, sisakan cukup untuk setidaknya 3 transaksi (setoran, konfirmasi, dan kemungkinan refund).

## Kesalahan 5: Alamat beracun dan malware clipboard

Penyerang mengirim jumlah sangat kecil dari alamat yang mirip dengan milik Anda agar Anda menyalinnya dari riwayat. Sebagian malware menukar alamat yang Anda salin.

**Cara menghindari:** salin alamat dari sumbernya (bukan riwayat) dan bandingkan seluruh bagian awal **dan** akhir.

## Kesalahan 6: Persetujuan tanpa batas

Beberapa aplikasi meminta izin membelanjakan token Anda tanpa batas. Jika aplikasi itu dibobol, saldo Anda bisa dikuras.

**Cara menghindari:** setujui hanya yang diperlukan. MoneroP2P menyetujui tepat sebesar jumlah swap.

## Kesalahan 7: Percaya "dukungan" yang menghubungi Anda

Tidak ada pihak sah yang akan meminta seed, file pemulihan, atau dana untuk "membuka" sesuatu.

## Daftar periksa cepat sebelum menandatangani

- [ ] Apakah jaringannya benar?
- [ ] Apakah alamat lengkapnya cocok?
- [ ] Apakah jumlahnya di atas minimum?
- [ ] Apakah gas saya cukup?
- [ ] Apakah saya sudah menyimpan file pemulihan (di MoneroP2P)?
