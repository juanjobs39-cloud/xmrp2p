---
key: privacy
lang: vi
title: Chính sách quyền riêng tư
description: "MoneroP2P xử lý dữ liệu gì (gần như không có), điều gì công khai trên chuỗi, proxy node thấy gì và cách giảm mức độ lộ thông tin."
updated: 2026-12-01
---

**Trả lời ngắn:** chúng tôi không có tài khoản, không dùng cookie hay công cụ phân tích và không lưu khóa của bạn. Một số dữ liệu vốn công khai (giao dịch trên chuỗi USDT) và máy chủ của chúng tôi xử lý dữ liệu kỹ thuật tối thiểu để hoạt động. Ngoại lệ là các sàn tức thì qua Trocador, được giải thích bên dưới.

## Những gì chúng tôi KHÔNG thu thập

- Tên, email, số điện thoại hay giấy tờ tùy thân.
- Cookie theo dõi hay công cụ phân tích của bên thứ ba.
- Khóa riêng, cụm seed hay nội dung tệp khôi phục của bạn.

## Máy chủ của chúng tôi xử lý gì (Cloudflare)

| Dữ liệu | Mục đích | Thời gian lưu |
|---|---|---|
| Địa chỉ IP | Giới hạn lạm dụng và chặn theo khu vực | Chúng tôi không lưu với giao dịch MoneroP2P; Cloudflare có thể ghi lại theo chính sách của họ |
| Thông điệp giao thức công khai (khóa công khai, bằng chứng DLEQ, khóa xem) | Giúp bạn và maker hoàn tất giao dịch | Phòng tự xóa sau 3 ngày |
| Chào giá của maker | Hiển thị sổ lệnh | Khi chào giá còn hiệu lực |

## Sàn tức thì qua Trocador

