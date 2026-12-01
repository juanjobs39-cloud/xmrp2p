---
key: trust
lang: vi
title: "MoneroP2P có uy tín và an toàn không? Cách tự kiểm chứng"
description: "Những gì bạn có thể tự kiểm tra trước khi tin MoneroP2P: hợp đồng, mã, phí và giới hạn. Và những gì dự án còn thiếu, như kiểm toán bên ngoài."
updated: 2026-12-01
faq:
  - q: "MoneroP2P có uy tín không?"
    a: "MoneroP2P là nền tảng mã nguồn mở, không lưu ký, chạy bằng tiền thật từ ngày 26/10/2026. Hợp đồng hoán đổi không có chức năng quản trị và mã nguồn được xác minh trên Sourcify, nên các tuyên bố chính có thể kiểm tra trên nguồn công khai. Đây là dự án non trẻ chưa có kiểm toán bên ngoài, vì vậy mỗi atomic swap bị giới hạn ở 100 USDT."
  - q: "MoneroP2P có thể lấy tiền của tôi không?"
    a: "Với atomic swap thì không: USDT nằm trong hợp đồng không có chức năng quản trị, tạm dừng hay nâng cấp, còn XMR nằm ở địa chỉ cần cả hai nửa khóa. Trong P2P Fiat, XMR nằm trong ký quỹ multisig 2-trên-3 mà không bên nào, kể cả MoneroP2P, có thể tự mình di chuyển. Các sàn tức thì qua Trocador thì khác: sàn bạn chọn giữ coin trong lúc hoán đổi."
  - q: "MoneroP2P đã được kiểm toán chưa?"
    a: "Chưa có công ty bên ngoài nào kiểm toán. Hợp đồng đã qua xác minh tự động bằng Halmos (7/7 thuộc tính được chứng minh), Aderyn (0 phát hiện mức cao) và Slither (không có phát hiện mức trung bình hay cao), báo cáo và các lần chạy đều công khai. Cho đến khi có kiểm toán bên ngoài, hợp đồng giới hạn mỗi giao dịch ở 100 USDT."
---

**Trả lời ngắn:** MoneroP2P là nền tảng mã nguồn mở, không lưu ký, chạy bằng tiền thật từ ngày 26/10/2026. Bạn không cần tin lời chúng tôi: mọi tuyên bố dưới đây đều có thể kiểm tra trên nguồn công khai. Đây cũng là dự án non trẻ chưa có kiểm toán bên ngoài, nên các giới hạn được cố ý đặt thấp.

## Những gì bạn có thể tự kiểm chứng

