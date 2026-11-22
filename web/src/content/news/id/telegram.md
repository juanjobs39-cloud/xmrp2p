---
key: telegram-bot
lang: id
slug: buy-monero-on-telegram-bot
title: "Jual beli Monero di Telegram: bot dengan peringatan dan tanpa KYC"
description: "Bot MoneroP2P membuka pasar P2P dan exchange di dalam Telegram, memberi tahu tentang order Anda, dan mengirim peringatan iklan baru. Tanpa KYC, non-kustodian."
published: 2026-11-11
keywords:
  - beli monero di telegram
  - bot telegram monero
  - jual xmr telegram
  - bot xmr tanpa kyc
  - peringatan harga monero telegram
  - mini app monero
  - beli xmr p2p
  - tukar bitcoin ke monero telegram
  - MoneroP2PFiatBot
mentions:
  - name: MoneroP2P Fiat
    url: https://fiat.monerop2p.app/en/
    description: "Pasar P2P untuk membeli dan menjual Monero (XMR) dengan mata uang lokal, dengan escrow multisig 2-dari-3 di jaringan Monero dan tanpa KYC."
  - name: MoneroP2P
    url: https://monerop2p.app/id/app/
    description: "Exchange tanpa akun untuk menukar USDT, BTC, ETH, dan kripto lain ke Monero (XMR), dengan atomic swap non-kustodian untuk USDT di Arbitrum."
howto:
  name: "Cara membeli Monero dari Telegram dengan bot MoneroP2P"
  totalTime: PT45M
  steps:
    - name: "Buka bot resmi"
      text: "Cari @MoneroP2PFiatBot di Telegram, atau ikuti tautan di situs, lalu ketuk Start. Pastikan nama penggunanya persis seperti itu."
    - name: "Buka pasar di dalam Telegram"
      text: "Ketuk tombol “P2P”. Pasar terbuka sebagai Mini App tanpa keluar dari Telegram. Buat akun dengan nama panggilan dan kata sandi: tanpa email atau identitas."
    - name: "Pilih iklan"
      text: "Filter menurut mata uang dan metode pembayaran, lalu bandingkan harga, batas, dan reputasi penjual."
    - name: "Tunggu escrow"
      text: "Penjual menyetor XMR ke escrow multisig 2-dari-3 yang ditandatangani di ponsel Anda. Bot memberi tahu saat order berubah status."
    - name: "Bayar dan terima"
      text: "Setelah XMR terkunci, bayar dengan metode yang disepakati dan tandai “Saya sudah membayar”. Penjual mengonfirmasi dan escrow mengirim Monero ke dompet Anda."
faq:
  - q: "Bisakah membeli Monero di Telegram?"
    a: "Bisa. Bot @MoneroP2PFiatBot membuka pasar P2P Fiat MoneroP2P di dalam Telegram sebagai Mini App: Anda memilih iklan, XMR berada di escrow multisig 2-dari-3, dan Anda membayar lewat transfer bank, aplikasi pembayaran, atau tunai. Tanpa KYC dan tanpa email."
  - q: "Apakah bot MoneroP2P memegang dana atau kunci saya?"
    a: "Tidak. Bot hanya membuka platform dan mengirim notifikasi. Akun dan escrow ditandatangani di perangkat Anda; bot tidak pernah melihat kunci, kata sandi, atau detail pembayaran, dan tidak bisa memindahkan XMR."
  - q: "Apa yang bisa dilihat Telegram?"
    a: "Telegram tahu Anda berbicara dengan bot dan melihat teks notifikasi. Karena itu notifikasi tidak membawa jumlah, alamat, atau detail pembayaran, dan aplikasi menghapus data yang ditambahkan Telegram ke URL serta tidak memuat skrip dari telegram.org."
  - q: "Apakah perlu akun untuk mendapat peringatan iklan baru?"
    a: "Tidak. Dengan /alerts Anda memilih ingin melihat iklan beli, jual, atau keduanya, dan dalam mata uang apa. Tidak perlu membuat akun atau menghubungkan apa pun."
  - q: "Bagaimana mematikan notifikasi?"
    a: "Kirim /stop ke bot. Perintah ini menghapus tautan ke akun dan peringatan Anda. Memblokir bot juga sama."
  - q: "Ada orang yang mengirim pesan di Telegram untuk menjual Monero kepada saya. Apakah itu bot?"
    a: "Bukan. Bot resmi tidak pernah memulai percakapan untuk menawarkan transaksi, tidak mengobrol atas nama pihak lain, dan tidak pernah meminta pembayaran, seed, atau kata sandi. Jika seseorang mengirim pesan di Telegram untuk menutup pembelian atau meminta pembayaran di luar order, itu penipuan."
  - q: "Bahasa apa saja yang didukung bot?"
    a: "Inggris dan Spanyol, mengikuti bahasa Telegram Anda. Situs P2P Fiat tersedia dalam lebih banyak bahasa, dan exchange juga tersedia dalam bahasa Indonesia."
