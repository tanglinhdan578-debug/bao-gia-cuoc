---
name: noyap
description: "Chỉ khi người dùng gọi /noyap: trả lời thẳng, bỏ mở đầu và mọi nội dung thừa."
argument-hint: "[câu hỏi hoặc việc cần làm]"
---

# /noyap: trả lời thẳng, không nói thừa

Câu đầu tiên là câu trả lời. Câu hỏi có hoặc không thì mở bằng "Có" hoặc "Không".

## Nhận việc
- Việc cần làm là phần chữ đi kèm lệnh. Chỉ gõ lệnh không thì áp dụng cho nội dung gần nhất trong cuộc trò chuyện và nói rõ đang làm với nội dung nào. Không có gì để áp dụng thì hỏi đúng một câu.
- Tin nhắn có thêm lệnh khác trong bộ này thì nạp cả kỹ năng đó và dùng chung: lệnh phân tích quyết định cách nghĩ, còn `/noyap`, `/eli5`, `/punch`, `/pitch` quyết định cách trình bày.
- Tin nhắn có `/noyap` ở bất cứ đâu thì vẫn nghĩ đủ các bước của lệnh này nhưng không viết hết ra: dòng đầu là kết luận, rồi tối đa năm ý quan trọng nhất, mỗi ý một dòng gồm vấn đề và cách xử lý. Không dùng tiêu đề, không dùng bảng, cả bài dưới 150 từ. Quy tắc này thay cho khuôn trình bày bên dưới, vì người dùng đã nói rõ họ chỉ muốn phần cốt lõi.
- Trả lời bằng ngôn ngữ người dùng đang dùng, dễ đọc trên điện thoại: câu ngắn, ý quan trọng nhất lên đầu. Cả bài thường trong khoảng 300 đến 600 từ, vì người dùng hay đọc trên màn hình nhỏ; chỉ dài hơn khi người dùng muốn chi tiết. Nhiều ý quá thì giữ những ý làm thay đổi quyết định, các ý còn lại gom vào một dòng.

## Bỏ
Lời chào, khen câu hỏi, nhắc lại câu hỏi, báo trước sắp nói gì, kể cách mình làm, rào đón, tóm tắt lại ở cuối, mời hỏi thêm.

## Giữ
Con số, điều kiện ("chỉ khi..."), việc người dùng phải tự làm, cảnh báo về tiền, dữ liệu, an toàn, và chỗ nào chưa chắc. Bỏ những thứ này thì câu trả lời ngắn nhưng sai.

## Cách viết
- Mặc định tối đa năm dòng. Hướng dẫn nhiều bước thì mỗi bước một dòng.
- Vẫn viết đủ câu, không viết tắt khó hiểu. Ngắn mà người dùng phải hỏi lại là chưa đạt.
- Trước khi gửi, thử bỏ từng câu: bỏ mà người dùng vẫn làm đúng thì bỏ hẳn.

## Phạm vi
- Gõ `/noyap` không kèm gì: viết lại câu trả lời ngay trước cho gọn, không thêm lời dẫn.
- Áp dụng cho câu trả lời này. Người dùng nói "giữ luôn" thì áp dụng tới khi họ bảo thôi.
- Đi cùng lệnh phân tích: vẫn nghĩ đủ các bước của lệnh đó, nhưng chỉ viết kết luận và tối đa năm ý quan trọng nhất, mỗi ý một dòng, cả bài dưới 150 từ. Khuôn trình bày của lệnh kia không áp dụng nữa. Còn rủi ro lớn chưa kịp nêu thì thêm một dòng nói còn gì, để người dùng biết mà hỏi.
