---
key: trust
lang: tr
title: "MoneroP2P güvenilir ve güvenli mi? Kendiniz nasıl doğrularsınız"
description: "MoneroP2P'ye güvenmeden önce kendi başınıza kontrol edebilecekleriniz: sözleşme, kod, ücretler ve limitler. Ve henüz eksik olanlar, örneğin harici denetim."
updated: 2026-12-01
faq:
  - q: "MoneroP2P güvenilir mi?"
    a: "MoneroP2P, 26 Ekim 2026'dan beri gerçek parayla çalışan açık kaynaklı ve saklamasız bir platformdur. Takas sözleşmesinin yönetici fonksiyonu yoktur ve kaynak kodu Sourcify'da doğrulanmıştır; bu yüzden temel iddialar herkese açık kaynaklarda kontrol edilebilir. Henüz harici denetimi olmayan genç bir projedir; bu nedenle her atomic swap 100 USDT ile sınırlıdır."
  - q: "MoneroP2P fonlarımı alabilir mi?"
    a: "Atomic swap'ta hayır: USDT, yönetici, durdurma veya güncelleme fonksiyonu olmayan bir sözleşmede durur ve XMR iki anahtar yarısını da gerektiren bir adreste durur. P2P Fiat'ta XMR, MoneroP2P dahil hiçbir tarafın tek başına hareket ettiremeyeceği 3'te 2 multisig emanettedir. Trocador üzerinden anlık borsalar farklıdır: takas sırasında coinleri seçtiğiniz borsa tutar."
  - q: "MoneroP2P denetlendi mi?"
    a: "Henüz harici bir firma tarafından değil. Sözleşme Halmos (7/7 özellik kanıtlandı), Aderyn (0 yüksek bulgu) ve Slither (orta veya yüksek bulgu yok) ile otomatik doğrulamadan geçti; rapor ve çalıştırmalar herkese açıktır. Harici bir denetim olana kadar sözleşme her takası 100 USDT ile sınırlar."
---

**Kısa cevap:** MoneroP2P, 26 Ekim 2026'dan beri gerçek parayla çalışan açık kaynaklı ve saklamasız bir platformdur. Sözümüze güvenmek zorunda değilsiniz: aşağıdaki her iddia herkese açık kaynaklarda kontrol edilebilir. Aynı zamanda henüz harici denetimi olmayan genç bir projedir; bu yüzden limitler bilerek düşük tutulmuştur.

## Kendiniz doğrulayabilecekleriniz

| İddia | Nasıl kontrol edilir |
|---|---|
| Atomic swap'ta USDT'nizi kimse tutmaz | Sözleşmenin yönetici, durdurma veya güncelleme fonksiyonu yoktur. Doğrulanmış kaynağını [Sourcify](https://repo.sourcify.dev/42161/0x88fc05Cb07C5b69fbed1F7B1c1F784Cd26e99535)'da (tam eşleşme) veya [Arbiscan](https://arbiscan.io/address/0x88fc05Cb07C5b69fbed1F7B1c1F784Cd26e99535)'de okuyun. |
| Sözleşme kontrol edildi | Halmos 7 özellikten 7'sini kanıtladı, Aderyn 0 yüksek sorun buldu ve Slither orta veya yüksek sorun bulmadı. [Rapora](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/docs/AUDITORIA-GRATUITA.md) ve [herkese açık çalıştırmalara](https://github.com/juanjobs39-cloud/xmrp2p/actions/workflows/auditoria.yml) bakın. |
| Limitler ve ücretler yükseltilemez | Takas başına 100 USDT maksimum ve %1 ücret üst sınırı sözleşmede sabittir. Şu anki ücret %0,5'tir ve makerı öder. |
| Site yayınlanan kodu çalıştırır | Kodun tamamı AGPL-3.0 lisansıyla [GitHub](https://github.com/juanjobs39-cloud/xmrp2p)'dadır. Her sürüm [SHA256SUMS](/SHA256SUMS) yayınlar; böylece yüklediğiniz dosyaları kendi derlemenizle karşılaştırabilirsiniz. |
| P2P Fiat XMR'nizi tek başına hareket ettiremez | Her sipariş 3'te 2 Monero multisig kullanır: alıcı, satıcı ve hakem birer anahtar tutar ve ikisi gerekir. [P2P Fiat nasıl çalışır](https://fiat.monerop2p.app/tr/how-it-works/) sayfasına bakın. |
| Anahtarlarınız sizde kalır | Anahtarlar tarayıcınızda oluşturulur. Takas uygulamasında hesap yoktur ve uygulama sayfaları, sayfa kaynağında okuyabileceğiniz sıkı bir İçerik Güvenliği Politikası uygular. |
| Gerçek fonlarla çalıştı | İlk mainnet takası 26 Ekim 2026'da tamamlandı. Her takas fabrika üzerinden kendi sözleşmesini oluşturur ve Arbiscan'de görünür. |

## Limitler ve henüz olmayanlar

- **Harici denetim yok.** Yukarıdaki kontroller otomatik araçlardır, bir denetim firmasının incelemesi değildir. Bu yüzden sözleşme her takası 100 USDT ile sınırlar.
- **Genç proje.** Ekim 2026'da başladı. Hacim küçüktür ve P2P Fiat'ta bazı para birimlerinde az ilan vardır.
- **Anlık borsalar saklamalıdır.** BTC, ETH ve diğer coinlerden takaslar Trocador üzerinden üçüncü taraf borsalardan geçer: seçtiğiniz borsa coinleri birkaç dakika tutar ve teklif MoneroP2P için %1'lik bir marj içerir.
- **P2P Fiat XMR'yi korur, banka ödemesini değil.** Fiat ödemesi platform dışında gerçekleşir. PayPal veya kart gibi geri alınabilir yöntemler daha risklidir ve itirazlara, işlettiğimiz hakem karar verir.
- **Anahtarlarınızdan siz sorumlusunuz.** Kurtarma dosyanızı veya hesap şifrenizi kaybederseniz geri getiremeyiz.
- **Garanti yalnızca anında takasta.** Anında takaslar ve resmi ilan [MoneroP2P Garantisi](/tr/terms/#guarantee) kapsamındadır: satın aldığınızı almazsanız ve borsa iade etmezse, gönderdiğinizi geri öderiz. Atomic swap’ları ve kullanıcılar arası P2P siparişlerini sigorta değil, sözleşme veya emanet korur. Mevduat sigortası yoktur; destek [Telegram](https://t.me/MoneroP2PFiatBot?start=support) üzerindendir. [Risk bildirimini](/tr/risk-notice/) okuyun.

## Arkasında kim var ve bize nasıl ulaşılır

MoneroP2P bağımsız, açık kaynaklı bir projedir. Protokol, AthanorLabs'ın atomic swap'larına dayanır. Bize [iletişim sayfasından](/tr/contact/) ulaşabilir ve güvenlik açıklarını deponun Security sekmesinden gizlice bildirebilirsiniz. Asla seed'inizi, kurtarma dosyanızı veya bir takası "açmak" için ödeme istemeyiz.

## Kullanmadan önce

1. Küçük bir tutarla başlayın.
2. [Nasıl çalışır](/tr/how-it-works/) ve [güvenlik sayfasını](/tr/security/) okuyun.
3. Biri isterse bile asla platform dışında işlem yapmayın.
