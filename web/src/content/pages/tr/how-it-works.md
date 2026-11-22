---
key: how
lang: tr
title: MoneroP2P'de USDT'den Monero'ya takas nasıl çalışır
description: "Atomic swap, USDT'nizi aracısız XMR'ye çevirir: bir sözleşme USDT'yi tutar ve ancak siz XMR'yi alabildiğinizde bırakır. Basit ve teknik açıklama."
updated: 2026-10-24
---

**Kısa cevap:** USDT'niz, satıcıya ancak bir sırrı açığa çıkarırsa ödeme yapabilen bir akıllı sözleşmede durur. O sır, satıcının XMR'yi bıraktığı Monero adresini açmak için sizde eksik olan yarının ta kendisidir. Takasın "atomik" olmasının nedeni budur: ya iki taraf da tamamlanır ya da hiçbiri. Bir sorun olursa sözleşme USDT'nizi iade eder.

## Yeni başlayanlar için

İki kilitli bir kasa düşünün:

1. **Siz ve satıcı ("maker") birlikte bir Monero adresi oluşturursunuz** ve her biriniz anahtarının yalnızca yarısını tutar. İki yarı olmadan oradakini kimse hareket ettiremez.
2. **USDT'yi bir sözleşmeye yatırırsınız.** Sözleşme makerın anahtar yarısını nasıl kontrol edeceğini bilir, ama onu bilmez.
3. **Maker XMR'yi** ortak adrese yatırır. Uygulama doğru tutarın geldiğini kontrol eder.
4. Sözleşmede her şeyin yolunda olduğunu **onaylarsınız**.
5. **Maker USDT'yi talep eder** ve bunun için anahtar yarısını sözleşmeye vermek zorundadır; sözleşme onu zincirde yayınlar.
6. **Uygulama o anahtar yarısını alır**, sizinkiyle birleştirir ve XMR'yi adresinize gönderir.

Maker XMR'yi hiç yatırmazsa onaylamazsınız ve USDT'nizi iadeyle geri alırsınız.

## Neye ihtiyacınız var

| İhtiyaç | Ne için |
|---|---|
| USDT'li bir tarayıcı cüzdanı (MetaMask veya uyumlu) | Sözleşmeye yatırmak |
| Ağın coininden biraz (ör. Arbitrum'da ETH) | Gas ödemek |
| Bir Monero adresi | XMR'yi almak ([cüzdan nasıl oluşturulur](/tr/guides/how-to-create-a-monero-wallet/)) |
| Şifreli bir kurtarma dosyası | Sekmeyi kapatırsanız devam etmek |

## İki süre (t0 ve t1)

| An | Siz ne yapabilirsiniz | Maker ne yapabilir |
|---|---|---|
| **t0**'dan önce, henüz onaylamadınız | Onaylamak veya iade almak | Hiçbir şey |
| Onayladıktan sonra veya **t0** ile **t1** arasında | Beklemek | Talep etmek (sırrını açığa çıkararak) |
| **t1**'den itibaren | İade almak | Hiçbir şey |

**Önemli:** t0'dan önce ne onaylar ne de iade alırsanız, sözleşme XMR'yi hiç yatırmamış olsa bile makerın talep etmesine izin verir. Bu yüzden uygulama, t0 yaklaşırken XMR doğrulanmadıysa otomatik olarak iade almanızı ister ve bu yüzden kurtarma dosyasını saklamanız gerekir.

## Teknik açıklama

- **Anahtar yarıları.** Her taraf 252 bitlik bir `s` skaleri seçer. Ortak adresin harcama anahtarı `S_taker + S_maker` (ed25519); görüntüleme anahtarı `v_taker + v_maker`'dır.
- **DLEQ kanıtı.** Her taraf, açığa çıkarmadan, ed25519 anahtarının (Monero) ve sözleşmenin kontrol ettiği secp256k1 anahtarının arkasında aynı `s`'nin olduğunu kanıtlar. eigenwallet ile aynı olan `sigma_fun` yapısını kullanırız.
- **Sözleşme.** Takas başına bir emanet (EIP-1167 klonu) `keccak(s_maker·G)` ve `keccak(s_taker·G)` değerlerini saklar. `claim(s_maker)` ve `refund(s_taker)` sırrı bir `ecrecover` hilesiyle kontrol eder. Pencereleri asla çakışmaz.
- **XMR doğrulaması.** Maker işlem kimliğini ve işlem anahtarını gönderir; uygulama ödemeyi bütün bir cüzdanı senkronize etmeden `check_tx_key` ile kontrol eder.
- **Süpürme.** Makerın sırrı `Claimed` olayında görünür görünmez uygulama `s_taker + s_maker` değerini hesaplar ve XMR'yi adresinize gönderir.

Tam tasarım [mimari belgesinde](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/docs/ARQUITECTURA.md) (İspanyolca) yer alır ve AthanorLabs protokolüne dayanır.
