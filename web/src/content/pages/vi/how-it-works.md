---
key: how
lang: vi
title: Cách đổi USDT sang Monero hoạt động trên MoneroP2P
description: "Atomic swap đổi USDT của bạn lấy XMR không qua trung gian: một hợp đồng giữ USDT và chỉ giải phóng khi bạn có thể nhận XMR. Giải thích đơn giản và kỹ thuật."
updated: 2026-10-24
---

**Trả lời ngắn:** USDT của bạn nằm trong một hợp đồng thông minh chỉ có thể trả cho người bán nếu họ tiết lộ một bí mật. Chính bí mật đó là nửa khóa bạn còn thiếu để mở địa chỉ Monero nơi người bán đã để XMR. Vì vậy giao dịch là "nguyên tử": hoặc cả hai bên hoàn tất, hoặc không bên nào. Nếu có sự cố, hợp đồng hoàn lại USDT cho bạn.

## Cho người mới

Hãy hình dung một chiếc két có hai ổ khóa:

1. **Bạn và người bán (maker) cùng tạo một địa chỉ Monero**, mỗi người chỉ giữ một nửa khóa. Không ai di chuyển được tiền trong đó nếu thiếu một nửa.
2. **Bạn nạp USDT vào hợp đồng.** Hợp đồng biết cách kiểm tra nửa khóa của maker, nhưng không biết nó là gì.
3. **Maker nạp XMR** vào địa chỉ chung. Ứng dụng kiểm tra đúng số tiền đã đến.
4. **Bạn xác nhận** trong hợp đồng rằng mọi thứ đều ổn.
5. **Maker nhận USDT**, và để làm vậy phải đưa nửa khóa của họ cho hợp đồng, hợp đồng sẽ công khai nó trên chuỗi.
6. **Ứng dụng lấy nửa khóa đó**, ghép với nửa của bạn và gửi XMR đến địa chỉ của bạn.

Nếu maker không bao giờ nạp XMR, bạn không xác nhận và lấy lại USDT bằng lệnh hoàn tiền.

## Bạn cần gì

| Bạn cần | Để |
|---|---|
| Ví trình duyệt (MetaMask hoặc tương thích) có USDT | Nạp vào hợp đồng |
| Một ít coin của mạng (ví dụ ETH trên Arbitrum) | Trả gas |
| Một địa chỉ Monero | Nhận XMR ([cách tạo ví](/vi/guides/how-to-create-a-monero-wallet/)) |
| Tệp khôi phục có mật khẩu | Tiếp tục nếu bạn đóng tab |

## Hai thời hạn (t0 và t1)

| Thời điểm | Bạn có thể | Maker có thể |
|---|---|---|
| Trước **t0**, chưa xác nhận | Xác nhận hoặc hoàn tiền | Không gì cả |
| Sau khi xác nhận, hoặc giữa **t0** và **t1** | Chờ | Nhận tiền (tiết lộ bí mật của họ) |
| Từ **t1** | Hoàn tiền | Không gì cả |

**Quan trọng:** nếu bạn không xác nhận cũng không hoàn tiền trước t0, hợp đồng cho phép maker nhận tiền dù họ chưa từng nạp XMR. Vì vậy ứng dụng tự động yêu cầu bạn hoàn tiền khi XMR chưa được kiểm tra lúc t0 đến gần, và vì vậy bạn phải giữ tệp khôi phục.

## Giải thích kỹ thuật

- **Nửa khóa.** Mỗi bên chọn một số vô hướng 252 bit `s`. Khóa chi tiêu của địa chỉ chung là `S_taker + S_maker` (ed25519); khóa xem là `v_taker + v_maker`.
- **Bằng chứng DLEQ.** Mỗi bên chứng minh, mà không tiết lộ, rằng cùng một `s` đứng sau khóa ed25519 (Monero) và một khóa secp256k1, đó là thứ hợp đồng kiểm tra. Chúng tôi dùng cấu trúc `sigma_fun`, giống eigenwallet.
- **Hợp đồng.** Mỗi giao dịch một escrow (bản sao EIP-1167) lưu `keccak(s_maker·G)` và `keccak(s_taker·G)`. `claim(s_maker)` và `refund(s_taker)` kiểm tra bí mật bằng một thủ thuật `ecrecover`. Các khung thời gian của chúng không bao giờ chồng lên nhau.
- **Kiểm tra XMR.** Maker gửi ID giao dịch và khóa giao dịch; ứng dụng kiểm tra khoản thanh toán bằng `check_tx_key` mà không cần đồng bộ cả một ví.
- **Quét tiền.** Khi bí mật của maker xuất hiện trong sự kiện `Claimed`, ứng dụng tính `s_taker + s_maker` và gửi XMR đến địa chỉ của bạn.

Thiết kế đầy đủ nằm trong [tài liệu kiến trúc](https://github.com/juanjobs39-cloud/xmrp2p/blob/main/docs/ARQUITECTURA.md) (tiếng Tây Ban Nha) và dựa trên giao thức của AthanorLabs.
