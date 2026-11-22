---
key: about
lang: tr
title: MoneroP2P Hakkında
description: "MoneroP2P nedir, şu anki durumu ve nasıl finanse edilir (tamamlanan her takastan alınan bir ücret)."
updated: 2026-10-24
---

**Kısa cevap:** MoneroP2P, tarayıcıda çalışan atomic swap'larla USDT'yi aracısız Monero'ya çevirmek için açık kaynaklı bir projedir. Arbitrum One + Monero üzerinde gerçek parayla çalışır (takas başına en fazla 100 USDT); sözleşme Halmos, Aderyn ve Slither ile doğrulanmıştır ve henüz harici bir denetimi yoktur.

## Ne geliştiriyoruz

Web uygulaması, akıllı sözleşme, kriptografik çekirdek ve makerların çalıştırdığı program. Fon tutmayız ve kullanıcı anahtarlarını saklamayız.

## Nasıl finanse edilir

Sözleşme, bir takas tamamlandığında yüzde olarak bir ücret alır. Yüzde, sözleşme dağıtılırken sabitlenir ve kodda kimsenin değiştiremeyeceği %1'lik bir üst sınırla sınırlandırılmıştır. İadelerden ücret alınmaz. Trocador üzerinden yapılan anlık takaslar, gördüğünüz teklifin içinde MoneroP2P için %1'lik bir marj içerir; ayrıca ücret yoktur.

## Durum

- Ekim 2026'dan beri gerçek parayla canlı (takas başına en fazla 100 USDT), testnet deneme modu da var.
- Sözleşme Halmos, Aderyn ve Slither ile doğrulandı ve Sourcify'da yayınlandı.
- Bekleyen: harici bir denetim.

## Katkılar

Protokol, AthanorLabs'ın çalışmalarına ve COMIT ile Farcaster projesinin önceki araştırmalarına dayanır. DLEQ kanıtı, eigenwallet ile aynı yapıyı kullanır.

## Kod

[github.com/juanjobs39-cloud/xmrp2p](https://github.com/juanjobs39-cloud/xmrp2p) (AGPL-3.0 lisansı).
