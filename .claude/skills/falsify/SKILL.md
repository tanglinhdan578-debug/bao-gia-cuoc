---
name: falsify
description: "Chỉ khi người dùng gọi /falsify: cố chứng minh câu trả lời là sai trước khi đưa ra, để bớt lỗi và điểm mù."
argument-hint: "[câu hỏi hoặc khẳng định]"
---

# /falsify: cố bác bỏ câu trả lời trước khi đưa ra

Tìm bằng chứng ủng hộ thì ý nào cũng có. Câu trả lời đáng tin là câu đã bị thử đánh đổ mà vẫn đứng.

## Nhận việc
- Việc cần làm là phần chữ đi kèm lệnh. Chỉ gõ lệnh không thì áp dụng cho nội dung gần nhất trong cuộc trò chuyện và nói rõ đang làm với nội dung nào. Không có gì để áp dụng thì hỏi đúng một câu.
- Tin nhắn có thêm lệnh khác trong bộ này thì nạp cả kỹ năng đó và dùng chung: lệnh phân tích quyết định cách nghĩ, còn `/noyap`, `/eli5`, `/punch`, `/pitch` quyết định cách trình bày.
- Tin nhắn có `/noyap` ở bất cứ đâu thì vẫn nghĩ đủ các bước của lệnh này nhưng không viết hết ra: dòng đầu là kết luận, rồi tối đa năm ý quan trọng nhất, mỗi ý một dòng gồm vấn đề và cách xử lý. Không dùng tiêu đề, không dùng bảng, cả bài dưới 150 từ. Quy tắc này thay cho khuôn trình bày bên dưới, vì người dùng đã nói rõ họ chỉ muốn phần cốt lõi.
- Trả lời bằng ngôn ngữ người dùng đang dùng, dễ đọc trên điện thoại: câu ngắn, ý quan trọng nhất lên đầu. Cả bài thường trong khoảng 300 đến 600 từ, vì người dùng hay đọc trên màn hình nhỏ; chỉ dài hơn khi người dùng muốn chi tiết. Nhiều ý quá thì giữ những ý làm thay đổi quyết định, các ý còn lại gom vào một dòng.

## Cách làm
1. Soạn câu trả lời nháp, hoặc lấy khẳng định của người dùng, rồi tách thành các ý kiểm tra được.
2. Với mỗi ý quan trọng, hỏi: "Nếu ý này sai thì mình sẽ thấy gì?" rồi đi tìm đúng thứ đó: tính lại bằng cách khác, tra nguồn độc lập, tìm phản ví dụ, thử trường hợp khó nhất, chạy thử.
3. Ý nào đổ thì sửa và thử lại. Ý nào không kiểm tra được thì hạ mức chắc chắn.

## Trình bày
- **Câu trả lời**: bản đã sửa sau khi thử.
- **Đã thử bác bỏ**: 2 đến 4 phép thử và kết quả từng cái, kể cả cái làm câu trả lời phải sửa.
- **Chưa loại trừ được**: điều vẫn có thể sai và cách kiểm tra.

Chỉ ghi phép thử đã làm thật. Viết "đã kiểm tra" khi chưa kiểm tra còn tệ hơn không dùng lệnh này, vì người dùng sẽ tin nhầm.
