---
key: wallet
lang: vi
title: "MoneroP2P Wallet: ví Monero (XMR) không lưu ký cho trình duyệt"
description: "Tiện ích miễn phí cho Chrome, Brave, Edge và Firefox. Khóa Monero không bao giờ rời thiết bị của bạn; mua XMR bằng USDT hoặc tiền địa phương ngay trong ví."
updated: 2026-11-05
keywords:
  - ví monero
  - ví xmr
  - tiện ích monero chrome
  - ví monero trên trình duyệt
  - ví monero firefox
  - ví monero không lưu ký
faq:
  - q: "MoneroP2P Wallet có lưu khóa của tôi trên máy chủ không?"
    a: "Không. Seed và khóa được tạo và lưu, đã mã hóa, chỉ trong trình duyệt của bạn. Không có tài khoản, không đăng ký và không phân tích. Node của MoneroP2P chỉ nhận truy vấn blockchain và các giao dịch đã ký sẵn."
  - q: "Nếu tôi mất thiết bị hoặc gỡ tiện ích thì sao?"
    a: "Khôi phục ví bằng seed 25 từ trong MoneroP2P Wallet hoặc bất kỳ ví Monero tương thích nào, như Cake Wallet, Feather hay ví chính thức."
  - q: "Ví có tương thích với các ví Monero khác không?"
    a: "Có. Ví dùng seed 25 từ tiêu chuẩn của Monero, nên bạn có thể nhập vào ví khác và ngược lại."
  - q: "Tôi có thể dùng node riêng không?"
    a: "Có. Trong Cài đặt bạn có thể nhập URL node của mình (https, hoặc http://127.0.0.1 cho node cục bộ)."
  - q: "Giá bao nhiêu?"
    a: "Tiện ích miễn phí và mã nguồn mở (AGPL-3.0). Mỗi lần chuyển XMR trả phí mạng Monero cộng 0,25% phí MoneroP2P, hiển thị riêng trước khi bạn xác nhận. Nhận tiền và gửi đến địa chỉ của chính bạn không mất phí MoneroP2P."
---

**MoneroP2P Wallet** là ví Monero (XMR) chạy dưới dạng tiện ích trình duyệt. Khóa của bạn được tạo và nằm trên thiết bị của bạn, mã hóa bằng mật khẩu. Ngay trong ví, bạn có thể mua XMR bằng USDT hoặc bằng tiền địa phương qua các dịch vụ của MoneroP2P.

## Bạn có thể làm gì

- **Tạo hoặc khôi phục** ví bằng seed 25 từ tiêu chuẩn của Monero.
- **Nhận tiền** với một địa chỉ phụ mới cho mỗi khoản thanh toán, kèm mã QR, để không ai liên kết được các khoản thanh toán của bạn.
- **Gửi tiền** với phí chính xác hiển thị trước khi xác nhận và bản tóm tắt rõ ràng về nơi nhận.
- **Khám phá:** mở [sàn đổi USDT sang XMR](/vi/app/) (đã điền sẵn địa chỉ của bạn) và [P2P Fiat](https://fiat.monerop2p.app/en/app/) chỉ với một cú bấm, để mua bằng chuyển khoản, tiền mặt hoặc phương thức địa phương khác.
- **USDT và ETH trên Arbitrum:** một tài khoản Arbitrum One được tạo từ cùng seed. Trên monerop2p.app và P2P Fiat, ví tự kết nối (không cần MetaMask) và điền địa chỉ Monero của bạn; mỗi chữ ký hay lần chuyển đều cần bạn chấp thuận trong cửa sổ của tiện ích.

## Cách ví bảo vệ bạn

| Bảo vệ | Tác dụng |
|---|---|
| Không lưu ký | Seed không bao giờ rời thiết bị; không ai khác có thể di chuyển XMR của bạn. |
| Mã hóa mạnh | Mật khẩu được chuyển thành khóa bằng Argon2id (64 MiB) và ví được mã hóa bằng XChaCha20-Poly1305. |
| Tự khóa | Tự khóa sau 15 phút không hoạt động (có thể chỉnh) và khi bạn đóng trình duyệt. |
| Không có mã từ xa | Toàn bộ mã nằm trong tiện ích, với chính sách bảo mật (CSP) nghiêm ngặt. |
| Chống đầu độc địa chỉ | Cảnh báo nếu bạn dán một địa chỉ trông giống địa chỉ đã dùng nhưng không trùng khớp. |
| Có thể kiểm chứng | Gói được dựng theo cách tái lập được: bất kỳ ai cũng có thể kiểm tra nó khớp với mã nguồn. |

## Trước khi bắt đầu

1. Chép seed **ra giấy** và cất kỹ: đó là cách duy nhất để lấy lại tiền.
2. Dùng mật khẩu dài và riêng cho tiện ích.
3. Thử với số tiền nhỏ trước.

Chưa có XMR? Xem [mọi cách mua Monero](/vi/buy-monero/).
