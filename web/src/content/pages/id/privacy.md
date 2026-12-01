---
key: privacy
lang: id
title: Kebijakan privasi
description: "Data apa yang diproses MoneroP2P (hampir tidak ada), apa yang publik on-chain, apa yang dilihat proxy node, dan cara mengurangi paparan."
updated: 2026-12-01
---

**Jawaban singkat:** kami tidak memakai akun, cookie, atau analitik dan tidak menyimpan kunci Anda. Sebagian data memang publik secara alami (transaksi di rantai USDT) dan server kami memproses data teknis minimal agar bisa berjalan. Pengecualiannya adalah exchange instan lewat Trocador, dijelaskan di bawah.

## Yang TIDAK kami kumpulkan

- Nama, email, telepon, atau dokumen identitas.
- Cookie pelacak atau analitik pihak ketiga.
- Kunci privat, seed phrase, atau isi file pemulihan Anda.

## Yang diproses server kami (Cloudflare)

| Data | Tujuan | Penyimpanan |
|---|---|---|
| Alamat IP | Pembatasan penyalahgunaan dan pemblokiran wilayah | Tidak kami simpan untuk swap MoneroP2P; Cloudflare dapat mencatatnya sesuai kebijakannya |
| Pesan protokol publik (kunci publik, bukti DLEQ, view key) | Memungkinkan Anda dan maker menyelesaikan swap | Ruangan terhapus sendiri setelah 3 hari |
| Penawaran maker | Menampilkan buku order | Selama penawaran aktif |

## Exchange instan lewat Trocador

