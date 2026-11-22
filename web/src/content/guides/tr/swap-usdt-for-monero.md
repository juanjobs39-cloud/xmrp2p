---
key: swap-usdt-xmr
lang: tr
slug: how-to-swap-usdt-for-monero-without-intermediaries
title: USDT'yi aracısız Monero'ya nasıl çevirirsiniz
description: "Adım adım: tarayıcınızdan atomic swap ile USDT'yi XMR'ye çevirin; hesap açmadan ve fonlarınızı kimse tutmadan."
published: 2026-10-24
updated: 2026-10-24
order: 1
related: [atomic-swap, monero-wallet, closed-tab, common-mistakes]
howto:
  name: Atomic swap ile USDT'yi Monero'ya çevirin
  totalTime: PT1H
  steps:
    - name: Monero cüzdanınızı hazırlayın
      text: Bir Monero cüzdanı oluşturun ve alma adresinizi kopyalayın. Deneme modunda bir stagenet adresi olmalıdır.
    - name: Uygulamayı açın ve bir teklif seçin
      text: Bir makerın teklifini seçin, USDT tutarını ve Monero adresinizi girin.
    - name: Şifre belirleyin ve kurtarma dosyasını indirin
      text: En az 10 karakterlik bir şifre seçin ve şifreli dosyayı indirin. Yatırmadan önce zorunludur.
    - name: USDT'yi yatırın
      text: Cüzdanınızı (MetaMask veya uyumlu) bağlayın ve sözleşmeye yatırmayı imzalayın.
    - name: Bekleyin ve onaylayın
      text: Uygulama makerın kilitlediği XMR'yi doğrular. Doğrulanınca setReady ile onaylayın.
    - name: XMR'yi alın
      text: Maker talep ettiğinde uygulama iki anahtar yarısını birleştirir ve XMR'yi adresinize gönderir.
---

**Kısa cevap:** uygulamayı açın, bir teklif seçin, Monero adresinizi girin, kurtarma dosyanızı indirin, USDT'yi cüzdanınızdan yatırın ve bekleyin. Uygulama XMR'yi doğrular, onaylamanızı ister ve sonunda XMR'yi adresinize gönderir. Bir sorun olursa USDT'yi iade almanızı ister. Tüm süreç genellikle 30 ila 60 dakika sürer.

> MoneroP2P, **Arbitrum One + Monero** üzerinde gerçek parayla çalışır (takas başına en fazla 100 USDT) ve **testnet**'te (Arbitrum Sepolia ve Monero stagenet) bir deneme modu vardır. Adımlar ikisinde de aynıdır.

## Başlamadan önce

| İhtiyaç | Nereden edinilir |
|---|---|
| USDT'li bir tarayıcı cüzdanı | MetaMask veya EVM uyumlu bir cüzdan |
| Aynı ağda biraz ETH | 2 veya 3 işlemin gas'ını ödemek için |
| Bir Monero adresi | [Monero cüzdanı nasıl oluşturulur](/tr/guides/how-to-create-a-monero-wallet/) |
| Sekme açıkken 30 ila 60 dakika | Veya daha sonra dönmek için kurtarma dosyanız |

## Adım adım

### Adım 1: Bir teklif seçin

Uygulama makerların tekliflerini gösterir: XMR başına USDT fiyatı ve minimum ile maksimum tutarlar. Her maker kendi fiyatını belirler ve fiyat piyasayla değişir; uygulama tam XMR tutarını siz yatırmadan önce gösterir.

### Adım 2: Adresinizi ve bir şifre girin

- **Monero adresi:** XMR'yi alacağınız yer. İki kez kontrol edin; transferler geri alınamaz.
- **Şifre:** kurtarma dosyanızı korur. Unutursanız kimse kurtaramaz.

### Adım 3: Kurtarma dosyasını indirin

Uygulama o olmadan yatırmanıza izin vermez. Anahtar yarınızı şifrelenmiş olarak tutar. Onunla takasa herhangi bir tarayıcıdan devam edebilirsiniz ([sekmeyi kapattıysanız ne yapmalı](/tr/guides/what-to-do-if-you-closed-the-tab/)).

### Adım 4: USDT'yi yatırın

Cüzdanınızı bağlayın. Token destekliyorsa bir yetkilendirme imzalar ve tek bir işlemle yatırırsınız; aksi halde önce tutarı onaylarsınız. USDT, onu yalnızca takas kurallarıyla bırakan bir sözleşmeye gider.

### Adım 5: Doğrulamayı bekleyin ve onaylayın

Maker XMR'yi ortak bir adreste kilitler ve ödeme kanıtı gönderir. Uygulama tutarı ve Monero ağ onaylarını kontrol eder. Her şey yolundayken **Onayla** düğmesi görünür. Onayladığınızda maker talep edebilir.

XMR gelmezse veya tutar daha düşükse uygulama t0 süresinden önce **iade almanızı** ister. Bunu yapın: o süreden sonra son süre gelene kadar iade alamazsınız.

### Adım 6: XMR'nizi alın

Maker USDT'yi talep ettiğinde anahtar yarısını açığa çıkarır. Uygulama onu sizinkiyle birleştirir ve XMR'yi adresinize gönderir. Cüzdanınız birkaç onaydan sonra gösterir.

## Maliyetler

- **Platform ücreti:** takas tamamlandığında sözleşmenin aldığı, %1 ile sınırlı bir USDT yüzdesi.
- Yatırmak ve onaylamak için (gerekirse iade için de) USDT ağında **gas**.
- XMR'yi adresinize gönderirken **Monero ağ ücreti**.
- Fiyatına zaten dahil olan **maker marjı**.

Ağ ücretleri yoğunlukla değişir; imzalamadan önce cüzdanınızda kontrol edin.

## Bir sorun olursa

| Sorun | Ne yapmalı |
|---|---|
| Maker yanıt vermedi | Hiçbir şey yatırmadınız: başka bir teklif seçin |
| Sekmeyi kapattınız | Uygulamayı yeniden açın ve kurtarma dosyanızı kullanın |
| XMR gelmiyor | Bekleyin; t0 yaklaşırsa uygulama iade almanızı ister |
| Gas'ınız bitti | Ağda biraz ETH edinin ve tekrar deneyin |

Hizmeti kullanmadan önce [risk bildirimini](/tr/risk-notice/) okuyun.
