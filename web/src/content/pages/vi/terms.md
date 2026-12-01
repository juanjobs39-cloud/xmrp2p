---
key: terms
lang: vi
title: Điều khoản sử dụng
description: "Điều kiện dùng MoneroP2P: swap không lưu ký, sàn đổi tức thì có bảo đảm MoneroP2P, P2P Fiat, phí và trách nhiệm."
updated: 2026-12-01
---

**Tóm tắt:** MoneroP2P cung cấp ba dịch vụ: atomic swap không lưu ký, sàn đổi tức thì với các sàn đối tác qua Trocador và chợ P2P Fiat. Giao dịch đổi tức thì có **Bảo đảm MoneroP2P**: nếu bạn không nhận được thứ đã mua và sàn không hoàn tiền, chúng tôi trả lại số bạn đã gửi. Bạn chịu trách nhiệm về khóa, địa chỉ của mình và việc tuân thủ luật pháp nước bạn. Nếu có khác biệt, bản tiếng Anh được ưu tiên.

## Dịch vụ

- **Atomic swap (USDT ↔ XMR).** Giao diện web và phần mềm mã nguồn mở để giao dịch với các đối tác độc lập (maker). Chúng tôi không phải một bên của giao dịch, không giữ tiền và không thể đảo ngược giao dịch.
- **Sàn đổi tức thì (crypto ↔ XMR).** Chúng tôi lấy báo giá từ các sàn đối tác qua Trocador và tạo giao dịch cho bạn. Sàn bạn chọn nhận khoản nạp và gửi coin; trong vài phút sàn giữ tiền, không phải MoneroP2P.
- **P2P Fiat (fiat.monerop2p.app).** Chợ giữa người với người để mua bán XMR bằng tiền địa phương. Mỗi lệnh dùng ký quỹ multisig Monero 2 trên 3 với trọng tài do MoneroP2P vận hành. Việc trả tiền diễn ra ngoài nền tảng. Không có giới hạn mỗi lệnh: mỗi tin đăng tự đặt mức tối thiểu và tối đa. Tin đăng chính thức của MoneroP2P trên chợ này dùng sàn đổi tức thì.

## Tình trạng thử nghiệm

Atomic swap chạy bằng tiền thật trên Arbitrum One (USDT) và Monero, tối đa 100 USDT mỗi swap do hợp đồng áp đặt. Cũng có chế độ luyện tập trên mạng thử nghiệm (testnet); token thử nghiệm không có giá trị. Hợp đồng đã được kiểm tra bằng công cụ tự động (Halmos, Aderyn, Slither) nhưng chưa có kiểm toán độc lập.

<a id="guarantee"></a>

## Bảo đảm MoneroP2P

**Phạm vi.** Các giao dịch đổi tức thì tạo trên sàn đổi của monerop2p.app và trên tin đăng chính thức của MoneroP2P trong P2P Fiat.

**Khi nào áp dụng.** Nếu bạn đã gửi khoản nạp đúng như giao dịch hướng dẫn, không nhận được thứ đã mua và sàn không hoàn tiền, MoneroP2P trả lại số bạn đã gửi. Không có mức tối đa. Chúng tôi trả bằng đúng coin bạn đã gửi hoặc giá trị tương đương bằng coin khác đã thỏa thuận với bạn, vào một địa chỉ của bạn.

**Cách yêu cầu.**

1. Liên hệ trong vòng **30 ngày** kể từ khi tạo giao dịch qua [hỗ trợ Telegram](https://t.me/MoneroP2PFiatBot?start=support) (lệnh /support).
2. Ghi **ID giao dịch** và, nếu có, hash khoản nạp của bạn.
3. Trước tiên chúng tôi xử lý với sàn và Trocador. Nếu sàn không giao coin cũng không hoàn tiền, chúng tôi sẽ trả.

**Không bao gồm.**

- Địa chỉ nhận hoặc hoàn tiền do bạn nhập sai.
- Khoản nạp bằng coin hoặc mạng khác, gửi sau khi hết hạn hoặc sai số tiền, khi sàn không thể trả lại vì lý do đó.
- Tiền bị giữ trong lúc sàn đang tự xem xét (ví dụ kiểm tra tuân thủ). Chúng tôi chờ kết thúc; nếu sau đó sàn không giao cũng không hoàn tiền, bảo đảm được áp dụng.
- Tiền có nguồn gốc bất hợp pháp, người hoặc địa chỉ bị trừng phạt, hoặc hành vi lạm dụng.
- Atomic swap và lệnh P2P giữa người dùng, vốn được bảo vệ bởi hợp đồng hoặc ký quỹ và khiếu nại, không phải bởi bảo đảm này.

## Dữ liệu giao dịch đổi tức thì

Các sàn trên Trocador yêu cầu khi tạo giao dịch, chúng tôi lưu địa chỉ IP, ngôn ngữ và thông tin trình duyệt của bạn gắn với ID giao dịch. Chi tiết trong [chính sách quyền riêng tư](/vi/privacy/).

## Trách nhiệm của bạn

- Giữ tệp khôi phục và mật khẩu của nó.
- Kiểm tra các địa chỉ bạn nhập.
- Hành động trong thời hạn của hợp đồng, giao dịch hoặc lệnh.
- Tuân thủ luật pháp nước bạn, gồm cả thuế và quản lý ngoại hối.
- Không dùng dịch vụ cho hoạt động bất hợp pháp.

## Phí

- **Atomic swap:** hợp đồng thu phí phần trăm trên mỗi swap hoàn tất, tối đa 1 % theo mã.
- **Sàn đổi tức thì:** báo giá đã gồm phí của sàn và biên 1 % cho MoneroP2P. Số bạn thấy là số bạn nhận (xấp xỉ nếu tỷ giá thả nổi).
- Các mạng cũng thu phí riêng.

## Không có bảo đảm nào khác

Ngoài Bảo đảm MoneroP2P nêu trên, phần mềm được cung cấp "nguyên trạng", không có bất kỳ bảo đảm nào. Có thể có lỗi. Giá do maker, người đăng tin hoặc sàn đặt và có thể thay đổi.

## Giới hạn trách nhiệm

Ngoài Bảo đảm MoneroP2P, và trong phạm vi luật cho phép, chúng tôi không chịu trách nhiệm cho tổn thất do sử dụng phần mềm, lỗi người dùng, trễ hạn, việc tổ chức phát hành USDT đóng băng tiền, sự cố mạng hoặc node, hay hành vi của maker, người đăng tin hoặc bên thứ ba khác.

## Hạn chế khu vực

Chúng tôi có thể chặn truy cập từ một số quốc gia vì lý do pháp lý.

## Thay đổi

Chúng tôi có thể cập nhật các điều khoản này. Ngày "Cập nhật lần cuối" cho biết phiên bản hiện hành. Thay đổi không bao giờ làm giảm bảo đảm của giao dịch đã tạo trước đó.

## Liên hệ

[Hỗ trợ Telegram](https://t.me/MoneroP2PFiatBot?start=support) hoặc [trang liên hệ](/vi/contact/).
