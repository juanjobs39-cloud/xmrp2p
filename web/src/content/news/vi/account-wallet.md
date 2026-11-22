---
key: account-wallet
lang: vi
slug: non-custodial-monero-and-usdt-wallet-in-your-account
title: "Ví Monero và USDT không lưu ký trong tài khoản MoneroP2P của bạn"
description: "Tài khoản MoneroP2P giờ có ví cho Monero (XMR), USDT và ETH trên Arbitrum: không KYC, không lưu ký, gửi theo @biệt danh và sao lưu bằng 12 từ."
published: 2026-11-15
keywords:
  - ví monero không lưu ký
  - ví monero trên web
  - ví monero và usdt
  - ví xmr không kyc
  - gửi monero theo tên người dùng
  - ví monero trên trình duyệt
  - ví usdt arbitrum không cần đăng ký
  - đổi usdt sang monero từ ví
  - tài khoản moneroP2P
mentions:
  - name: MoneroP2P Fiat
    url: https://fiat.monerop2p.app/en/
    description: "Chợ P2P để mua và bán Monero (XMR) bằng tiền địa phương, có ký quỹ multisig 2-trên-3 và không KYC. Mỗi tài khoản có một ví không lưu ký cho Monero, USDT và ETH trên Arbitrum."
  - name: MoneroP2P
    url: https://monerop2p.app/vi/app/
    description: "Sàn đổi không cần tài khoản để đổi USDT, BTC, ETH và crypto khác sang Monero (XMR)."
howto:
  name: "Cách tạo ví Monero và USDT trên MoneroP2P"
  totalTime: PT5M
  steps:
    - name: "Mở ứng dụng và bấm “Tạo tài khoản”"
      text: "Vào fiat.monerop2p.app/en/app/. Dải tài khoản ở trên cùng có nút “Tạo tài khoản”. Không hỏi email, số điện thoại hay giấy tờ."
    - name: "Chọn biệt danh và mật khẩu"
      text: "Biệt danh là công khai; mật khẩu (ít nhất 10 ký tự) mã hóa tài khoản trong trình duyệt. Nếu quên, không thể khôi phục."
    - name: "Lưu bản sao lưu"
      text: "Tải tệp sao lưu đã mã hóa và cất ngoài thiết bị. Với tệp này và mật khẩu, bạn khôi phục tài khoản trên điện thoại hoặc máy tính khác."
    - name: "Sao chép địa chỉ nhận"
      text: "Trong “Ví” bạn có một địa chỉ Monero và một địa chỉ Arbitrum (dùng chung cho USDT và ETH), mỗi địa chỉ kèm mã QR."
    - name: "Gửi, yêu cầu hoặc đổi"
      text: "Gửi đến một địa chỉ hoặc người dùng khác theo @biệt danh, tạo liên kết thanh toán, hoặc bấm “Đổi coin” để đi từ USDT sang XMR mà không sao chép địa chỉ."
faq:
  - q: "MoneroP2P có giữ tiền hay khóa của tôi không?"
    a: "Không. Khóa được tạo trong trình duyệt từ seed 12 từ và lưu mã hóa bằng mật khẩu của bạn. Máy chủ không bao giờ nhận chúng, nên MoneroP2P không thể xem, di chuyển hay đóng băng tiền của bạn, và cũng không thể khôi phục nếu bạn mất cả bản sao lưu lẫn mật khẩu."
  - q: "Ví trong tài khoản hỗ trợ những coin nào?"
    a: "Monero (XMR) trên mainnet, và USDT và ETH trên Arbitrum One. Địa chỉ Arbitrum là tài khoản kiểu Ethereum tiêu chuẩn: cùng một địa chỉ dùng cho USDT và ETH."
  - q: "Ví tốn bao nhiêu?"
    a: "Tạo tài khoản, nhận tiền và gửi cho người dùng khác theo @biệt danh không mất phí nền tảng. Rút ra địa chỉ bên ngoài mất 0,5%, hiển thị thành dòng riêng trước khi bạn xác nhận. Lần rút rất nhỏ (dưới khoảng 0,002 XMR, 10 USDT hoặc 0,004 ETH) không bị tính phí, nạp vào ký quỹ của lệnh P2P hay vào giao dịch đổi cũng vậy. Phí mạng trả riêng."
  - q: "Làm sao khôi phục ví nếu tôi mất điện thoại?"
    a: "Bằng tệp sao lưu và mật khẩu, hoặc bằng 12 từ của tài khoản. 12 từ khôi phục biệt danh và các ví; khóa ký quỹ của các lệnh đang mở chỉ nằm trong tệp sao lưu, nên hãy tải lại sau mỗi lệnh."
  - q: "Tôi có thể mang khóa sang ví khác không?"
    a: "Có. Trong Ví → Thêm tùy chọn, bạn có thể xuất 12 từ của tài khoản, seed Monero 25 từ (cho Cake Wallet, Feather hoặc ví chính thức) và khóa riêng Arbitrum (cho MetaMask và tương tự)."
  - q: "Tôi có cần tài khoản để đổi crypto sang Monero không?"
    a: "Không. Sàn đổi không cần tài khoản tại monerop2p.app vẫn hoạt động như trước. Tài khoản là tùy chọn: nó giúp những gì bạn đổi về thẳng ví mà không phải sao chép địa chỉ."
  - q: "Gửi theo @biệt danh riêng tư đến mức nào?"
    a: "Nếu bạn bật “Nhận theo biệt danh”, địa chỉ của bạn được gắn với biệt danh và ai cũng có thể tra. Trên Monero điều đó không tiết lộ những gì bạn nhận; trên Arbitrum thì có, vì mạng đó công khai. Tính năng tắt cho đến khi bạn bật."
