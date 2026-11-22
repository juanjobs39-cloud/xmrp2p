---
key: security
lang: tr
title: MoneroP2P güvenliği
description: "Fonlarınızı neden kimse tutmaz, iadeler nasıl çalışır, hangi riskler vardır ve kod nasıl doğrulanır. Halmos, Aderyn ve Slither ile doğrulandı."
updated: 2026-10-27
---

**Kısa cevap:** MoneroP2P'de fonları kimse tutmaz. USDT'niz, parayı yalnızca herkese açık kurallarla bırakan bir sözleşmededir ve XMR, iki anahtar yarısı olmadan kimsenin hareket ettiremeyeceği bir adrestedir. Arbitrum One + Monero üzerinde, **sözleşmenin uyguladığı takas başına en fazla 100 USDT** ile gerçek parayla çalışır. Sözleşme Halmos, Aderyn ve Slither ile doğrulanmıştır ve kaynağı Sourcify'da yayınlanmıştır; henüz harici bir denetimden geçmemiştir, bu yüzden her takas sınırlıdır.

## Fonlarınızı neden kimse tutmaz

- **USDT**, takasınıza özel bir sözleşmede durur. Yönetici fonksiyonu yoktur: ne biz ne de maker onu `claim` ve `refund` dışında çıkaramaz.
- **XMR** ortak bir adreste durur. Maker sizin anahtar yarınız olmadan onu geri alamaz, siz de onunki olmadan alamazsınız.
- **Anahtarlarınız** tarayıcınızda oluşturulur ve sunucularımıza asla gönderilmez. Sunucu, tam bir özel anahtar içeren her mesajı reddeder.

## İadeler nasıl çalışır

| Durum | Ne olur |
|---|---|
| Maker XMR'yi yatırmaz | t0'dan önce iade alırsınız (uygulama ister) |
| Maker daha az XMR yatırır | Onaylamazsınız ve t0'dan önce iade alırsınız |
| Onayladınız ve maker talep etmiyor | t1'den itibaren iade alırsınız |
| Sekmeyi kapattınız | [Kurtarma dosyanızla](/tr/guides/what-to-do-if-you-closed-the-tab/) dönün |

## Bilmeniz gereken riskler

1. **Süreler.** XMR gelmediğinde zamanında iade almazsanız USDT'yi kaybedebilirsiniz. Uygulama uyarır, ama açık olması ya da dosyayla dönmeniz gerekir.
2. **Kurtarma dosyası.** O ve şifresi olmadan XMR'yi alamaz veya iade alamazsınız. Sizin için kurtaramayız.
3. **USDT dondurmaları.** Tether adresleri dondurabilir. Her takas ayrı bir sözleşme kullanır, ama risk vardır.
4. **Henüz harici denetim yok.** Sözleşme otomatik doğrulamalardan (Halmos, Aderyn, Slither) geçti, ancak yazılımda yine de hatalar olabilir. Takas başına 100 USDT sınırı, tek bir takasın riske atabileceğini sınırlar.
5. **Gizlilik.** Monero düğüm vekili, tarayıcınızın sorguladıklarını görür. Kendi düğümünüzü kullanabilirsiniz.

## Uygulamayı nasıl koruyoruz

- Sıkı **İçerik Güvenliği Politikası**: uygulama yalnızca kendi kodunu çalıştırır.
- Betik ve stillerde **Subresource Integrity**; kriptografik çekirdeğin bütünlüğü kullanılmadan önce doğrulanır.
- **Üçüncü taraf betik yok**, analitik yok, çerez yok.
- **Doğrulanabilir derlemeler:** her dosya için `SHA256SUMS` ve IPFS'te bir kopya yayınlarız.

## Denetimler

Sözleşme ücretsiz ve açık araçlarla doğrulandı: **Halmos** (sembolik doğrulama, tüm girdiler için 7/7 özellik kanıtlandı), **Aderyn** (0 yüksek bulgu) ve **Slither** (orta veya yüksek bulgu yok). Kaynağı **Sourcify**'da doğrulanmıştır (tam eşleşme). Rapor: [docs/AUDITORIA-GRATUITA.md](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/docs/AUDITORIA-GRATUITA.md). Harici denetim hâlâ bekliyor; hazırlanan kapsam [docs/AUDITORIA.md](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/docs/AUDITORIA.md) dosyasındadır.

## Kaynak kodu ve bildirimler

Açık kaynak (AGPL-3.0): [github.com/juanjobs39-cloud/xmrp2p](https://github.com/juanjobs39-cloud/xmrp2p). Bir güvenlik açığı bildirmek için `SECURITY.md`'de açıklandığı gibi GitHub'ın gizli bildirimini kullanın.