Khi không có maker MoneroP2P nào đáp ứng số tiền của bạn, ứng dụng có thể hiển thị báo giá từ các sàn tức thì qua [Trocador](https://trocador.app). Lựa chọn này hoạt động khác:

- Sàn bạn chọn thực hiện giao dịch, không phải MoneroP2P, và bạn gửi USDT đến địa chỉ của sàn đó. Đây là dịch vụ có lưu ký với điều khoản và xếp hạng KYC riêng.
- Máy chủ của chúng tôi yêu cầu báo giá và tạo giao dịch thay bạn. Các sàn trên Trocador yêu cầu khi bạn **tạo** giao dịch, chúng tôi phải lưu **địa chỉ IP, ngôn ngữ trình duyệt và thông tin trình duyệt/thiết bị (user agent)** gắn với ID giao dịch, để có thể trả lời các yêu cầu của cơ quan thực thi pháp luật mà Trocador chuyển đến.
- Chúng tôi lưu dữ liệu này **vô thời hạn**, theo khuyến nghị của Trocador, vì các yêu cầu như vậy có thể đến rất lâu sau giao dịch. Dữ liệu không dùng cho việc gì khác và không bao giờ được chia sẻ, trừ khi trả lời yêu cầu như vậy.
- Chỉ xem báo giá thì không lưu gì. Giao dịch với maker MoneroP2P không bao giờ lưu dữ liệu này.
- Để tránh điều đó, hãy dùng maker MoneroP2P, hoặc vào thẳng Trocador (khi đó Trocador tự lưu dữ liệu theo điều khoản của họ). Tor hoặc VPN giúp giảm những gì IP của bạn tiết lộ.

## Điều gì công khai trên chuỗi

- Khoản nạp USDT, địa chỉ ví EVM của bạn và các sự kiện của hợp đồng đều công khai trên mạng USDT.
- Trên Monero, giao dịch riêng tư theo thiết kế, nhưng khóa xem chung của giao dịch cho phép cả hai bên thấy địa chỉ chung.

## Proxy node Monero

Nếu bạn dùng proxy của chúng tôi, nó thấy trình duyệt của bạn truy vấn gì (ví dụ bạn kiểm tra giao dịch nào). Để tránh điều đó, hãy dùng node riêng.

## Lưu trữ trong trình duyệt

Ứng dụng lưu một bản sao **đã mã hóa** của giao dịch đang diễn ra trong trình duyệt, với cùng mật khẩu của tệp khôi phục. Bạn có thể xóa bằng cách xóa dữ liệu của trang.

## Tiện ích MoneroP2P Wallet

Tiện ích **không thu thập hay gửi bất kỳ dữ liệu cá nhân nào**: không tài khoản, không phân tích, không đo lường từ xa. Seed, khóa và lịch sử được lưu **đã mã hóa chỉ trong trình duyệt của bạn** (Argon2id và XChaCha20-Poly1305) và không bao giờ rời khỏi đó. Để đồng bộ, tiện ích kết nối đến node Monero bạn chọn (mặc định là proxy của chúng tôi, mô tả ở trên); node đó thấy các truy vấn blockchain và giao dịch đã ký bạn gửi, không thấy khóa. Gỡ tiện ích sẽ xóa toàn bộ dữ liệu của nó.

Với tài khoản Arbitrum, tiện ích truy vấn RPC công khai của Arbitrum (arb1.arbitrum.io; sepolia-rollup.arbitrum.io khi thử nghiệm), nơi thấy địa chỉ Arbitrum công khai và giao dịch đã ký của bạn, không bao giờ thấy khóa. Trên monerop2p.app và fiat.monerop2p.app, tiện ích chỉ chia sẻ tài khoản hoặc địa chỉ Monero với trang nếu bạn chấp thuận, và bạn có thể ngắt kết nối trong Cài đặt.

**Đổi (tùy chọn).** Nếu bạn dùng tab “Đổi” của tiện ích, báo giá và giao dịch được yêu cầu từ API của chúng tôi (api.monerop2p.app), API này làm việc với Trocador. Áp dụng giống như các giao dịch Trocador trong ứng dụng: khi giao dịch được tạo, chúng tôi lưu IP, ngôn ngữ và trình duyệt gắn với ID của nó, theo yêu cầu của các sàn đó. Danh sách giao dịch của bạn được lưu mã hóa trong trình duyệt. Nếu bạn không dùng “Đổi”, tiện ích không kết nối đến API của chúng tôi.

## Thông báo P2P Fiat (tùy chọn)

Nếu bạn bật thông báo trên fiat.monerop2p.app, chúng tôi lưu địa chỉ đăng ký mà trình duyệt cung cấp, gắn với tài khoản P2P của bạn, để báo cho bạn về yêu cầu và thay đổi trong lệnh khi ứng dụng đang đóng. Thông báo đi qua dịch vụ push của trình duyệt (Google, Mozilla, Apple hoặc Microsoft) và trống rỗng: không mang số tiền, biệt danh hay chi tiết lệnh; nội dung do trang thêm vào. Bạn có thể tắt bất cứ lúc nào và đăng ký sẽ bị xóa. Nếu bạn không bật, không có gì được lưu.

Bạn cũng có thể kết nối bot Telegram của P2P Fiat từ "Tài khoản". Chúng tôi chỉ lưu ID cuộc trò chuyện của bạn với bot và ngôn ngữ, gắn với tài khoản P2P. Tin nhắn cho biết loại thông báo (ví dụ "yêu cầu mới" hoặc "người mua đã đánh dấu đã thanh toán") kèm liên kết đến lệnh: không bao giờ có số tiền, biệt danh hay thông tin thanh toán. Telegram, với tư cách dịch vụ nhắn tin, thấy bạn dùng bot và các tin nhắn đó. Nếu bạn trả lời yêu cầu bằng nút "Chấp nhận" hoặc "Từ chối", bot ghi nhận giống như trên web. Gửi /stop cho bot, hoặc "Ngắt kết nối Telegram" trong ứng dụng, sẽ xóa liên kết; chặn bot cũng vậy. Các nút của bot mở ứng dụng bên trong Telegram. Khi mở theo cách đó, Telegram chuyển cho trang một số thông tin tài khoản Telegram của bạn (như tên); ứng dụng xóa chúng ngay khi khởi động và không bao giờ gửi đến máy chủ của chúng tôi. Tài khoản P2P, khóa và chữ ký ký quỹ vẫn nằm trên thiết bị của bạn, giống như trong trình duyệt. Cảnh báo quảng cáo mới (/alerts trong bot) hoạt động không cần tài khoản: chúng tôi lưu chat_id, ngôn ngữ và bộ lọc bạn chọn (mua hay bán, và loại tiền), và “Tắt cảnh báo” hoặc /stop sẽ xóa chúng. Cảnh báo chỉ mang dữ liệu đã công khai trên chợ. Nếu bạn mở sàn đổi từ bot (/swap), chúng tôi lưu cùng giao dịch một mã cho phép báo tiến độ trong cuộc trò chuyện đó (chỉ trạng thái, không có số tiền hay địa chỉ); mã bị xóa cùng giao dịch.

## Liên hệ

[@MoneroP2PFiatBot](https://t.me/MoneroP2PFiatBot?start=support) (/support)
