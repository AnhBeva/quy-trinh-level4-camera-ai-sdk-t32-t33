# 02. Hiểu Toàn Bộ SDK

## 1. Mục Tiêu

Biến SDK từ một khối thư mục khó hiểu thành bản đồ có thể điều hướng. Sau chương này, đội R&D phải biết tài liệu nào đọc trước, sample nào đáng tin, header/lib nào cần dùng, script nào build firmware và phần nào tuyệt đối không sửa khi chưa hiểu.

## 2. Bản Chất Kỹ Thuật

SDK camera không chỉ là source code. Nó là gói tri thức của vendor gồm:

- Toolchain để build binary đúng CPU/ABI.
- BSP để board boot và nhận phần cứng.
- Media SDK để cấu hình camera pipeline.
- Sample code để chứng minh API chạy được.
- Prebuilt binary/image để đối chiếu khi build từ source chưa ổn.
- PC tools để flash, debug, kết nối, generate asset.
- Tài liệu để hiểu giới hạn, API, quy trình và lỗi đã biết.

Nếu chỉ tìm file `.c` và sửa, đội sẽ dễ nhầm giữa lỗi app, lỗi media config, lỗi driver, lỗi rootfs và lỗi toolchain.

## 3. Đầu Vào

- SDK gốc chưa chỉnh sửa.
- Danh sách file/tài liệu đã kiểm kê.
- Board hoặc firmware prebuilt để đối chiếu.
- Yêu cầu sản phẩm mục tiêu.

## 4. Công Cụ

- `find`, `rg`, `tree` nếu có.
- Công cụ đọc PDF.
- `file`, `readelf`, `strings` để nhận diện binary.
- Spreadsheet hoặc Markdown để lập inventory.
- Hash tool để đóng băng SDK gốc.

## 5. Thứ Tự Thực Hiện Thực Tế

1. Tạo bản sao SDK gốc chỉ đọc.
2. Lập danh sách thư mục cấp cao: `software/doc`, `software/pc`, `software/board`, gói thuật toán.
3. Lập inventory theo nhóm: tài liệu, source, header, lib, sample, toolchain, image, archive, script.
4. Đọc tài liệu theo thứ tự: Using Guide, Media Reference, ISP Reference, Sensor Adaptation, BSP Guide, Debugging Guide, FAQ.
5. Xác định toolchain khả dụng và nhánh libc: glibc hoặc uClibc.
6. Xác định media API: `imp_system`, `imp_isp`, `imp_framesource`, `imp_encoder`, `imp_osd`, `imp_audio`, `imp_ivs`.
7. Xác định sample chạy được gần nhất với sản phẩm: encoder video, framesource, ISP, OSD, audio, IVS/AI.
8. Xác định script build firmware và các biến môi trường bắt buộc.
9. Xác định prebuilt firmware/image để flash đối chiếu.
10. Viết `SDK_MAP.md` nội bộ cho dự án.

## 6. Checklist

- [ ] SDK gốc đã được backup hoặc đặt quyền chỉ đọc.
- [ ] Có danh sách tất cả tài liệu quan trọng.
- [ ] Có bảng toolchain và libc tương ứng.
- [ ] Có bảng header/lib/sample media.
- [ ] Có bảng script build firmware.
- [ ] Có danh sách image/prebuilt.
- [ ] Có danh sách thuật toán AI và tài liệu đi kèm.
- [ ] Có thứ tự đọc tài liệu cho kỹ sư mới.
- [ ] Có bản đồ "muốn sửa gì thì xem thư mục nào".

## 7. Đầu Ra

- Bản đồ SDK.
- Inventory tài liệu và công cụ.
- Danh sách sample ưu tiên.
- Danh sách câu hỏi còn mở cho vendor.
- Bảng rủi ro khi build hoặc tích hợp.

## 8. Tiêu Chí Đạt

- Kỹ sư tìm được vị trí header/lib/sample trong dưới 5 phút.
- Biết firmware được ghép từ những thành phần nào.
- Biết nhánh libc nào đang dùng.
- Biết tài liệu nào trả lời câu hỏi về BSP, ISP, media, debug.
- Có thể chỉ ra phần nào là vendor binary, phần nào là source có thể sửa.

## 9. Lỗi Thường Gặp

| Lỗi | Hệ quả | Cách tránh |
|---|---|---|
| Sửa trực tiếp SDK gốc | Mất khả năng đối chiếu | Luôn có bản copy gốc và workspace dev riêng |
| Dùng sai sample | Mất nhiều ngày debug sai hướng | Chọn sample gần pipeline sản phẩm nhất |
| Trộn glibc/uClibc | Binary không chạy hoặc crash khó hiểu | Ghi rõ toolchain, lib, rootfs cùng nhánh |
| Bỏ qua tài liệu FAQ/debug | Lặp lỗi vendor đã giải thích | Đọc FAQ trước khi đào sâu code |
| Không lập inventory | Mỗi kỹ sư hiểu SDK một kiểu | Bắt buộc có SDK map dùng chung |

## 10. Ghi Chú Chuyên Gia

SDK vendor thường có nhiều đường đi cùng làm được một việc: sample cũ, sample mới, prebuilt, script nội bộ, script release. Đội R&D cần chọn một đường chính thức, ghi lại lý do chọn và không để mỗi người build theo một cách riêng.
