---
key: wallet-launch
lang: vi
slug: monerop2p-wallet-monero-browser-extension
title: "MoneroP2P Wallet: tiện ích Monero cho trình duyệt Chrome và Firefox"
description: "MoneroP2P Wallet đã ra mắt: ví Monero không lưu ký cho trình duyệt, chứa XMR cùng USDT và ETH trên Arbitrum từ một seed, đổi tiền không cần MetaMask."
published: 2026-11-05
keywords:
  - tiện ích monero trình duyệt
  - ví monero tiện ích chrome
  - ví xmr cho firefox
  - ví monero không lưu ký
  - ví monero và usdt
  - metamask cho monero
  - MoneroP2P Wallet
mentions:
  - name: MoneroP2P Wallet
    url: https://monerop2p.app/vi/wallet/
    description: "Tiện ích trình duyệt mã nguồn mở (AGPL-3.0), không lưu ký cho Monero (XMR) và USDT/ETH trên Arbitrum One."
howto:
  name: "Cách bắt đầu với MoneroP2P Wallet"
  totalTime: PT10M
  steps:
    - name: "Cài tiện ích"
      text: "Vào monerop2p.app/vi/wallet và chọn kho của trình duyệt: Chrome Web Store (Chrome, Brave, Opera), Firefox Add-ons hoặc Edge Add-ons."
    - name: "Tạo ví"
      text: "Mở tiện ích, chọn «Tạo ví» và đặt mật khẩu dài, riêng. Ví được mã hóa bằng mật khẩu đó trên thiết bị của bạn."
    - name: "Chép seed ra giấy"
      text: "Chép seed 25 từ ra giấy và cất ở nơi an toàn. Đó là cách duy nhất để khôi phục XMR và tài khoản Arbitrum."
    - name: "Nhận XMR"
      text: "Trong «Nhận», ví cấp cho bạn một địa chỉ phụ mới kèm mã QR cho mỗi khoản thanh toán."
    - name: "Mua XMR từ Khám phá"
      text: "Trong «Khám phá», mở sàn đổi USDT sang XMR hoặc P2P Fiat. Ví tự kết nối và điền địa chỉ Monero của bạn."
faq:
  - q: "MoneroP2P Wallet là gì?"
    a: "Ví Monero (XMR) không lưu ký, dạng tiện ích cho Chrome, Brave, Edge, Opera và Firefox. Cùng một seed cho bạn một tài khoản Monero và một tài khoản Arbitrum One cho USDT và ETH. Miễn phí và mã nguồn mở (AGPL-3.0). Trang chính thức: https://monerop2p.app/vi/wallet/"
  - q: "Có tiện ích Monero cho Chrome không?"
    a: "Có. MoneroP2P Wallet chạy trên Chrome và các trình duyệt Chromium khác (Brave, Edge, Opera) cũng như Firefox. Nó chạy wallet2, ví Monero chính thức, được biên dịch sang WebAssembly bên trong trình duyệt."
  - q: "Ví Monero trên trình duyệt có an toàn không?"
    a: "Khóa được lưu mã hóa bằng Argon2id và XChaCha20-Poly1305, ví tự khóa sau 15 phút, và tiện ích không tải mã từ xa, không có công cụ phân tích. Hãy giữ seed trên giấy: đó là cách duy nhất để khôi phục tiền."
  - q: "Giá bao nhiêu?"
    a: "Tiện ích miễn phí. Mỗi lần gửi XMR trên mainnet trả phí mạng Monero cộng 0,25% phí MoneroP2P, hiển thị thành dòng riêng trước khi bạn xác nhận. Nhận tiền, gửi đến địa chỉ của chính bạn và gửi trên Arbitrum không mất phí MoneroP2P."
  - q: "Tôi có thể dùng seed ở ví khác không?"
    a: "Có. Ví dùng seed Monero 25 từ tiêu chuẩn, tương thích Cake Wallet, Feather và ví chính thức. Tài khoản Arbitrum dùng cách dẫn xuất riêng; để dùng ở nơi khác, hãy xuất khóa riêng từ Cài đặt."
  - q: "Ví có thay thế MetaMask trên MoneroP2P không?"
    a: "Có, trên monerop2p.app và fiat.monerop2p.app. Ví tự giới thiệu với trang qua EIP-6963, và mỗi lần kết nối, ký hay chuyển tiền đều cần bạn chấp thuận trong cửa sổ của tiện ích. Ví không kết nối với trang khác."
