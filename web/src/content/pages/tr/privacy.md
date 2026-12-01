---
key: privacy
lang: tr
title: Gizlilik politikası
description: "MoneroP2P hangi verileri işler (neredeyse hiç), zincirde neler herkese açıktır, düğüm vekili neyi görür ve maruziyet nasıl azaltılır."
updated: 2026-12-01
---

**Kısa cevap:** hesabımız yok, çerez veya analitik kullanmayız ve anahtarlarınızı saklamayız. Bazı veriler doğası gereği herkese açıktır (USDT zincirindeki işlemler) ve sunucularımız çalışmak için asgari teknik verileri işler. İstisna, aşağıda açıklanan Trocador üzerinden anlık borsalardır.

## Toplamadıklarımız

- Ad, e-posta, telefon veya kimlik belgeleri.
- İzleme çerezleri veya üçüncü taraf analitik.
- Özel anahtarlar, seed ifadeleri veya kurtarma dosyanızın içeriği.

## Sunucularımızın işledikleri (Cloudflare)

| Veri | Amaç | Saklama |
|---|---|---|
| IP adresi | Kötüye kullanım limitleri ve bölgesel engelleme | MoneroP2P takaslarında saklamayız; Cloudflare kendi politikasına göre kaydedebilir |
| Herkese açık protokol mesajları (açık anahtarlar, DLEQ kanıtı, görüntüleme anahtarı) | Sizin ve makerın takası tamamlamasını sağlamak | Oda 3 gün sonra kendini siler |
| Maker teklifleri | Emir defterini göstermek | Teklif aktif olduğu sürece |

## Trocador üzerinden anlık borsalar

