# 13. Mẫu Biểu Báo Cáo

## 1. Mẫu Báo Cáo Khảo Sát SDK

```markdown
# Báo Cáo Khảo Sát SDK

## Thông Tin Chung
- Tên SDK:
- Version/ngày giao:
- Người khảo sát:
- Ngày khảo sát:
- Board/SoC mục tiêu:

## Cấu Trúc SDK
- Thư mục tài liệu:
- Thư mục board SDK:
- Thư mục media:
- Thư mục toolchain:
- Thư mục build firmware:
- Thư mục AI/algorithm:

## Toolchain Và ABI
- CPU target:
- Compiler:
- libc:
- SDK lib tương ứng:
- Rootfs tương ứng:

## Sample Quan Trọng
- Video encoder:
- FrameSource:
- ISP:
- OSD:
- Audio:
- IVS/AI:

## Script Build Firmware
- Script chính:
- Biến môi trường:
- Output image:
- Thành phần image:

## Rủi Ro Và Câu Hỏi
- Rủi ro:
- Câu hỏi gửi vendor:
- Việc cần làm tiếp:
```

## 2. Mẫu Báo Cáo Bring-up Board

```markdown
# Báo Cáo Bring-up Board

## Thông Tin
- Board revision:
- Firmware version:
- Sensor:
- Lens:
- Người thực hiện:
- Ngày:

## Kết Quả Boot
- UART log file:
- Bootloader version:
- Kernel version:
- Rootfs:
- Partition map:

## Phần Cứng
- Nguồn:
- Flash:
- RAM:
- Network:
- Audio:
- IR/IR-cut:
- Button/LED:

## Camera
- Sensor detect:
- ISP init:
- Resolution/FPS:
- Stream URL:
- Snapshot:

## Kết Luận
- Pass/Fail:
- Lỗi còn lại:
- Hướng xử lý:
```

## 3. Mẫu Báo Cáo Chất Lượng Hình Ảnh

```markdown
# Báo Cáo Chất Lượng Hình Ảnh

## Thông Tin
- Firmware:
- Sensor/lens:
- ISP profile:
- Encoder profile:
- Ngày test:

## Cảnh Test
- Ban ngày:
- Ban đêm:
- Thiếu sáng:
- Ngược sáng:
- Chuyển sáng nhanh:
- IR:

## Đánh Giá
- Độ nét:
- Màu sắc:
- Exposure:
- Noise:
- WDR/HDR:
- Flicker:
- Motion blur:

## Minh Chứng
- Ảnh/video trước tuning:
- Ảnh/video sau tuning:
- Log liên quan:

## Kết Luận
- Pass/Fail:
- Known issues:
- Đề xuất tuning tiếp:
```

## 4. Mẫu Báo Cáo AI

```markdown
# Báo Cáo Đánh Giá AI

## Thông Tin
- Model:
- Runtime:
- Input shape:
- Firmware:
- Dataset:
- Ngày test:

## Pipeline
- Frame source:
- AI FPS:
- Preprocess:
- Postprocess:
- Event rule:

## Kết Quả
- True Positive:
- False Positive:
- False Negative:
- Precision:
- Recall:
- Latency trung bình:
- Latency p95:
- CPU/RAM/NPU:

## Phân Tích Lỗi
- Nhóm false positive:
- Nhóm false negative:
- Cảnh khó:
- Nguyên nhân nghi ngờ:

## Kết Luận
- Pass/Fail:
- Ngưỡng đạt/chưa đạt:
- Việc cần làm tiếp:
```

## 5. Mẫu Báo Cáo Test Release

```markdown
# Báo Cáo Test Release

## Thông Tin Release
- Firmware version:
- Build ID:
- Checksum:
- Người build:
- Ngày build:

## Phạm Vi Test
- Functional:
- Image quality:
- AI:
- Performance:
- Stability:
- Network:
- Storage:
- Security:
- Factory:

## Kết Quả Tổng Hợp
| Nhóm test | Pass | Fail | Blocked | Ghi chú |
|---|---:|---:|---:|---|
| Functional | | | | |
| Image quality | | | | |
| AI | | | | |
| Performance | | | | |
| Stability | | | | |
| Security | | | | |
| Factory | | | | |

## Defect
- Blocker:
- Critical:
- Major:
- Minor:

## Known Issues Được Chấp Nhận
- Issue:
- Ảnh hưởng:
- Lý do chấp nhận:
- Kế hoạch xử lý:

## Khuyến Nghị
- Go/No-Go:
- Điều kiện kèm theo:
- Người phê duyệt:
```

## 6. Mẫu Release Note

```markdown
# Release Note

## Firmware
- Version:
- Build ID:
- Checksum:
- Ngày release:

## Thay Đổi Chính
- Tính năng mới:
- Sửa lỗi:
- Tối ưu:
- Thay đổi cấu hình:

## Tương Thích
- Board:
- Sensor:
- App/cloud/NVR:
- Factory tool:

## Hướng Dẫn Update
- Phương thức update:
- Điều kiện trước update:
- Cách xác nhận update thành công:
- Cách rollback:

## Known Issues
- Issue:
- Mức độ:
- Cách tránh/tạm xử lý:

## Tài Liệu Đi Kèm
- Test report:
- Factory SOP:
- Debug guide:
```
