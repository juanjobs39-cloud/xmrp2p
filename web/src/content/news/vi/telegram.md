---
key: telegram-bot
lang: vi
slug: buy-monero-on-telegram-bot
title: "Mua bán Monero trên Telegram: bot có cảnh báo và không KYC"
description: "Bot MoneroP2P mở chợ P2P và sàn đổi ngay trong Telegram, báo tin về lệnh của bạn và gửi cảnh báo quảng cáo mới. Không KYC, không lưu ký."
published: 2026-11-11
keywords:
  - mua monero trên telegram
  - bot telegram monero
  - bán xmr telegram
  - bot xmr không kyc
  - cảnh báo giá monero telegram
  - mini app monero
  - mua xmr p2p
  - đổi bitcoin sang monero telegram
  - MoneroP2PFiatBot
mentions:
  - name: MoneroP2P Fiat
    url: https://fiat.monerop2p.app/en/
    description: "Chợ P2P để mua và bán Monero (XMR) bằng tiền địa phương, có ký quỹ multisig 2-trên-3 trên mạng Monero và không KYC."
  - name: MoneroP2P
    url: https://monerop2p.app/vi/app/
    description: "Sàn đổi không cần tài khoản để đổi USDT, BTC, ETH và crypto khác sang Monero (XMR), kèm atomic swap không lưu ký cho USDT trên Arbitrum."
howto:
  name: "Cách mua Monero từ Telegram bằng bot MoneroP2P"
  totalTime: PT45M
  steps:
    - name: "Mở bot chính thức"
      text: "Tìm @MoneroP2PFiatBot trên Telegram, hoặc theo liên kết trên trang, và bấm Start. Kiểm tra tên người dùng phải đúng chính xác như vậy."
    - name: "Mở chợ ngay trong Telegram"
      text: "Bấm nút “P2P”. Chợ mở dưới dạng Mini App mà không rời Telegram. Tạo tài khoản bằng biệt danh và mật khẩu: không email hay giấy tờ."
    - name: "Chọn một quảng cáo"
      text: "Lọc theo loại tiền và phương thức thanh toán, so sánh giá, giới hạn và uy tín của người bán."
    - name: "Chờ ký quỹ"
      text: "Người bán nạp XMR vào ký quỹ multisig 2-trên-3 được ký trên điện thoại của bạn. Bot báo cho bạn khi lệnh đổi trạng thái."
    - name: "Thanh toán và nhận"
      text: "Khi XMR đã bị khóa, trả bằng phương thức đã thỏa thuận và bấm “Tôi đã thanh toán”. Người bán xác nhận và ký quỹ gửi Monero về ví của bạn."
faq:
  - q: "Có thể mua Monero trên Telegram không?"
    a: "Có. Bot @MoneroP2PFiatBot mở chợ P2P Fiat của MoneroP2P ngay trong Telegram dưới dạng Mini App: bạn chọn quảng cáo, XMR nằm trong ký quỹ multisig 2-trên-3 và bạn trả bằng chuyển khoản, ứng dụng thanh toán hoặc tiền mặt. Không hỏi KYC hay email."
  - q: "Bot MoneroP2P có giữ tiền hay khóa của tôi không?"
    a: "Không. Bot chỉ mở nền tảng và gửi thông báo. Tài khoản và ký quỹ được ký trên thiết bị của bạn; bot không bao giờ thấy khóa, mật khẩu hay thông tin thanh toán, và không thể di chuyển XMR."
  - q: "Telegram có thể thấy gì?"
    a: "Telegram biết bạn nói chuyện với bot và thấy nội dung thông báo. Vì vậy thông báo không mang số tiền, địa chỉ hay thông tin thanh toán, và ứng dụng xóa dữ liệu Telegram thêm vào URL, không tải script từ telegram.org."
  - q: "Tôi có cần tài khoản để nhận cảnh báo quảng cáo mới không?"
    a: "Không. Với /alerts bạn chọn xem quảng cáo mua, bán hay cả hai, và bằng loại tiền nào. Không cần tạo tài khoản hay kết nối gì."
  - q: "Làm sao tắt thông báo?"
    a: "Gửi /stop cho bot. Lệnh này xóa liên kết với tài khoản và các cảnh báo của bạn. Chặn bot cũng có tác dụng tương tự."
  - q: "Có người nhắn tin Telegram để bán Monero cho tôi. Đó có phải bot không?"
    a: "Không. Bot chính thức không bao giờ chủ động bắt chuyện để chào giao dịch, không chat thay bên kia và không bao giờ đòi tiền, seed hay mật khẩu. Nếu ai đó nhắn tin Telegram để chốt giao dịch hoặc đòi thanh toán ngoài lệnh, đó là lừa đảo."
  - q: "Bot hỗ trợ những ngôn ngữ nào?"
    a: "Tiếng Anh và tiếng Tây Ban Nha, theo ngôn ngữ Telegram của bạn. Trang P2P Fiat có nhiều ngôn ngữ hơn, và sàn đổi có cả tiếng Việt."
