---
key: closed-tab
lang: vi
slug: what-to-do-if-you-closed-the-tab
title: Phải làm gì nếu bạn đóng tab giữa chừng giao dịch
description: "Cách tiếp tục giao dịch MoneroP2P bằng tệp khôi phục, điều gì xảy ra với thời hạn t0 và t1 và khi nào bạn phải hoàn tiền."
published: 2026-10-24
updated: 2026-10-24
order: 6
related: [swap-usdt-xmr, atomic-swap]
howto:
  name: Tiếp tục giao dịch bằng tệp khôi phục
  totalTime: PT5M
  steps:
    - name: Mở ứng dụng
      text: Mở ứng dụng MoneroP2P trên bất kỳ trình duyệt nào, tốt nhất là trên cùng thiết bị.
    - name: Chọn Tiếp tục
      text: Bấm "Tiếp tục" và tải lên tệp khôi phục (hoặc dùng bản sao trong trình duyệt này nếu bạn đã lưu ở đây).
    - name: Nhập mật khẩu
      text: Nhập mật khẩu bạn đã dùng để mã hóa tệp.
    - name: Làm theo thao tác ứng dụng hiển thị
      text: Ứng dụng đọc trạng thái hợp đồng và cho bạn biết nên xác nhận, chờ, hoàn tiền hay nhận XMR.
---

**Trả lời ngắn:** mở lại ứng dụng, bấm "Tiếp tục", tải lên tệp khôi phục và nhập mật khẩu. Ứng dụng sẽ đọc hợp đồng và cho bạn biết phải làm gì. **Hãy làm càng sớm càng tốt:** nếu XMR chưa được kiểm tra và hạn t0 đã gần, bạn phải hoàn tiền kịp thời.

## Điều gì xảy ra khi tab đang đóng

Không có gì mất ngay, nhưng đồng hồ của hợp đồng vẫn chạy:

| Thời điểm | Điều có thể xảy ra | Bạn làm gì khi quay lại |
|---|---|---|
| Trước t0 | Maker có thể đã khóa XMR | Ứng dụng kiểm tra; bạn xác nhận hoặc hoàn tiền |
| Giữa t0 và t1 | Maker có thể nhận tiền (nếu đã khóa XMR) | Nếu họ đã nhận, ứng dụng gửi XMR cho bạn |
| Sau t1 | Nếu maker chưa nhận | Bạn hoàn lại USDT |

**Rủi ro:** nếu bạn không quay lại trước t0 và maker *không* khóa XMR, hợp đồng vẫn cho phép họ nhận tiền giữa t0 và t1. Vì vậy việc quay lại sớm, hoặc không đóng tab, rất quan trọng.

## Nếu maker đã nhận tiền

Khi nhận tiền, maker đã tiết lộ nửa khóa của họ trên chuỗi. Với tệp khôi phục, ứng dụng dựng lại khóa đầy đủ và gửi XMR đến địa chỉ của bạn, kể cả nhiều ngày sau. Việc này không có thời hạn.

## Nếu bạn làm mất tệp

- Nếu bạn dùng **cùng trình duyệt** và chưa xóa dữ liệu, ứng dụng đã giữ một bản sao mã hóa: bấm "Tiếp tục" và nhập mật khẩu mà không cần tải tệp.
- Nếu bạn mất cả tệp **và** trình duyệt, không có cách nào khôi phục nửa khóa của bạn. Chúng tôi không có nó.

## Mẹo

- Giữ tệp ở hai nơi (ví dụ máy tính và USB).
- Dùng mật khẩu bạn nhớ được.
- Nếu có thể, để tab mở cho đến khi giao dịch hoàn tất.

Tiếp theo: [cách đổi USDT sang Monero không qua trung gian](/vi/guides/how-to-swap-usdt-for-monero-without-intermediaries/).
