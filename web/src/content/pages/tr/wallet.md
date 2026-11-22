---
key: wallet
lang: tr
title: "MoneroP2P Wallet: tarayıcınız için saklamasız Monero (XMR) cüzdanı"
description: "Chrome, Brave, Edge ve Firefox için ücretsiz eklenti. Monero anahtarlarınız cihazınızdan çıkmaz; cüzdandan çıkmadan USDT veya yerel parayla XMR alın."
updated: 2026-11-05
keywords:
  - monero cüzdanı
  - xmr cüzdanı
  - monero chrome eklentisi
  - monero tarayıcı cüzdanı
  - monero firefox cüzdanı
  - saklamasız monero cüzdanı
faq:
  - q: "MoneroP2P Wallet anahtarlarımı bir sunucuda saklar mı?"
    a: "Hayır. Seed ve anahtarlar yalnızca tarayıcınızda, şifrelenmiş olarak oluşturulur ve saklanır. Hesap, kayıt ve analitik yoktur. MoneroP2P düğümü yalnızca blok zinciri sorgularını ve önceden imzalanmış işlemleri alır."
  - q: "Cihazımı kaybedersem veya eklentiyi kaldırırsam ne olur?"
    a: "Cüzdanı 25 kelimelik seed'inizle MoneroP2P Wallet'ta veya Cake Wallet, Feather ya da resmi cüzdan gibi uyumlu herhangi bir Monero cüzdanında geri yükleyin."
  - q: "Diğer Monero cüzdanlarıyla uyumlu mu?"
    a: "Evet. Monero'nun standart 25 kelimelik seed'ini kullanır; bu yüzden onu başka cüzdanlara aktarabilirsiniz, tersi de mümkündür."
  - q: "Kendi düğümümü kullanabilir miyim?"
    a: "Evet. Ayarlar'da düğümünüzün URL'sini girebilirsiniz (https veya yerel düğüm için http://127.0.0.1)."
  - q: "Ne kadar tutar?"
    a: "Eklenti ücretsiz ve açık kaynaklıdır (AGPL-3.0). Her XMR transferi Monero ağ ücretini ve onaylamadan önce ayrı gösterilen %0,25'lik MoneroP2P ücretini öder. Almak ve kendi adreslerinize göndermek MoneroP2P ücreti ödemez."
---

**MoneroP2P Wallet**, tarayıcı eklentisi olarak çalışan bir Monero (XMR) cüzdanıdır. Anahtarlarınız cihazınızda oluşturulur ve şifrenizle şifrelenmiş olarak orada kalır. Aynı cüzdandan MoneroP2P'nin hizmetlerinde USDT veya yerel paranızla XMR alabilirsiniz.

## Neler yapabilirsiniz

- Monero'nun standart 25 kelimelik seed'iyle cüzdan **oluşturun veya geri yükleyin**.
- Her ödeme için yeni bir alt adres ve QR koduyla **alın**; böylece kimse ödemelerinizi birbirine bağlayamaz.
- Onaylamadan önce gösterilen kesin ücret ve varış noktasının net özetiyle **gönderin**.
- **Keşfedin:** tek tıkla [USDT'den XMR'ye takas](/tr/app/) sayfasını (adresiniz zaten dolu) ve banka havalesi, nakit veya diğer yerel yöntemlerle almak için [P2P Fiat](https://fiat.monerop2p.app/tr/app/) sayfasını açın.
- **Arbitrum'da USDT ve ETH:** aynı seed'den bir Arbitrum One hesabı türetilir. monerop2p.app ve P2P Fiat'ta cüzdan kendiliğinden bağlanır (MetaMask gerekmez) ve Monero adresinizi doldurur; her imza veya transfer, eklenti penceresinde onayınızı ister.

## Sizi nasıl korur

| Koruma | Ne yapar |
|---|---|
| Saklamasız | Seed cihazınızdan asla çıkmaz; XMR'nizi başka kimse hareket ettiremez. |
| Güçlü şifreleme | Şifreniz Argon2id (64 MiB) ile bir anahtara dönüşür ve cüzdan XChaCha20-Poly1305 ile şifrelenir. |
| Otomatik kilit | 15 dakika işlem yapılmazsa (ayarlanabilir) ve tarayıcıyı kapattığınızda kendini kilitler. |
| Uzaktan kod yok | Tüm kod eklentinin içinde gelir ve sıkı bir güvenlik politikası (CSP) uygulanır. |
| Zehirlenmeye karşı | Daha önce kullandığınız bir adrese benzeyen ama aynı olmayan bir adres yapıştırırsanız uyarır. |
| Doğrulanabilir | Paket tekrarlanabilir şekilde derlenir: herkes kaynak koduyla eşleştiğini kontrol edebilir. |

## Başlamadan önce

1. Seed'i **kâğıda** yazın ve güvenli bir yerde saklayın: paranızı kurtarmanın tek yolu budur.
2. Eklenti için uzun ve benzersiz bir şifre kullanın.
3. Önce küçük bir tutarla deneyin.

Henüz XMR'niz yok mu? [Monero almanın tüm yollarına](/tr/buy-monero/) bakın.
