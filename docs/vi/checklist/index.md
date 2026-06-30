# 12. Checklist Tổng Hợp

## 1. Checklist Tiếp Nhận SDK

- [ ] SDK gốc đã được lưu riêng, không chỉnh sửa.
- [ ] Có checksum hoặc version package SDK.
- [ ] Đã kiểm kê tài liệu.
- [ ] Đã kiểm kê toolchain.
- [ ] Đã kiểm kê header/library/sample.
- [ ] Đã kiểm kê prebuilt image.
- [ ] Đã kiểm kê script build firmware.
- [ ] Đã kiểm kê PC tools.
- [ ] Đã kiểm kê gói AI/IVS.
- [ ] Có danh sách câu hỏi gửi vendor.

## 2. Checklist Hiểu Kiến Trúc

- [ ] Có sơ đồ phần cứng rút gọn.
- [ ] Có boot flow.
- [ ] Có partition map.
- [ ] Có rootfs/startup map.
- [ ] Có media pipeline diagram.
- [ ] Có sensor/ISP profile.
- [ ] Có AI pipeline diagram.
- [ ] Có network/cloud/NVR integration map.
- [ ] Có factory/provisioning map.

## 3. Checklist Build Và Flash

- [ ] Host build đã được mô tả.
- [ ] Toolchain path và version rõ ràng.
- [ ] glibc/uClibc được xác định.
- [ ] Sample gốc build được.
- [ ] Binary đúng target MIPS.
- [ ] App chạy thủ công được trên board.
- [ ] Firmware build được.
- [ ] Firmware flash được.
- [ ] Có log boot sau flash.
- [ ] Có rollback/recovery SOP.

## 4. Checklist Bring-up Board

- [ ] Board cấp nguồn ổn định.
- [ ] UART hoạt động.
- [ ] Bootloader chạy.
- [ ] Kernel boot không panic.
- [ ] Rootfs mount đúng.
- [ ] Network hoạt động.
- [ ] Sensor được nhận.
- [ ] ISP có frame.
- [ ] Stream xem được.
- [ ] Audio/IR/LED/button/motor hoạt động nếu sản phẩm có.

## 5. Checklist Hình Ảnh

- [ ] Đúng resolution/FPS.
- [ ] Ảnh ngày đạt màu và độ nét.
- [ ] Ảnh đêm đạt vùng nhìn mục tiêu.
- [ ] IR-cut chuyển đúng.
- [ ] WDR/HDR đạt nếu yêu cầu.
- [ ] Không flicker rõ.
- [ ] Noise trong ngưỡng.
- [ ] Bitrate không làm vỡ hình.
- [ ] Có ảnh/video benchmark.
- [ ] Có known issues hình ảnh.

## 6. Checklist Media/Stream

- [ ] Main stream chạy ổn định.
- [ ] Sub stream chạy ổn định nếu có.
- [ ] Snapshot hoạt động.
- [ ] OSD đúng vị trí.
- [ ] RTSP xem được bằng client chuẩn.
- [ ] ONVIF/NVR tương thích nếu yêu cầu.
- [ ] Nhiều client không làm crash.
- [ ] Mất mạng/reconnect ổn định.
- [ ] App restart không kẹt pipeline.
- [ ] Không leak buffer rõ ràng.

## 7. Checklist AI/IVS

- [ ] Demo AI vendor chạy được.
- [ ] Input/output model đã được mô tả.
- [ ] Preprocess khớp model.
- [ ] Postprocess đã kiểm chứng.
- [ ] Bounding box mapping đúng.
- [ ] Event rule rõ ràng.
- [ ] Dataset test thực địa có ground truth.
- [ ] Có số liệu TP/FP/FN.
- [ ] Latency trong ngưỡng.
- [ ] AI không phá FPS stream chính.

## 8. Checklist Ổn Định Và Hiệu Năng

- [ ] Burn-in 24 giờ đạt.
- [ ] Burn-in 72 giờ đạt cho bản gần release.
- [ ] CPU trong ngưỡng.
- [ ] RAM không tăng bất thường.
- [ ] Nhiệt trong ngưỡng.
- [ ] Bitrate ổn định.
- [ ] Không reboot bất thường.
- [ ] Power cycle nhiều vòng đạt.
- [ ] Factory reset đạt.
- [ ] OTA đạt.

## 9. Checklist Bảo Mật

- [ ] Không dùng mật khẩu mặc định yếu.
- [ ] Tắt service debug không cần thiết.
- [ ] Port mở được kiểm soát.
- [ ] API có xác thực nếu truy cập nhạy cảm.
- [ ] OTA có checksum/signature nếu hỗ trợ.
- [ ] Không ghi log thông tin nhạy cảm.
- [ ] Factory data được bảo vệ.
- [ ] Firmware release có hash.
- [ ] Có security known issues.

## 10. Checklist Go/No-Go

- [ ] Không còn blocker/critical.
- [ ] Test report đã duyệt.
- [ ] Release note hoàn chỉnh.
- [ ] Known issues được chấp nhận.
- [ ] Rollback/recovery đã test.
- [ ] Factory SOP đã test.
- [ ] Support có debug guide.
- [ ] Artifact release đã lưu.
- [ ] Người chịu trách nhiệm release đã ký duyệt.
