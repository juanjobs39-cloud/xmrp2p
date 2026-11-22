# Análisis: qué idiomas nuevos agregar a MoneroP2P

*Fecha: 21 de noviembre de 2026. Solo es un análisis. No se agregó ningún idioma.*

## Resumen

- **Exchange (monerop2p.app).** Recomiendo **turco, vietnamita e indonesio** en una primera fase. Son los mercados con más adopción de cripto entre los candidatos, se escriben de izquierda a derecha y el cambio sin cuenta encaja ahí: hay inflación, controles o delistados que empujan al usuario a cambiar sin pasar por un exchange local. Segunda fase: **polaco y árabe**. El sitio ya maneja RTL por el persa, así que el árabe sale barato en código, aunque cuesta más en contenido y en riesgo legal. **Neerlandés, tailandés y filipino** quedan para después o se descartan.
- **P2P Fiat (fiat.monerop2p.app).** Recomiendo **ucraniano y turco** primero. Vietnamita e indonesio irían después, cuando haya métodos de pago locales y makers en esas monedas. El hindi queda condicionado por la retención del 1 % (TDS) en India. **No recomiendo** fiat en chino, persa ni tailandés por riesgo legal (prohibición en China, sanciones a Irán, prohibición de P2P extranjero en Tailandia). Tampoco en coreano ni japonés, porque encajan poco.
- **Atajo barato.** Las novedades del exchange solo existen en 7 de los 13 idiomas. Traducirlas a uk, zh, ja, ko, hi y fa (tocando `content.config.ts`) suma páginas indexables sin crear un idioma nuevo.

> **Límite de este análisis:** no tengo acceso a herramientas de volumen de búsqueda (Keyword Planner, Ahrefs, Semrush). Las palabras clave abajo son **hipótesis** con su intención. Hay que validarlas con Google Keyword Planner, Google Trends (vista por región) y, cuando el idioma esté publicado, con Search Console.

---

## Contexto global

