---
key: usdt-networks
lang: tr
slug: usdt-trc20-vs-erc20-vs-l2
title: "USDT TRC-20, ERC-20 ve L2: hangisini kullanmalı"
description: "Tron (TRC-20), Ethereum (ERC-20) ve Arbitrum gibi katman 2 ağlarındaki USDT arasındaki farklar: ücretler, hız, uyumluluk ve riskler."
published: 2026-10-24
updated: 2026-10-24
order: 3
related: [common-mistakes, swap-usdt-xmr]
---

**Kısa cevap:** aynı Tether dijital dolarıdır, ancak birbirine karışmayan ayrı ağlardadır. Bir takas için USDT'nizin zaten bulunduğu ve hizmetin aktif olduğu ağı kullanın. Katman 2 ağları (Arbitrum gibi) genellikle Ethereum'dan ucuzdur ve Tron birçok ülkede yaygın olarak kullanılır, ancak ücretler zamanla değişir: göndermeden önce cüzdanınızda kontrol edin.

## Temel farklar

| | Tron (TRC-20) | Ethereum (ERC-20) | Arbitrum ve diğer L2'ler |
|---|---|---|---|
| Adres biçimi | `T` ile başlar | `0x…` | `0x…` (Ethereum ile aynı) |
| Ücret para birimi | TRX (enerji ve bant genişliği) | ETH | ETH (L2'de) |
| Tipik maliyet | Değişken; mevcut enerjiye bağlı | Genellikle en yüksek | Genellikle düşük |
| Yaygın cüzdanlar | TronLink ve diğerleri | MetaMask ve uyumlular | MetaMask ve uyumlular |
| Tether dondurabilir mi? | Evet | Evet | Evet |

> Ücret rakamı vermiyoruz, çünkü yoğunluğa ve her ağın kararlarına göre değişir. Cüzdanınız imzalamadan önce tam maliyeti gösterir.

## Aynı coin mi?

Aynı değer, farklı ağ. Tron'daki USDT doğrudan bir Ethereum adresine gönderilemez: bir borsaya veya köprüye ihtiyacınız vardır. Yanlış ağdan göndermek [en sık yapılan hatalardan](/tr/guides/common-mistakes-when-sending-crypto/) biridir.

## MoneroP2P hangisini kullanır?

- **Şimdi:** USDT'si (USD₮0) yatırmayı ek bir onay işlemi olmadan bir imzayla yetkilendirmenize olanak tanıyan Arbitrum One. Deneme modu Arbitrum Sepolia (testnet) kullanır.
- **Değerlendiriliyor:** Tron. Sözleşme Tron için zaten derleniyor ama testnet'inde hâlâ test edilmesi gerekiyor; Tron'un, sözleşmenin zaten ele aldığı tuhaflıkları vardır (örneğin USDT'si transferde beklenmedik bir değer döndürür).

## Nasıl seçilir

1. **USDT'niz bugün nerede?** Ağlar arasında taşımak ücret ve zaman demektir.
2. **Ücret para biriminiz var mı?** ETH (veya TRX) olmadan imzalayamazsınız.
3. **Hizmet neyi destekliyor?** Yalnızca uygulamada aktif olan ağları kullanın.
4. **Ne kadar hızlı ihtiyacınız var?** L2'ler saniyeler içinde onaylar; Monero'nun XMR'yi onaylaması daha uzun sürer.

## Hepsinde ortak bir risk

Tether bu ağların hepsinde adresleri dondurabilir. MoneroP2P, bir dondurmanın diğerlerini etkilememesi için takas başına ayrı bir sözleşme kullanır, ancak risk vardır. [Risk bildirimini](/tr/risk-notice/) okuyun.
