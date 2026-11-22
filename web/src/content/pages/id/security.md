---
key: security
lang: id
title: Keamanan MoneroP2P
description: "Mengapa tidak ada yang memegang dana Anda, cara kerja refund, risiko yang ada, dan cara memverifikasi kode. Diverifikasi dengan Halmos, Aderyn, dan Slither."
updated: 2026-10-27
---

**Jawaban singkat:** di MoneroP2P tidak ada yang memegang dana. USDT Anda berada di kontrak yang hanya melepaskan uang menurut aturan publik, dan XMR berada di alamat yang tidak dapat dipindahkan siapa pun tanpa kedua separuh kunci. Berjalan dengan uang sungguhan di Arbitrum One + Monero, dengan **maksimal 100 USDT per swap yang ditegakkan oleh kontrak**. Kontrak diverifikasi dengan Halmos, Aderyn, dan Slither dan kodenya dipublikasikan di Sourcify; belum ada audit eksternal, karena itu setiap swap dibatasi.

## Mengapa tidak ada yang memegang dana Anda

- **USDT** berada di kontrak khusus untuk swap Anda. Kontrak tidak punya fungsi admin: baik kami maupun maker tidak dapat mengeluarkannya kecuali lewat `claim` dan `refund`.
- **XMR** berada di alamat bersama. Maker tidak dapat mengambilnya kembali tanpa separuh kunci Anda, dan Anda tidak dapat mengambilnya tanpa milik mereka.
- **Kunci Anda** dibuat di browser dan tidak pernah dikirim ke server kami. Backend menolak setiap pesan yang berisi kunci privat lengkap.

## Cara kerja refund

| Situasi | Yang terjadi |
|---|---|
| Maker tidak menyetor XMR | Anda refund sebelum t0 (aplikasi akan memintanya) |
| Maker menyetor XMR kurang | Anda tidak konfirmasi dan refund sebelum t0 |
| Anda sudah konfirmasi dan maker tidak mengklaim | Anda refund mulai t1 |
| Anda menutup tab | Kembali dengan [file pemulihan](/id/guides/what-to-do-if-you-closed-the-tab/) |

## Risiko yang perlu Anda ketahui

1. **Tenggat.** Jika XMR tidak datang dan Anda tidak refund tepat waktu, Anda bisa kehilangan USDT. Aplikasi memperingatkan Anda, tetapi harus dalam keadaan terbuka atau Anda harus kembali dengan file.
2. **File pemulihan.** Tanpa file dan kata sandinya, Anda tidak dapat mengklaim XMR atau refund. Kami tidak dapat memulihkannya untuk Anda.
3. **Pembekuan USDT.** Tether dapat membekukan alamat. Setiap swap memakai kontrak terpisah, tetapi risikonya tetap ada.
4. **Belum ada audit eksternal.** Kontrak lolos verifikasi otomatis (Halmos, Aderyn, Slither), tetapi perangkat lunak tetap bisa memiliki bug. Batas 100 USDT per swap membatasi apa yang dipertaruhkan satu swap.
5. **Privasi.** Proxy node Monero melihat apa yang ditanyakan browser Anda. Anda bisa memakai node sendiri.

## Cara kami melindungi aplikasi

- **Content Security Policy** yang ketat: aplikasi hanya menjalankan kodenya sendiri.
- **Subresource Integrity** pada skrip dan gaya, dan integritas inti kriptografi diperiksa sebelum dipakai.
- **Tanpa skrip pihak ketiga**, tanpa analitik, tanpa cookie.
- **Build yang dapat diverifikasi:** kami memublikasikan `SHA256SUMS` untuk setiap file dan salinan di IPFS.

## Audit

Kontrak diverifikasi dengan alat terbuka dan gratis: **Halmos** (verifikasi simbolik, 7/7 properti terbukti untuk semua input), **Aderyn** (0 temuan tinggi), dan **Slither** (tanpa temuan sedang atau tinggi). Kodenya terverifikasi di **Sourcify** (kecocokan persis). Laporan: [docs/AUDITORIA-GRATUITA.md](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/docs/AUDITORIA-GRATUITA.md). Audit eksternal masih tertunda; cakupan yang disiapkan ada di [docs/AUDITORIA.md](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/docs/AUDITORIA.md).

## Kode sumber dan laporan

Sumber terbuka (AGPL-3.0): [github.com/juanjobs39-cloud/xmrp2p](https://github.com/juanjobs39-cloud/xmrp2p). Untuk melaporkan kerentanan, gunakan pelaporan privat GitHub seperti dijelaskan di `SECURITY.md`.
