---
key: closed-tab
lang: tr
slug: what-to-do-if-you-closed-the-tab
title: Takasın ortasında sekmeyi kapattıysanız ne yapmalı
description: "Bir MoneroP2P takasına kurtarma dosyanızla nasıl devam edilir, t0 ve t1 sürelerinde ne olur ve ne zaman iade almanız gerekir."
published: 2026-10-24
updated: 2026-10-24
order: 6
related: [swap-usdt-xmr, atomic-swap]
howto:
  name: Kurtarma dosyasıyla bir takasa devam edin
  totalTime: PT5M
  steps:
    - name: Uygulamayı açın
      text: MoneroP2P uygulamasını herhangi bir tarayıcıda, tercihen aynı cihazda açın.
    - name: Devam et'i seçin
      text: "\"Devam et\"e tıklayın ve kurtarma dosyanızı yükleyin (veya burada kaydettiyseniz bu tarayıcıdaki kopyayı kullanın)."
    - name: Şifrenizi girin
      text: Dosyayı şifrelemek için kullandığınız şifreyi yazın.
    - name: Uygulamanın gösterdiği işlemi izleyin
      text: Uygulama sözleşmenin durumunu okur ve onaylamanız, beklemeniz, iade almanız veya XMR'yi almanız gerektiğini söyler.
---

**Kısa cevap:** uygulamayı yeniden açın, "Devam et"e tıklayın, kurtarma dosyanızı yükleyin ve şifrenizi girin. Uygulama sözleşmeyi okur ve ne yapmanız gerektiğini söyler. **Bunu en kısa sürede yapın:** XMR doğrulanmadıysa ve t0 süresi yaklaşıyorsa zamanında iade almalısınız.

## Sekme kapalıyken ne olur

Hemen hiçbir şey kaybolmaz, ama sözleşmenin saati işlemeye devam eder:

| An | Ne olabilir | Döndüğünüzde ne yaparsınız |
|---|---|---|
| t0'dan önce | Maker XMR'yi kilitlemiş olabilir | Uygulama doğrular; onaylar veya iade alırsınız |
| t0 ile t1 arasında | Maker talep edebilir (XMR'yi kilitlediyse) | Talep ettiyse uygulama size XMR'yi gönderir |
| t1'den sonra | Maker talep etmediyse | USDT'nizi iade alırsınız |

**Risk:** t0'dan önce dönmezseniz ve maker XMR'yi kilitlemediyse, sözleşme yine de t0 ile t1 arasında talep etmesine izin verir. Bu yüzden kısa sürede dönmek veya sekmeyi kapatmamak önemlidir.

## Maker zaten talep ettiyse

Talep ederken maker anahtar yarısını zincirde açığa çıkardı. Kurtarma dosyanızla uygulama tam anahtarı yeniden oluşturur ve XMR'yi, günler sonra bile olsa, adresinize gönderir. Bunun için bir süre sınırı yoktur.

## Dosyayı kaybettiyseniz

- **Aynı tarayıcıyı** kullanıyorsanız ve verilerini temizlemediyseniz uygulama şifreli bir kopya sakladı: "Devam et"e tıklayın ve dosya yüklemeden şifrenizi girin.
- Dosyayı **ve** tarayıcıyı kaybettiyseniz anahtar yarınızı kurtarmanın yolu yoktur. Bizde değildir.

## İpuçları

- Dosyayı iki yerde saklayın (örneğin bilgisayarınızda ve bir USB bellekte).
- Hatırlayabileceğiniz bir şifre kullanın.
- Mümkünse takas bitene kadar sekmeyi açık bırakın.

Sonraki: [USDT'yi aracısız Monero'ya nasıl çevirirsiniz](/tr/guides/how-to-swap-usdt-for-monero-without-intermediaries/).
