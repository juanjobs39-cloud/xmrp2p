---
key: telegram-bot
lang: tr
slug: buy-monero-on-telegram-bot
title: "Telegram'da Monero alıp satın: bildirimli ve KYC'siz bir bot"
description: "MoneroP2P botu P2P pazarı ve borsayı Telegram içinde açar, siparişleriniz hakkında bilgi verir ve yeni ilanlar için uyarı gönderir. KYC yok, saklamasız."
published: 2026-11-11
keywords:
  - Telegram'da Monero al
  - Monero Telegram botu
  - Telegram'da XMR sat
  - KYC'siz XMR botu
  - Telegram Monero fiyat uyarıları
  - Monero Mini App
  - P2P XMR al
  - Telegram'da Bitcoin'i Monero'ya çevir
  - MoneroP2PFiatBot
mentions:
  - name: MoneroP2P Fiat
    url: https://fiat.monerop2p.app/tr/
    description: "Monero ağında 3'te 2 multisig emanetle, KYC'siz, yerel parayla Monero (XMR) alıp satmak için P2P pazar."
  - name: MoneroP2P
    url: https://monerop2p.app/tr/app/
    description: "USDT, BTC, ETH ve diğer kriptoları Monero'ya (XMR) çevirmek için hesapsız borsa; Arbitrum'da USDT için saklamasız atomic swap ile."
howto:
  name: "MoneroP2P botuyla Telegram'dan Monero nasıl alınır"
  totalTime: PT45M
  steps:
    - name: "Resmi botu açın"
      text: "Telegram'da @MoneroP2PFiatBot'u arayın veya sitedeki bağlantıyı izleyin ve Başlat'a dokunun. Kullanıcı adının tam olarak bu olduğunu kontrol edin."
    - name: "Pazarı Telegram içinde açın"
      text: "“P2P” düğmesine dokunun. Pazar, Telegram'dan çıkmadan bir Mini App olarak açılır. Bir takma ad ve şifreyle hesabınızı oluşturun: e-posta veya kimlik yok."
    - name: "Bir ilan seçin"
      text: "Para birimine ve ödeme yöntemine göre filtreleyin; fiyatı, limitleri ve satıcının itibarını karşılaştırın."
    - name: "Emaneti bekleyin"
      text: "Satıcı XMR'yi telefonunuzda imzalanan 3'te 2 multisig emanete yatırır. Sipariş durum değiştirdiğinde bot size haber verir."
    - name: "Ödeyin ve alın"
      text: "XMR kilitlenince anlaşılan yöntemle ödeyin ve “Ödedim” olarak işaretleyin. Satıcı onaylar ve emanet Monero'yu cüzdanınıza gönderir."
faq:
  - q: "Telegram'da Monero alınabilir mi?"
    a: "Evet. @MoneroP2PFiatBot botu, MoneroP2P'nin P2P Fiat pazarını Telegram içinde bir Mini App olarak açar: bir ilan seçersiniz, XMR 3'te 2 multisig emanette durur ve banka havalesi, ödeme uygulaması veya nakitle ödersiniz. KYC veya e-posta istemez."
  - q: "MoneroP2P botu fonlarımı veya anahtarlarımı tutar mı?"
    a: "Hayır. Bot yalnızca platformu açar ve bildirim gönderir. Hesabınız ve emanet cihazınızda imzalanır; bot asla anahtar, şifre veya ödeme bilgisi görmez ve XMR hareket ettiremez."
  - q: "Telegram neyi görebilir?"
    a: "Telegram botla konuştuğunuzu bilir ve bildirimlerin metnini görür. Bu yüzden bildirimler tutar, adres veya ödeme bilgisi içermez; uygulamalar Telegram'ın URL'ye eklediği verileri siler ve telegram.org'dan betik yüklemez."
  - q: "Yeni ilan uyarıları için hesap gerekir mi?"
    a: "Hayır. /alerts ile alış ilanlarını, satış ilanlarını veya ikisini birden ve hangi para birimlerinde görmek istediğinizi seçersiniz. Oluşturulacak hesap veya bağlanacak bir şey yoktur."
  - q: "Bildirimleri nasıl kapatırım?"
    a: "Bota /stop gönderin. Hesabınızla bağlantıyı ve uyarılarınızı kaldırır. Botu engellemek de aynısını yapar."
  - q: "Biri bana Telegram'dan Monero satmak için yazdı. Bu bot mu?"
    a: "Hayır. Resmi bot asla anlaşma teklif etmek için konuşma başlatmaz, karşı taraf adına sohbet etmez ve asla ödeme, seed veya şifre istemez. Bir kişi size Telegram'dan bir alımı kapatmak veya sipariş dışında ödeme istemek için yazarsa bu bir dolandırıcılıktır."
  - q: "Bot hangi dilleri destekliyor?"
    a: "Telegram dilinize göre İngilizce ve İspanyolca. P2P Fiat sitesi başka dillerde de mevcuttur ve borsa Türkçe dahil birçok dildedir."
