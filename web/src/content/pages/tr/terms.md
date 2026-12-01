---
key: terms
lang: tr
title: Kullanım koşulları
description: "MoneroP2P kullanım koşulları: emanetsiz swap'lar, MoneroP2P garantili anında takas, P2P Fiat, ücretler ve sorumluluklar."
updated: 2026-12-01
---

**Özet:** MoneroP2P üç hizmet sunar: emanetsiz atomic swap'lar, Trocador üzerinden ortak borsalarla anında takas ve P2P Fiat pazarı. Anında takaslar **MoneroP2P Garantisi** kapsamındadır: satın aldığınızı almazsanız ve borsa iade etmezse, gönderdiğinizi size geri öderiz. Anahtarlarınızdan, adreslerinizden ve ülkenizin yasalarına uymaktan siz sorumlusunuz. Farklılık olursa İngilizce sürüm geçerlidir.

## Hizmet

- **Atomic swap'lar (USDT ↔ XMR).** Bağımsız karşı taraflarla (maker'lar) takas için web arayüzü ve açık kaynaklı yazılım. Takasın tarafı değiliz, fon tutmayız ve işlemleri geri alamayız.
- **Anında takas (kripto ↔ XMR).** Trocador üzerinden ortak borsalardan fiyat alır ve takası sizin için oluştururuz. Seçtiğiniz borsa yatırdığınızı alır ve coinleri gönderir; birkaç dakika boyunca fonlar MoneroP2P'de değil, borsadadır.
- **P2P Fiat (fiat.monerop2p.app).** Yerel parayla XMR alıp satmak için kişiden kişiye pazar. Her sipariş, MoneroP2P'nin işlettiği bir hakemle 3'te 2 Monero multisig emanet kullanır. Para ödemesi platform dışında yapılır. Sipariş başına üst sınır yoktur: her ilan kendi minimum ve maksimumunu belirler. MoneroP2P'nin bu pazardaki resmi ilanı anında takası kullanır.

## Test durumu

Atomic swap'lar Arbitrum One (USDT) ve Monero'da gerçek parayla çalışır; sözleşme swap başına en fazla 100 USDT uygular. Test ağlarında (testnet) bir alıştırma modu da vardır; test tokenlerinin değeri yoktur. Sözleşme otomatik araçlarla (Halmos, Aderyn, Slither) doğrulandı ancak dış denetimden geçmedi.

<a id="guarantee"></a>

## MoneroP2P Garantisi

**Neyi kapsar.** monerop2p.app takas sayfasında ve P2P Fiat'taki resmi MoneroP2P ilanında oluşturulan anında takaslar.

**Ne zaman geçerlidir.** Yatırmayı takasın belirttiği şekilde gönderdiyseniz, satın aldığınızı almadıysanız ve borsa iade etmediyse, MoneroP2P gönderdiğinizi geri öder. Üst sınır yoktur. Gönderdiğiniz coinle ya da sizinle anlaştığımız başka bir coindeki karşılığıyla, size ait bir adrese öderiz.

**Nasıl talep edilir.**

1. Takasın oluşturulmasından sonraki **30 gün** içinde [Telegram desteği](https://t.me/MoneroP2PFiatBot?start=support) üzerinden (/support komutu) bize yazın.
2. **Takas ID'sini** ve varsa yatırma işleminizin hash'ini ekleyin.
3. Önce konuyu borsa ve Trocador ile çözmeye çalışırız. Borsa ne gönderir ne iade ederse, biz öderiz.

**Neyi kapsamaz.**

- Sizin yanlış yazdığınız alıcı veya iade adresi.
- Başka bir coin veya ağda, süre dolduktan sonra ya da farklı tutarda gönderilen yatırmalar, borsa bu nedenle iade edemiyorsa.
- Borsanın kendi incelemesi (ör. uyum kontrolü) açıkken tutulan fonlar. Bitmesini bekleriz; sonunda ne gönderir ne iade ederse garanti geçerlidir.
- Yasa dışı kaynaklı fonlar, yaptırım altındaki kişi veya adresler ya da kötüye kullanım girişimleri.
- Atomic swap'lar ve kullanıcılar arası P2P siparişleri; bunları bu garanti değil, sözleşmeleri veya emanet ve itiraz süreci korur.

## Anında takas verileri

Trocador'da listelenen borsalar, takas oluşturulurken IP adresinizi, dilinizi ve tarayıcı bilgilerinizi takas ID'sine bağlı olarak saklamamızı ister. Ayrıntılar [gizlilik politikasında](/tr/privacy/).

## Sorumluluklarınız

- Kurtarma dosyanızı ve şifresini saklamak.
- Girdiğiniz adresleri kontrol etmek.
- Sözleşmenin, takasın veya siparişin süreleri içinde işlem yapmak.
- Vergi ve döviz kuralları dahil ülkenizin yasalarına uymak.
- Hizmeti yasa dışı faaliyetler için kullanmamak.

## Ücretler

- **Atomic swap'lar:** sözleşme tamamlanan her swap'tan yüzdelik ücret alır; kodda üst sınır %1'dir.
- **Anında takas:** fiyat, borsanın ücretini ve MoneroP2P için %1 marjı zaten içerir. Gördüğünüz tutar alacağınız tutardır (değişken kurda yaklaşık).
- Ağlar da kendi ücretlerini alır.

## Başka garanti yoktur

Yukarıdaki MoneroP2P Garantisi dışında yazılım "olduğu gibi", hiçbir garanti olmadan sunulur. Hata içerebilir. Fiyatları maker'lar, ilan verenler veya borsalar belirler ve değişebilir.

## Sorumluluğun sınırlandırılması

MoneroP2P Garantisi dışında ve yasanın izin verdiği ölçüde; yazılımın kullanımından, kullanıcı hatalarından, kaçırılan sürelerden, USDT ihraççısının fonları dondurmasından, ağ veya düğüm arızalarından ya da maker'ların, ilan verenlerin veya diğer üçüncü tarafların eylemlerinden doğan kayıplardan sorumlu değiliz.

## Bölgesel kısıtlamalar

Yasal nedenlerle bazı ülkelerden erişimi engelleyebiliriz.

## Değişiklikler

Bu koşulları güncelleyebiliriz. "Son güncelleme" tarihi geçerli sürümü gösterir. Bir değişiklik, daha önce oluşturulmuş bir takasın garantisini asla azaltmaz.

## İletişim

[Telegram desteği](https://t.me/MoneroP2PFiatBot?start=support) veya [iletişim sayfası](/tr/contact/).