- **Chainalysis, Índice Global de Adopción 2025:** 1. India, 2. EE. UU., 3. Pakistán, **4. Vietnam**, 5. Brasil, 6. Nigeria, **7. Indonesia**, **8. Ucrania**, **9. Filipinas**, 10. Rusia. **Tailandia** quedó en el 17. Asia-Pacífico es la región que más crece. ([The Block](https://www.theblock.co/post/369420/india-leads-global-crypto-adoption-chainalysis), [Cointelegraph](https://cointelegraph.com/news/us-second-in-crypto-adoption-india-leads-all-chainalysis), [Bitcoinist](https://bitcoinist.com/crypto-adoption-2025-chainalysis-report/))
- **Medio Oriente y Norte de África (MENA), según Chainalysis:** **Turquía** lidera la región con casi 200 000 millones de dólares al año. La siguen EAU y Egipto (unos 48 000 millones), y después Jordania, Arabia Saudita y Marruecos. ([Cointelegraph](https://cointelegraph.com/news/turkey-s-200b-crypto-boom-is-built-on-speculation-not-adoption-chainalysis), [Enterprise](https://enterpriseam.com/mena-india/2025/11/10/crypto-adoption-is-picking-up-across-mena-but-whos-leading-the-charge/))
- **Interés en privacidad:** en agosto de 2025, las búsquedas de «privacy coins» llegaron a su máximo de 5 años en Google Trends ([Coinspeaker](https://www.coinspeaker.com/google-searches-for-privacy-coins-reach-all-time-high/)). Según MEXC Research, el **11 %** del volumen de monedas de privacidad ocurre en MENA y solo el 4 % en Latinoamérica ([MEXC](https://www.mexc.com/news/68326)). TRM Labs ve la actividad de Monero estable pese a los delistados ([Cointelegraph](https://cointelegraph.com/news/monero-demand-delistings-darknet-markets-spy-nodes-trm)).
- **Delistados que empujan a cambiar sin cuenta:** Binance retiró XMR en 2024. Kraken lo retiró en el EEE en 2024 por MiCA ([Kraken](https://support.kraken.com/hc/articles/support-for-monero-xmr-in-europe), [Cointelegraph](https://cointelegraph.com/news/kraken-ends-monero-support-european-economic-area)) y en Canadá en 2025. LocalMonero cerró en 2024, y su hueco P2P lo ocupan Haveno/RetoSwap y Bisq ([BeInCrypto](https://beincrypto.com/learn/top-localmonero-alternatives), [FXStreet](https://www.fxstreet.com/cryptocurrencies/news/localmonero-exchange-shuts-down-as-crypto-privacy-services-dwindle-202405080605)). **Esto favorece al producto**: quien ya no puede comprar XMR en su exchange busca «cambiar USDT a Monero sin KYC».
- **Competencia general:** Trocador, ChangeNOW, Exolix, Changelly y las wallets con swap integrado. Cake Wallet usa Trocador y su ficha de App Store ya lista **polaco y neerlandés** entre sus idiomas, pero no turco, vietnamita ni indonesio ([Cake Wallet en App Store](https://apps.apple.com/app/id1334702542), [docs de Cake](https://docs.cakewallet.com/faq/swaps-and-exchanges)). Muchos agregadores se quedan en inglés y ruso. **Contenido nativo en tr, vi e id es un hueco real.**

---

## Candidatos para ambos productos

### 1. Turco (tr) — Turquía

- **Adopción:** es el mayor mercado de MENA (casi 200 000 millones de dólares al año), y Chainalysis dice que lo mueve más la especulación que los pagos. Según Chambers, la proporción de personas que operan cripto subió del 27 % en 2024 al 31 % en 2025. La inflación y la caída de la lira empujan la demanda. ([Cointelegraph](https://cointelegraph.com/news/turkey-s-200b-crypto-boom-is-built-on-speculation-not-adoption-chainalysis), [Chambers 2026](https://chambers.com/practice-guides/guides/blockchain-crypto-assets-2026/turkey/trends-and-developments))
- **Monero y privacidad:** no hay datos de Trends por país en las fuentes. El interés probablemente sea medio y venga de quien busca resguardo de valor fuera del sistema. Hay que validarlo en Trends.
- **Restricciones:** desde el 13 de marzo de 2025, la CMB exige licencia de proveedor de criptoactivos (CASP) y **prohíbe a plataformas extranjeras sin autorización servir a residentes turcos**. Los derivados están prohibidos y el banco central prohíbe pagar con cripto desde 2021. ([CMS](https://cms.law/en/int/expert-guides/cms-expert-guide-to-crypto-regulation/turkiye), [Chambers](https://chambers.com/articles/turkiye-s-new-licensing-regime-for-casps-navigating-the-path-toward-regulatory-certainty), [Sumsub](https://sumsub.com/blog/crypto-regulations-turkey/))
- **Pagos locales (Fiat):** transferencia bancaria por IBAN o FAST (instantánea, 24/7). **Papara**, la billetera más usada en P2P, fue intervenida en mayo de 2025 por una investigación de apuestas ilegales y lavado, y le revocaron la licencia en octubre de 2025. Hay que evitarla o marcarla como de riesgo. ([Bloomberg](https://www.bloomberg.com/news/articles/2025-05-27/turkish-fintech-firm-papara-seized-in-illegal-gambling-probe), [Turkish Minute](https://turkishminute.com/2025/10/31/turkeys-central-bank-revokes-fintech-company-paparas-license-amid-illegal-betting-probe/amp/))
- **Competencia:** Binance TR, BtcTurk, Paribu y OKX TR. Los exchanges locales con licencia no suelen listar XMR, y hay poco contenido sobre Monero en turco.
- **Palabras clave:**

| Palabra clave | Intención |
|---|---|
| Monero satın al | Transaccional |
| Monero nasıl alınır | Informacional → transaccional |
| XMR al | Transaccional |
| USDT'yi Monero'ya çevir | Transaccional (exchange) |
| KYC'siz kripto takas | Comercial (exchange) |
| Monero cüzdan | Informacional |
| Monero nedir | Informacional |
| TL ile Monero al | Transaccional (Fiat) |
| P2P Monero | Comercial (Fiat) |

### 2. Vietnamita (vi) — Vietnam

- **Adopción:** **4.º en Chainalysis 2025**. Se estiman más de 100 000 millones de dólares al año en operaciones offshore. ([VietnamNet](https://vietnamnet.vn/en/vietnam-s-crypto-boom-tops-100b-in-offshore-trades-2445220.html), [The Block](https://www.theblock.co/post/369420/india-leads-global-crypto-adoption-chainalysis))
- **Monero y privacidad:** no hay datos. Es un mercado muy minorista y especulativo, así que el interés en privacidad es una hipótesis que hay que validar.
- **Restricciones:** la Ley de Industria de Tecnología Digital rige desde el 1 de enero de 2026. La **Resolución 05/2025** abre un piloto de 5 años con exchanges locales, un capital mínimo de 10 billones de VND y operaciones en dong. A septiembre-octubre de 2025 no había ningún exchange con licencia. ([Baker McKenzie](https://www.bakermckenzie.com/en/insight/publications/alerts/2025/09/vietnam-pilot-program-for-cryptoassets-regulation), [Vietnam Briefing](https://www.vietnam-briefing.com/news/vietnam-licensing-regime-cryptocurrency-exchanges-digital-economy.html/), [Duane Morris](https://blogs.duanemorris.com/fintech/2025/09/12/vietnam-introduces-pilot-program-for-virtual-asset-market-what-you-must-know/))
- **Pagos locales (Fiat):** transferencia bancaria por Napas 247/VietQR y MoMo (más de 40 millones de usuarios). Binance P2P ya opera en VND. ([Binance](https://www.binance.com/en/support/announcement/ef2e908cfda447d2854152809d5d3b31), [Tazapay](https://tazapay.com/blog/local-payment-methods-ewallets-in-southeast-asia))
- **Competencia:** Binance P2P, OKX, Bybit y Remitano. Hay casi nada sobre Monero en vietnamita.
- **Palabras clave:**

| Palabra clave | Intención |
|---|---|
| mua Monero | Transaccional |
| mua XMR ở đâu | Comercial |
| đổi USDT sang XMR | Transaccional (exchange) |
| sàn không cần KYC | Comercial (exchange) |
| Monero là gì | Informacional |
| ví Monero | Informacional |
| tiền điện tử ẩn danh | Informacional |
| mua Monero bằng VND | Transaccional (Fiat) |
| mua bán Monero P2P | Comercial (Fiat) |

### 3. Indonesio (id) — Indonesia

- **Adopción:** **7.º en Chainalysis 2025**. La lista de activos de abril de 2025 tiene 1444 cripto autorizadas. ([The Block](https://www.theblock.co/post/369420/india-leads-global-crypto-adoption-chainalysis), [DFDL](https://www.dfdl.com/insights/content-hub/articles/crypto-assets-in-indonesia/))
- **Monero y privacidad:** no confirmé si XMR está en la lista de la OJK. Es probable que los exchanges locales no lo ofrezcan, y eso es una oportunidad para el exchange.
- **Restricciones:** desde el 10 de enero de 2025 supervisa la **OJK** (antes Bappebti), según POJK 27/2024 y 23/2025. La cripto es un activo legal, no un medio de pago. ([HSF Kramer](https://www.hsfkramer.com/ja/notes/fsrandcorpcrime/2025-posts/ojk-assumes-regulatory-oversight-of-digital-financial-assets), [Chambers 2026](https://chambers.com/practice-guides/guides/blockchain-crypto-assets-2026/indonesia/law-and-practice))
- **Pagos locales (Fiat):** transferencia bancaria (BCA, Mandiri, BRI), las billeteras DANA, OVO, GoPay y ShopeePay, y QRIS. Binance P2P ya acepta OVO y otras. ([Binance](https://www.binance.com/en/support/announcement/ef2e908cfda447d2854152809d5d3b31), [Tazapay](https://tazapay.com/blog/local-payment-methods-ewallets-in-southeast-asia))
- **Competencia:** Indodax, Tokocrypto, Pintu y Binance P2P. Hay poco contenido de Monero en indonesio.
- **Palabras clave:**

| Palabra clave | Intención |
|---|---|
| beli Monero | Transaccional |
| cara beli Monero | Informacional → transaccional |
| tukar USDT ke XMR | Transaccional (exchange) |
| exchange tanpa KYC | Comercial (exchange) |
| apa itu Monero | Informacional |
| dompet Monero | Informacional |
| beli XMR pakai rupiah | Transaccional (Fiat) |
| beli Monero pakai DANA | Transaccional (Fiat) |

### 4. Árabe (ar) — Egipto, Golfo, Magreb y Levante

- **Adopción:** EAU y Egipto son el 2.º y 3.º de MENA, después de Turquía. El P2P de bitcoin en Egipto creció más de 300 % tras las devaluaciones, según una fuente secundaria. ([Enterprise](https://enterpriseam.com/egypt/2025/11/10/crypto-adoption-is-picking-up-across-the-region-but-who-is-leading-the-change/), [crypto.news](https://crypto.news/mena-crypto-volume-triples-to-an-estimated-350-billion/))
- **Monero y privacidad:** es la señal más fuerte de todos los candidatos. Según MEXC, el **11 % del volumen de monedas de privacidad** está en MENA y se usa para remesas y pagos cotidianos ([MEXC](https://www.mexc.com/news/68326)).
- **Restricciones (muy desiguales):**
  - **Argelia** criminalizó toda actividad cripto (Ley 25-10, julio de 2025), con prisión y multas.
  - **Egipto** prohíbe emitir o comerciar cripto sin aprobación del banco central (Ley 194/2020).
  - **Marruecos** la tiene prohibida desde 2017, aunque hay un borrador de ley.
  - **Dubái** prohibió las monedas de privacidad en 2023.
  - Fuentes: [Crypto Times](https://www.cryptotimes.io/2025/07/30/algeria-criminalizes-all-cryptocurrency-activities-under-new-law/), [Mondaq](https://www.mondaq.com/fin-tech/1573908/the-legality-of-cryptocurrency-in-egypt), [WeeTracker](https://weetracker.com/2025/10/31/why-egypt-and-morocco-cant-ignore-crypto-anymore/), [Cointelegraph](https://cointelegraph.com/news/kraken-ends-monero-support-european-economic-area).
- **Pagos locales (Fiat):** en Egipto, InstaPay y Vodafone Cash; en Arabia Saudita, STC Pay y transferencia; en EAU, transferencia local. Son muchos países y muchas monedas, con poca liquidez por cada una.
- **Competencia:** Binance P2P, Bybit, Rain y BitOasis. Hay poco contenido de Monero en árabe.
- **Palabras clave:**

| Palabra clave | Intención |
|---|---|
| شراء مونيرو | Transaccional |
| كيفية شراء مونيرو | Informacional → transaccional |
| تحويل USDT إلى مونيرو | Transaccional (exchange) |
| منصة تداول بدون توثيق | Comercial (exchange) |
| ما هي عملة مونيرو | Informacional |
| محفظة مونيرو | Informacional |
| عملات الخصوصية | Informacional |
| شراء مونيرو بالجنيه المصري | Transaccional (Fiat) |

> Ojo: en árabe se escribe tanto **مونيرو** como **مونرو**. Hay que validar ambas grafías en Trends.

### 5. Polaco (pl) — Polonia

- **Adopción:** media. Es mercado de la UE con buen poder adquisitivo.
- **Monero y privacidad:** en el EEE se deslistó XMR por MiCA, y eso **empuja la demanda de cambios sin cuenta**. Cake Wallet ya está en polaco, así que hay competencia directa.
- **Restricciones:** es el **único país de la UE sin ley nacional de MiCA**. El presidente Nawrocki la vetó 3 veces (diciembre de 2025, febrero de 2026 y junio de 2026), y no hay autoridad competente designada. Eso es incertidumbre, no prohibición. ([Notes from Poland](https://notesfrompoland.com/2025/12/01/polish-president-vetoes-law-regulating-crypto-assets-market/), [PAP](https://biznes.pap.pl/wiadomosci/firmy/president-nawrocki-vetoes-cryptoasset-market-bill-again), [Cointelegraph](https://cointelegraph.com/news/polish-president-vetoes-crypto-bill-third-time-mica-deadline?rand=50490))
- **Pagos locales (Fiat):** **BLIK** domina. Tuvo unos 3000 millones de operaciones en 2025, 20,7 millones de cuentas activas y entre el 58 y el 70 % del e-commerce. También hay transferencia bancaria y SEPA. ([BLIK](https://www.blik.com/en/nearly-3-bn-blik-transactions-in-2025-and-over-2-m-new-users), [Nuvei](https://www.nuvei.com/posts/how-poland-pays-in-six-digits-what-blik-proves-about-local-payment-methods))
- **Competencia:** Zondacrypto, kantory cripto, Cake Wallet y Trocador.
- **Palabras clave:**

| Palabra clave | Intención |
|---|---|
| kup Monero | Transaccional |
| jak kupić Monero | Informacional → transaccional |
| Monero bez KYC | Comercial (exchange) |
| wymiana USDT na XMR | Transaccional (exchange) |
| kantor kryptowalut bez weryfikacji | Comercial (exchange) |
| portfel Monero | Informacional |
| Monero kurs | Informacional / navegacional |
| Monero BLIK | Transaccional (Fiat) |

### 6. Neerlandés (nl) — Países Bajos y Flandes

- **Adopción:** es baja en proporción, cerca del 6 % de los adultos (de las más bajas de la eurozona), y el 90 % la usa para invertir. Los hogares tienen unos 3200 millones de euros en proveedores neerlandeses. ([Euronews](https://www.euronews.com/business/2025/12/27/crypto-ownership-is-on-the-rise-in-europe-whos-investing-the-most), [DNB](https://www.dnb.nl/en/general-news/statistical-news/2026/dutch-households-hold-3-2-billion-in-crypto-assets-with-dutch-service-providers/))
- **Monero y privacidad:** hay cultura técnica y de privacidad, pero **casi todos leen inglés**, así que la página en inglés ya los capta en buena parte.
- **Restricciones:** MiCA, supervisada por AFM y DNB. XMR está deslistado en exchanges regulados del EEE.
- **Pagos locales (Fiat):** iDEAL, con alrededor del 70 % del pago online según un proveedor, sin verificar ([Solidgate](https://solidgate.com/blog/european-payment-methods/)). El riesgo de contracargo es bajo, pero el mercado P2P es pequeño.
- **Competencia:** Bitvavo, que concentraba 4 de cada 10 compras en 2022 ([AFM](https://www.afm.nl/~/profmedia/files/rapporten/2022/mwm2-crypto-onderzoek.pdf)), y Cake Wallet, que ya está en neerlandés.
- **Palabras clave:** Monero kopen (transaccional), XMR kopen zonder KYC (comercial), crypto omwisselen zonder account (exchange), wat is Monero (informacional), Monero wallet (informacional), Monero kopen met iDEAL (Fiat).

### 7. Tailandés (th) — Tailandia

- **Adopción:** **17.º en Chainalysis 2025** ([Bitcoinist](https://bitcoinist.com/crypto-adoption-2025-chainalysis-report/)).
- **Restricciones (graves):**
  - Desde abril de 2022, la SEC **prohíbe a los operadores ofrecer servicios con monedas de privacidad**.
  - En abril de 2025 se aprobaron reformas para **bloquear plataformas P2P extranjeras**, con hasta 3 años de cárcel y multas de 300 000 baht, y ya se bloquean sitios.
  - Fuentes: [Chambers](https://chambers.com/practice-guides/guides/fintech-2026/thailand/law-and-practice), [Decrypt](https://decrypt.co/314287/thailand-targets-foreign-p2p-crypto-platforms-in-new-legal-overhaul), [Cointelegraph](https://cointelegraph.com/news/thai-sec-foreign-crypto-p2p-cybersecurity-laws), [Tilleke & Gibbins](https://www.tilleke.com/insights/thailand-restricts-access-to-illegal-digital-asset-services/).
- **Pagos locales (Fiat):** PromptPay y TrueMoney. **No recomendable para Fiat.**
- **Competencia:** Bitkub y Binance TH.
- **Palabras clave:** ซื้อ Monero (transaccional), วิธีซื้อ XMR (informacional), แลก USDT เป็น Monero (exchange), Monero คืออะไร (informacional), กระเป๋า Monero (informacional), เหรียญความเป็นส่วนตัว (informacional).

### 8. Filipino (fil/tl) — Filipinas

- **Adopción:** **9.º en Chainalysis 2025**.
- **Restricciones:** en 2024 la SEC bloqueó Binance. Después cortó el acceso a OKX, Bybit, KuCoin, Kraken y otros exchanges extranjeros sin registro. ([ABS-CBN](https://news.abs-cbn.com/business/2024/3/25/philippines-blocks-crypto-giant-binance-1641), [Decrypt](https://decrypt.co/333757))
- **Pagos locales (Fiat):** GCash, Maya e InstaPay. Coins.ph y PDAX son los locales regulados. ([Manila Bulletin](https://mb.com.ph/2024/3/25/filipinos-looking-for-alternatives-as-sec-halts-binance), [Binance](https://www.binance.com/en/blog/all/binance-p2p-supports-leading-filipino-ewallet-apps-421499824684900931))
- **Clave:** **los filipinos buscan cripto sobre todo en inglés** («how to buy Monero Philippines», «buy XMR GCash»). Rinde más una guía en inglés con foco en Filipinas, usando el campo `place` de novedades, que un idioma nuevo.
- **Palabras clave:** paano bumili ng Monero (informacional), ano ang Monero (informacional), bili Monero GCash (Fiat), Monero wallet Pilipinas (informacional). En inglés: buy Monero GCash, buy XMR Philippines.

---

## Idiomas extra para P2P Fiat (ya existen en el exchange)

| Idioma | Adopción | Restricciones | Pagos locales | Encaje con Fiat |
|---|---|---|---|---|
| **Ucraniano (uk)** | **8.º Chainalysis 2025** | La ley de activos virtuales (10225-d) pasó la 1.ª lectura en septiembre de 2025. Prevé 18 % más 5 % de impuesto y entraría en vigor en 2027. El NBU no permite pagar con cripto. ([Ukrinform](https://www.ukrinform.net/rubric-economy/4032431-ukrainian-parliament-backs-bill-to-legalize-cryptocurrency.html), [Kyiv Independent](https://kyivindependent.com/exclusive-ukrainian-authorities-agree-on-landmark-bill-regulating-crypto-market/)) | monobank, PrivatBank (tarjeta a tarjeta) | **Alto.** Cultura P2P fuerte y la interfaz ya está traducida. |
| **Hindi (hi)** | **1.º Chainalysis 2025** | 30 % de impuesto y **1 % de TDS también en P2P**. Hay que registrarse en la FIU, y hubo avisos a 25 plataformas extranjeras. Muchos bancos congelan cuentas. ([Cointelegraph](https://cointelegraph.com/learn/articles/crypto-tax-in-india), [Entrepreneur](https://india.entrepreneur.com/news-and-trends/tax-turmoil-why-indias-crypto-rules-are-pushing-investors/491749)) | **UPI** (ya está en `entities.ts`), IMPS | Medio. Mucha gente busca en inglés. |
| **Chino (zh)** | Alto pero clandestino | **Prohibido en China continental.** El PBOC lo reafirmó en noviembre de 2025 y apunta a OTC y stablecoins. ([The Block](https://www.theblock.co/post/380811/chinas-central-bank-reaffirms-crypto-ban-flags-stablecoin-risks-following-multi-agency-meeting), [Caixin](https://www.caixinglobal.com/2025-12-03/china-flags-stablecoin-risks-in-renewed-push-to-rein-in-crypto-activity-102389461.html)) | Alipay, WeChat Pay y bancos, que congelan cuentas | **No.** Riesgo penal para los usuarios. |
| **Persa (fa)** | Alto, como refugio ante el rial | El banco central impuso horario a los exchanges tras el hackeo de Nobitex (junio de 2025) y frenó los pagos en rial. Hay **sanciones de EE. UU.** y congelamientos de Tether. ([Cointelegraph](https://cointelegraph.com/news/iran-crypto-curfew-nobitex-100m-hack), [Al Jazeera](https://www.aljazeera.com/news/2026/2/27/irans-government-hits-out-at-crypto-again-as-currency-freefalls)) | Tarjetas Shetab | **No.** El riesgo de sanciones alcanza al operador y a los proveedores. |
| **Coreano (ko)** | Alto en exchanges locales | Monedas de privacidad deslistadas desde 2019 y vetadas por la FSC desde 2021. Se exigen cuentas bancarias a nombre real. ([Cointelegraph](https://cointelegraph.com/news/upbit-exchange-delists-privacy-coins-due-to-money-laundering-concerns), [CoinGeek](https://coingeek.com/south-korean-regulator-to-ban-privacy-coins-in-2021/)) | Transferencia, Toss, KakaoPay | Bajo. |
| **Japonés (ja)** | Medio | La FSA presionó para deslistar monedas de privacidad. Coincheck retiró XMR en 2018. ([FXStreet](https://www.fxstreet.com/cryptocurrencies/news/privacy-focused-cryptos-hunted-down-by-forensics-and-exchanges-201910251618)) | Furikomi bancario, PayPay | Bajo. |

**Palabras clave para Fiat en esos idiomas:**

- **uk:** купити Monero (transaccional), купити XMR за гривні (Fiat), обмін USDT на Monero (exchange), Monero монобанк (Fiat), що таке Monero (informacional).
- **hi:** मोनेरो कैसे खरीदें (informacional → transaccional), UPI से Monero खरीदें (Fiat), Monero क्या है (informacional), बिना KYC क्रिप्टो एक्सचेंज (exchange).
- **zh:** 购买门罗币 (transaccional), 门罗币 场外交易 (OTC), 门罗币 钱包 (informacional). Solo tiene sentido para el exchange o para Taiwán/Hong Kong (繁體: 購買門羅幣).
- **fa:** خرید مونرو (transaccional), خرید مونرو با کارت بانکی (Fiat), کیف پول مونرو (informacional). Solo para el exchange.
- **ko:** 모네로 구매 (transaccional), 모네로 거래소 (comercial), 모네로 지갑 (informacional).
- **ja:** モネロ 購入 (transaccional), モネロ 買い方 (informacional), XMR 取引所 (comercial).

---

## Ranking y recomendación

### Exchange sin cuenta

| # | Idioma | Adopción | Interés en privacidad | Hueco de contenido | Riesgo legal | Veredicto |
|---|---|---|---|---|---|---|
| 1 | **Turco** | ★★★★★ | ★★★ | ★★★★ | Medio (licencia de la CMB) | **Fase 1** |
| 2 | **Vietnamita** | ★★★★★ | ★★ | ★★★★★ | Medio (piloto, enforcement bajo al usuario) | **Fase 1** |
| 3 | **Indonesio** | ★★★★ | ★★ | ★★★★ | Bajo-medio | **Fase 1** |
| 4 | **Polaco** | ★★★ | ★★★★ | ★★★ (Cake Wallet ya está) | Bajo (limbo de MiCA) | Fase 2 |
| 5 | **Árabe** | ★★★★ | ★★★★★ | ★★★★ | **Alto** según el país (Argelia, Egipto, Dubái) | Fase 2 (con avisos legales) |
| 6 | Neerlandés | ★★ | ★★★ | ★★ | Bajo | Después: el inglés ya lo cubre |
| 7 | Filipino | ★★★★ | ★★ | ★ (buscan en inglés) | Medio | No: mejor guía en inglés para Filipinas |
| 8 | Tailandés | ★★★ | ★ | ★★★ | **Alto** (monedas de privacidad y P2P extranjero) | No |

**Recomendación:** empezar con **turco**. Es el mayor volumen y tiene una necesidad clara (inflación). Le siguen **vietnamita** e **indonesio**. Los tres usan alfabeto latino y se escriben de izquierda a derecha, y su contenido de Monero es escaso. Después, **polaco** y **árabe**.

### P2P Fiat

| # | Idioma | Por qué | Requisito previo |
|---|---|---|---|
| 1 | **Ucraniano** | 8.º Chainalysis, cultura P2P y tarjeta a tarjeta, interfaz del exchange ya traducida | Agregar monobank y PrivatBank, el país UA y la moneda UAH |
| 2 | **Turco** | Demanda por la lira y transferencias FAST instantáneas | Agregar FAST/IBAN (sin Papara), el país TR y la moneda TRY |
| 3 | Vietnamita | 4.º Chainalysis | Napas/VietQR, MoMo y makers con VND |
| 4 | Indonesio | 7.º Chainalysis | Transferencia, DANA/OVO/GoPay, QRIS y makers con IDR |
| 5 | Hindi | 1.º Chainalysis, UPI ya está | Advertir del TDS del 1 % y del riesgo de congelamiento bancario |
| 6 | Polaco | BLIK domina | Revisar si BLIK es reversible y el riesgo de fraude P2P |
| — | Árabe, chino, persa, tailandés, coreano, japonés | Riesgo legal o poco encaje | No por ahora |

**Recomendación:** **ucraniano y turco**. Un idioma Fiat sin métodos de pago, país y makers locales no convierte: la página existiría, pero no habría ofertas en esa moneda. Hay que lanzar el idioma junto con la liquidez.

---

## Esfuerzo estimado

### Exchange: por cada idioma nuevo

| Pieza | Archivo | Tamaño aprox. |
|---|---|---|
| Interfaz | `web/src/i18n/ui/<lang>.json` | ~270 líneas (como `ko.json`) |
| Registro del idioma | `web/src/site.ts` (`Lang`, `LANGS`, `LANG_INFO`: nombre, `og`, `locale`, `rtl`) | 3 líneas |
| Esquema | `web/src/content.config.ts` (enum `lang`; y el enum de `news` si habrá novedades) | 1-2 líneas |
| Páginas | `web/src/content/pages/<lang>/*.md` | 11 archivos |
| Guías | `web/src/content/guides/<lang>/*.md` | 10 archivos (pages y guides suman ~12 000 palabras en español) |
| FAQ y glosario | `web/src/content/faq.json` (≥ 15 preguntas) y `glossary.json` | 1 bloque cada uno |
| Rutas `.md` para IAs | `web/src/pages/[lang]/[section]/[slug].md.ts` | Revisar |
| Novedades (opcional) | `web/src/content/news/<lang>/` | 16 entradas en es |

**Estimado:** 1 a 1,5 días por idioma con traducción asistida, más **revisión nativa** de títulos, descripciones y keywords. La revisión es lo que da resultado en SEO. El árabe suma medio día para QA de RTL: el `dir` ya sale de `LANG_INFO.rtl` en `Base.astro`, pero hay que revisar íconos, flechas y números.

### Fiat: por cada idioma nuevo

| Pieza | Archivo | Nota |
|---|---|---|
| Interfaz | `web/src-fiat/i18n/<lang>.json` | ~320 líneas (como `de.json`) |
| Tipos y rutas | `web/src-fiat/content.ts` | `L`, `FIAT_LANGS`, `LANG_NAME`, `OG_LOCALE`, `DICT`, `R()`, `t4()` y `enSlugs()` asumen hoy pt/ru y el grupo de/fr/it. **Hay que refactorizar una vez para que acepte N idiomas.** |
| Métodos y países | `web/src-fiat/i18n/entities.ts` | Traducir 19 métodos y 9 países, y **crear los nuevos** (FAST, monobank, PrivatBank, VietQR, MoMo, DANA, OVO, GoPay, QRIS, BLIK) con sus páginas |
| RTL | `web/src-fiat/layouts/` | No hay soporte RTL en Fiat. Solo hace falta si un día se agrega árabe o persa. |

**Estimado:** el primer idioma lleva 2 a 3 días (incluye el refactor de `content.ts` y los métodos nuevos). Los siguientes, alrededor de 1 día cada uno, **más conseguir makers** en la moneda local.

---

## Riesgos

1. **Leyes locales.**
   - Turquía prohíbe a plataformas extranjeras sin licencia de la CMB. Tailandia bloquea el P2P extranjero con penas de cárcel y prohíbe servicios con monedas de privacidad.
   - Argelia criminaliza la cripto, y Egipto y Marruecos la prohíben. China prohíbe el comercio, e Irán implica sanciones de EE. UU.
   - En la UE, MiCA y el próximo reglamento antilavado (AMLR) apuntan contra las cuentas anónimas y las monedas de privacidad.
   - Mitigación: aviso legal por país en las páginas Fiat, no segmentar países prohibidos con campañas ni con `place`, y consultar a un abogado antes de lanzar Fiat en TR.
2. **RTL (árabe).** El exchange ya lo soporta por el persa. En Fiat no hay RTL. Hay riesgo de que se rompan los componentes con flechas, los montos y las tablas.
3. **Contenido traducido de baja calidad.** Google y las IAs penalizan las páginas traducidas a máquina sin valor local. Cada idioma necesita revisión nativa y algo local: métodos de pago, ejemplos en la moneda local y referencias a la ley del país.
4. **Fiat sin liquidez.** Un idioma Fiat sin ofertas en su moneda da mala experiencia y una tasa de rebote alta.
5. **Soporte y fraude.** Los nuevos idiomas traen tickets en esos idiomas y fraudes propios de cada método: devoluciones, cuentas mula (Tailandia suspendió más de 45 000) y billeteras intervenidas (Papara).
6. **Mantenimiento.** Cada cambio de texto se multiplica por idioma. Hoy son 13 en el exchange y 7 en Fiat. Conviene automatizar un control de claves faltantes entre los JSON antes de crecer.
7. **Datos sin volumen.** Las palabras clave son hipótesis. Hay que medir en Search Console 8 a 12 semanas después de lanzar y recortar si no hay impresiones.

---

## Próximos pasos sugeridos (no hechos)

1. Validar las palabras clave de tr, vi e id en Google Keyword Planner y Trends.
2. Traducir las novedades existentes a uk, zh, ja, ko, hi y fa (el atajo barato).
3. Si se aprueba: agregar el turco al exchange y, en paralelo, refactorizar `content.ts` de Fiat para N idiomas.
