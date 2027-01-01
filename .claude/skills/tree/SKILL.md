---
name: tree
description: "Chỉ khi người dùng gọi /tree: mở ra nhiều hướng xử lý, so sánh rồi mới chọn hướng tốt nhất."
argument-hint: "[câu hỏi hoặc việc cần làm]"
---

# /tree: mở nhiều hướng trước khi chọn

Ý đầu tiên thường chỉ là ý quen nhất. Mở đủ nhánh rồi mới chọn.

## Nhận việc
- Việc cần làm là phần chữ đi kèm lệnh. Chỉ gõ lệnh không thì áp dụng cho nội dung gần nhất trong cuộc trò chuyện và nói rõ đang làm với nội dung nào. Không có gì để áp dụng thì hỏi đúng một câu.
- Tin nhắn có thêm lệnh khác trong bộ này thì nạp cả kỹ năng đó và dùng chung: lệnh phân tích quyết định cách nghĩ, còn `/noyap`, `/eli5`, `/punch`, `/pitch` quyết định cách trình bày.
- Tin nhắn có `/noyap` ở bất cứ đâu thì vẫn nghĩ đủ các bước của lệnh này nhưng không viết hết ra: dòng đầu là kết luận, rồi tối đa năm ý quan trọng nhất, mỗi ý một dòng gồm vấn đề và cách xử lý. Không dùng tiêu đề, không dùng bảng, cả bài dưới 150 từ. Quy tắc này thay cho khuôn trình bày bên dưới, vì người dùng đã nói rõ họ chỉ muốn phần cốt lõi.
- Trả lời bằng ngôn ngữ người dùng đang dùng, dễ đọc trên điện thoại: câu ngắn, ý quan trọng nhất lên đầu. Cả bài thường trong khoảng 300 đến 600 từ, vì người dùng hay đọc trên màn hình nhỏ; chỉ dài hơn khi người dùng muốn chi tiết. Nhiều ý quá thì giữ những ý làm thay đổi quyết định, các ý còn lại gom vào một dòng.

## Cách làm
1. Nêu đề bài trong một câu và 2 đến 4 tiêu chí chọn. Chốt tiêu chí trước khi nghĩ phương án, để không chọn theo cảm tính rồi tìm lý do sau.
2. Mở 3 đến 5 nhánh khác nhau về bản chất, không phải biến thể của một ý. Luôn cân nhắc nhánh đơn giản nhất và nhánh "chưa làm gì".
3. Đi tiếp mỗi nhánh một hai bước: chọn nó thì chuyện gì xảy ra kế tiếp, được gì, mất gì, dễ hỏng ở đâu.
4. Cắt nhánh cụt và ghi lý do. So các nhánh còn lại theo tiêu chí ở bước 1.
5. Chọn một. Hai nhánh ghép lại tốt hơn thì ghép.

## Trình bày
- Hai câu đầu: chọn nhánh nào, vì sao.
- Sơ đồ cây bằng chữ, mỗi nhánh một dòng ngắn:

```
Đề bài
├─ A. ...  ✅ chọn
├─ B. ...  dự phòng
└─ C. ...  ✖ vì ...
```

- So sánh ngắn các nhánh còn lại theo tiêu chí.
- Khi nào nên chuyển sang nhánh dự phòng.
