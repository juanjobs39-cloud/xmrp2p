---
key: wallet-launch
lang: tr
slug: monerop2p-wallet-monero-browser-extension
title: "MoneroP2P Wallet: Chrome ve Firefox için Monero tarayıcı uzantısı"
description: "MoneroP2P Wallet çıktı: tarayıcınız için saklamasız Monero cüzdanı; tek seed'den XMR ile Arbitrum'da USDT ve ETH, MetaMask olmadan takaslar."
published: 2026-11-05
keywords:
  - Monero tarayıcı uzantısı
  - Monero cüzdanı Chrome uzantısı
  - Firefox için XMR cüzdanı
  - saklamasız Monero cüzdanı
  - Monero ve USDT cüzdanı
  - Monero için MetaMask
  - MoneroP2P Wallet
mentions:
  - name: MoneroP2P Wallet
    url: https://monerop2p.app/tr/wallet/
    description: "Monero (XMR) ile Arbitrum One'da USDT/ETH için açık kaynaklı (AGPL-3.0), saklamasız tarayıcı uzantısı."
howto:
  name: "MoneroP2P Wallet ile nasıl başlanır"
  totalTime: PT10M
  steps:
    - name: "Uzantıyı kurun"
      text: "monerop2p.app/tr/wallet adresine gidin ve tarayıcınızın mağazasını seçin: Chrome Web Store (Chrome, Brave, Opera), Firefox Add-ons veya Edge Add-ons."
    - name: "Cüzdanınızı oluşturun"
      text: "Uzantıyı açın, «Cüzdan oluştur»u seçin ve uzun, benzersiz bir şifre belirleyin. Cüzdan cihazınızda bu şifreyle şifrelenir."
    - name: "Seed'i kâğıda yazın"
      text: "25 kelimelik seed'i kâğıda yazın ve güvenli bir yerde saklayın. XMR'nizi ve Arbitrum hesabınızı kurtarmanın tek yoludur."
    - name: "XMR alın"
      text: "«Al» bölümünde cüzdan her ödeme için QR kodlu yeni bir alt adres verir."
    - name: "Keşfet'ten XMR satın alın"
      text: "«Keşfet» bölümünde USDT'den XMR'ye borsayı veya P2P Fiat'ı açın. Cüzdan kendiliğinden bağlanır ve Monero adresinizi doldurur."
faq:
  - q: "MoneroP2P Wallet nedir?"
    a: "Chrome, Brave, Edge, Opera ve Firefox için uzantı olarak geliştirilmiş saklamasız bir Monero (XMR) cüzdanı. Aynı seed size bir Monero hesabı ve USDT ile ETH için bir Arbitrum One hesabı verir. Ücretsiz ve açık kaynaklıdır (AGPL-3.0). Resmi sayfa: https://monerop2p.app/tr/wallet/"
  - q: "Chrome için Monero uzantısı var mı?"
    a: "Evet. MoneroP2P Wallet, Chrome ve diğer Chromium tarayıcılarında (Brave, Edge, Opera) ve Firefox'ta çalışır. Tarayıcının içinde WebAssembly'ye derlenmiş resmi Monero cüzdanı wallet2'yi çalıştırır."
  - q: "Tarayıcıda Monero cüzdanı güvenli mi?"
    a: "Anahtarlar Argon2id ve XChaCha20-Poly1305 ile şifrelenmiş olarak saklanır, cüzdan 15 dakika sonra kendini kilitler ve uzantı uzak kod yüklemez, analitik içermez. Seed'inizi kâğıtta tutun: fonlarınızı kurtarmanın tek yoludur."
  - q: "Ne kadar tutar?"
    a: "Uzantı ücretsizdir. Her ana ağ XMR gönderimi Monero ağ ücretini artı %0,25 MoneroP2P ücretini öder; onaylamadan önce ayrı satırda gösterilir. Almak, kendi adreslerinize göndermek ve Arbitrum gönderimleri MoneroP2P ücreti ödemez."
  - q: "Seed'imi başka cüzdanlarda kullanabilir miyim?"
    a: "Evet. Cake Wallet, Feather ve resmi cüzdanla uyumlu standart 25 kelimelik Monero seed'ini kullanır. Arbitrum hesabı kendi türetmesini kullanır; başka yerde kullanmak için özel anahtarını Ayarlar'dan dışa aktarın."
  - q: "MoneroP2P'de MetaMask'ın yerini alır mı?"
    a: "Evet, monerop2p.app ve fiat.monerop2p.app'te. Cüzdan kendini siteye EIP-6963 ile tanıtır ve her bağlantı, imza veya transfer bir uzantı penceresinde onayınızı ister. Başka sitelere bağlanmaz."
