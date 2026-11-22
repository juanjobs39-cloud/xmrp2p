---
key: what-is-monero
lang: vi
slug: what-is-monero
title: Monero là gì và khác Bitcoin thế nào
description: "Monero (XMR) riêng tư theo mặc định: che giấu người gửi, người nhận và số tiền. Khác biệt với Bitcoin về quyền riêng tư, phát hành và cách dùng."
published: 2026-10-24
updated: 2026-10-24
order: 5
related: [monero-wallet, atomic-swap]
---

**Trả lời ngắn:** Monero (XMR) là tiền mã hóa mặc định che giấu ai gửi, ai nhận và bao nhiêu. Ngược lại, trên Bitcoin mọi địa chỉ và số tiền đều công khai và bất kỳ ai cũng có thể lần theo dòng tiền. Monero tồn tại từ năm 2014 và là mã nguồn mở.

## Khác biệt chính

| | Monero (XMR) | Bitcoin (BTC) |
|---|---|---|
| Người gửi | Ẩn (chữ ký vòng) | Công khai |
| Người nhận | Ẩn (địa chỉ dùng một lần) | Công khai |
| Số tiền | Ẩn (RingCT) | Công khai |
| Quyền riêng tư | Luôn bật | Tùy chọn và hạn chế |
| Thời gian khối | Khoảng 2 phút | Khoảng 10 phút |
| Phát hành | Phát hành đuôi nhỏ vĩnh viễn từ 2022 | Giới hạn 21 triệu |
| Hợp đồng thông minh | Không | Script hạn chế |

## Cách đạt được quyền riêng tư

- **Chữ ký vòng (ring signatures):** giao dịch của bạn được trộn với các đầu ra khác trên chuỗi, nên không biết đâu là đầu ra thật.
- **Địa chỉ ẩn (stealth addresses):** mỗi khoản thanh toán đi đến một địa chỉ dùng một lần; địa chỉ công khai của bạn không bao giờ xuất hiện trên chuỗi.
- **RingCT:** số tiền được mã hóa, nhưng mạng vẫn xác minh không có tiền nào được tạo ra từ hư không.

## Tính hoán đổi (fungibility)

Vì lịch sử không hiển thị, mỗi XMR đều có thể thay thế cho bất kỳ XMR nào khác. Với các coin minh bạch, một số đơn vị có thể bị từ chối vì lịch sử của chúng.

## Khóa xem

Monero cho phép bạn chia sẻ **khóa xem (view key)**, cho thấy các khoản đã nhận mà không cho phép chi tiêu. MoneroP2P dùng nó để người mua kiểm tra XMR đã đến địa chỉ chung.

## Cần lưu ý

- Một số sàn tập trung đã hủy niêm yết Monero ở một số khu vực. Vì vậy các phương thức không qua trung gian, như atomic swap, rất quan trọng.
- Quyền riêng tư không miễn trừ bạn khỏi luật pháp nước mình.

Tiếp theo: [cách tạo ví Monero](/vi/guides/how-to-create-a-monero-wallet/).
