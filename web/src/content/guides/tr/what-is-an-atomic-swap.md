---
key: atomic-swap
lang: tr
slug: what-is-an-atomic-swap
title: Atomic swap nedir ve neden güvenlidir
description: "Atomic swap, iki zincir arasında aracısız takas yapar: ya iki taraf da tamamlanır ya da hiçbiri. USDT ile Monero arasında nasıl çalışır."
published: 2026-10-24
updated: 2026-10-24
order: 2
related: [swap-usdt-xmr, comparison, what-is-monero]
---

**Kısa cevap:** atomic swap, farklı zincirlerdeki iki kripto para arasında, hiçbir tarafın diğerinin fonlarını alıkoyamadığı bir takastır. Bölünemez olduğu için "atomik" denir: ya iki transfer de tamamlanır ya da ikisi de geri alınır. Güvenliği kimseye güvenmeye değil, kriptografiye ve süreleri olan bir sözleşmeye dayanır.

## Tek cümlede fikir

Her taraf fonlarını öyle kilitler ki **ödeme almanın tek yolu, karşı tarafın kendi fonlarını alması için gereken anahtarı açığa çıkarmaktır**.

## USDT ile Monero arasında nasıl çalışır

Monero'nun akıllı sözleşmeleri yoktur; bu yüzden protokol iki parça kullanır:

1. Özel anahtarı iki yarıya bölünmüş **ortak bir Monero adresi**: XMR alıcısı birini, satıcı diğerini tutar. Tek yarıyla oradan kimse harcama yapamaz.
2. USDT'yi tutan ve satıcıya yalnızca anahtar yarısını açığa çıkarırsa ödeme yapan **USDT ağındaki bir sözleşme**.

Satıcı USDT'yi talep ettiğinde yarısı zincirde yayınlanır; alıcı onu anahtarı tamamlamak ve XMR'yi almak için kullanır. Satıcı XMR'yi hiç kilitlemezse alıcı USDT'yi geri alır.

## Neden güvenlidir

| Bir takastaki risk | Atomic swap bunu nasıl çözer |
|---|---|
| Karşı taraf göndermez | Süre içinde iade alabilirsiniz |
| Karşı taraf teslim etmeden ödeme alır | Ödeme almak için size XMR'yi veren anahtarı açığa çıkarmak zorundadır |
| Bir saklayıcı ortadan kaybolur | Saklayıcı yoktur: bir sözleşme ve bölünmüş anahtarlar |
| Karşı taraf her zincirde farklı anahtar kullanır | Kriptografik bir kanıt (DLEQ) aynı olduğunu gösterir |

## Dikkat etmeniz gerekenler

- **Süreler.** Atomic swap'lar her taraf zamanında hareket ederse güvenlidir. MoneroP2P'de XMR t0 süresinden önce doğrulanmazsa iade almalısınız.
- **Kurtarma dosyanız.** Tarayıcıyı kapatırsanız bitirmek veya iade almak için ona ihtiyacınız vardır.
- **Yazılım.** Güvenlik, kodun doğru olmasına bağlıdır; MoneroP2P'nin sözleşmesi otomatik araçlarla doğrulanmıştır ancak henüz harici denetimi yoktur.

## Biraz tarih

Atomic swap'lar Bitcoin için 2010'ların başından beri tartışılıyor. Betikleri olmayan Monero için bölünmüş anahtar protokolleri geliştirildi: Bitcoin için COMIT'inki (şimdi eigenwallet) ve MoneroP2P'nin dayandığı Ethereum için AthanorLabs'ınki.

Sonraki: [USDT'yi aracısız Monero'ya nasıl çevirirsiniz](/tr/guides/how-to-swap-usdt-for-monero-without-intermediaries/).
