---
key: atomic-swap
lang: id
slug: what-is-an-atomic-swap
title: Apa itu atomic swap dan mengapa aman
description: "Atomic swap menukar koin antara dua rantai tanpa perantara: kedua sisi selesai atau tidak satu pun. Cara kerjanya antara USDT dan Monero."
published: 2026-10-24
updated: 2026-10-24
order: 2
related: [swap-usdt-xmr, comparison, what-is-monero]
---

**Jawaban singkat:** atomic swap adalah pertukaran antara dua kripto di rantai berbeda di mana tidak ada pihak yang bisa menyimpan dana pihak lain. Disebut "atomik" karena tidak terbagi: kedua transfer selesai, atau keduanya dibatalkan. Keamanannya tidak bergantung pada kepercayaan kepada siapa pun, melainkan pada kriptografi dan kontrak dengan tenggat.

## Idenya dalam satu kalimat

Setiap pihak mengunci dananya sehingga **satu-satunya cara dibayar adalah mengungkapkan kunci yang dibutuhkan pihak lain** untuk mengambil bagiannya.

## Cara kerjanya antara USDT dan Monero

Monero tidak memiliki kontrak pintar, jadi protokol memakai dua bagian:

1. **Alamat Monero bersama**, yang kunci privatnya dibagi dua: pembeli XMR memegang satu separuh dan penjual memegang separuh lainnya. Tidak ada yang bisa membelanjakan hanya dengan satu separuh.
2. **Kontrak di jaringan USDT** yang menahan USDT dan hanya membayar penjual jika mereka mengungkapkan separuh kuncinya.

Saat penjual mengklaim USDT, separuh kuncinya dipublikasikan on-chain; pembeli memakainya untuk melengkapi kunci dan mengambil XMR. Jika penjual tidak pernah mengunci XMR, pembeli mendapatkan USDT kembali.

## Mengapa aman

| Risiko dalam transaksi | Cara atomic swap menanganinya |
|---|---|
| Pihak lain tidak mengirim | Anda bisa refund dalam tenggat |
| Pihak lain dibayar tanpa menyerahkan | Untuk dibayar, mereka harus mengungkapkan kunci yang memberi Anda XMR |
| Kustodian menghilang | Tidak ada kustodian: kontrak dan kunci terbagi |
| Pihak lain memakai kunci berbeda di tiap rantai | Bukti kriptografi (DLEQ) menunjukkan kuncinya sama |

## Yang harus Anda perhatikan

- **Tenggat.** Atomic swap aman jika setiap pihak bertindak tepat waktu. Di MoneroP2P, jika XMR belum terverifikasi sebelum tenggat t0, Anda harus refund.
- **File pemulihan Anda.** Jika Anda menutup browser, Anda membutuhkannya untuk menyelesaikan atau refund.
- **Perangkat lunak.** Keamanan bergantung pada kebenaran kode; kontrak MoneroP2P diverifikasi dengan alat otomatis tetapi belum diaudit pihak eksternal.

## Sedikit sejarah

Atomic swap sudah dibahas untuk Bitcoin sejak awal 2010-an. Untuk Monero, yang tidak memiliki skrip, dikembangkan protokol kunci terbagi: milik COMIT (kini eigenwallet) untuk Bitcoin, dan milik AthanorLabs untuk Ethereum, yang menjadi dasar MoneroP2P.

Berikutnya: [cara menukar USDT ke Monero tanpa perantara](/id/guides/how-to-swap-usdt-for-monero-without-intermediaries/).