---

**Kısaca:** artık **Telegram'dan çıkmadan Monero (XMR) alıp satabilirsiniz**. Resmi bot [@MoneroP2PFiatBot](https://t.me/MoneroP2PFiatBot), [P2P Fiat pazarını](https://fiat.monerop2p.app/tr/) ve [borsayı](/tr/app/) bir Mini App olarak açar, bir sipariş ilerlediğinde size haber verir ve para biriminizde **yeni ilanlar için uyarı** gönderir. **KYC yok ve saklamasız:** emanet telefonunuzda imzalanır ve bot fonlarınıza asla dokunmaz.

[Botu Telegram'da açın →](https://t.me/MoneroP2PFiatBot)

## Bot ne yapar?

| Komut | Ne yapar | Hesap gerekir mi? |
|---|---|---|
| **P2P** düğmesi | Yerel parayla XMR almak veya satmak için pazarı açar | Evet, saniyeler içinde oluşturulur |
| `/alerts` | Seçtiğiniz para birimlerinde yeni alış, satış ilanlarını veya ikisini bildirir | Hayır |
| `/swap` | BTC, USDT, ETH ve diğer kriptoları XMR'ye çevirmek için borsayı açar ve takas ilerledikçe bildirir | Hayır |
| `/orders` | Açık siparişlerinizi her birini açan bir düğmeyle listeler | Evet |
| `/stop` | Bildirimleri kapatır ve uyarılarınızı siler | Hayır |

Ayrıca satış yapıyor ve çevrimdışıyken talepleri kabul ediyorsanız, bot **bir talebi mesajdan kabul etmenize veya reddetmenize** izin verir; web'i açmadan.

## Telegram'dan Monero nasıl alırım?

1. [@MoneroP2PFiatBot](https://t.me/MoneroP2PFiatBot)'u açın ve **Başlat**'a dokunun.
2. **P2P**'ye dokunun. Pazar Telegram içinde açılır. Bir takma ad ve şifreyle hesabınızı oluşturun.
3. Para biriminizi ve ödeme yönteminizi seçin ve bir ilan alın.
4. Satıcı XMR'yi **3'te 2 multisig emanete** yatırır. 10 onaydan sonra (yaklaşık 20 dakika) şifreli sohbet ve ödeme bilgileri açılır.
5. Ödeyin, **“Ödedim”** olarak işaretleyin ve satıcının serbest bırakmasını bekleyin. XMR cüzdanınıza gelir.

Web'dekiyle aynı pazar, aynı kurallar. Ayrıntılar [P2P Fiat nasıl çalışır](https://fiat.monerop2p.app/tr/how-it-works/) sayfasında.

## Yeni ilanlar için nasıl uyarı alırım?

`/alerts` gönderin ve düğmelerle ne görmek istediğinizi seçin. Para birimlerini doğrudan da yazabilirsiniz, örneğin `/alerts USD EUR`.

- **Her uyarı neler içerir:** fiyat, limitler, ödeme yöntemleri ve pazarı zaten filtrelenmiş olarak açan bir düğme.
- **Neyi dışarıda bırakır:** ilanın koşullarını ve ilan verenle platform dışında iletişim kurmanın her yolunu.
- **Ne zaman gelir:** ilan yayınlandıktan 15 dakika sonra ve yalnızca hâlâ aktifse.
- **Bombardıman yok:** ilan veren başına 6 saatte en fazla bir uyarı.
- **Dolandırıcılık filtresi:** WhatsApp, Telegram veya telefonla devam etmenizi isteyen ilanlar asla bildirilmez.

## Telegram'dan Bitcoin veya USDT'yi Monero'ya çevirebilir miyim?

Evet. `/swap`, [borsayı](/tr/app/) Telegram içinde açar: BTC, USDT, ETH ve 2.500'den fazla coinden XMR'ye geçmek veya [XMR satmak](/tr/news/sell-monero-for-usdt-or-bitcoin/) için teklifleri karşılaştırırsınız. İsterseniz bot takas durum değiştirdiğinde size haber verir: yatırma algılandı, gönderiliyor, tamamlandı, süresi doldu veya iade edildi.

Bu bildirimler tek bir sohbet için çalışan, en fazla 10 bildirim gönderen ve 48 saat sonra sona eren bir kod kullanır. Tutar veya adres içermezler.

## Telegram'da Monero almak güvenli mi?

Kiminle konuştuğunuza bağlıdır. Çok farklı üç durum vardır:

| | MoneroP2P web sitesi | Resmi bot | Size Telegram'dan yazan biri |
|---|---|---|---|
| XMR'yi kim tutar | 3'te 2 multisig emanet | Aynı emanet | Kimse: bir yabancıya güvenirsiniz |
| Peşin ödeme ister mi | Hayır | Hayır | Neredeyse her zaman |
| Karşı tarafla sohbet | Şifreli, siparişin içinde | Aynısı, siparişin içinde | Özel, kayıtsız |
| Bir sorun olursa | Destekle itiraz | Destekle itiraz | Şikâyet edecek kimse yok |

**Bot, satıcıyla bir sohbet değildir.** Yalnızca platformu açar ve size bildirir. Bu yüzden olağan kural geçerlidir: **Telegram özel mesajlarıyla asla anlaşma kapatmayın**. Biri size XMR teklif etmek, sipariş dışında ödeme istemek veya hesabınıza "yardım etmek" için yazarsa bu bir dolandırıcılıktır.

Resmi botu nasıl tanırsınız:

- Kullanıcı adı tam olarak **@MoneroP2PFiatBot**'tur. Benzer isimlere karşı dikkatli olun.
- Seed'inizi, şifrenizi, yedek dosyanızı veya bir ödemeyi **asla** istemez.
- Bir anlaşma teklif etmek için size **asla** ilk o yazmaz.

Daha fazla kural [güvenlik ve yaygın dolandırıcılıklar](https://fiat.monerop2p.app/tr/safety/) sayfasında.

## Telegram neyi görebilir?

Telegram, Monero gibi gizli bir uygulama değildir; bu yüzden bot ona mümkün olduğunca az şey verecek şekilde yapılmıştır:

- **Bildirimler tutar, adres veya ödeme bilgisi içermez.** Yalnızca bir şeyin değiştiğini söyler ve siparişi açan bir düğme içerir.
- **Anahtarlar cihazınızdan asla çıkmaz.** Hesabınız ve emanet telefonunuzda imzalanır; bot onları asla görmez.
- **Telegram betiği yok.** Uygulamalar telegram.org'dan kod yüklemez ve açılırken Telegram'ın URL'ye eklediği verileri siler.
- **Telegram'ın bildiği:** botu kullandığınız ve ne zaman bildirim aldığınız. Bu sizin için önemliyse web sitesini kullanın ve tarayıcı bildirimlerini açın.

Ayrıntılar [gizlilik politikasında](/tr/privacy/).

## Ne yapmaz

- **Fon veya anahtar tutmaz** ve XMR hareket ettiremez.
- **Pazarın kurallarının yerini almaz:** fiat ödeme yine platform dışında gerçekleşir ve emanet banka havalesini değil, XMR'yi korur.
- **Her dili konuşmaz:** bot İngilizce ve İspanyolca yanıt verir.
- **Para biriminizde ilan garanti etmez.** Pazar genç; uyarılar tam da biri çıktığında size haber vermek için var.

Platform hakkında neyin doğrulanabileceği ve sınırlarının ne olduğu: [MoneroP2P güvenilir mi?](/tr/is-monerop2p-legit/)

## Başlayın

[@MoneroP2PFiatBot'u açın →](https://t.me/MoneroP2PFiatBot) · [Pazarı web'de görün →](https://fiat.monerop2p.app/tr/app/) · [Kriptoyu XMR'ye çevirin →](/tr/app/)

LocalMonero'dan mı geliyorsunuz? [2026'da LocalMonero alternatifleri](/tr/news/localmonero-alternatives-2026/) yazısını okuyun.
