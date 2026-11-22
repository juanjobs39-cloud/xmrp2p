---
key: real-money-launch
lang: vi
slug: monerop2p-is-live-with-real-money
title: MoneroP2P đã chạy bằng tiền thật
description: "Từ ngày 26/10/2026 bạn có thể đổi USDT sang Monero bằng tiền thật trên Arbitrum One: không lưu ký, không tài khoản, tối đa 100 USDT mỗi lần."
published: 2026-10-30
---

**Tóm tắt:** từ **ngày 26/10/2026**, MoneroP2P chạy bằng tiền thật. Bạn có thể đổi USDT (USD₮0 trên Arbitrum One) sang Monero bằng atomic swap chạy trong trình duyệt, không cần tài khoản và không ai giữ tiền của bạn. Mỗi giao dịch tối đa **100 USDT**, do chính hợp đồng áp đặt.

## Có gì thay đổi

Trước đây nền tảng chỉ chạy trên mạng thử nghiệm. Giao dịch tiền thật đầu tiên hoàn tất trọn vẹn vào ngày 26/10: người mua nạp USDT, maker khóa XMR, người mua xác nhận và nhận Monero, còn hợp đồng trả tiền cho maker. Từ hôm đó chế độ tiền thật là mặc định của trang.

Chế độ thử trên testnet vẫn còn cho ai muốn thử mà không chịu rủi ro.

## Chúng tôi bảo vệ tiền của bạn thế nào

- **Không ai giữ tiền.** USDT của bạn nằm trong hợp đồng dành riêng cho giao dịch của bạn, không có chức năng quản trị. Hợp đồng hoặc trả cho maker khi bạn đã có thể nhận XMR, hoặc hoàn USDT nếu có sự cố.
- **Hợp đồng đã xác minh.** Vượt qua xác minh ký hiệu bằng **Halmos** (7/7 thuộc tính được chứng minh cho mọi đầu vào) và phân tích tĩnh bằng **Aderyn** (0 phát hiện mức cao) và **Slither** (không có phát hiện mức trung bình hay cao). Mã nguồn được xác minh trên **Sourcify**: [`0x88fc05Cb07C5b69fbed1F7B1c1F784Cd26e99535`](https://arbiscan.io/address/0x88fc05Cb07C5b69fbed1F7B1c1F784Cd26e99535).
- **Giới hạn 100 USDT mỗi lần.** Chưa có kiểm toán bên ngoài, nên chúng tôi giới hạn số tiền một giao dịch có thể đặt vào rủi ro. Giới hạn nằm trong hợp đồng và không ai nâng được nếu không triển khai hợp đồng mới.
- **Mã nguồn mở** (AGPL-3.0) trên [GitHub](https://github.com/juanjobs39-cloud/xmrp2p); mã băm SHA-256 của mọi tệp trên trang được công bố để bạn kiểm chứng những gì mình tải.

## Chi phí

Phí nền tảng là **0,5%**, do maker trả khi nhận tiền. Bạn chỉ trả gas Arbitrum cho lần nạp và xác nhận, và phí mạng Monero khi nhận. Giá của mỗi maker đã gồm biên của họ; ứng dụng hiển thị chính xác số XMR trước khi bạn nạp.

## Tin khác trong mấy tuần qua

- **Chế độ xem đơn giản:** nhập số USDT bạn gửi, bấm "Đổi" và xem mọi chào giá sắp xếp theo số XMR bạn nhận.
- **Hơn 100 USDT hoặc không có maker:** ứng dụng hiển thị báo giá của các sàn tức thì qua Trocador. Lựa chọn này hoạt động khác (sàn giữ giao dịch); chúng tôi giải thích trong [chính sách quyền riêng tư](/vi/privacy/).
- **Làm maker từ trình duyệt**, không cần cài gì: tab đang mở là máy chủ của bạn. [Cách trở thành maker](/vi/become-a-maker/).
- **Nhiều ngôn ngữ**, nay có cả tiếng Việt.

## Sắp tới

- Kiểm toán hợp đồng bên ngoài, giúp chúng tôi nâng giới hạn mỗi giao dịch.
- Thêm maker để lúc nào cũng có chào giá.
- Đánh giá các mạng USDT khác như Tron.
