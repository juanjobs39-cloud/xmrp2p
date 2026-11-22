---
key: atomic-swap
lang: vi
slug: what-is-an-atomic-swap
title: Atomic swap là gì và vì sao an toàn
description: "Atomic swap đổi coin giữa hai chuỗi không qua trung gian: hoặc cả hai bên hoàn tất, hoặc không bên nào. Cách hoạt động giữa USDT và Monero."
published: 2026-10-24
updated: 2026-10-24
order: 2
related: [swap-usdt-xmr, comparison, what-is-monero]
---

**Trả lời ngắn:** atomic swap là giao dịch giữa hai loại tiền mã hóa trên các chuỗi khác nhau, trong đó không bên nào có thể giữ tiền của bên kia. Gọi là "nguyên tử" vì nó không thể chia cắt: hoặc cả hai lệnh chuyển đều hoàn tất, hoặc cả hai bị hủy. Sự an toàn không dựa vào việc tin ai, mà vào mật mã học và một hợp đồng có thời hạn.

## Ý tưởng trong một câu

Mỗi bên khóa tiền của mình sao cho **cách duy nhất để được trả là tiết lộ chiếc khóa mà bên kia cần** để lấy phần của họ.

## Cách hoạt động giữa USDT và Monero

Monero không có hợp đồng thông minh, nên giao thức dùng hai thành phần:

1. **Một địa chỉ Monero chung**, có khóa riêng được chia làm hai nửa: người mua XMR giữ một nửa và người bán giữ nửa kia. Không ai chi tiêu được chỉ với một nửa.
2. **Một hợp đồng trên mạng USDT** giữ USDT và chỉ trả cho người bán nếu họ tiết lộ nửa khóa của mình.

Khi người bán nhận USDT, nửa khóa của họ được công khai trên chuỗi; người mua dùng nó để hoàn thiện khóa và lấy XMR. Nếu người bán không bao giờ khóa XMR, người mua lấy lại USDT.

## Vì sao an toàn

| Rủi ro trong giao dịch | Atomic swap xử lý thế nào |
|---|---|
| Bên kia không gửi | Bạn có thể hoàn tiền trong thời hạn |
| Bên kia nhận tiền mà không giao | Để nhận tiền, họ phải tiết lộ khóa giúp bạn lấy XMR |
| Bên lưu ký biến mất | Không có bên lưu ký: chỉ có hợp đồng và khóa chia đôi |
| Bên kia dùng khóa khác nhau trên mỗi chuỗi | Bằng chứng mật mã (DLEQ) cho thấy đó là cùng một khóa |

## Những gì bạn phải lưu ý

- **Thời hạn.** Atomic swap an toàn nếu mỗi bên hành động kịp thời. Trên MoneroP2P, nếu XMR chưa được kiểm tra trước hạn t0, bạn phải hoàn tiền.
- **Tệp khôi phục.** Nếu bạn đóng trình duyệt, bạn cần nó để hoàn tất hoặc hoàn tiền.
- **Phần mềm.** Sự an toàn phụ thuộc vào việc mã chạy đúng; hợp đồng của MoneroP2P đã được xác minh bằng công cụ tự động nhưng chưa có kiểm toán bên ngoài.

## Đôi chút lịch sử

Atomic swap đã được bàn đến với Bitcoin từ đầu những năm 2010. Với Monero, vốn không có script, các giao thức khóa chia đôi đã được phát triển: của COMIT (nay là eigenwallet) cho Bitcoin, và của AthanorLabs cho Ethereum, nền tảng mà MoneroP2P xây dựng trên đó.

Tiếp theo: [cách đổi USDT sang Monero không qua trung gian](/vi/guides/how-to-swap-usdt-for-monero-without-intermediaries/).
