---
key: monero-traceable
lang: tr
slug: is-monero-traceable-xmr-vs-bitcoin-vs-zcash
title: "Monero izlenebilir mi? 2026'da XMR, Bitcoin ve Zcash gizliliği"
description: "Monero neyi gizler, neyi gizlemez ve Bitcoin ile Zcash'e göre nasıl. Ayrıca FCMP++ neyi değiştiriyor ve 2026'da XMR'yi nasıl daha gizli kullanırsınız."
published: 2026-11-06
keywords:
  - Monero izlenebilir mi
  - Monero anonim mi
  - Monero ve Bitcoin gizliliği
  - Monero mu Zcash mı
  - en gizli kripto para
  - Monero FCMP++
  - Monero gizliliği nasıl çalışır
  - Monero halka imzaları
howto:
  name: "Monero'yu nasıl daha gizli kullanırsınız"
  totalTime: PT20M
  steps:
    - name: "Saklamasız bir cüzdan kullanın"
      text: "XMR'nizi seed'i yalnızca sizde olan bir cüzdanda tutun; MoneroP2P Wallet, Feather veya Cake Wallet gibi. Bir borsa kim olduğunuzu ve ne çektiğinizi bilir."
    - name: "Her ödemeyi yeni bir alt adreste alın"
      text: "Her ödeme veya her kişi için farklı bir alt adres oluşturun; böylece kimse gelen ödemelerinizi ilişkilendiremez."
    - name: "Güvendiğiniz bir düğüme bağlanın"
      text: "Kendi düğümünüzü veya güvendiğiniz birini kullanın. Düğüm, bir işlem gönderdiğinizde IP adresinizi görür."
    - name: "KYC'siz satın alın"
      text: "XMR'yi kişiden kişiye veya atomic swap ile, adınızı çekimlerinize bağlayan bir borsaya kimliğinizi vermeden alın."
    - name: "Her şeyi bir anda taşımayın"
      text: "Az önce aldığınız tam tutarı aldıktan hemen sonra taşımaktan kaçının. Zaman ve tutar kalıpları tahmin için en çok kullanılan ipuçlarıdır."
faq:
  - q: "Monero izlenebilir mi?"
    a: "Bitcoin gibi değil. Monero'nun blok zinciri göndericiyi, alıcıyı veya tutarı göstermez, çünkü gizli adresler, halka imzaları ve RingCT kullanır. Bilgi sızdırabilen, zincir dışında olanlardır: KYC'li bir borsa, IP'nizi kaydeden bir düğüm veya zaman ve tutar kalıpları."
  - q: "Monero %100 anonim mi?"
    a: "Hiçbir teknoloji %100 anonim değildir. Monero kimin gönderdiğini, kimin aldığını ve ne kadar olduğunu varsayılan olarak gizler, ancak halka imzaları göndericiyi 16 aday arasında gizler ve istatistiksel analiz bazı durumlarda gerçek olanı tahmin edebilir. FCMP++ yükseltmesi bu zayıflığı gidermeyi amaçlıyor."
  - q: "FCMP++ nedir?"
    a: "Tam Zincir Üyelik Kanıtları (Full-Chain Membership Proofs). 16 üyeli halka imzalarının yerini alır: çıktınızı 16 arasında gizlemek yerine blok zincirindeki tüm çıktılar arasında gizler. Kasım 2026 itibarıyla ana ağda aktif değil; resmi olmayan bir geliştirici taslağı Mart 2027 civarını işaret ediyor."
  - q: "Hangisi daha gizli, Monero mu Zcash mı?"
    a: "Zcash, korumalı adresleri kullandığınızda çok güçlü bir kriptografiye (zk-SNARK'lar) sahiptir, ancak gizlilik isteğe bağlıdır ve Bitcoin benzeri şeffaf adresler de vardır. Monero'da her işlem gizlidir, bu yüzden onu kullanmak sizi öne çıkarmaz. Bu nedenle pratikte Monero genellikle daha gizli kabul edilir."
  - q: "Bitcoin anonim mi?"
    a: "Hayır. Bitcoin takma adlıdır: her işlem, adres ve tutar sonsuza dek herkese açıktır. Zincir analizi şirketleri KYC'li borsaları ve kullanım kalıplarını kullanarak adresleri kişilere bağlar."
  - q: "Monero kullanmak yasal mı?"
    a: "Çoğu ülkede Monero'ya sahip olmak ve kullanmak yasaldır. Kısıtlanan, düzenlenmiş borsaların onu sunmasıdır; Avrupa Birliği'nde bu yasak Temmuz 2027'den itibaren geçerlidir. Ülkenizin yasalarını kontrol edin."
---