Jika tidak ada maker MoneroP2P yang mencakup jumlah Anda, aplikasi dapat menampilkan penawaran exchange instan melalui [Trocador](https://trocador.app). Opsi itu bekerja berbeda:

- Exchange yang Anda pilih yang melakukan swap, bukan MoneroP2P, dan Anda mengirim USDT ke alamat exchange tersebut. Ini layanan kustodian dengan ketentuan dan rating KYC sendiri.
- Server kami meminta penawaran dan membuat pertukaran atas nama Anda. Exchange yang terdaftar di Trocador mensyaratkan bahwa saat Anda **membuat** pertukaran, kami menyimpan **alamat IP, bahasa browser, dan informasi browser/perangkat (user agent)** Anda yang ditautkan ke ID pertukaran, agar kami bisa menjawab permintaan penegak hukum yang diteruskan Trocador kepada kami.
- Kami menyimpan data ini **tanpa batas waktu**, sesuai saran Trocador, karena permintaan semacam itu bisa datang lama setelah pertukaran. Data tidak dipakai untuk hal lain dan tidak pernah dibagikan kecuali untuk menjawab permintaan tersebut.
- Melihat penawaran tidak menyimpan apa pun. Swap dengan maker MoneroP2P tidak pernah menyimpan data ini.
- Untuk menghindarinya, gunakan maker MoneroP2P, atau langsung ke Trocador (Trocador lalu menyimpan data Anda sendiri sesuai ketentuannya). Tor atau VPN mengurangi apa yang diungkapkan IP Anda.

## Yang publik on-chain

- Setoran USDT, alamat dompet EVM Anda, dan event kontrak bersifat publik di jaringan USDT.
- Di Monero, transaksi privat secara desain, tetapi view key bersama dari swap memungkinkan kedua pihak melihat alamat bersama.

## Proxy node Monero

Jika Anda memakai proxy kami, proxy melihat kueri apa yang dibuat browser Anda (misalnya transaksi mana yang Anda verifikasi). Untuk menghindarinya, gunakan node sendiri.

## Penyimpanan browser

Aplikasi menyimpan salinan **terenkripsi** dari swap yang sedang berjalan di browser Anda, dengan kata sandi yang sama seperti file pemulihan. Anda bisa menghapusnya dengan menghapus data situs.

## Ekstensi MoneroP2P Wallet

Ekstensi **tidak mengumpulkan atau mengirim data pribadi apa pun**: tanpa akun, analitik, atau telemetri. Seed, kunci, dan riwayat Anda disimpan **terenkripsi hanya di browser Anda** (Argon2id dan XChaCha20-Poly1305) dan tidak pernah keluar dari sana. Untuk sinkronisasi, ekstensi terhubung ke node Monero yang Anda pilih (secara bawaan, proxy kami yang dijelaskan di atas); node itu melihat kueri blockchain dan transaksi bertanda tangan yang Anda kirim, bukan kunci Anda. Menghapus ekstensi akan menghapus semua datanya.

Untuk akun Arbitrum, ekstensi menanyakan RPC publik Arbitrum (arb1.arbitrum.io; sepolia-rollup.arbitrum.io untuk pengujian), yang melihat alamat Arbitrum publik dan transaksi bertanda tangan Anda, tidak pernah kunci Anda. Di monerop2p.app dan fiat.monerop2p.app, ekstensi hanya membagikan akun atau alamat Monero Anda dengan situs jika Anda menyetujuinya, dan Anda bisa memutuskannya di Pengaturan.

**Tukar (opsional).** Jika Anda memakai tab “Tukar” di ekstensi, penawaran dan pertukaran diminta dari API kami (api.monerop2p.app), yang berkomunikasi dengan Trocador. Berlaku hal yang sama seperti pertukaran Trocador di aplikasi: saat pertukaran dibuat, kami menyimpan IP, bahasa, dan browser Anda yang ditautkan ke ID-nya, sesuai syarat exchange tersebut. Daftar pertukaran Anda disimpan terenkripsi di browser. Jika Anda tidak memakai “Tukar”, ekstensi tidak terhubung ke API kami.

## Notifikasi P2P Fiat (opsional)

Jika Anda menyalakan notifikasi di fiat.monerop2p.app, kami menyimpan alamat langganan yang diberikan browser Anda, ditautkan ke akun P2P Anda, untuk memberi tahu tentang permintaan dan perubahan order saat aplikasi tertutup. Notifikasi melewati layanan push browser Anda (Google, Mozilla, Apple, atau Microsoft) dan kosong: tidak membawa jumlah, nama panggilan, atau detail order; teksnya ditambahkan oleh situs. Anda bisa mematikannya kapan saja dan langganan dihapus. Jika tidak dinyalakan, tidak ada yang disimpan.

Anda juga bisa menghubungkan bot Telegram P2P Fiat dari "Akun". Kami hanya menyimpan ID chat Anda dengan bot dan bahasanya, ditautkan ke akun P2P Anda. Pesan menyebut jenis pemberitahuan (misalnya "permintaan baru" atau "pembeli menandai sudah membayar") dan menyertakan tautan order: tidak pernah jumlah, nama panggilan, atau detail pembayaran. Telegram, sebagai layanan pesan, melihat bahwa Anda memakai bot dan pesan-pesan itu. Jika Anda menjawab permintaan dengan tombol "Terima" atau "Tolak", bot mencatatnya sama seperti di web. Mengirim /stop ke bot, atau "Putuskan Telegram" di aplikasi, menghapus tautannya; memblokir bot juga begitu. Tombol bot membuka aplikasi di dalam Telegram. Saat dibuka dengan cara itu, Telegram memberikan ke halaman beberapa detail akun Telegram Anda (seperti nama); aplikasi menghapusnya saat mulai dan tidak pernah mengirimkannya ke server kami. Akun P2P, kuncinya, dan tanda tangan escrow tetap di perangkat Anda, sama seperti di browser. Peringatan iklan baru (/alerts di bot) bekerja tanpa akun: kami menyimpan chat_id, bahasa, dan filter yang Anda pilih (beli atau jual, dan mata uang), dan “Matikan peringatan” atau /stop menghapusnya. Peringatan hanya membawa data yang sudah publik di pasar. Jika Anda membuka exchange dari bot (/swap), kami menyimpan bersama swap sebuah kode yang memungkinkan kami memberi tahu progresnya di chat itu (hanya status, tanpa jumlah atau alamat); kode dihapus bersama swap.

## Kontak

[@MoneroP2PFiatBot](https://t.me/MoneroP2PFiatBot?start=support) (/support)
