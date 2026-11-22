---
key: usdt-networks
lang: vi
slug: usdt-trc20-vs-erc20-vs-l2
title: "USDT TRC-20 vs ERC-20 vs L2: nên dùng mạng nào"
description: "Khác biệt giữa USDT trên Tron (TRC-20), Ethereum (ERC-20) và các mạng lớp 2 như Arbitrum: phí, tốc độ, tương thích và rủi ro."
published: 2026-10-24
updated: 2026-10-24
order: 3
related: [common-mistakes, swap-usdt-xmr]
---

**Trả lời ngắn:** đó là cùng một đồng đô la số của Tether, nhưng trên các mạng riêng biệt không trộn lẫn. Khi giao dịch, hãy dùng mạng nơi USDT của bạn đang nằm và nơi dịch vụ đang hoạt động. Mạng lớp 2 (như Arbitrum) thường rẻ hơn Ethereum, và Tron được dùng rộng rãi ở châu Á và Mỹ Latinh, nhưng phí thay đổi theo thời gian: hãy kiểm tra trong ví trước khi gửi.

## Khác biệt chính

| | Tron (TRC-20) | Ethereum (ERC-20) | Arbitrum và các L2 khác |
|---|---|---|---|
| Định dạng địa chỉ | Bắt đầu bằng `T` | `0x…` | `0x…` (giống Ethereum) |
| Đồng trả phí | TRX (năng lượng và băng thông) | ETH | ETH (trên L2) |
| Chi phí điển hình | Thay đổi; tùy năng lượng sẵn có | Thường cao nhất | Thường thấp |
| Ví phổ biến | TronLink và khác | MetaMask và tương thích | MetaMask và tương thích |
| Tether có thể đóng băng? | Có | Có | Có |

> Chúng tôi không đưa con số phí vì phí thay đổi theo mức tắc nghẽn và quyết định của từng mạng. Ví sẽ hiển thị chi phí chính xác trước khi bạn ký.

## Chúng có phải cùng một đồng không?

Cùng giá trị, khác mạng. USDT trên Tron không thể gửi thẳng đến địa chỉ Ethereum: bạn cần sàn hoặc cầu nối (bridge). Gửi sai mạng là một trong [những lỗi thường gặp nhất](/vi/guides/common-mistakes-when-sending-crypto/).

## MoneroP2P dùng mạng nào?

- **Hiện tại:** Arbitrum One, với USDT (USD₮0) cho phép ủy quyền nạp bằng một chữ ký, không cần giao dịch phê duyệt thêm. Chế độ thử dùng Arbitrum Sepolia (testnet).
- **Đang đánh giá:** Tron. Hợp đồng đã biên dịch được cho Tron nhưng vẫn cần thử nghiệm trên testnet của nó; Tron có vài điểm đặc thù (ví dụ USDT của nó trả về giá trị bất ngờ khi chuyển) mà hợp đồng đã xử lý.

## Cách chọn

1. **USDT của bạn đang ở đâu?** Chuyển giữa các mạng tốn phí và thời gian.
2. **Bạn có đồng trả phí không?** Không có ETH (hoặc TRX), bạn không thể ký.
3. **Dịch vụ hỗ trợ gì?** Chỉ dùng các mạng đang hoạt động trong ứng dụng.
4. **Bạn cần nhanh đến đâu?** L2 xác nhận trong vài giây; Monero mất lâu hơn để xác nhận XMR.

## Rủi ro chung của tất cả

Tether có thể đóng băng địa chỉ trên tất cả các mạng này. MoneroP2P dùng hợp đồng riêng cho mỗi giao dịch để một lần đóng băng không ảnh hưởng các giao dịch khác, nhưng rủi ro vẫn tồn tại. Đọc [cảnh báo rủi ro](/vi/risk-notice/).