---

**Tóm tắt:** mỗi tài khoản [MoneroP2P Fiat](https://fiat.monerop2p.app/en/) giờ có một **ví không lưu ký cho Monero (XMR), USDT và ETH trên Arbitrum**. Ví được tạo trong trình duyệt với biệt danh và mật khẩu, **không email và không KYC**; khóa không bao giờ rời thiết bị của bạn. Bạn có thể nhận, gửi đến một địa chỉ hoặc người dùng khác theo **@biệt danh**, nạp ký quỹ cho lệnh P2P và đổi giữa các coin mà không phải sao chép địa chỉ.

[Tạo tài khoản và ví của tôi →](https://fiat.monerop2p.app/en/app/#/cuenta)

## Ví trong tài khoản làm được gì?

| Tính năng | Cách hoạt động |
|---|---|
| **Nhận** | Một địa chỉ Monero và một địa chỉ Arbitrum (USDT và ETH), mỗi địa chỉ kèm mã QR. |
| **Gửi** | Đến một địa chỉ hoặc @biệt danh. Luôn có màn hình xem lại số tiền, phí và tổng trước khi xác nhận. |
| **Gửi theo @biệt danh** | Nhập `@biệt_danh` thay cho địa chỉ dài. Không mất phí nền tảng. |
| **Liên kết thanh toán** | Tạo liên kết hoặc QR với một coin và số tiền; ai mở bằng tài khoản của họ chỉ cần xem lại và xác nhận. |
| **Đổi** | Đi từ USDT sang XMR (và ngược lại) giữa các ví của chính bạn: khoản nạp được gửi thay bạn và thứ bạn mua về ví. |
| **Nạp ký quỹ** | Nếu bạn bán XMR trên chợ P2P, nạp vào ký quỹ từ ví bằng một nút bấm. |
| **Lịch sử** | Giao dịch Monero kèm số xác nhận và liên kết đến trình khám phá. |
| **Xuất khóa** | 12 từ của tài khoản, seed Monero 25 từ và khóa riêng Arbitrum. |

## Ai giữ khóa của tôi?

Chính bạn. Tài khoản bắt đầu từ một **seed 12 từ** tạo trong trình duyệt. Khóa tài khoản, ví Monero và tài khoản Arbitrum đều được dẫn xuất từ đó. Mọi thứ được lưu **mã hóa bằng mật khẩu** trong trình duyệt và trong tệp sao lưu.

- Máy chủ không bao giờ nhận mật khẩu, seed hay khóa của bạn.
- MoneroP2P **không thể di chuyển hay đóng băng** tiền của bạn.
- Cũng vì vậy, **không ai khôi phục được** nếu bạn mất cả bản sao lưu lẫn mật khẩu. Hãy cất bản sao lưu ngoài thiết bị.

Để xem hoặc xuất khóa, ứng dụng hỏi lại mật khẩu, để người tình cờ thấy tab đang mở không xem được.

## Làm sao gửi Monero hoặc USDT cho người dùng khác theo @biệt danh?

1. Trong “Ví”, mở tab **Gửi** của Monero hoặc Arbitrum.
2. Nhập `@biệt_danh` làm nơi nhận, và số tiền.
3. Xem lại và xác nhận.

Địa chỉ của mỗi người dùng được **ký bằng khóa tài khoản của họ**, và trình duyệt của bạn kiểm tra chữ ký đó trước khi gửi. Vì vậy cả máy chủ lẫn kẻ nào xâm nhập máy chủ đều không thể tráo địa chỉ của ai đó. Ứng dụng ghi nhớ bạn đã gửi cho ai và **chặn lần chuyển nếu biệt danh đó giờ thuộc về tài khoản khác**.

Nhận theo biệt danh tắt cho đến khi bạn bật trong Ví → Thêm tùy chọn.

## Tốn bao nhiêu?

| Thao tác | Phí MoneroP2P |
|---|---|
| Tạo tài khoản và nhận tiền | 0 |
| Gửi cho người dùng khác theo @biệt danh | 0 |
| Nạp vào ký quỹ của lệnh P2P | 0 |
| Nạp vào giao dịch đổi | 0 |
| Rút ra địa chỉ bên ngoài | **0,5%** |
| Lần rút rất nhỏ (dưới khoảng 0,002 XMR, 10 USDT hoặc 0,004 ETH) | 0 |

Phí hiển thị **thành dòng riêng** trên màn hình xem lại, cùng tổng số tiền rời ví. Phí mạng (Monero hoặc Arbitrum) trả riêng; để gửi USDT bạn cần một ít ETH trên Arbitrum.

## Tôi có cần tài khoản để đổi crypto sang Monero không?

Không. [Sàn đổi không cần tài khoản](/vi/app/) vẫn hoạt động như trước: bạn chọn coin, nhập địa chỉ và gửi khoản nạp từ ví của chính mình.

Có tài khoản thì tiện hơn: trong “Đổi coin”, bạn chọn ví nguồn và ví đích, và ứng dụng gửi khoản nạp sau màn hình xem lại. Các giao dịch đổi này đi qua **sàn tức thì** được chọn bằng danh sách so sánh (chỉ xếp hạng KYC A hoặc B): trong vài phút giao dịch diễn ra, sàn giữ coin. Ví không lưu ký; giao dịch đổi thì có.

## Điều cần biết trước khi dùng

- **Tính năng còn mới.** Hãy bắt đầu với số tiền nhỏ cho đến khi bạn tin tưởng.
- **Ví Monero đồng bộ trong trình duyệt.** Lần đầu có thể mất vài phút.
- **Monero mới nhận cần khoảng 20 phút** (10 xác nhận) để có thể chi tiêu.
- **Arbitrum là mạng công khai:** ai biết địa chỉ của bạn đều thấy những gì bạn nhận ở đó. Monero thì không.
- **Chỉ dùng mạng Arbitrum** cho USDT và ETH. Nếu gửi qua mạng khác, tiền sẽ mất.

Thích ví cài trên trình duyệt hơn? Xem [MoneroP2P Wallet, tiện ích cho Chrome và Firefox](/vi/news/monerop2p-wallet-monero-browser-extension/) hoặc bảng so sánh [các ví Monero tốt nhất năm 2026](/vi/news/best-monero-wallets-2026/).

## Câu hỏi thường gặp

### MoneroP2P có giữ tiền hay khóa của tôi không?
Không. Khóa được tạo và nằm trong trình duyệt của bạn, mã hóa bằng mật khẩu.

### Ví hỗ trợ những coin nào?
Monero (XMR), cùng USDT và ETH trên Arbitrum One.

### Tốn bao nhiêu?
Nhận và gửi theo @biệt danh không mất phí nền tảng. Rút ra địa chỉ bên ngoài mất 0,5%, hiển thị trước khi xác nhận.

### Làm sao khôi phục nếu tôi mất điện thoại?
Bằng tệp sao lưu và mật khẩu, hoặc bằng 12 từ của tài khoản.

### Tôi có thể mang khóa sang ví khác không?
Có: bạn có thể xuất 12 từ, seed Monero 25 từ và khóa riêng Arbitrum.

### Tôi có cần tài khoản để đổi crypto sang Monero không?
Không. [Sàn đổi không cần tài khoản](/vi/app/) vẫn có sẵn.

Dùng crypto có rủi ro: hãy đọc [cảnh báo rủi ro](/vi/risk-notice/).

[Tạo tài khoản và ví của tôi →](https://fiat.monerop2p.app/en/app/#/cuenta) · [Mua Monero bằng tiền địa phương →](https://fiat.monerop2p.app/en/app/)

Dùng Telegram? Chợ cũng mở ngay trong đó, kèm thông báo cho các lệnh của bạn: [mua bán Monero trên Telegram](/vi/news/buy-monero-on-telegram-bot/).
