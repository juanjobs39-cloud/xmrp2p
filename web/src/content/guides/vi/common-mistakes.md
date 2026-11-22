---
key: common-mistakes
lang: vi
slug: common-mistakes-when-sending-crypto
title: Những lỗi thường gặp khi gửi crypto (và cách tránh)
description: "Sai mạng, thiếu memo hoặc tag, số tiền tối thiểu, hết gas, địa chỉ bị đầu độc và phê duyệt không giới hạn: cách tránh mất tiền."
published: 2026-10-24
updated: 2026-10-24
order: 7
related: [usdt-networks, monero-wallet, swap-usdt-xmr]
---

**Trả lời ngắn:** những lỗi đắt giá nhất là gửi sai mạng, quên memo hoặc tag mà sàn yêu cầu, gửi dưới mức tối thiểu, hết gas và sao chép địa chỉ giả. Hãy kiểm tra mạng, địa chỉ đầy đủ và số tiền trước khi ký: giao dịch không thể đảo ngược.

## Lỗi 1: Gửi sai mạng

Cùng một token có trên nhiều mạng (ví dụ USDT trên Tron, Ethereum và Arbitrum). Nếu bạn gửi trên mạng mà bên nhận không hỗ trợ, tiền có thể mất hoặc phải giải cứu tốn kém.

**Cách tránh:** xác nhận mạng với bên nhận. Ứng dụng MoneroP2P chỉ hiển thị các mạng đang hoạt động.

## Lỗi 2: Quên memo, tag hoặc payment ID

Một số sàn dùng chung một địa chỉ cho nhiều khách hàng và nhận diện bạn bằng memo hoặc tag. Thiếu nó, khoản nạp có thể không được ghi nhận cho ai.

**Cách tránh:** nếu sàn hiển thị memo hoặc tag, luôn điền vào. Với Monero, các sàn thường cấp cho bạn địa chỉ phụ riêng và bạn không cần payment ID.

## Lỗi 3: Gửi dưới mức tối thiểu

Sàn và dịch vụ có mức nạp tối thiểu. Dưới mức đó, khoản nạp có thể không được ghi có. Trên MoneroP2P mỗi chào giá hiển thị mức tối thiểu và tối đa.

## Lỗi 4: Hết gas

Để chuyển USDT bạn cần coin của mạng (ETH, TRX…). Không có nó, bạn không thể nạp hay hoàn tiền.

**Cách tránh:** trước khi giao dịch, giữ đủ cho ít nhất 3 giao dịch (nạp, xác nhận và có thể hoàn tiền).

## Lỗi 5: Địa chỉ bị đầu độc và mã độc bộ nhớ tạm

Kẻ tấn công gửi số tiền rất nhỏ từ các địa chỉ trông giống địa chỉ của bạn để bạn sao chép từ lịch sử. Một số mã độc tráo địa chỉ bạn sao chép.

**Cách tránh:** sao chép địa chỉ từ nguồn gốc (không phải lịch sử) và so sánh đầy đủ phần đầu **và** phần cuối.

## Lỗi 6: Phê duyệt không giới hạn

Một số ứng dụng xin quyền chi tiêu số token không giới hạn của bạn. Nếu ứng dụng đó bị xâm nhập, nó có thể rút sạch số dư.

**Cách tránh:** chỉ phê duyệt đúng mức cần. MoneroP2P phê duyệt chính xác số tiền của giao dịch.

## Lỗi 7: Tin "bộ phận hỗ trợ" tự liên hệ với bạn

Không bên hợp pháp nào hỏi seed, tệp khôi phục hay yêu cầu tiền để "mở khóa" thứ gì đó.

## Danh sách kiểm tra nhanh trước khi ký

- [ ] Mạng đã đúng chưa?
- [ ] Địa chỉ đầy đủ có khớp không?
- [ ] Số tiền có trên mức tối thiểu không?
- [ ] Tôi có đủ gas không?
- [ ] Tôi đã lưu tệp khôi phục chưa (trên MoneroP2P)?
