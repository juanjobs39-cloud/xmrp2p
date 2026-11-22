---
key: swap-usdt-xmr
lang: vi
slug: how-to-swap-usdt-for-monero-without-intermediaries
title: Cách đổi USDT sang Monero không qua trung gian
description: "Từng bước: đổi USDT lấy XMR bằng atomic swap ngay từ trình duyệt, không cần tài khoản và không ai giữ tiền của bạn."
published: 2026-10-24
updated: 2026-10-24
order: 1
related: [atomic-swap, monero-wallet, closed-tab, common-mistakes]
howto:
  name: Đổi USDT sang Monero bằng atomic swap
  totalTime: PT1H
  steps:
    - name: Chuẩn bị ví Monero
      text: Tạo ví Monero và sao chép địa chỉ nhận. Ở chế độ thử, đó phải là địa chỉ stagenet.
    - name: Mở ứng dụng và chọn chào giá
      text: Chọn chào giá của một maker, nhập số USDT và địa chỉ Monero của bạn.
    - name: Đặt mật khẩu và tải tệp khôi phục
      text: Chọn mật khẩu ít nhất 10 ký tự và tải tệp đã mã hóa. Bắt buộc trước khi nạp.
    - name: Nạp USDT
      text: Kết nối ví (MetaMask hoặc tương thích) và ký lệnh nạp vào hợp đồng.
    - name: Chờ và xác nhận
      text: Ứng dụng kiểm tra XMR mà maker khóa. Khi đã kiểm tra xong, xác nhận bằng setReady.
    - name: Nhận XMR
      text: Khi maker nhận tiền, ứng dụng ghép hai nửa khóa và gửi XMR đến địa chỉ của bạn.
---

**Trả lời ngắn:** mở ứng dụng, chọn một chào giá, nhập địa chỉ Monero, tải tệp khôi phục, nạp USDT từ ví và chờ. Ứng dụng kiểm tra XMR, yêu cầu bạn xác nhận và cuối cùng gửi XMR đến địa chỉ của bạn. Nếu có sự cố, ứng dụng yêu cầu bạn hoàn USDT. Toàn bộ quy trình thường mất 30 đến 60 phút.

> MoneroP2P chạy bằng tiền thật trên **Arbitrum One + Monero** (tối đa 100 USDT mỗi lần) và có chế độ thử trên **testnet** (Arbitrum Sepolia và Monero stagenet). Các bước giống nhau ở cả hai.

## Trước khi bắt đầu

| Bạn cần | Lấy ở đâu |
|---|---|
| Ví trình duyệt có USDT | MetaMask hoặc ví tương thích EVM |
| Một ít ETH trên cùng mạng | Để trả gas cho 2 hoặc 3 giao dịch |
| Một địa chỉ Monero | [Cách tạo ví Monero](/vi/guides/how-to-create-a-monero-wallet/) |
| 30 đến 60 phút để tab mở | Hoặc tệp khôi phục để quay lại sau |

## Từng bước

### Bước 1: Chọn chào giá

Ứng dụng hiển thị chào giá của các maker: giá USDT cho mỗi XMR và số tiền tối thiểu, tối đa. Mỗi maker tự đặt giá và giá thay đổi theo thị trường; ứng dụng hiển thị chính xác số XMR trước khi bạn nạp.

### Bước 2: Nhập địa chỉ và mật khẩu

- **Địa chỉ Monero:** nơi bạn sẽ nhận XMR. Kiểm tra kỹ; chuyển tiền là không thể đảo ngược.
- **Mật khẩu:** bảo vệ tệp khôi phục. Nếu quên, không ai khôi phục được.

### Bước 3: Tải tệp khôi phục

Ứng dụng không cho nạp nếu thiếu tệp này. Tệp chứa nửa khóa của bạn, đã mã hóa. Với nó, bạn có thể tiếp tục giao dịch từ bất kỳ trình duyệt nào ([phải làm gì nếu bạn đóng tab](/vi/guides/what-to-do-if-you-closed-the-tab/)).

### Bước 4: Nạp USDT

Kết nối ví. Nếu token hỗ trợ, bạn ký một ủy quyền và nạp trong một giao dịch duy nhất; nếu không, bạn phê duyệt số tiền trước. USDT đi vào một hợp đồng chỉ giải phóng theo quy tắc của giao dịch.

### Bước 5: Chờ kiểm tra và xác nhận

Maker khóa XMR vào địa chỉ chung và gửi bằng chứng thanh toán. Ứng dụng kiểm tra số tiền và số xác nhận của mạng Monero. Khi mọi thứ ổn, nút **Xác nhận** xuất hiện. Khi bạn xác nhận, maker có thể nhận tiền.

Nếu XMR không đến hoặc số tiền thấp hơn, ứng dụng yêu cầu bạn **hoàn tiền** trước hạn t0. Hãy làm: sau hạn đó bạn không thể hoàn tiền cho đến hạn cuối.

### Bước 6: Nhận XMR

Khi maker nhận USDT, họ tiết lộ nửa khóa của mình. Ứng dụng ghép nó với nửa của bạn và gửi XMR đến địa chỉ của bạn. Ví hiển thị sau vài xác nhận.

## Chi phí

- **Phí nền tảng:** một phần trăm USDT, hợp đồng thu khi giao dịch hoàn tất, tối đa 1%.
- **Gas** trên mạng USDT để nạp và xác nhận (và hoàn tiền nếu cần).
- **Phí mạng Monero** khi gửi XMR đến địa chỉ của bạn.
- **Biên của maker**, đã gồm trong giá của họ.

Phí mạng thay đổi theo mức tắc nghẽn; hãy kiểm tra trong ví trước khi ký.

## Nếu có sự cố

| Vấn đề | Làm gì |
|---|---|
| Maker không phản hồi | Bạn chưa nạp gì: chọn chào giá khác |
| Bạn đã đóng tab | Mở lại ứng dụng và dùng tệp khôi phục |
| XMR không đến | Chờ; nếu t0 đến gần, ứng dụng sẽ yêu cầu bạn hoàn tiền |
| Bạn hết gas | Kiếm một ít ETH trên mạng đó và thử lại |

Trước khi dùng dịch vụ, hãy đọc [cảnh báo rủi ro](/vi/risk-notice/).