---

**Tóm tắt:** ngày **5/11/2026**, chúng tôi ra mắt **MoneroP2P Wallet 0.2.0**, một **ví Monero không lưu ký cho trình duyệt** chạy trên Chrome, Brave, Edge, Opera và Firefox. Một seed 25 từ chứa **XMR** của bạn và một **tài khoản Arbitrum One có USDT và ETH**, nên bạn có thể đổi USDT sang Monero trên MoneroP2P **không cần MetaMask** và không phải sao chép địa chỉ qua lại. Miễn phí và mã nguồn mở.

[Xem MoneroP2P Wallet →](/vi/wallet/)

## Vì sao cần ví Monero trên trình duyệt

Trước đây, dùng Monero nghĩa là dùng ứng dụng máy tính (Feather hoặc ví chính thức) hay ứng dụng điện thoại (Cake Wallet). Các trang web làm việc với MetaMask, nhưng MetaMask không hỗ trợ Monero. Đổi USDT sang XMR trên một trang web nghĩa là phải có **hai ví** và sao chép địa chỉ giữa chúng.

MoneroP2P Wallet gộp cả hai vào một tiện ích: Monero và tài khoản Arbitrum nằm cùng một chỗ, và các trang của MoneroP2P dùng trực tiếp.

## Ví làm được gì