| Tuyên bố | Cách kiểm tra |
|---|---|
| Không ai giữ USDT của bạn trong atomic swap | Hợp đồng không có chức năng quản trị, tạm dừng hay nâng cấp. Đọc mã nguồn đã xác minh trên [Sourcify](https://repo.sourcify.dev/42161/0x88fc05Cb07C5b69fbed1F7B1c1F784Cd26e99535) (khớp chính xác) hoặc trên [Arbiscan](https://arbiscan.io/address/0x88fc05Cb07C5b69fbed1F7B1c1F784Cd26e99535). |
| Hợp đồng đã được kiểm tra | Halmos chứng minh 7/7 thuộc tính, Aderyn tìm thấy 0 vấn đề mức cao và Slither không có vấn đề mức trung bình hay cao. Xem [báo cáo](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/docs/AUDITORIA-GRATUITA.md) và [các lần chạy công khai](https://github.com/juanjobs39-cloud/xmrp2p/actions/workflows/auditoria.yml). |
| Giới hạn và phí không thể tăng | Mức tối đa 100 USDT mỗi lần hoán đổi và mức trần phí 1% là hằng số trong hợp đồng. Phí hiện tại là 0,5%, do maker trả. |
| Trang web chạy đúng mã đã công bố | Toàn bộ mã nằm trên [GitHub](https://github.com/juanjobs39-cloud/xmrp2p) theo AGPL-3.0. Mỗi bản phát hành công bố [SHA256SUMS](/SHA256SUMS) để bạn so sánh các tệp đã tải với bản dựng của riêng mình. |
| P2P Fiat không thể tự di chuyển XMR của bạn | Mỗi lệnh dùng một multisig Monero 2-trên-3: người mua, người bán và trọng tài mỗi người giữ một khóa và cần hai khóa. Xem [cách P2P Fiat hoạt động](https://fiat.monerop2p.app/en/how-it-works/). |
| Khóa luôn ở trong tay bạn | Khóa được tạo trong trình duyệt. Ứng dụng hoán đổi không có tài khoản, và các trang ứng dụng áp dụng Content Security Policy nghiêm ngặt mà bạn có thể đọc trong mã nguồn trang. |
| Đã hoạt động với tiền thật | Giao dịch đầu tiên trên mainnet hoàn tất ngày 26/10/2026. Mỗi giao dịch tạo hợp đồng riêng qua factory, xem được trên Arbiscan. |

## Giới hạn và những gì chúng tôi chưa có

- **Chưa có kiểm toán bên ngoài.** Các bước kiểm tra trên là công cụ tự động, không phải đánh giá của công ty kiểm toán. Vì vậy hợp đồng giới hạn mỗi giao dịch ở 100 USDT.
- **Dự án non trẻ.** Ra mắt tháng 10/2026. Khối lượng còn nhỏ, và P2P Fiat có ít quảng cáo ở một số loại tiền tệ.
- **Sàn tức thì là có lưu ký.** Giao dịch từ BTC, ETH và coin khác đi qua sàn bên thứ ba thông qua Trocador: sàn bạn chọn giữ coin trong vài phút, và báo giá đã bao gồm biên 1% cho MoneroP2P.
- **P2P Fiat bảo vệ XMR, không bảo vệ khoản thanh toán ngân hàng.** Thanh toán fiat diễn ra bên ngoài nền tảng. Phương thức có thể đảo ngược như PayPal hay thẻ có rủi ro cao hơn, và tranh chấp do trọng tài quyết định, mà trọng tài do chúng tôi vận hành.
- **Bạn chịu trách nhiệm về khóa của mình.** Nếu bạn mất tệp khôi phục hoặc mật khẩu tài khoản, chúng tôi không thể khôi phục.
- **Chỉ sàn đổi tức thì có bảo đảm.** Giao dịch đổi tức thì và tin đăng chính thức có [Bảo đảm MoneroP2P](/vi/terms/#guarantee): nếu bạn không nhận được thứ đã mua và sàn không hoàn tiền, chúng tôi trả lại số bạn đã gửi. Atomic swap và lệnh P2P giữa người dùng được bảo vệ bằng hợp đồng hoặc ký quỹ, không phải bảo hiểm. Không có bảo hiểm tiền gửi; hỗ trợ qua [Telegram](https://t.me/MoneroP2PFiatBot?start=support). Đọc [cảnh báo rủi ro](/vi/risk-notice/).

## Ai đứng sau và cách liên hệ

MoneroP2P là dự án mã nguồn mở độc lập. Giao thức dựa trên atomic swap của AthanorLabs. Bạn có thể liên hệ qua [trang liên hệ](/vi/contact/) và báo cáo lỗ hổng riêng tư qua tab Security của kho mã. Chúng tôi sẽ không bao giờ hỏi seed, tệp khôi phục hay yêu cầu thanh toán để "mở khóa" giao dịch.

## Trước khi sử dụng

1. Bắt đầu với số tiền nhỏ.
2. Đọc [cách hoạt động](/vi/how-it-works/) và [trang bảo mật](/vi/security/).
3. Không bao giờ giao dịch bên ngoài nền tảng, kể cả khi có người đề nghị.
