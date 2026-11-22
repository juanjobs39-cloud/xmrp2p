---
key: about
lang: vi
title: Giới thiệu MoneroP2P
description: "MoneroP2P là gì, tình trạng hiện tại và cách dự án được tài trợ (một khoản phí trên mỗi giao dịch hoàn tất)."
updated: 2026-10-24
---

**Trả lời ngắn:** MoneroP2P là dự án mã nguồn mở để đổi USDT sang Monero không qua trung gian, bằng atomic swap chạy trong trình duyệt. Dự án chạy bằng tiền thật trên Arbitrum One + Monero (tối đa 100 USDT mỗi lần hoán đổi); hợp đồng đã được xác minh bằng Halmos, Aderyn và Slither và chưa có kiểm toán bên ngoài.

## Chúng tôi xây dựng gì

Ứng dụng web, hợp đồng thông minh, lõi mật mã và chương trình mà các maker chạy. Chúng tôi không giữ tiền và không lưu khóa của người dùng.

## Nguồn tài trợ

Hợp đồng thu một khoản phí theo phần trăm khi giao dịch hoàn tất. Phần trăm được cố định khi triển khai hợp đồng và bị giới hạn ở mức 1% trong mã, không ai có thể thay đổi. Hoàn tiền không bị tính phí. Các giao dịch tức thì qua Trocador có biên 1% cho MoneroP2P nằm sẵn trong báo giá bạn thấy; không có phí riêng.

## Tình trạng

- Chạy bằng tiền thật từ tháng 10/2026 (tối đa 100 USDT mỗi lần hoán đổi), kèm chế độ thử trên testnet.
- Hợp đồng đã được xác minh bằng Halmos, Aderyn và Slither và công bố trên Sourcify.
- Còn thiếu: kiểm toán bên ngoài.

## Ghi công

Giao thức dựa trên công trình của AthanorLabs và các nghiên cứu trước đó của COMIT và dự án Farcaster. Bằng chứng DLEQ dùng cùng cấu trúc với eigenwallet.

## Mã nguồn

[github.com/juanjobs39-cloud/xmrp2p](https://github.com/juanjobs39-cloud/xmrp2p) (giấy phép AGPL-3.0).
