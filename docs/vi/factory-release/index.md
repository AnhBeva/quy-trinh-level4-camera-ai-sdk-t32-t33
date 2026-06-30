# 11. Factory, Release Và Go/No-Go

## 1. Mục Tiêu

Đưa firmware từ bản kỹ thuật sang bản có thể sản xuất và phát hành: có factory process, release package, versioning, test report, rollback và quyết định Go/No-Go.

## 2. Bản Chất Kỹ Thuật

Release tốt không phải chỉ gửi file `.bin`. Một release sản phẩm cần:

- Firmware image đúng version.
- Hash/checksum/signature nếu có.
- Release note.
- Test report.
- Factory SOP.
- Tool nạp và kiểm tra.
- Known issues.
- Rollback/recovery plan.

Thiếu một phần, đội sản xuất hoặc support sẽ trả giá bằng lỗi hàng loạt, khó truy vết và khó khôi phục.

## 3. Đầu Vào

- Firmware candidate đã qua test.
- Test report.
- Danh sách defect/known issues.
- Factory requirements: serial, MAC, license, calibration.
- Quy định versioning và release approval.

## 4. Công Cụ

- Firmware packaging script.
- Hash/checksum/sign tool.
- Factory flashing tool.
- Factory test tool.
- Template release note.
- Kho lưu artifact release.

## 5. Thứ Tự Thực Hiện Thực Tế

1. Đóng băng source/config cho release candidate.
2. Build firmware bằng môi trường chuẩn.
3. Tạo hash/checksum và ghi version.
4. Flash firmware lên lô test nhỏ.
5. Chạy smoke test, functional test, OTA test, factory reset.
6. Chạy factory simulation: ghi MAC/serial/license, kiểm sensor, stream, audio, IR, Wi-Fi/Ethernet.
7. Hoàn thiện release note và known issues.
8. Tổ chức Go/No-Go review.
9. Lưu firmware, log build, test report, release note vào kho artifact.
10. Bàn giao cho sản xuất/support.

## 6. Checklist Factory

- [ ] Tool nạp firmware ổn định.
- [ ] Không ghi đè factory partition.
- [ ] Ghi MAC/serial/license đúng.
- [ ] Kiểm camera image.
- [ ] Kiểm IR/IR-cut nếu có.
- [ ] Kiểm audio nếu có.
- [ ] Kiểm Wi-Fi/Ethernet.
- [ ] Kiểm reset/factory reset.
- [ ] Lưu kết quả theo serial.
- [ ] Có quy trình xử lý fail unit.

## 7. Checklist Release

- [ ] Firmware version đúng.
- [ ] Build log được lưu.
- [ ] Checksum/hash được tạo.
- [ ] Test report đạt.
- [ ] Không còn blocker/critical.
- [ ] Known issues được duyệt.
- [ ] OTA/rollback đã test.
- [ ] Release note hoàn chỉnh.
- [ ] Support có field debug guide.
- [ ] Sản xuất có factory SOP.

## 8. Tiêu Chí Go

- Tất cả test bắt buộc đạt.
- Lỗi còn lại không ảnh hưởng an toàn, bảo mật hoặc chức năng cốt lõi.
- Factory yield trong ngưỡng chấp nhận.
- Firmware có thể khôi phục khi update lỗi.
- Có đủ tài liệu cho sản xuất, QA, support.

## 9. Tiêu Chí No-Go

- Có lỗi boot, brick, mất factory data.
- Có crash trong burn-in chưa rõ nguyên nhân.
- AI hoặc stream không đạt yêu cầu cốt lõi.
- OTA không an toàn.
- Có lỗ hổng bảo mật nghiêm trọng.
- Không có rollback/recovery.
- Không có test report hoặc log đủ tin cậy.

## 10. Đầu Ra

- Release package.
- Factory package.
- Release note.
- Test report.
- Go/No-Go minutes.
- Support/debug package.
