---
key: monero-wallet
lang: tr
slug: how-to-create-a-monero-wallet
title: Monero cüzdanı nasıl oluşturulur
description: "Mobil ve masaüstü için Monero cüzdanı seçenekleri, nasıl oluşturulur, seed nasıl güvende tutulur ve adres nasıl alınır. Test için stagenet dahil."
published: 2026-10-24
updated: 2026-10-24
order: 4
related: [what-is-monero, swap-usdt-xmr, common-mistakes]
howto:
  name: Monero cüzdanı oluşturun
  steps:
    - name: Bir cüzdan seçin
      text: Resmi sitesinden veya getmonero.org'daki listeden bir cüzdan indirin.
    - name: Yeni bir cüzdan oluşturun
      text: Yeni cüzdan oluşturmayı seçin ve yerel bir şifre belirleyin.
    - name: Seed ifadesini yedekleyin
      text: Seed ifadesini kâğıda sırasıyla yazın ve çevrimdışı, güvenli bir yerde saklayın.
    - name: Adresinizi kopyalayın
      text: Al bölümünden adresinizi kopyalayın. MoneroP2P'yi denemek için bir stagenet cüzdanı kullanın.
---

**Kısa cevap:** resmi sitesinden bir Monero cüzdanı indirin, yeni bir cüzdan oluşturun, seed ifadesini kâğıda yazın ve "Al" bölümünden adresinizi kopyalayın. MoneroP2P'nin deneme modu için, bazı masaüstü cüzdanların seçmenize izin verdiği bir **stagenet** (Monero'nun test ağı) cüzdanına ihtiyacınız vardır.

## Bilinen seçenekler

| Cüzdan | Platform | Notlar |
|---|---|---|
| Monero GUI ve CLI (resmi) | Windows, macOS, Linux | Monero projesinden; stagenet destekler |
| Feather Wallet | Windows, macOS, Linux | Hafif masaüstü cüzdanı; stagenet destekler |
| Cake Wallet | Android, iOS, masaüstü | Mobilde popüler |
| Diğerleri | Çeşitli | getmonero.org'daki güncel listeye bakın |

> Her zaman her cüzdanın resmi sitesinden indirin ve proje imza yayınlıyorsa doğrulayın. Uygulama mağazalarındaki benzer görünümlü uygulamalara karşı dikkatli olun.

## Adım adım

1. **Cüzdanı** resmi sitesinden kurun.
2. **Yeni bir cüzdan oluşturun.** Bir şifre ister: bu şifre bu cihazdaki dosyayı korur, seed'iniz değildir.
3. **Seed ifadesini yedekleyin.** Bir kelime listesidir (klasik biçimde 25, bazı cüzdanların kullandığı Polyseed biçiminde 16). Kâğıda sırasıyla yazın. Onlara sahip olan fonlarınızı kontrol eder.
4. Cüzdan gösteriyorsa **geri yükleme yüksekliğini** not edin: kurtarmayı hızlandırır.
5. "Al" bölümünden **adresinizi kopyalayın**. Gerçek ağdaki ana Monero adresleri `4` ile, alt adresler `8` ile başlar. Stagenet'te `5` veya `7` ile başlar.

## MoneroP2P'yi denemek için (stagenet)

- Monero GUI veya Feather'da cüzdanı oluştururken **stagenet**'i seçin (ayarlarda veya açılışta).
- Stagenet XMR'nin değeri yoktur; stagenet musluklarından alırsınız.
- Deneme modunda MoneroP2P uygulaması yalnızca stagenet adreslerini kabul eder.

## İyi uygulamalar

- Seed'inizi destekle bile asla paylaşmayın.
- Daha fazla gizlilik istiyorsanız her takas için yeni bir adres veya alt adres kullanın.
- XMR aldığınızda, harcayabilmeniz için ağ yaklaşık 10 onay (yaklaşık 20 dakika) gerektirir.

Sonraki: [Monero nedir ve Bitcoin'den farkı ne](/tr/guides/what-is-monero/).
