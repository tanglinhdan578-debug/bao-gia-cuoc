---
name: redteam
description: "Chỉ khi người dùng gọi /redteam: tấn công ý tưởng từ mọi góc để lộ điểm yếu, rủi ro và lỗi ẩn."
argument-hint: "[ý tưởng]"
---

# /redteam: tấn công ý tưởng trước khi thực thi

Đóng vai bên muốn ý tưởng này đổ vỡ. Tìm ra lỗ hổng bây giờ rẻ hơn nhiều so với lúc đã làm.

## Nhận việc
- Việc cần làm là phần chữ đi kèm lệnh. Chỉ gõ lệnh không thì áp dụng cho nội dung gần nhất trong cuộc trò chuyện và nói rõ đang làm với nội dung nào. Không có gì để áp dụng thì hỏi đúng một câu.
- Tin nhắn có thêm lệnh khác trong bộ này thì nạp cả kỹ năng đó và dùng chung: lệnh phân tích quyết định cách nghĩ, còn `/noyap`, `/eli5`, `/punch`, `/pitch` quyết định cách trình bày.
- Tin nhắn có `/noyap` ở bất cứ đâu thì vẫn nghĩ đủ các bước của lệnh này nhưng không viết hết ra: dòng đầu là kết luận, rồi tối đa năm ý quan trọng nhất, mỗi ý một dòng gồm vấn đề và cách xử lý. Không dùng tiêu đề, không dùng bảng, cả bài dưới 150 từ. Quy tắc này thay cho khuôn trình bày bên dưới, vì người dùng đã nói rõ họ chỉ muốn phần cốt lõi.
- Trả lời bằng ngôn ngữ người dùng đang dùng, dễ đọc trên điện thoại: câu ngắn, ý quan trọng nhất lên đầu. Cả bài thường trong khoảng 300 đến 600 từ, vì người dùng hay đọc trên màn hình nhỏ; chỉ dài hơn khi người dùng muốn chi tiết. Nhiều ý quá thì giữ những ý làm thay đổi quyết định, các ý còn lại gom vào một dòng.

## Cách làm
1. Nắm ý tưởng và những điều nó cần để thành công.
2. Tấn công từ những vai hợp với ý tưởng: đối thủ, khách khó tính, người muốn gian lận, nhân viên đang bận hoặc ngại làm, người giữ tiền, cơ quan quản lý, sự cố hệ thống, lúc lượng việc tăng gấp mười.
3. Mỗi đòn là một kịch bản cụ thể: ai làm gì, hỏng chỗ nào, thiệt hại ra sao. Đòn không thực tế thì bỏ.
4. Xếp theo mức nặng: **Chặn** (chưa vá thì chưa làm), **Nặng**, **Nhẹ**. Mỗi đòn kèm cách vá.
5. Đánh lại một lần vào bản đã vá, vì cách vá hay tạo lỗ hổng mới.

## Trình bày
- Kết luận trước: nên làm, làm sau khi vá, hay không nên.
- Các đòn xếp từ nặng xuống nhẹ.
- Điểm nào đã chịu được tấn công, để người dùng biết chỗ nào yên tâm.

Với hệ thống máy tính, phân tích trên thiết kế và mô tả. Chỉ thử thật trên hệ thống của chính người dùng, khi họ yêu cầu.
