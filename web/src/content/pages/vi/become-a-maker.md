---
key: maker
lang: vi
title: Trở thành maker
description: "Maker cung cấp XMR và hưởng biên lợi nhuận so với giá thị trường. Làm ngay từ trình duyệt mà không cần cài đặt gì, hoặc 24/7 với máy chủ của riêng bạn."
updated: 2026-10-26
---

**Trả lời ngắn:** maker giữ XMR và chào bán lấy USDT, với một biên lợi nhuận trên giá tham chiếu. Bạn có thể làm **ngay từ trình duyệt mà không cần cài đặt gì** (tab đang mở đóng vai trò máy chủ), hoặc **24/7 với máy chủ hay máy tính của riêng bạn**. Cách nào thì cũng không ai giữ tiền của bạn. Nền tảng chạy bằng tiền thật trên Arbitrum One (tối đa 100 USDT mỗi lần hoán đổi), kèm chế độ thử trên testnet.

## Hai cách làm maker

| | Trong trình duyệt (khuyên dùng) | Máy chủ riêng 24/7 |
|---|---|---|
| Dành cho | Bất kỳ ai | Maker rành kỹ thuật |
| Cài đặt | Không cần: mở [trang maker](/vi/maker/) | Python, `monero-wallet-rpc` và daemon ([hướng dẫn](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/maker/README.md)) |
| Khi nào chào bán | Khi tab còn mở trên máy tính | Mọi lúc |
| Khóa của bạn | Trong trình duyệt, mã hóa bằng mật khẩu và có bản sao lưu | Trên máy chủ của bạn |
| Nhận USDT | Thẳng về MetaMask của bạn | Về địa chỉ bạn cấu hình |

**Bắt đầu tại đây:** [Làm maker từ trình duyệt →](/vi/maker/)

## Cần gì khi dùng trình duyệt

| Yêu cầu | Chi tiết |
|---|---|
| Máy tính để tab luôn mở | Điện thoại sẽ cho tab ngủ |
| XMR để chào bán | Gửi đến địa chỉ trang cung cấp; mở khóa sau 10 xác nhận |
| Một ít ETH làm gas | Để nhận tiền; nạp bằng một cú bấm từ MetaMask |
| Mật khẩu và tệp sao lưu | Không có bản sao lưu, bạn không thể khôi phục maker ở trình duyệt khác |

## Cách đặt giá

Daemon lấy trung vị của nhiều nguồn công khai (Kraken, CoinGecko và KuCoin), bỏ báo giá nếu có nguồn lệch quá xa trung vị, rồi áp dụng biên của bạn. Bạn tự đặt:

- biên so với giá tham chiếu,
- số tiền tối thiểu và tối đa mỗi lần hoán đổi,
- mức rủi ro tối đa (lượng XMR cam kết cùng lúc),
- số giao dịch đồng thời.

## Quy tắc an toàn (trình duyệt và máy chủ)

- Không bao giờ gửi XMR khi chưa có khoản nạp hợp lệ trên chuỗi.
- Không bao giờ nhận tiền nếu chưa khóa XMR.
- Không cố nhận tiền trong những phút cuối trước t1.
- Mô phỏng mọi giao dịch trước khi gửi.
- Nếu taker hoàn tiền, tự động lấy lại XMR.

## Rủi ro cho maker

- **Biến động:** giá có thể thay đổi giữa lúc báo giá và lúc nhận tiền.
- **Sẵn sàng:** nếu bạn đóng tab (hoặc máy chủ ngừng) giữa t0 và t1, bạn sẽ không được trả; taker sẽ hoàn tiền và bạn phải quay lại để lấy lại XMR.
- **Sao lưu:** tệp sao lưu (hoặc cơ sở dữ liệu của daemon) chứa nửa khóa của mỗi giao dịch; không có nó, bạn không thể lấy lại XMR.
- **Quy định:** làm maker có thể có hệ quả pháp lý ở nước bạn. Hãy kiểm tra trước khi bắt đầu.

Không điều nào ở trên bảo đảm lợi nhuận. Hướng dẫn cài đặt đầy đủ có tại [maker/README.md](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/maker/README.md).