Hiçbir MoneroP2P makerı tutarınızı karşılamadığında uygulama, [Trocador](https://trocador.app) üzerinden anlık borsa teklifleri gösterebilir. Bu seçenek farklı çalışır:

- Takası MoneroP2P değil, seçtiğiniz borsa yapar ve USDT'nizi o borsanın adresine gönderirsiniz. Kendi koşulları ve KYC notu olan saklamalı bir hizmettir.
- Sunucumuz teklifleri ister ve takası sizin adınıza oluşturur. Trocador'da listelenen borsalar, bir takası **oluşturduğunuzda** **IP adresinizi, tarayıcı dilinizi ve tarayıcı/cihaz bilgilerinizi (user agent)** takas kimliğiyle birlikte saklamamızı ister; böylece Trocador'un bize ilettiği kolluk taleplerine yanıt verebiliriz.
- Bu verileri Trocador'un önerdiği gibi **süresiz** saklarız, çünkü bu tür talepler takastan çok sonra gelebilir. Başka hiçbir şey için kullanılmaz ve böyle bir talebe yanıt dışında asla paylaşılmaz.
- Teklifleri görüntülemek hiçbir şey saklamaz. MoneroP2P makerlarıyla yapılan takaslar bu verileri asla saklamaz.
- Bundan kaçınmak için bir MoneroP2P makerı kullanın veya doğrudan Trocador'a gidin (o zaman verilerinizi kendi koşullarıyla kendisi saklar). Tor veya VPN, IP'nizin ortaya çıkardıklarını azaltır.

## Zincirde herkese açık olanlar

- USDT yatırmanız, EVM cüzdan adresiniz ve sözleşme olayları USDT ağında herkese açıktır.
- Monero'da işlemler tasarım gereği gizlidir, ancak takasın ortak görüntüleme anahtarı iki tarafın da ortak adresi görmesini sağlar.

## Monero düğüm vekili

Vekilimizi kullanırsanız tarayıcınızın hangi sorguları yaptığını görür (örneğin hangi işlemi doğruladığınızı). Bundan kaçınmak için kendi düğümünüzü kullanın.

## Tarayıcı depolaması

Uygulama, devam eden takasın **şifrelenmiş** bir kopyasını, kurtarma dosyanızla aynı şifreyle tarayıcınızda saklar. Sitenin verilerini temizleyerek silebilirsiniz.

## MoneroP2P Wallet eklentisi

Eklenti **hiçbir kişisel veri toplamaz veya göndermez**: hesap, analitik veya telemetri yoktur. Seed'iniz, anahtarlarınız ve geçmişiniz **yalnızca tarayıcınızda şifrelenmiş olarak** (Argon2id ve XChaCha20-Poly1305) saklanır ve oradan asla çıkmaz. Senkronizasyon için eklenti seçtiğiniz Monero düğümüne bağlanır (varsayılan olarak yukarıda açıklanan vekilimiz); o düğüm blok zinciri sorgularını ve gönderdiğiniz önceden imzalanmış işlemleri görür, anahtarlarınızı değil. Eklentiyi kaldırmak tüm verilerini siler.

Arbitrum hesabı için eklenti Arbitrum'un herkese açık RPC'sini (arb1.arbitrum.io; test için sepolia-rollup.arbitrum.io) sorgular; bu RPC herkese açık Arbitrum adresinizi ve imzalanmış işlemleri görür, anahtarlarınızı asla. monerop2p.app ve fiat.monerop2p.app'te hesabınızı veya bir Monero adresini siteyle yalnızca siz onaylarsanız paylaşır ve Ayarlar'dan bağlantıyı kesebilirsiniz.

**Takas (isteğe bağlı).** Eklentinin “Takas” sekmesini kullanırsanız teklifler ve takas, Trocador ile konuşan API'mizden (api.monerop2p.app) istenir. Uygulamadaki Trocador takaslarıyla aynısı geçerlidir: takas oluşturulduğunda, bu borsaların istediği gibi IP'nizi, dilinizi ve tarayıcınızı takas kimliğiyle birlikte saklarız. Takaslarınızın listesi tarayıcınızda şifrelenmiş olarak saklanır. “Takas”ı kullanmazsanız eklenti API'mize bağlanmaz.

## P2P Fiat bildirimleri (isteğe bağlı)

fiat.monerop2p.app'te bildirimleri açarsanız, uygulama kapalıyken siparişlerinizdeki istekleri ve değişiklikleri size bildirmek için tarayıcınızın verdiği abonelik adresini P2P hesabınıza bağlı olarak saklarız. Bildirim tarayıcınızın push hizmetinden (Google, Mozilla, Apple veya Microsoft) geçer ve boştur: tutar, takma ad veya sipariş ayrıntısı taşımaz; metni site ekler. İstediğiniz zaman kapatabilirsiniz ve abonelik silinir. Açmazsanız hiçbir şey saklanmaz.

"Hesap" bölümünden P2P Fiat Telegram botunu da bağlayabilirsiniz. Yalnızca botla sohbetinizin kimliğini ve dili, P2P hesabınıza bağlı olarak saklarız. Mesajlar bildirimin türünü (örneğin "yeni istek" veya "alıcı ödendi olarak işaretledi") söyler ve sipariş bağlantısını içerir: asla tutar, takma ad veya ödeme bilgisi içermez. Mesajlaşma hizmeti olarak Telegram, botu kullandığınızı ve bu mesajları görür. Bir isteğe "Kabul et" veya "Reddet" düğmeleriyle yanıt verirseniz bot bunu web'deki gibi kaydeder. Bota /stop göndermek veya uygulamada "Telegram bağlantısını kes" bağlantıyı siler; botu engellemek de öyle. Botun düğmeleri uygulamayı Telegram içinde açar. Bu şekilde açıldığında Telegram sayfaya Telegram hesabınızın bazı bilgilerini (adınız gibi) iletir; uygulama başlarken bunları siler ve sunucumuza asla göndermez. P2P hesabınız, anahtarları ve emanet imzası tarayıcıda olduğu gibi cihazınızda kalır. Yeni ilan uyarıları (botta /alerts) hesap olmadan çalışır: chat_id'yi, dili ve seçtiğiniz filtreleri (alım veya satım ve para birimleri) saklarız; “Uyarıları kapat” veya /stop bunları siler. Uyarılar yalnızca pazarda zaten herkese açık olan verileri taşır. Takası bottan açarsanız (/swap), takasla birlikte o sohbette ilerlemesini bildirmemizi sağlayan bir kod saklarız (yalnızca durum, tutar veya adres yok); takasla birlikte silinir.

## İletişim

[@MoneroP2PFiatBot](https://t.me/MoneroP2PFiatBot?start=support) (/support)