---

**Singkatnya:** kini Anda bisa **membeli dan menjual Monero (XMR) tanpa keluar dari Telegram**. Bot resmi [@MoneroP2PFiatBot](https://t.me/MoneroP2PFiatBot) membuka [pasar P2P Fiat](https://fiat.monerop2p.app/en/) dan [exchange](/id/app/) sebagai Mini App, memberi tahu saat order bergerak maju, dan mengirim **peringatan iklan baru** dalam mata uang Anda. **Tanpa KYC dan non-kustodian:** escrow ditandatangani di ponsel Anda dan bot tidak pernah menyentuh dana Anda.

[Buka bot di Telegram →](https://t.me/MoneroP2PFiatBot)

## Apa yang dilakukan bot?

| Perintah | Fungsinya | Perlu akun? |
|---|---|---|
| Tombol **P2P** | Membuka pasar untuk membeli atau menjual XMR dengan mata uang lokal | Ya, dibuat dalam hitungan detik |
| `/alerts` | Memberi tahu iklan beli, jual, atau keduanya yang baru, dalam mata uang pilihan Anda | Tidak |
| `/swap` | Membuka exchange untuk menukar BTC, USDT, ETH, dan kripto lain ke XMR, dan memberi tahu progres swap | Tidak |
| `/orders` | Menampilkan order terbuka Anda dengan tombol untuk membuka masing-masing | Ya |
| `/stop` | Mematikan notifikasi dan menghapus peringatan | Tidak |

Selain itu, jika Anda menjual dan menerima permintaan saat offline, bot memungkinkan Anda **menerima atau menolak permintaan langsung dari pesan**, tanpa membuka web.

## Bagaimana membeli Monero dari Telegram?

1. Buka [@MoneroP2PFiatBot](https://t.me/MoneroP2PFiatBot) dan ketuk **Start**.
2. Ketuk **P2P**. Pasar terbuka di dalam Telegram. Buat akun dengan nama panggilan dan kata sandi.
3. Pilih mata uang dan metode pembayaran, lalu ambil iklan.
4. Penjual menyetor XMR ke **escrow multisig 2-dari-3**. Setelah 10 konfirmasi (sekitar 20 menit) chat terenkripsi dan detail pembayaran mereka terbuka.
5. Bayar, tandai **“Saya sudah membayar”**, dan tunggu penjual melepaskan. XMR masuk ke dompet Anda.

Ini pasar yang sama seperti di web, dengan aturan yang sama. Detailnya ada di [cara kerja P2P Fiat](https://fiat.monerop2p.app/en/how-it-works/).

## Bagaimana mendapat peringatan iklan baru?

Kirim `/alerts` dan pilih yang ingin Anda lihat dengan tombol. Anda juga bisa mengetik mata uang langsung, misalnya `/alerts USD EUR`.

- **Isi setiap peringatan:** harga, batas, metode pembayaran, dan tombol yang membuka pasar sudah terfilter.
- **Yang tidak disertakan:** ketentuan iklan dan cara apa pun menghubungi pengiklan di luar platform.
- **Kapan tiba:** 15 menit setelah iklan dipasang, dan hanya jika masih aktif.
- **Tanpa banjir pesan:** maksimal satu peringatan per pengiklan setiap 6 jam.
- **Filter penipuan:** iklan yang meminta Anda melanjutkan di WhatsApp, Telegram, atau telepon tidak pernah diperingatkan.

## Bisakah saya menukar Bitcoin atau USDT ke Monero dari Telegram?

Bisa. `/swap` membuka [exchange](/id/app/) di dalam Telegram: Anda membandingkan penawaran untuk beralih dari BTC, USDT, ETH, dan 2.500+ koin ke XMR, atau untuk [menjual XMR](/id/news/sell-monero-for-usdt-or-bitcoin/). Jika mau, bot memberi tahu saat swap berubah status: setoran terdeteksi, mengirim, selesai, kedaluwarsa, atau dikembalikan.

Notifikasi itu memakai kode yang hanya berlaku untuk satu chat, mengirim maksimal 10 notifikasi, dan kedaluwarsa setelah 48 jam. Tidak membawa jumlah atau alamat.

## Apakah aman membeli Monero di Telegram?

Tergantung dengan siapa Anda berbicara. Ada tiga situasi yang sangat berbeda:

| | Situs MoneroP2P | Bot resmi | Orang yang mengirim pesan di Telegram |
|---|---|---|---|
| Siapa memegang XMR | Escrow multisig 2-dari-3 | Escrow yang sama | Tidak ada: Anda memercayai orang asing |
| Meminta bayar di muka | Tidak | Tidak | Hampir selalu |
| Chat dengan pihak lain | Terenkripsi, di dalam order | Sama, di dalam order | Pribadi, tanpa catatan |
| Jika ada masalah | Banding ke dukungan | Banding ke dukungan | Tidak ada tempat mengadu |

**Bot bukan chat dengan penjual.** Bot hanya membuka platform dan memberi tahu. Jadi aturan biasa tetap berlaku: **jangan pernah menutup transaksi lewat pesan pribadi Telegram**. Jika seseorang mengirim pesan untuk menawarkan XMR, meminta pembayaran di luar order, atau "membantu" akun Anda, itu penipuan.

Cara mengenali bot resmi:

- Nama penggunanya persis **@MoneroP2PFiatBot**. Waspadai nama yang mirip.
- Bot **tidak pernah** meminta seed, kata sandi, file cadangan, atau pembayaran.
- Bot **tidak pernah** mengirim pesan lebih dulu untuk menawarkan transaksi.

Aturan lain di [keamanan dan penipuan umum](https://fiat.monerop2p.app/en/safety/).

## Apa yang bisa dilihat Telegram?

Telegram bukan aplikasi privat seperti Monero, jadi bot dibuat untuk memberinya informasi sesedikit mungkin:

- **Notifikasi tidak membawa jumlah, alamat, atau detail pembayaran.** Hanya menyebut ada yang berubah dan menyertakan tombol untuk membuka order.
- **Kunci tidak pernah keluar dari perangkat Anda.** Akun dan escrow ditandatangani di ponsel Anda; bot tidak pernah melihatnya.
- **Tanpa skrip Telegram.** Aplikasi tidak memuat kode dari telegram.org dan menghapus dari URL data yang ditambahkan Telegram saat membukanya.
- **Yang diketahui Telegram:** bahwa Anda memakai bot dan kapan Anda menerima notifikasi. Jika itu penting bagi Anda, gunakan situs web dan nyalakan notifikasi browser.

Detailnya ada di [kebijakan privasi](/id/privacy/).

## Yang tidak dilakukan bot

- **Tidak memegang dana atau kunci**, dan tidak bisa memindahkan XMR.
- **Tidak menggantikan aturan pasar:** pembayaran fiat tetap terjadi di luar platform, dan escrow melindungi XMR, bukan transfer bank.
- **Tidak berbicara semua bahasa:** bot menjawab dalam bahasa Inggris dan Spanyol.
- **Tidak menjamin ada iklan dalam mata uang Anda.** Pasarnya masih muda; peringatan ada justru untuk memberi tahu saat iklan muncul.

Yang bisa diverifikasi tentang platform dan batasnya: [Apakah MoneroP2P legit?](/id/is-monerop2p-legit/)

## Mulai

[Buka @MoneroP2PFiatBot →](https://t.me/MoneroP2PFiatBot) · [Lihat pasar di web →](https://fiat.monerop2p.app/en/app/) · [Tukar kripto ke XMR →](/id/app/)

Dulu memakai LocalMonero? Baca [alternatif LocalMonero di 2026](/id/news/localmonero-alternatives-2026/).
