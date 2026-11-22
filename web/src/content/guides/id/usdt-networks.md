---
key: usdt-networks
lang: id
slug: usdt-trc20-vs-erc20-vs-l2
title: "USDT TRC-20 vs ERC-20 vs L2: mana yang dipakai"
description: "Perbedaan USDT di Tron (TRC-20), Ethereum (ERC-20), dan jaringan lapisan 2 seperti Arbitrum: biaya, kecepatan, kompatibilitas, dan risiko."
published: 2026-10-24
updated: 2026-10-24
order: 3
related: [common-mistakes, swap-usdt-xmr]
---

**Jawaban singkat:** ini dolar digital Tether yang sama, tetapi di jaringan terpisah yang tidak bercampur. Untuk swap, gunakan jaringan tempat USDT Anda sudah berada dan tempat layanan aktif. Jaringan lapisan 2 (seperti Arbitrum) biasanya lebih murah daripada Ethereum, dan Tron banyak dipakai di Asia dan Amerika Latin, tetapi biaya berubah seiring waktu: cek di dompet Anda sebelum mengirim.

## Perbedaan utama

| | Tron (TRC-20) | Ethereum (ERC-20) | Arbitrum dan L2 lain |
|---|---|---|---|
| Format alamat | Diawali `T` | `0x…` | `0x…` (sama seperti Ethereum) |
| Mata uang biaya | TRX (energy dan bandwidth) | ETH | ETH (di L2) |
| Biaya umum | Bervariasi; tergantung energy yang tersedia | Biasanya paling tinggi | Biasanya rendah |
| Dompet umum | TronLink dan lainnya | MetaMask dan kompatibel | MetaMask dan kompatibel |
| Bisa dibekukan Tether? | Ya | Ya | Ya |

> Kami tidak memberi angka biaya karena berubah sesuai kemacetan dan keputusan tiap jaringan. Dompet Anda menampilkan biaya tepat sebelum Anda menandatangani.

## Apakah koinnya sama?

Nilainya sama, jaringannya berbeda. USDT di Tron tidak bisa dikirim langsung ke alamat Ethereum: Anda memerlukan exchange atau bridge. Mengirim di jaringan yang salah adalah salah satu [kesalahan paling umum](/id/guides/common-mistakes-when-sending-crypto/).

## Jaringan apa yang dipakai MoneroP2P?

- **Sekarang:** Arbitrum One, yang USDT-nya (USD₮0) memungkinkan Anda mengotorisasi setoran dengan tanda tangan, tanpa transaksi persetujuan tambahan. Mode latihan memakai Arbitrum Sepolia (testnet).
- **Sedang dievaluasi:** Tron. Kontrak sudah bisa dikompilasi untuk Tron tetapi masih perlu diuji di testnet-nya; Tron punya keunikan (misalnya USDT-nya mengembalikan nilai tak terduga saat transfer) yang sudah ditangani kontrak.

## Cara memilih

1. **Di mana USDT Anda sekarang?** Memindahkannya antarjaringan memakan biaya dan waktu.
2. **Apakah Anda punya mata uang biaya?** Tanpa ETH (atau TRX) Anda tidak bisa menandatangani.
3. **Apa yang didukung layanan?** Hanya gunakan jaringan yang aktif di aplikasi.
4. **Seberapa cepat Anda butuh?** L2 terkonfirmasi dalam detik; Monero butuh waktu lebih lama untuk mengonfirmasi XMR.

## Risiko yang sama di semua jaringan

Tether dapat membekukan alamat di semua jaringan ini. MoneroP2P memakai kontrak terpisah per swap agar satu pembekuan tidak memengaruhi yang lain, tetapi risikonya tetap ada. Baca [pemberitahuan risiko](/id/risk-notice/).