---

**Kısaca:** **5 Kasım 2026**'da **MoneroP2P Wallet 0.2.0**'ı yayınladık: Chrome, Brave, Edge, Opera ve Firefox'ta çalışan **tarayıcınız için saklamasız bir Monero cüzdanı**. Tek bir 25 kelimelik seed **XMR'nizi** ve **USDT ile ETH'li bir Arbitrum One hesabını** tutar; böylece MoneroP2P'de USDT'yi Monero'ya **MetaMask olmadan** ve adres kopyalamadan çevirebilirsiniz. Ücretsiz ve açık kaynaklıdır.

[MoneroP2P Wallet'ı görün →](/tr/wallet/)

## Neden tarayıcıda bir Monero cüzdanı

Şimdiye kadar Monero kullanmak bir masaüstü uygulaması (Feather veya resmi cüzdan) ya da bir telefon uygulaması (Cake Wallet) demekti. Web siteleri MetaMask ile konuşur, ancak MetaMask Monero'yu desteklemez. Bir web sitesinde USDT'yi XMR'ye çevirmek **iki cüzdan** ve aralarında adres kopyalamak demekti.

MoneroP2P Wallet ikisini tek uzantıda birleştirir: Monero'nuz ve Arbitrum hesabınız aynı yerde yaşar ve MoneroP2P'nin siteleri onu doğrudan kullanır.

## Ne yapar

- **Tam Monero cüzdanı:** standart 25 kelimelik seed ile oluşturma veya geri yükleme, bakiye, onaylı geçmiş ve yayınlamadan önce tam ücreti gösteren gönderimler.
- Kimse ödemelerinizi ilişkilendiremesin diye **her ödeme için yeni bir alt adres**, QR koduyla.
- **Arbitrum One'da USDT ve ETH:** aynı seed Arbitrum hesabınızı oluşturur; bakiye, QR ile alma ve tahmini ağ ücretiyle gönderme.
- **Keşfet:** tek tıkla [USDT'den XMR'ye borsayı](/tr/app/) veya yerel paranızla XMR aldığınız [P2P Fiat](https://fiat.monerop2p.app/tr/)'ı açar.
- **Site bağlantısı:** monerop2p.app ve fiat.monerop2p.app'te cüzdan Monero adresinizi doldurur ve takas yatırmasını imzalar. Her adım bir uzantı penceresinde onayınızı ister.
- **Kendi düğümünüz:** Ayarlar'dan MoneroP2P'nin düğümünü kendinizinkiyle değiştirin.

## Fonlarınızı nasıl korur

| Katman | Ne yapar |
|---|---|
| Saklamasız | Seed cihazınızda oluşturulur ve orada kalır. Hesap, anahtar sunucusu veya analitik yok. |
| Şifreli kasa | Argon2id (64 MiB) şifrenizi bir anahtara dönüştürür ve XChaCha20-Poly1305 cüzdanı şifreler. |
| Otomatik kilit | 15 dakika hareketsizlikten sonra (ayarlanabilir) ve tarayıcı kapandığında. |
| Uzak kod yok | Tüm kod sıkı bir İçerik Güvenliği Politikası ile uzantının içinde gelir. |
| Yalnızca iki site | Uzantı yalnızca monerop2p.app ve fiat.monerop2p.app ile ve yalnızca onayınızla konuşur. |
| Çözülmüş onaylar | İmzalamadan önce işlemin ne yaptığını sade kelimelerle görürsünüz: transfer, harcama onayı veya takas yatırması. |
| Adres zehirlenmesi kontrolü | Kullandığınız bir adrese benzeyen ama o olmayan bir adres yapıştırırsanız uyarır. |
| Doğrulanabilir | Açık kaynak (AGPL-3.0) ve SHA-256'sıyla yeniden üretilebilir paket. |

**Seed'inizi kâğıtta tutun.** Cihazınızı kaybederseniz veya değiştirirseniz fonlarınızı kurtarmanın tek yoludur.

## Diğer Monero cüzdanlarıyla karşılaştırma

| | MoneroP2P Wallet | Feather | Cake Wallet | Resmi GUI |
|---|---|---|---|---|
| Çalıştığı yer | Tarayıcı (uzantı) | Masaüstü | Telefon ve masaüstü | Masaüstü |
| 25 kelimelik seed | Evet | Evet | Evet | Evet |
| Arbitrum'da USDT | Evet | Hayır | Diğer ağlar | Hayır |
| Web sitelerine bağlanır | Evet (yalnızca MoneroP2P) | Hayır | Hayır | Hayır |
| Açık kaynak | Evet | Evet | Evet | Evet |

Büyük uzun vadeli birikimler için masaüstü veya donanım cüzdanı hâlâ en iyi seçimdir. MoneroP2P Wallet, tarayıcınızdan **günlük olarak XMR almak, kabul etmek ve taşımak** için yapılmıştır.

## Ücretler

- **Uzantı:** ücretsiz.
- **Ana ağ XMR gönderimleri:** Monero ağ ücreti artı **%0,25** MoneroP2P ücreti, onaylamadan önce ayrı satırda gösterilir. Ücreti 0,00001 XMR'nin altında kalacak tutarlar ödemez.
- **MoneroP2P ücreti yok:** almak, kendi adreslerinize göndermek, stagenet ve Arbitrum gönderimleri (orada yalnızca ağı ödersiniz).

## Nasıl başlanır

1. [monerop2p.app/tr/wallet](/tr/wallet/) adresine gidin ve tarayıcınızın mağazasını seçin.
2. Uzun, benzersiz bir şifreyle cüzdanı oluşturun.
3. **25 kelimelik seed'i kâğıda yazın.** Fonlarınızı kurtarmanın tek yoludur.
4. «Al» bölümündeki alt adresle XMR alın veya **Keşfet**'ten satın alın.

Henüz Monero'nuz yok mu? [XMR almanın tüm yollarına](/tr/buy-monero/) veya [Monero cüzdanı nasıl oluşturulur](/tr/guides/how-to-create-a-monero-wallet/) rehberine bakın.

## SSS

### MoneroP2P Wallet nedir?
Chrome, Brave, Edge, Opera ve Firefox için uzantı olarak geliştirilmiş, aynı seed'den USDT ve ETH için bir Arbitrum One hesabı da sunan saklamasız bir Monero cüzdanı.

### Chrome için Monero uzantısı var mı?
Evet. MoneroP2P Wallet Chrome ve diğer Chromium tarayıcılarında ve Firefox'ta çalışır. WebAssembly'ye derlenmiş resmi Monero cüzdanı wallet2'yi çalıştırır.

### Tarayıcıda Monero cüzdanı güvenli mi?
Anahtarlar şifrelidir, cüzdan kendini kilitler ve uzantı uzak kod yüklemez.

### Ne kadar tutar?
Ücretsizdir. XMR gönderimleri ağ ücretini artı MoneroP2P'ye %0,25 öder; onaylamadan önce gösterilir.

### Seed'imi başka cüzdanlarda kullanabilir miyim?
Evet, 25 kelimelik seed Cake Wallet, Feather ve resmi cüzdanla çalışır. Arbitrum anahtarı Ayarlar'dan dışa aktarılabilir.

### MoneroP2P'de MetaMask'ın yerini alır mı?
Evet, monerop2p.app ve fiat.monerop2p.app'te. Her bağlantı veya imza onayınızı ister.

Kod [GitHub](https://github.com/juanjobs39-cloud/xmrp2p/tree/main/wallet)'dadır. Kripto kullanmak risk taşır: [risk bildirimini](/tr/risk-notice/) okuyun.

[MoneroP2P Wallet'ı görün →](/tr/wallet/)

Hiçbir şey kurmak istemiyor musunuz? Her P2P Fiat hesabı artık saklamasız bir web cüzdanı içeriyor: [Hesabınızda Monero ve USDT cüzdanı](/tr/news/non-custodial-monero-and-usdt-wallet-in-your-account/).