**Kısaca:** **Monero'nun (XMR) blok zinciri hiçbir işlemin göndericisini, alıcısını veya tutarını göstermez**; bu yüzden her şeyin herkese açık olduğu **Bitcoin gibi izlenemez**. Monero bunu **gizli adresler, 16 üyeli halka imzaları ve RingCT** ile yapar ve gizliliğin isteğe bağlı olduğu **Zcash**'in aksine bunları varsayılan olarak her işleme uygular. Zayıf noktaları zincir dışındadır: **KYC'li borsalar, IP'niz ve kullanım kalıpları**. Bir sonraki yükseltme **FCMP++** henüz aktif değil (taslak hedef **Mart 2027**) ve tam olarak en zayıf kısmı güçlendirecek.

[KYC'siz Monero alın →](/tr/buy-monero/)

## Monero, Bitcoin ve Zcash: karşılaştırma tablosu

| | Monero (XMR) | Bitcoin (BTC) | Zcash (ZEC) |
|---|---|---|---|
| Varsayılan olarak gizli | Evet, her işlem | Hayır | Hayır, isteğe bağlı |
| Gönderici | Gizli (16 üyeli halka imzası) | Herkese açık | Yalnızca korumalı adreslerle gizli |
| Alıcı | Gizli (gizli adresler) | Herkese açık | Yalnızca korumalı adreslerle gizli |
| Tutar | Gizli (RingCT) | Herkese açık | Yalnızca korumalı adreslerle gizli |
| Gönderirken IP kaynağı | Dandelion++ ile korunur | Düğümlere görünür | Düğümlere görünür |
| Blok gezgininde | Yalnızca şifreli veri | Tam geçmiş | Adres türüne bağlı |
| Kendi cüzdanınızı denetleme | Görüntüleme anahtarı | Her zaman herkese açık | Görüntüleme anahtarı |
| Madencilik | RandomX (CPU) | SHA-256 (ASIC) | Equihash (ASIC) |
| Blok süresi | ~2 dakika | ~10 dakika | ~75 saniye |

Temel fark **varsayılan olarak**'tır. Bir coin herkese açık ve gizli işlemler arasında seçim yapmanıza izin veriyorsa, gizli olanı seçenler öne çıkar. Monero'da her işlem aynı görünür, böylece sizinki diğerlerinin arasında kaybolur.

## Monero her veriyi nasıl gizler

### Kim alıyor: gizli adresler
Biri size her ödeme yaptığında göndericinin cüzdanı sizinkinden türetilmiş **tek kullanımlık bir adres** oluşturur. Herkese açık adresiniz blok zincirinde asla görünmez, bu yüzden kimse kaç ödeme aldığınızı göremez. Üstüne **alt adresler** kullanabilirsiniz: her kişi veya ödeme için farklı biri.

### Kim gönderiyor: halka imzaları
XMR harcadığınızda işleminiz onu blok zincirinden alınan **başkalarına ait 15 çıktıyla** birlikte imzalar (Ağustos 2022 yükseltmesinden beri toplam 16). Bir gözlemci 16'dan birinin gerçek olduğunu bilir, ama hangisi olduğunu bilmez. Bir **anahtar görüntüsü**, hangisi olduğunu açığa çıkarmadan aynı çıktının iki kez harcanmasını önler.

### Ne kadar: RingCT
Ocak 2017'den beri tutarlar **Halka Gizli İşlemleri (Ring Confidential Transactions)** ile şifrelenir. Ağ, tutarları görmeden yoktan coin yaratılmadığını kontrol eder.

### Nereden: Dandelion++
2020'den beri işlemler tüm ağa yayınlanmadan önce birkaç rastgele düğümden geçer. Bu, ilk hangi IP'nin gönderdiğini anlamayı zorlaştırır.

## Peki Monero izlenebilir mi?

Blok zincirinde Bitcoin gibi değil. Ama bilinmesi gereken sınırlar var:

- **Halka imzaları olasılıksaldır.** Göndericiyi herkes arasında değil, 16 arasında gizler. İstatistiksel analiz (çıktı yaşı, zincirleme harcamalar veya birkaç tuzağı kontrol eden bir aktör) bazı durumlarda gerçek olanı **tahmin edebilir**. Kanıt değildir, ama anonimliği azaltır.
- **Düğüm IP'nizi görür.** Başkasının düğümünü kullanırsanız o düğüm hangi IP'den gönderdiğinizi bilir. 2024'te bir zincir analizi şirketinden, IP'leri kaydeden **kötü niyetli düğümler** kullanarak Monero işlemlerini ilişkilendirdiğini iddia eden bir video sızdı.
- **KYC sizi zincir dışında ele verir.** XMR'yi kimliğinize sahip bir borsadan alırsanız, borsa belli bir zamanda belli bir tutar çektiğinizi bilir. Bununla nereye gittiğini tahmin edebilir.
- **Kalıplar konuşur.** Az önce aldığınız tam tutarı, hep aynı saatte taşımak tahmini kolaylaştırır.

Bu sınırların hiçbiri Monero'nun kriptografisini kırmaz; hepsi onun etrafında bıraktığınız bilgileri kullanır. Bu yüzden onu nasıl kullandığınız, coinin kendisi kadar önemlidir.

## FCMP++: sırada ne var

**FCMP++ (Full-Chain Membership Proofs)** halka imzalarının yerini alır. Çıktınızı 16 arasında gizlemek yerine **Monero'nun tüm geçmişindeki çıktılar arasında**, yüz milyondan fazlası arasında gizler. Bu, halkalara yönelik istatistiksel saldırıların neredeyse tamamını ortadan kaldırır. Yeni bir adres şeması olan **Carrot** ile birlikte gelir.

**Kasım 2026 itibarıyla durum:**
- Ekim 2026'da ana ağda değil, **test ağlarında** (testnet ve stressnet) test ediliyor.
- Geliştiricilerin kendilerinin **bağlayıcı olmayan** olarak nitelendirdiği bir taslak, ana ağ aktivasyonunu **Mart 2027** civarına hedefliyor.
- **Resmi bir tarih yok.** Herhangi bir tarihe güvenmeden önce [getmonero.org](https://www.getmonero.org/)'u kontrol edin.

Geldiğinde XMR'nizle özel bir şey yapmanız gerekmez: sadece cüzdanınızı uyumlu bir sürüme güncelleyin.

## Monero'yu nasıl daha gizli kullanırsınız

1. **Saklamasız cüzdan.** Seed'i yalnızca sizde olan bir cüzdan kullanın; [MoneroP2P Wallet](/tr/wallet/), Feather veya Cake Wallet gibi. Rehber: [Monero cüzdanı nasıl oluşturulur](/tr/guides/how-to-create-a-monero-wallet/).
2. **Her ödeme için yeni bir alt adres.** MoneroP2P Wallet «Al»ı her açtığınızda zaten farklı biri oluşturur.
3. **Güvendiğiniz bir düğüm.** Mümkünse kendi düğümünüzü kullanın; MoneroP2P Wallet'ta Ayarlar'dan değiştirirsiniz.
4. **KYC'siz satın alın.** Yerel paranızla [P2P Fiat](https://fiat.monerop2p.app/tr/)'ı veya bir [USDT'den XMR'ye atomic swap](/tr/guides/how-to-swap-usdt-for-monero-without-intermediaries/)'ı kullanın. Daha fazla seçenek [KYC'siz Monero nasıl alınır](/tr/guides/how-to-buy-monero-without-kyc/) rehberinde.
5. **Bekleyin ve tutarları kopyalamayın.** Aldığınızı tekrar taşımadan önce biraz zaman geçsin ve tam rakamı aynen iletmeyin.

## Diğer "gizlilik coinleri" Monero ile karşılaştırıldığında

- **Litecoin (MWEB):** ayrı bir uzantı bloğunda isteğe bağlı gizlilik; kullanımın çoğu hâlâ herkese açık.
- **Dash:** karıştırma özelliği (CoinJoin) isteğe bağlıdır ve tutarlar görünür kalır.
- **CoinJoin'li Bitcoin:** karıştırma yardımcı olur, ancak karıştırılmış çıktılar tanınabilir ve bazı borsalar onları engeller.

Hepsinde gizlilik açmanız gereken bir ekstradır. Monero'da kuraldır.

## SSS

### Monero izlenebilir mi?
Bitcoin gibi değil: blok zinciri gönderici, alıcı veya tutar göstermez. Sizi ele verebilen zincir dışındadır: KYC, IP'niz ve kalıplarınız.

### Monero %100 anonim mi?
Hiçbir şey değildir. Halka imzaları göndericiyi 16 arasında gizler ve istatistiksel analiz bazı durumlarda gerçek olanı tahmin edebilir. FCMP++ bunu düzeltmeyi amaçlıyor.

### FCMP++ nedir?
Çıktınızı 16 arasında değil, blok zincirindeki tüm çıktılar arasında gizleyen yükseltme. Kasım 2026 itibarıyla aktif değil; taslak Mart 2027'yi hedefliyor.

### Hangisi daha gizli, Monero mu Zcash mı?
Pratikte Monero, çünkü gizliliği zorunludur. Zcash korumalı adreslerle çok güçlüdür ama herkese açık işlemlere de izin verir.

### Bitcoin anonim mi?
Hayır. Takma adlıdır ve tüm geçmişi herkese açıktır.

### Monero kullanmak yasal mı?
Çoğu ülkede evet. Kısıtlanan, düzenlenmiş borsaların onu sunmasıdır: [Monero neden listeden çıkarıldı](/tr/news/monero-delisted-where-to-buy-xmr-in-2026/) yazısını okuyun.

Temeller için [Monero nedir ve Bitcoin'den farkı ne](/tr/guides/what-is-monero/) rehberini okuyun. Kripto kullanmak risk taşır: [risk bildirimini](/tr/risk-notice/) okuyun.

[KYC'siz Monero alın →](/tr/buy-monero/)
