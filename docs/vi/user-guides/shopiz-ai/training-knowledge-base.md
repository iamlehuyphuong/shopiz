---
title: Đào tạo AI bằng Kho tri thức
description: Cách chuẩn bị tài liệu, định dạng file chuẩn và quản lý bộ nhớ của AI để nó trả lời chính xác thông tin doanh nghiệp của bạn.
---

# Đào tạo AI bằng Kho tri thức

Cách chuẩn bị tài liệu, định dạng file chuẩn và quản lý bộ nhớ của AI để nó trả lời chính xác thông tin doanh nghiệp của bạn.

## 1. Tầm quan trọng của Kho tri thức

AI tuy rất thông minh, nhưng nó được huấn luyện trên dữ liệu chung của toàn thế giới. Nó **không hề biết** công ty bạn bán áo thun giá bao nhiêu, chính sách bảo hành tivi nhà bạn là 6 tháng hay 12 tháng.

Để tránh việc AI "ảo giác" (bịa ra thông tin), bạn phải nạp tài liệu riêng của công ty vào **Kho tri thức**. Khi khách hỏi, AI sẽ được Shopiz cấp công cụ tìm kiếm để lục lọi trong các file bạn đã tải lên, trước khi đưa ra câu trả lời. Công nghệ này gọi là RAG (Retrieval-Augmented Generation).

## 2. Cách chuẩn bị tài liệu "Chuẩn AI"

AI không đọc tài liệu bằng mắt như con người, nó phân tách văn bản thành các đoạn nhỏ. Do đó, một tài liệu trình bày đẹp (nhiều màu sắc, hình khối) không quan trọng bằng một tài liệu **rõ ràng về mặt văn bản**.

### Các định dạng hỗ trợ:
Shopiz hỗ trợ định dạng phổ biến PDF và URL.

### Nguyên tắc soạn thảo để AI dễ hiểu nhất:
1. **Dùng Tiêu đề rõ ràng:** 
   - Thay vì viết một đoạn dài, hãy chia thành: `### Chính sách đổi trả`, `### Chính sách bảo hành`.
2. **Sử dụng Bullet points hoặc Table:** 
   - Bảng giá, cấu hình sản phẩm nên gạch đầu dòng rõ ràng.
3. **Định dạng Hỏi & Đáp (Q&A) là tốt nhất:** 
   - Nếu có thể, hãy soạn 1 file toàn các câu hỏi thường gặp:
     - *Hỏi: Mua 2 sản phẩm có được freeship không?*
     - *Đáp: Dạ có, hoá đơn từ 2 sản phẩm hoặc trên 500k sẽ được Freeship toàn quốc.*
4. **Không nhúng text vào hình ảnh:**
   - AI hiện tại chủ yếu đọc văn bản. Nếu bảng giá của bạn là 1 tấm ảnh (jpg/png) dán vào file Word, AI sẽ không "nhìn" thấy chữ trong ảnh đó. Hãy gõ lại thành văn bản.

## 3. Hướng dẫn Tải lên và Quản lý

1. Truy cập menu **ShopizAI** > **Tài liệu**.
2. Chọn tính năng thêm mới tài liệu.
3. Bạn có thể tải lên file **PDF** đã chuẩn bị, hoặc nhập trực tiếp một đường dẫn **URL**.
4. Xác nhận thao tác. 
5. Chờ hệ thống xử lý đọc hiểu (embedding) và tự động tạo FAQs. Quá trình này mất khoảng 1-2 phút tuỳ dung lượng dữ liệu.

## 4. Cách cập nhật khi có thay đổi

Chính sách công ty luôn thay đổi (VD: Cập nhật bảng giá năm 2026).
- **Tuyệt đối KHÔNG:** Tải đè file `bang-gia-2026.pdf` lên trong khi file `bang-gia-2025.pdf` vẫn còn. AI sẽ bị bối rối và có thể lôi giá cũ ra báo cho khách.
- **Cách làm đúng:** Bấm biểu tượng **Thùng rác** để xóa hẳn file 2025 đi, sau đó mới tải file 2026 lên. 

> [!TIP]
> Hãy luôn test lại bằng tính năng Thử nghiệm bằng cách hỏi một câu về bảng giá mới, xem AI đã cập nhật kiến thức thành công chưa trước khi cho nó phục vụ khách hàng.
