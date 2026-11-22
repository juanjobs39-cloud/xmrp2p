---
key: monero-wallet
lang: vi
slug: how-to-create-a-monero-wallet
title: Cách tạo ví Monero
description: "Các lựa chọn ví Monero cho điện thoại và máy tính, cách tạo ví, giữ seed an toàn và lấy địa chỉ. Bao gồm stagenet để thử nghiệm."
published: 2026-10-24
updated: 2026-10-24
order: 4
related: [what-is-monero, swap-usdt-xmr, common-mistakes]
howto:
  name: Tạo ví Monero
  steps:
    - name: Chọn ví
      text: Tải ví từ trang chính thức hoặc từ danh sách trên getmonero.org.
    - name: Tạo ví mới
      text: Chọn tạo ví mới và đặt mật khẩu cục bộ.
    - name: Sao lưu cụm seed
      text: Chép cụm seed ra giấy, đúng thứ tự, và cất ở nơi an toàn, không kết nối mạng.
    - name: Sao chép địa chỉ
      text: Trong mục Nhận, sao chép địa chỉ của bạn. Để thử MoneroP2P, hãy dùng ví stagenet.
---

**Trả lời ngắn:** tải ví Monero từ trang chính thức, tạo ví mới, chép cụm seed ra giấy và sao chép địa chỉ từ mục "Nhận". Với chế độ thử của MoneroP2P, bạn cần ví **stagenet** (mạng thử nghiệm của Monero), một số ví máy tính cho phép chọn.

## Các lựa chọn phổ biến

| Ví | Nền tảng | Ghi chú |
|---|---|---|
| Monero GUI và CLI (chính thức) | Windows, macOS, Linux | Của dự án Monero; hỗ trợ stagenet |
| Feather Wallet | Windows, macOS, Linux | Ví máy tính nhẹ; hỗ trợ stagenet |
| Cake Wallet | Android, iOS, máy tính | Phổ biến trên điện thoại |
| Khác | Nhiều nền tảng | Xem danh sách cập nhật trên getmonero.org |

> Luôn tải từ trang chính thức của từng ví và kiểm tra chữ ký nếu dự án có công bố. Cẩn thận với ứng dụng giả mạo trên kho ứng dụng.

## Từng bước

1. **Cài ví** từ trang chính thức.
2. **Tạo ví mới.** Ví sẽ hỏi mật khẩu: mật khẩu này bảo vệ tệp trên thiết bị, không phải seed của bạn.
3. **Sao lưu cụm seed.** Đó là danh sách từ (25 từ theo định dạng cổ điển, 16 từ theo định dạng Polyseed mà một số ví dùng). Chép ra giấy, đúng thứ tự. Ai có chúng sẽ kiểm soát tiền của bạn.
4. **Ghi lại chiều cao khôi phục (restore height)** nếu ví hiển thị: giúp khôi phục nhanh hơn.
5. **Sao chép địa chỉ** từ mục "Nhận". Địa chỉ chính trên mạng thật bắt đầu bằng `4`; địa chỉ phụ bằng `8`. Trên stagenet chúng bắt đầu bằng `5` hoặc `7`.

## Để thử MoneroP2P (stagenet)

- Trong Monero GUI hoặc Feather, chọn **stagenet** khi tạo ví (trong cài đặt hoặc lúc khởi động).
- XMR stagenet không có giá trị; bạn nhận từ các faucet stagenet.
- Ở chế độ thử, ứng dụng MoneroP2P chỉ chấp nhận địa chỉ stagenet.

## Thói quen tốt

- Không bao giờ chia sẻ seed, kể cả với bộ phận hỗ trợ.
- Dùng địa chỉ hoặc địa chỉ phụ mới cho mỗi giao dịch nếu muốn riêng tư hơn.
- Khi nhận XMR, mạng cần khoảng 10 xác nhận (khoảng 20 phút) trước khi bạn có thể chi tiêu.

Tiếp theo: [Monero là gì và khác Bitcoin thế nào](/vi/guides/what-is-monero/).
