---
key: real-money-launch
lang: tr
slug: monerop2p-is-live-with-real-money
title: MoneroP2P gerçek parayla yayında
description: "26 Ekim 2026'dan beri Arbitrum One'da gerçek parayla USDT'yi Monero'ya çevirebilirsiniz: saklamasız, hesapsız, takas başına en fazla 100 USDT."
published: 2026-10-30
---

**Kısaca:** **26 Ekim 2026**'dan beri MoneroP2P gerçek parayla çalışıyor. USDT'yi (Arbitrum One'da USD₮0) tarayıcınızda çalışan bir atomic swap ile Monero'ya çevirebilirsiniz; hesap yok ve fonlarınızı kimse tutmuyor. Her takas, sözleşmenin kendisinin uyguladığı **100 USDT** sınırıyla sınırlıdır.

## Ne değişti

Şimdiye kadar platform yalnızca test ağlarında çalışıyordu. İlk gerçek para takası 26 Ekim'de baştan sona tamamlandı: alıcı USDT yatırdı, maker XMR'yi kilitledi, alıcı onayladı ve Monero'sunu aldı, sözleşme de makera ödedi. O günden beri gerçek para modu sitenin varsayılanıdır.

Risk almadan denemek isteyenler için testnet deneme modu hâlâ mevcut.

## Paranızı nasıl koruyoruz

- **Fonları kimse tutmaz.** USDT'niz takasınıza ayrılmış, yönetici fonksiyonu olmayan bir sözleşmede durur. Ya siz XMR'yi alabildiğinizde makera öder ya da bir sorun olursa USDT'nizi iade eder.
- **Doğrulanmış sözleşme.** **Halmos** ile sembolik doğrulamayı (7 özellikten 7'si her girdi için kanıtlandı) ve **Aderyn** (0 yüksek bulgu) ile **Slither** (orta veya yüksek bulgu yok) statik analizlerini geçti. Kaynağı **Sourcify**'da doğrulanmıştır: [`0x88fc05Cb07C5b69fbed1F7B1c1F784Cd26e99535`](https://arbiscan.io/address/0x88fc05Cb07C5b69fbed1F7B1c1F784Cd26e99535).
- **Takas başına 100 USDT sınırı.** Henüz dış denetim yok, bu yüzden tek bir takasın riske atabileceği tutarı sınırlıyoruz. Sınır sözleşmenin içindedir ve yeni bir sözleşme dağıtmadan kimse yükseltemez.
- **Açık kaynak** (AGPL-3.0), [GitHub](https://github.com/juanjobs39-cloud/xmrp2p)'da; yüklediğinizi doğrulayabilmeniz için sitenin her dosyasının SHA-256 özetleri yayınlanır.

## Maliyeti

Platform ücreti **%0,5**'tir ve maker talep ederken öder. Siz yalnızca yatırma ve onay için Arbitrum gas'ını, alırken de Monero ağ ücretini ödersiniz. Her makerın fiyatı marjını zaten içerir; uygulama yatırmadan önce tam XMR'yi gösterir.

## Bu haftaların diğer haberleri

- **Basit görünüm:** ne kadar USDT gönderdiğinizi yazın, "Takas et"e basın ve tüm teklifleri alacağınız XMR'ye göre sıralanmış görün.
- **100 USDT'den fazla veya müsait maker yoksa:** uygulama Trocador üzerinden anlık borsaların tekliflerini gösterir. Bu seçenek farklı çalışır (işlemi borsa tutar); [gizlilik politikasında](/tr/privacy/) açıklıyoruz.
- **Tarayıcınızdan maker olun**, hiçbir şey kurmadan: açık sekme sunucunuz olarak çalışır. [Nasıl maker olunur](/tr/become-a-maker/).
- **Birçok dil**, artık Türkçe dahil.

## Sırada ne var

- Takas başına sınırı yükseltmemizi sağlayacak dış sözleşme denetimi.
- Her zaman teklif olması için daha fazla maker.
- Tron gibi diğer USDT ağlarının değerlendirilmesi.

[Uygulamayı açın →](/tr/app/) · Kullanmadan önce [risk bildirimini](/tr/risk-notice/) okuyun.