---

**Tóm tắt:** giờ bạn có thể **mua bán Monero (XMR) mà không rời Telegram**. Bot chính thức [@MoneroP2PFiatBot](https://t.me/MoneroP2PFiatBot) mở [chợ P2P Fiat](https://fiat.monerop2p.app/en/) và [sàn đổi](/vi/app/) dưới dạng Mini App, báo cho bạn khi lệnh có tiến triển và gửi **cảnh báo quảng cáo mới** theo loại tiền của bạn. **Không KYC và không lưu ký:** ký quỹ được ký trên điện thoại của bạn và bot không bao giờ chạm vào tiền.

[Mở bot trên Telegram →](https://t.me/MoneroP2PFiatBot)

## Bot làm được gì?

| Lệnh | Tác dụng | Cần tài khoản? |
|---|---|---|
| Nút **P2P** | Mở chợ để mua hoặc bán XMR bằng tiền địa phương | Có, tạo trong vài giây |
| `/alerts` | Báo quảng cáo mua, bán hoặc cả hai mới đăng, theo loại tiền bạn chọn | Không |
| `/swap` | Mở sàn đổi để đổi BTC, USDT, ETH và crypto khác sang XMR, và báo khi giao dịch có tiến triển | Không |
| `/orders` | Liệt kê các lệnh đang mở kèm nút mở từng lệnh | Có |
| `/stop` | Tắt thông báo và xóa cảnh báo | Không |

Ngoài ra, nếu bạn bán và nhận yêu cầu khi đang ngoại tuyến, bot cho phép **chấp nhận hoặc từ chối yêu cầu ngay từ tin nhắn**, không cần mở web.

## Mua Monero từ Telegram thế nào?

1. Mở [@MoneroP2PFiatBot](https://t.me/MoneroP2PFiatBot) và bấm **Start**.
2. Bấm **P2P**. Chợ mở ngay trong Telegram. Tạo tài khoản bằng biệt danh và mật khẩu.
3. Chọn loại tiền và phương thức thanh toán, rồi nhận một quảng cáo.
4. Người bán nạp XMR vào **ký quỹ multisig 2-trên-3**. Sau 10 xác nhận (khoảng 20 phút), chat mã hóa và thông tin thanh toán của họ được mở.
5. Thanh toán, bấm **“Tôi đã thanh toán”** và chờ người bán giải phóng. XMR về ví của bạn.

Đây là cùng một chợ như trên web, cùng quy tắc. Chi tiết tại [cách P2P Fiat hoạt động](https://fiat.monerop2p.app/en/how-it-works/).

## Làm sao nhận cảnh báo quảng cáo mới?

Gửi `/alerts` và chọn những gì muốn xem bằng các nút. Bạn cũng có thể gõ thẳng loại tiền, ví dụ `/alerts USD EUR`.

- **Mỗi cảnh báo gồm:** giá, giới hạn, phương thức thanh toán và nút mở chợ đã lọc sẵn.
- **Không gồm:** điều khoản của quảng cáo và bất kỳ cách liên hệ người đăng ngoài nền tảng.
- **Khi nào đến:** 15 phút sau khi quảng cáo được đăng, và chỉ khi nó vẫn còn hiệu lực.
- **Không spam:** tối đa một cảnh báo cho mỗi người đăng trong 6 giờ.
- **Lọc lừa đảo:** quảng cáo yêu cầu tiếp tục qua WhatsApp, Telegram hay điện thoại không bao giờ được cảnh báo.

## Tôi có thể đổi Bitcoin hoặc USDT sang Monero từ Telegram không?

Có. `/swap` mở [sàn đổi](/vi/app/) ngay trong Telegram: bạn so sánh báo giá để đi từ BTC, USDT, ETH và hơn 2.500 coin sang XMR, hoặc để [bán XMR](/vi/news/sell-monero-for-usdt-or-bitcoin/). Nếu muốn, bot báo cho bạn khi giao dịch đổi trạng thái: đã thấy khoản nạp, đang gửi, hoàn tất, hết hạn hoặc đã hoàn tiền.

Các thông báo này dùng một mã chỉ hoạt động cho một cuộc trò chuyện, gửi tối đa 10 thông báo và hết hạn sau 48 giờ. Chúng không mang số tiền hay địa chỉ.

## Mua Monero trên Telegram có an toàn không?

Tùy bạn đang nói chuyện với ai. Có ba tình huống rất khác nhau:

| | Trang MoneroP2P | Bot chính thức | Người lạ nhắn tin Telegram |
|---|---|---|---|
| Ai giữ XMR | Ký quỹ multisig 2-trên-3 | Cùng ký quỹ đó | Không ai: bạn tin một người lạ |
| Đòi trả trước | Không | Không | Hầu như luôn luôn |
| Chat với bên kia | Mã hóa, trong lệnh | Như vậy, trong lệnh | Riêng tư, không lưu vết |
| Nếu có sự cố | Khiếu nại với hỗ trợ | Khiếu nại với hỗ trợ | Không ai để khiếu nại |

**Bot không phải là chat với người bán.** Nó chỉ mở nền tảng và báo tin. Vì vậy quy tắc quen thuộc vẫn đúng: **đừng bao giờ chốt giao dịch qua tin nhắn riêng Telegram**. Nếu ai đó nhắn để chào XMR, đòi thanh toán ngoài lệnh hay "giúp" tài khoản của bạn, đó là lừa đảo.

Cách nhận ra bot chính thức:

- Tên người dùng chính xác là **@MoneroP2PFiatBot**. Cẩn thận với tên na ná.
- Bot **không bao giờ** hỏi seed, mật khẩu, tệp sao lưu hay đòi thanh toán.
- Bot **không bao giờ** nhắn trước để chào giao dịch.

Thêm quy tắc trong [an toàn và các trò lừa đảo phổ biến](https://fiat.monerop2p.app/en/safety/).

## Telegram có thể thấy gì?

Telegram không phải ứng dụng riêng tư như Monero, nên bot được làm để cho nó biết ít nhất có thể:

- **Thông báo không mang số tiền, địa chỉ hay thông tin thanh toán.** Chỉ nói có gì đó thay đổi và kèm nút mở lệnh.
- **Khóa không bao giờ rời thiết bị.** Tài khoản và ký quỹ được ký trên điện thoại; bot không bao giờ thấy chúng.
- **Không có script Telegram.** Ứng dụng không tải mã từ telegram.org và xóa khỏi URL dữ liệu Telegram thêm vào khi mở.
- **Điều Telegram biết:** bạn dùng bot và khi nào bạn nhận thông báo. Nếu điều đó quan trọng với bạn, hãy dùng trang web và bật thông báo trình duyệt.

Chi tiết trong [chính sách quyền riêng tư](/vi/privacy/).

## Những gì bot không làm

- **Không giữ tiền hay khóa**, và không thể di chuyển XMR.
- **Không thay thế quy tắc của chợ:** thanh toán fiat vẫn diễn ra ngoài nền tảng, và ký quỹ bảo vệ XMR, không bảo vệ khoản chuyển khoản.
- **Không nói mọi ngôn ngữ:** bot trả lời bằng tiếng Anh và tiếng Tây Ban Nha.
- **Không bảo đảm có quảng cáo bằng loại tiền của bạn.** Chợ còn non trẻ; cảnh báo có mặt chính là để báo cho bạn khi có quảng cáo.

Những gì có thể kiểm chứng về nền tảng và giới hạn của nó: [MoneroP2P có uy tín không?](/vi/is-monerop2p-legit/)

## Bắt đầu

[Mở @MoneroP2PFiatBot →](https://t.me/MoneroP2PFiatBot) · [Xem chợ trên web →](https://fiat.monerop2p.app/en/app/) · [Đổi crypto sang XMR →](/vi/app/)

Từng dùng LocalMonero? Đọc [các lựa chọn thay thế LocalMonero năm 2026](/vi/news/localmonero-alternatives-2026/).
