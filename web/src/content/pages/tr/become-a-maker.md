---
key: maker
lang: tr
title: Maker olun
description: "Maker, XMR sağlar ve piyasa fiyatı üzerinden marj kazanır. Bunu tarayıcınızdan hiçbir şey kurmadan veya kendi sunucunuzla 7/24 yapın."
updated: 2026-10-26
---

**Kısa cevap:** maker, XMR tutan ve onu referans fiyatın üzerinde bir marjla USDT karşılığında sunan kişidir. Bunu **tarayıcınızdan hiçbir şey kurmadan** (açık sekme sunucunuz gibi çalışır) veya **kendi sunucunuz ya da bilgisayarınızla 7/24** yapabilirsiniz. Her iki durumda da fonlarınızı kimse tutmaz. Arbitrum One'da gerçek parayla çalışır (takas başına en fazla 100 USDT) ve testnet deneme modu da vardır.

## Maker olmanın iki yolu

| | Tarayıcınızda (önerilen) | Kendi 7/24 sunucunuz |
|---|---|---|
| Kimin için | Herkes | Teknik makerlar |
| Kurulum | Yok: [maker sayfasını](/tr/maker/) açın | Python, `monero-wallet-rpc` ve daemon ([rehber](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/maker/README.md)) |
| Ne zaman teklif verirsiniz | Sekme bir bilgisayarda açıkken | Her zaman |
| Anahtarlarınız | Tarayıcınızda, şifrenizle şifrelenmiş ve bir yedekte | Sunucunuzda |
| USDT ödemesi | Doğrudan MetaMask'ınıza | Ayarladığınız adrese |

**Buradan başlayın:** [Tarayıcınızdan maker olun →](/tr/maker/)

## Tarayıcıda neye ihtiyacınız var

| Gereksinim | Ayrıntı |
|---|---|
| Sekmesi açık bir bilgisayar | Telefonlar sekmeleri uyutur |
| Sunacak XMR | Sayfanın verdiği adrese gönderin; 10 onaydan sonra kullanılabilir olur |
| Gas için biraz ETH | Talep etmek için; MetaMask'tan tek tıkla yükleyin |
| Bir şifre ve yedek dosyanız | Yedek olmadan makerınızı başka bir tarayıcıda geri yükleyemezsiniz |

## Fiyat nasıl belirlenir

Daemon birkaç herkese açık kaynağın (Kraken, CoinGecko ve KuCoin) medyanını alır, bir kaynak medyandan çok saparsa teklifi bırakır ve marjınızı uygular. Siz belirlersiniz:

- referans fiyat üzerindeki marjı,
- takas başına minimum ve maksimum tutarı,
- maksimum maruziyeti (aynı anda bağlanan XMR),
- eşzamanlı takas sayısını.

## Güvenlik kuralları (tarayıcı ve sunucu)

- Zincirde geçerli bir yatırma olmadan asla XMR göndermez.
- XMR'yi kilitlemediyse asla talep etmez.
- t1'den önceki son dakikalarda talep etmeye çalışmaz.
- Her işlemi göndermeden önce simüle eder.
- Alıcı iade alırsa XMR'yi otomatik olarak geri alır.

## Maker için riskler

- **Oynaklık:** fiyat teklif ile talep arasında değişebilir.
- **Erişilebilirlik:** t0 ile t1 arasında sekmeyi kapatırsanız (veya sunucunuz çökerse) ödeme almazsınız; alıcı iade alır ve XMR'nizi geri almak için dönmeniz gerekir.
- **Yedekler:** yedek dosyanız (veya daemon veritabanı) her takasın anahtar yarılarını tutar; o olmadan XMR'yi geri alamazsınız.
- **Mevzuat:** maker olmak ülkenizde yasal sonuçlar doğurabilir. Başlamadan önce kontrol edin.

Bunların hiçbiri kâr garantisi vermez. Tam kurulum rehberi [maker/README.md](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/maker/README.md) dosyasındadır.
