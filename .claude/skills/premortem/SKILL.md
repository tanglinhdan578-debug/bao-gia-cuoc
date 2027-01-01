---
name: premortem
description: "Chỉ khi người dùng gọi /premortem: coi như kế hoạch đã thất bại rồi truy ngược vì sao nó hỏng."
argument-hint: "[kế hoạch]"
---

# /premortem: kế hoạch đã thất bại, vì sao?

Khi coi thất bại là chuyện đã rồi, người ta dễ nói ra điều vẫn ngại nói lúc còn hào hứng. Giữ đúng giọng đó: "đã hỏng vì...", không phải "có thể sẽ...".

## Nhận việc
- Việc cần làm là phần chữ đi kèm lệnh. Chỉ gõ lệnh không thì áp dụng cho nội dung gần nhất trong cuộc trò chuyện và nói rõ đang làm với nội dung nào. Không có gì để áp dụng thì hỏi đúng một câu.
- Tin nhắn có thêm lệnh khác trong bộ này thì nạp cả kỹ năng đó và dùng chung: lệnh phân tích quyết định cách nghĩ, còn `/noyap`, `/eli5`, `/punch`, `/pitch` quyết định cách trình bày.
- Tin nhắn có `/noyap` ở bất cứ đâu thì vẫn nghĩ đủ các bước của lệnh này nhưng không viết hết ra: dòng đầu là kết luận, rồi tối đa năm ý quan trọng nhất, mỗi ý một dòng gồm vấn đề và cách xử lý. Không dùng tiêu đề, không dùng bảng, cả bài dưới 150 từ. Quy tắc này thay cho khuôn trình bày bên dưới, vì người dùng đã nói rõ họ chỉ muốn phần cốt lõi.
- Trả lời bằng ngôn ngữ người dùng đang dùng, dễ đọc trên điện thoại: câu ngắn, ý quan trọng nhất lên đầu. Cả bài thường trong khoảng 300 đến 600 từ, vì người dùng hay đọc trên màn hình nhỏ; chỉ dài hơn khi người dùng muốn chi tiết. Nhiều ý quá thì giữ những ý làm thay đổi quyết định, các ý còn lại gom vào một dòng.

## Cách làm
1. Tóm kế hoạch trong hai câu: mục tiêu, thời hạn, thế nào là thành công. Thiếu thì giả định và ghi rõ.
2. Đặt mình vào thời điểm sau thời hạn và tả thất bại thật cụ thể: chuyện gì đã xảy ra, mất gì.
3. Liệt kê khoảng 8 đến 12 nguyên nhân từ nhiều phía: con người, tiền, thời gian, khách hàng, nguồn cung và đối tác, kỹ thuật, pháp lý, chuyện ngoài ý muốn. Mỗi nguyên nhân là một câu chuyện ngắn: ai, làm gì, hỏng gì.
4. Chọn 3 đến 5 nguyên nhân đáng lo nhất theo khả năng xảy ra và mức thiệt hại. Giữ cả thứ hiếm gặp nhưng xảy ra là hỏng hẳn.
5. Với mỗi cái: dấu hiệu sớm nhìn thấy được, việc làm ngay bây giờ để chặn, cách xử lý nếu vẫn xảy ra.

## Trình bày
- Mở bằng cảnh thất bại, hai đến ba câu.
- Các nguyên nhân đáng lo nhất với đủ ba phần ở bước 5. Phần còn lại gom thành danh sách ngắn.
- Kết bằng điều cần sửa trong kế hoạch trước khi bắt đầu, và mốc dừng: "tới ngày X mà chưa đạt Y thì dừng".