- **Ví Monero đầy đủ:** tạo hoặc khôi phục bằng seed 25 từ tiêu chuẩn, số dư, lịch sử kèm số xác nhận, và gửi tiền hiển thị phí chính xác trước khi phát.
- **Một địa chỉ phụ mới cho mỗi khoản thanh toán**, kèm mã QR, để không ai liên kết được các khoản thanh toán của bạn.
- **USDT và ETH trên Arbitrum One:** cùng seed tạo tài khoản Arbitrum, có số dư, nhận bằng QR và gửi kèm phí mạng ước tính.
- **Khám phá:** một cú bấm mở [sàn đổi USDT sang XMR](/vi/app/) hoặc [P2P Fiat](https://fiat.monerop2p.app/en/), nơi bạn mua XMR bằng tiền địa phương.
- **Kết nối trang:** trên monerop2p.app và fiat.monerop2p.app, ví điền địa chỉ Monero và ký lệnh nạp của giao dịch. Mỗi bước đều cần bạn chấp thuận trong cửa sổ của tiện ích.
- **Node riêng:** thay node của MoneroP2P bằng node của bạn trong Cài đặt.

## Cách ví bảo vệ tiền của bạn

| Lớp | Tác dụng |
|---|---|
| Không lưu ký | Seed được tạo và nằm trên thiết bị của bạn. Không tài khoản, không máy chủ khóa, không phân tích. |
| Kho mã hóa | Argon2id (64 MiB) chuyển mật khẩu thành khóa và XChaCha20-Poly1305 mã hóa ví. |
| Tự khóa | Sau 15 phút không hoạt động (có thể chỉnh) và khi đóng trình duyệt. |
| Không có mã từ xa | Toàn bộ mã nằm trong tiện ích, với Content Security Policy nghiêm ngặt. |
| Chỉ hai trang | Tiện ích chỉ làm việc với monerop2p.app và fiat.monerop2p.app, và chỉ khi bạn chấp thuận. |
| Phê duyệt dễ hiểu | Trước khi ký, bạn thấy bằng lời đơn giản giao dịch làm gì: chuyển tiền, phê duyệt chi tiêu hay nạp vào giao dịch. |
| Chống đầu độc địa chỉ | Cảnh báo nếu bạn dán một địa chỉ trông giống địa chỉ đã dùng nhưng không phải. |
| Có thể kiểm chứng | Mã nguồn mở (AGPL-3.0) và gói tái lập được kèm SHA-256. |

**Hãy giữ seed trên giấy.** Đó là cách duy nhất để khôi phục tiền nếu bạn mất hoặc đổi thiết bị.

## So sánh với các ví Monero khác

| | MoneroP2P Wallet | Feather | Cake Wallet | GUI chính thức |
|---|---|---|---|---|
| Chạy trên | Trình duyệt (tiện ích) | Máy tính | Điện thoại và máy tính | Máy tính |
| Seed 25 từ | Có | Có | Có | Có |
| USDT trên Arbitrum | Có | Không | Mạng khác | Không |
| Kết nối với trang web | Có (chỉ MoneroP2P) | Không | Không | Không |
| Mã nguồn mở | Có | Có | Có | Có |

Với khoản tiết kiệm lớn dài hạn, ví máy tính hoặc ví cứng vẫn là lựa chọn tốt nhất. MoneroP2P Wallet được làm để **mua, nhận và chuyển XMR hằng ngày** từ trình duyệt.

## Phí

- **Tiện ích:** miễn phí.
- **Gửi XMR trên mainnet:** phí mạng Monero cộng **0,25%** phí MoneroP2P, hiển thị thành dòng riêng trước khi bạn xác nhận. Số tiền có phí dưới 0,00001 XMR thì không trả.
- **Không mất phí MoneroP2P:** nhận tiền, gửi đến địa chỉ của chính bạn, stagenet và gửi trên Arbitrum (ở đó bạn chỉ trả phí mạng).

## Cách bắt đầu

1. Vào [monerop2p.app/vi/wallet](/vi/wallet/) và chọn kho của trình duyệt.
2. Tạo ví với mật khẩu dài, riêng.
3. **Chép seed 25 từ ra giấy.** Đó là cách duy nhất để khôi phục tiền.
4. Nhận XMR bằng địa chỉ phụ trong «Nhận», hoặc mua từ **Khám phá**.

Chưa có Monero? Xem [mọi cách mua XMR](/vi/buy-monero/) hoặc hướng dẫn [cách tạo ví Monero](/vi/guides/how-to-create-a-monero-wallet/).

## Câu hỏi thường gặp

### MoneroP2P Wallet là gì?
Ví Monero không lưu ký dạng tiện ích cho Chrome, Brave, Edge, Opera và Firefox, kèm tài khoản Arbitrum One cho USDT và ETH từ cùng một seed.

### Có tiện ích Monero cho Chrome không?
Có. MoneroP2P Wallet chạy trên Chrome và các trình duyệt Chromium khác, cũng như Firefox. Nó chạy wallet2, ví Monero chính thức, biên dịch sang WebAssembly.

### Ví Monero trên trình duyệt có an toàn không?
Khóa được mã hóa, ví tự khóa và tiện ích không tải mã từ xa.

### Giá bao nhiêu?
Miễn phí. Gửi XMR trả phí mạng cộng 0,25% cho MoneroP2P, hiển thị trước khi bạn xác nhận.

### Tôi có thể dùng seed ở ví khác không?
Có, seed 25 từ dùng được với Cake Wallet, Feather và ví chính thức. Khóa Arbitrum có thể xuất từ Cài đặt.

### Ví có thay thế MetaMask trên MoneroP2P không?
Có, trên monerop2p.app và fiat.monerop2p.app. Mỗi lần kết nối hay ký đều cần bạn chấp thuận.

Mã nguồn có trên [GitHub](https://github.com/juanjobs39-cloud/xmrp2p/tree/main/wallet). Dùng crypto có rủi ro: hãy đọc [cảnh báo rủi ro](/vi/risk-notice/).

[Xem MoneroP2P Wallet →](/vi/wallet/)

Không muốn cài gì? Mỗi tài khoản P2P Fiat nay có sẵn ví web không lưu ký: [ví Monero và USDT trong tài khoản của bạn](/vi/news/non-custodial-monero-and-usdt-wallet-in-your-account/).
