# 01. Bản Đồ Tổng Thể Quy Trình Level 4

## 1. Mục Tiêu

Biến một SDK ban đầu thành năng lực làm chủ sản phẩm Camera AI thương mại. "Làm chủ" nghĩa là đội R&D có thể giải thích, build, sửa, tối ưu, kiểm thử, release và bảo trì firmware mà không phụ thuộc hoàn toàn vào thử sai hoặc vendor.

## 2. Luồng Tổng Thể

```text
Giai đoạn 1: Tiếp nhận SDK
  -> kiểm kê tài liệu, source, toolchain, sample, binary, script, license

Giai đoạn 2: Hiểu kiến trúc
  -> map boot, BSP, rootfs, media, sensor, ISP, AI, app, factory

Giai đoạn 3: Tái lập build gốc
  -> dựng môi trường, build sample, build firmware, ghi log tái lập

Giai đoạn 4: Bring-up thiết bị
  -> flash, boot, network, sensor, stream, audio, AI demo, recovery

Giai đoạn 5: Phát triển giải pháp
  -> app chính, pipeline media, AI, cloud/NVR, OTA, bảo mật

Giai đoạn 6: Tối ưu
  -> hình ảnh, latency, bitrate, CPU/RAM/NPU, nhiệt, ổn định

Giai đoạn 7: Kiểm thử toàn diện
  -> chức năng, hình ảnh, AI, stress, môi trường, bảo mật, factory

Giai đoạn 8: Release
  -> firmware package, release note, test report, Go/No-Go, factory handover
```

## 3. Bản Đồ Tầng Kỹ Thuật

| Tầng | Câu hỏi phải trả lời được | Artifact bắt buộc |
|---|---|---|
| Phần cứng | Board dùng SoC, RAM, flash, sensor, lens, network, audio, IR, nguồn nào? | Sơ đồ phần cứng rút gọn, BOM quan trọng, pin map |
| Boot/BSP | Thiết bị boot theo thứ tự nào, partition ra sao, driver nào cần load? | Boot flow, partition map, danh sách module/driver |
| Rootfs/System | App và service nào chạy, config nằm đâu, log nằm đâu? | Rootfs map, startup map, config map |
| Media | Frame đi qua module nào, bind ra sao, resolution/FPS/codec nào? | Pipeline diagram, bảng cấu hình stream |
| Sensor/ISP | Sensor mode nào, tuning nào, test cảnh nào? | Sensor profile, ISP profile, bộ ảnh/video benchmark |
| AI/IVS | Model nào, input/output nào, latency/accuracy ra sao? | AI pipeline map, dataset, metrics report |
| Network/Cloud/NVR | Giao thức nào, xác thực nào, event nào? | API/stream/event spec |
| Factory/Release | Nạp firmware, ghi serial/MAC, test sản xuất, rollback thế nào? | Factory SOP, release checklist |

## 4. Đầu Vào

- SDK giao hàng gốc.
- Board hoặc EVB tương ứng.
- Sensor/lens/module camera mục tiêu.
- Nguồn cấp, UART, network, máy host build.
- Tài liệu vendor, sample code, prebuilt image.
- Yêu cầu sản phẩm: độ phân giải, FPS, AI feature, môi trường hoạt động, giá thành, thị trường.

## 5. Công Cụ

- Shell/Linux command line.
- Toolchain MIPS trong SDK.
- UART serial tool.
- Flash/USB cloner/RNDIS/tool vendor.
- SSH/Telnet/scp/tftp nếu board hỗ trợ.
- VLC/ffplay/ONVIF tool/NVR để test stream.
- `file`, `readelf`, `ldd` tương đương target, log kernel, dmesg.
- Thiết bị đo nguồn, nhiệt, ánh sáng, chart kiểm ảnh nếu có.
- Bộ dataset thực địa cho AI.

## 6. Thứ Tự Thực Hiện Thực Tế

1. Đóng băng SDK gốc, không sửa trực tiếp.
2. Kiểm kê toàn bộ tài liệu, source, sample, toolchain, image.
3. Chạy hoặc phân tích script build để biết firmware được ghép từ đâu.
4. Build sample đơn giản nhất để xác nhận toolchain và ABI.
5. Flash firmware gốc, lưu log UART từ boot đến app.
6. Xác nhận camera có frame, stream, snapshot và AI demo nếu có.
7. Lập bản đồ pipeline media thật từ sample hoặc app vendor.
8. Tạo app thử nghiệm tối thiểu dựa trên sample.
9. Tích hợp app vào rootfs/system/startup có rollback.
10. Tối ưu từng trục: hình ảnh, stream, AI, ổn định, nhiệt.
11. Xây test plan đầy đủ và chạy nhiều vòng.
12. Tạo release package, factory SOP và Go/No-Go review.

## 7. Checklist Tổng Quan

- [ ] Có bản sao SDK gốc không chỉnh sửa.
- [ ] Có bản đồ thư mục SDK.
- [ ] Có danh sách toolchain và ABI.
- [ ] Có log build gốc.
- [ ] Có log boot gốc.
- [ ] Có partition map.
- [ ] Có pipeline media diagram.
- [ ] Có sensor/ISP profile.
- [ ] Có AI model/runtime map.
- [ ] Có app integration map.
- [ ] Có test plan và test report.
- [ ] Có release note và rollback plan.

## 8. Tiêu Chí Đạt

- Một kỹ sư mới có thể đọc tài liệu nội bộ và định vị đúng nơi sửa trong SDK trong vòng 1 ngày.
- Firmware gốc build/flash/chạy lại được từ môi trường chuẩn.
- Đội R&D có thể giải thích nguyên nhân lỗi theo tầng thay vì đoán mò.
- Mọi thay đổi quan trọng đều có đầu vào, đầu ra, log và tiêu chí pass/fail.
- Sản phẩm chỉ được release khi đã qua checklist Go/No-Go.
