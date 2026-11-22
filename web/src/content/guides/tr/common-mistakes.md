---
key: common-mistakes
lang: tr
slug: common-mistakes-when-sending-crypto
title: Kripto gönderirken sık yapılan hatalar (ve nasıl önlenir)
description: "Yanlış ağ, eksik memo veya tag, minimum tutarlar, gas'sız kalmak, zehirlenmiş adresler ve sınırsız onaylar: fon kaybetmekten nasıl kaçınılır."
published: 2026-10-24
updated: 2026-10-24
order: 7
related: [usdt-networks, monero-wallet, swap-usdt-xmr]
---

**Kısa cevap:** en pahalı hatalar yanlış ağdan göndermek, bir borsanın istediği memo veya tag'i unutmak, minimumdan az göndermek, gas'sız kalmak ve sahte bir adresi kopyalamaktır. İmzalamadan önce ağı, tam adresi ve tutarı kontrol edin: işlemler geri alınamaz.

## Hata 1: Yanlış ağdan göndermek

Aynı token birkaç ağda bulunur (örneğin Tron, Ethereum ve Arbitrum'da USDT). Alıcının desteklemediği bir ağdan gönderirseniz fonlar kaybolabilir veya pahalı bir kurtarma gerektirebilir.

**Nasıl önlenir:** ağı alıcıyla teyit edin. MoneroP2P uygulaması yalnızca aktif ağları gösterir.

## Hata 2: Memo, tag veya payment ID'yi unutmak

Bazı borsalar tek bir adresi birçok müşteri arasında paylaşır ve sizi bir memo veya tag ile tanır. O olmadan yatırma atanmamış kalabilir.

**Nasıl önlenir:** borsa bir memo veya tag gösteriyorsa her zaman ekleyin. Monero'da borsalar genellikle size özel bir alt adres verir ve payment ID gerekmez.

## Hata 3: Minimumdan az göndermek

Borsaların ve hizmetlerin minimum yatırma tutarları vardır. Bunun altında yatırma hesaba geçmeyebilir. MoneroP2P'de her teklif minimumunu ve maksimumunu gösterir.

## Hata 4: Gas'sız kalmak

USDT'yi hareket ettirmek için ağın coinine (ETH, TRX…) ihtiyacınız vardır. O olmadan yatıramaz veya iade alamazsınız.

**Nasıl önlenir:** bir takastan önce en az 3 işleme (yatırma, onay ve olası bir iade) yetecek kadar tutun.

## Hata 5: Zehirlenmiş adresler ve pano kötü amaçlı yazılımı

Saldırganlar, geçmişinizden kopyalamanız için sizinkine benzeyen adreslerden çok küçük tutarlar gönderir. Bazı kötü amaçlı yazılımlar kopyaladığınız adresi değiştirir.

**Nasıl önlenir:** adresi geçmişinizden değil kaynağından kopyalayın ve tam başını **ve** sonunu karşılaştırın.

## Hata 6: Sınırsız onaylar

Bazı uygulamalar tokenlerinizden sınırsız tutar harcama izni ister. O uygulama ele geçirilirse bakiyenizi boşaltabilir.

**Nasıl önlenir:** yalnızca gerekeni onaylayın. MoneroP2P tam olarak takas tutarını onaylar.

## Hata 7: Size ulaşan "desteğe" güvenmek

Meşru hiçbir taraf seed'inizi, kurtarma dosyanızı veya bir şeyi "açmak" için para istemez.

## İmzalamadan önce hızlı kontrol listesi

- [ ] Ağ doğru mu?
- [ ] Tam adres eşleşiyor mu?
- [ ] Tutar minimumun üzerinde mi?
- [ ] Yeterli gas'ım var mı?
- [ ] Kurtarma dosyamı kaydettim mi (MoneroP2P'de)?
