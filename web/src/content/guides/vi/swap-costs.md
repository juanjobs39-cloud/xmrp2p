---
key: swap-costs
lang: vi
slug: how-much-does-it-cost-to-swap-usdt-for-monero
title: Đổi USDT sang Monero thực sự tốn bao nhiêu
description: "Bạn trả gì khi đổi USDT sang XMR: biên giá, phí, gas và phí mạng. Cách tính tổng chi phí và so sánh các lựa chọn bằng một con số duy nhất."
published: 2026-10-30
updated: 2026-10-30
order: 10
related: [buy-xmr-no-kyc, swap-usdt-xmr, usdt-networks]
---

**Trả lời ngắn:** tổng chi phí đổi USDT sang Monero gồm bốn phần: **biên giá** (bạn nhận bao nhiêu XMR so với giá thị trường), **phí dịch vụ**, **gas** trên mạng USDT và **phí mạng Monero**. Để so sánh, bạn không cần cộng tất cả: chỉ cần xem **bạn nhận bao nhiêu XMR cho cùng một số USDT**. Bên nào cho nhiều XMR hơn thì rẻ hơn.

## Bốn phần của chi phí

| Phần | Là gì | Mức điển hình |
|---|---|---|
| Biên giá | Chênh lệch giữa giá thị trường và giá bạn được chào | Phần lớn nhất; tùy người bán |
| Phí dịch vụ | Khoản nền tảng hoặc sàn thu | Thay đổi; đôi khi đã nằm trong giá |
| Gas | Khoản mạng USDT thu cho giao dịch của bạn | Trên Arbitrum, thường vài xu đô la |
| Phí mạng Monero | Khoản Monero thu để gửi XMR cho bạn | Thường chỉ một phần nhỏ của một xu |

Biên và phí thường **nằm sẵn trong báo giá**, nên bạn không thấy riêng. Vì vậy con số quan trọng là số XMR cuối cùng.

## Cách tính chi phí thật

1. Tra **giá tham chiếu** của XMR theo USDT trên một trang giá.
2. Chia số tiền bạn gửi cho giá đó: đó là số XMR bạn sẽ nhận nếu không có chi phí.
3. So sánh với số được chào. Chênh lệch, tính theo phần trăm, là tổng chi phí của bạn.

**Ví dụ với số liệu giả định**, chỉ để minh họa phép tính: nếu XMR có giá 300 USDT và bạn gửi 50 USDT, không có chi phí bạn sẽ nhận 0,1667 XMR.

| Lựa chọn | Bạn nhận | Tổng chi phí |
|---|---|---|
| A | 0,1625 XMR | 2,5% |
| B | 0,1640 XMR | 1,6% |

Lựa chọn B rẻ hơn kể cả khi "phí" quảng cáo của nó cao hơn: điều quan trọng là số XMR về ví bạn.

## Chi phí trên MoneroP2P

- **Phí nền tảng: 0,5%**, do maker trả khi họ nhận USDT. Giá mỗi maker công bố đã gồm biên của họ; ứng dụng hiển thị chính xác số XMR **trước khi** bạn nạp.
- **Gas trên Arbitrum One:** bạn trả cho lần nạp và lần xác nhận (và hoàn tiền nếu cần). Ví hiển thị chi phí chính xác trước khi bạn ký.
- **Phí mạng Monero:** trừ khi XMR được gửi cho bạn.
- **Hoàn tiền không mất phí nền tảng**; chỉ tốn gas.

Trong chế độ xem đơn giản của [ứng dụng](/vi/app/), bạn nhập số USDT gửi và thấy mọi báo giá sắp xếp theo số XMR nhận được, nên việc so sánh đã được làm sẵn.

## Chi phí ban đầu không thấy

- **Chuyển USDT giữa các mạng.** Nếu USDT của bạn trên Tron hoặc Ethereum mà dịch vụ dùng Arbitrum, chuyển nó tốn phí và thời gian. Đôi khi còn tốn hơn chính giao dịch đổi. [Khác biệt giữa các mạng](/vi/guides/usdt-trc20-vs-erc20-vs-l2/).
- **Tỷ giá thả nổi hay cố định.** Ở sàn tức thì, tỷ giá **thả nổi** có thể thay đổi trong lúc khoản nạp đến; tỷ giá **cố định** bảo đảm số tiền nhưng thường cho ít XMR hơn.
- **Số tiền nhỏ.** Gas và phí mạng gần như cố định, nên chiếm tỷ trọng lớn hơn ở giao dịch nhỏ.
- **Thời gian.** Giao dịch mất một giờ khiến bạn chịu biến động giá. Trên MoneroP2P số XMR được chốt khi bạn yêu cầu giao dịch.

## Mẹo để trả ít hơn

- Luôn so sánh theo **số XMR nhận được**, không theo phí quảng cáo.
- Đổi từ **mạng nơi USDT của bạn đang nằm**, nếu dịch vụ hỗ trợ.
- Tránh số tiền quá nhỏ nếu có thể gom thành khoản lớn hơn (tối đa 100 USDT mỗi lần trên MoneroP2P).
- Giữ một ít **ETH trên Arbitrum** để trả gas, khỏi phải mua vội.

Nếu chưa chắc nên dùng lựa chọn nào, hãy bắt đầu với [cách mua Monero không cần KYC](/vi/guides/how-to-buy-monero-without-kyc/).
