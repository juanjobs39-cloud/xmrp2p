---
key: how
lang: id
title: Cara kerja swap USDT ke Monero di MoneroP2P
description: "Atomic swap menukar USDT Anda dengan XMR tanpa perantara: kontrak menahan USDT dan hanya melepaskannya setelah Anda bisa mengambil XMR. Penjelasan sederhana dan teknis."
updated: 2026-10-24
---

**Jawaban singkat:** USDT Anda berada di kontrak pintar yang hanya dapat membayar penjual jika mereka mengungkapkan sebuah rahasia. Rahasia itulah separuh kunci yang Anda butuhkan untuk membuka alamat Monero tempat penjual menaruh XMR. Karena itu swap ini "atomik": kedua sisi selesai, atau tidak satu pun. Jika ada yang gagal, kontrak mengembalikan USDT Anda.

## Untuk pemula

Bayangkan brankas dengan dua gembok:

1. **Anda dan penjual (maker) membuat alamat Monero bersama**, dan masing-masing hanya memegang separuh kuncinya. Tidak ada yang bisa memindahkan isinya tanpa kedua separuh.
2. **Anda menyetor USDT ke kontrak.** Kontrak tahu cara memeriksa separuh kunci maker, tetapi tidak mengetahuinya.
3. **Maker menyetor XMR** ke alamat bersama. Aplikasi memeriksa jumlah yang tepat sudah masuk.
4. **Anda konfirmasi** di kontrak bahwa semuanya beres.
5. **Maker mengklaim USDT**, dan untuk itu harus menyerahkan separuh kuncinya ke kontrak, yang memublikasikannya on-chain.
6. **Aplikasi mengambil separuh kunci itu**, menggabungkannya dengan milik Anda, dan mengirim XMR ke alamat Anda.

Jika maker tidak pernah menyetor XMR, Anda tidak konfirmasi dan mendapatkan USDT kembali lewat refund.

## Yang Anda perlukan

| Anda perlu | Untuk |
|---|---|
| Dompet browser (MetaMask atau kompatibel) berisi USDT | Menyetor ke kontrak |
| Sedikit koin jaringan (mis. ETH di Arbitrum) | Membayar gas |
| Alamat Monero | Menerima XMR ([cara membuat dompet](/id/guides/how-to-create-a-monero-wallet/)) |
| File pemulihan berkata sandi | Melanjutkan jika Anda menutup tab |

## Dua tenggat (t0 dan t1)

| Momen | Yang bisa Anda lakukan | Yang bisa maker lakukan |
|---|---|---|
| Sebelum **t0**, belum konfirmasi | Konfirmasi atau refund | Tidak ada |
| Setelah konfirmasi, atau antara **t0** dan **t1** | Menunggu | Mengklaim (mengungkapkan rahasianya) |
| Mulai **t1** | Refund | Tidak ada |

**Penting:** jika Anda tidak konfirmasi maupun refund sebelum t0, kontrak mengizinkan maker mengklaim meskipun mereka tidak pernah menyetor XMR. Karena itu aplikasi otomatis meminta Anda refund saat XMR belum terverifikasi menjelang t0, dan karena itu Anda harus menyimpan file pemulihan.

## Penjelasan teknis

- **Separuh kunci.** Setiap pihak memilih skalar 252 bit `s`. Kunci belanja alamat bersama adalah `S_taker + S_maker` (ed25519); view key-nya `v_taker + v_maker`.
- **Bukti DLEQ.** Setiap pihak membuktikan, tanpa mengungkapkannya, bahwa `s` yang sama ada di balik kunci ed25519 (Monero) dan kunci secp256k1, yang diperiksa oleh kontrak. Kami memakai konstruksi `sigma_fun`, sama seperti eigenwallet.
- **Kontrak.** Satu escrow per swap (klon EIP-1167) menyimpan `keccak(s_maker·G)` dan `keccak(s_taker·G)`. `claim(s_maker)` dan `refund(s_taker)` memeriksa rahasia dengan trik `ecrecover`. Jendela waktunya tidak pernah tumpang tindih.
- **Verifikasi XMR.** Maker mengirim ID transaksi dan kunci transaksi; aplikasi memeriksa pembayaran dengan `check_tx_key` tanpa menyinkronkan seluruh dompet.
- **Sweep.** Begitu rahasia maker muncul di event `Claimed`, aplikasi menghitung `s_taker + s_maker` dan mengirim XMR ke alamat Anda.

Desain lengkapnya ada di [dokumen arsitektur](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/docs/ARQUITECTURA.md) (bahasa Spanyol) dan dibangun di atas protokol AthanorLabs.
