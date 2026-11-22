---
key: security
lang: vi
title: Bảo mật của MoneroP2P
description: "Vì sao không ai giữ tiền của bạn, hoàn tiền hoạt động thế nào, có những rủi ro gì và cách kiểm chứng mã. Đã xác minh bằng Halmos, Aderyn và Slither."
updated: 2026-10-27
---

**Trả lời ngắn:** trên MoneroP2P không ai giữ tiền. USDT của bạn nằm trong một hợp đồng chỉ giải phóng tiền theo quy tắc công khai, còn XMR nằm ở một địa chỉ không ai di chuyển được nếu thiếu một trong hai nửa khóa. Nền tảng chạy bằng tiền thật trên Arbitrum One + Monero, **tối đa 100 USDT mỗi lần hoán đổi do hợp đồng áp đặt**. Hợp đồng đã được xác minh bằng Halmos, Aderyn và Slither và mã nguồn được công bố trên Sourcify; chưa có kiểm toán bên ngoài, vì vậy mỗi giao dịch bị giới hạn.

## Vì sao không ai giữ tiền của bạn

- **USDT** nằm trong một hợp đồng dành riêng cho giao dịch của bạn. Hợp đồng không có chức năng quản trị: cả chúng tôi lẫn maker đều không thể rút ra, trừ qua `claim` và `refund`.
- **XMR** nằm ở một địa chỉ chung. Maker không thể lấy lại nếu thiếu nửa khóa của bạn, và bạn không thể lấy nếu thiếu nửa của họ.
- **Khóa của bạn** được tạo trong trình duyệt và không bao giờ gửi đến máy chủ của chúng tôi. Backend từ chối mọi thông điệp chứa khóa riêng đầy đủ.

## Hoàn tiền hoạt động thế nào

| Tình huống | Điều gì xảy ra |
|---|---|
| Maker không nạp XMR | Bạn hoàn tiền trước t0 (ứng dụng sẽ yêu cầu) |
| Maker nạp thiếu XMR | Bạn không xác nhận và hoàn tiền trước t0 |
| Bạn đã xác nhận mà maker không nhận | Bạn hoàn tiền từ t1 |
| Bạn đã đóng tab | Quay lại với [tệp khôi phục](/vi/guides/what-to-do-if-you-closed-the-tab/) |

## Rủi ro bạn nên biết

1. **Thời hạn.** Nếu XMR không đến mà bạn không hoàn tiền kịp, bạn có thể mất USDT. Ứng dụng sẽ cảnh báo, nhưng nó phải đang mở hoặc bạn phải quay lại với tệp.
2. **Tệp khôi phục.** Không có nó và mật khẩu, bạn không thể nhận XMR hay hoàn tiền. Chúng tôi không thể khôi phục giúp bạn.
3. **USDT bị đóng băng.** Tether có thể đóng băng địa chỉ. Mỗi giao dịch dùng một hợp đồng riêng, nhưng rủi ro vẫn tồn tại.
4. **Chưa có kiểm toán bên ngoài.** Hợp đồng đã qua xác minh tự động (Halmos, Aderyn, Slither), nhưng phần mềm vẫn có thể có lỗi. Giới hạn 100 USDT mỗi lần hoán đổi hạn chế mức rủi ro của từng giao dịch.
5. **Quyền riêng tư.** Proxy node Monero thấy những gì trình duyệt của bạn truy vấn. Bạn có thể dùng node riêng.

## Cách chúng tôi bảo vệ ứng dụng

- **Content Security Policy** nghiêm ngặt: ứng dụng chỉ chạy mã của chính nó.
- **Subresource Integrity** cho script và style, và tính toàn vẹn của lõi mật mã được kiểm tra trước khi dùng.
- **Không có script bên thứ ba**, không phân tích, không cookie.
- **Bản dựng có thể kiểm chứng:** chúng tôi công bố `SHA256SUMS` cho mọi tệp và một bản sao trên IPFS.

## Kiểm toán

Hợp đồng đã được xác minh bằng các công cụ mở, miễn phí: **Halmos** (xác minh ký hiệu, 7/7 thuộc tính được chứng minh cho mọi đầu vào), **Aderyn** (0 phát hiện mức cao) và **Slither** (không có phát hiện mức trung bình hay cao). Mã nguồn được xác minh trên **Sourcify** (khớp chính xác). Báo cáo: [docs/AUDITORIA-GRATUITA.md](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/docs/AUDITORIA-GRATUITA.md). Kiểm toán bên ngoài vẫn đang chờ; phạm vi đã chuẩn bị nằm trong [docs/AUDITORIA.md](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/docs/AUDITORIA.md).

## Mã nguồn và báo cáo lỗi

Mã nguồn mở (AGPL-3.0): [github.com/juanjobs39-cloud/xmrp2p](https://github.com/juanjobs39-cloud/xmrp2p). Để báo cáo lỗ hổng, hãy dùng báo cáo riêng tư của GitHub như mô tả trong `SECURITY.md`.
