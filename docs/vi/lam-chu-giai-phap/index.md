# 09. Làm Chủ Giải Pháp Sản Phẩm

## 1. Mục Tiêu

Biến SDK và sample thành giải pháp Camera AI có thể vận hành ngoài thị trường: app chính, cấu hình, API, stream, event, OTA, bảo mật, log, factory và bảo trì.

## 2. Bản Chất Kỹ Thuật

Sản phẩm camera không chỉ cần pipeline chạy. Nó cần hành vi ổn định và có thể quản trị:

- Cấu hình rõ ràng.
- App tự khởi động và tự phục hồi.
- Log đủ điều tra lỗi.
- OTA an toàn.
- Bảo mật mặc định.
- Factory/provisioning kiểm soát được.
- Tương thích hệ sinh thái: mobile app, cloud, NVR, ONVIF.

## 3. Các Thành Phần Sản Phẩm

| Thành phần | Vai trò |
|---|---|
| App chính | Điều phối camera, stream, AI, event, config |
| Config manager | Lưu và validate cấu hình |
| Stream server | RTSP/HTTP/ONVIF/cloud stream |
| Event service | Gửi motion/AI/alarm |
| OTA service | Update firmware có kiểm tra an toàn |
| Watchdog/self-healing | Khôi phục khi app treo |
| Log/diagnostic | Thu thập bằng chứng lỗi |
| Factory service | Ghi serial, MAC, license, test sản xuất |
| Security layer | Account, auth, port, service, firmware integrity |

## 4. Đầu Vào

- Yêu cầu sản phẩm.
- Firmware baseline ổn định.
- Pipeline media và AI đã chạy.
- Cloud/app/NVR integration spec nếu có.
- Quy định bảo mật và dữ liệu người dùng.

## 5. Công Cụ

- API test tool.
- RTSP/ONVIF client.
- Log collector.
- Script stress/restart/network loss.
- Firmware signing/checksum tool nếu có.
- Factory test jig/tool.

## 6. Thứ Tự Thực Hiện Thực Tế

1. Chốt product profile: resolution, FPS, codec, AI feature, network, storage, cloud.
2. Tách cấu hình khỏi code cứng.
3. Xây app lifecycle: init, run, reload config, shutdown, cleanup.
4. Tích hợp stream, snapshot, record, OSD theo profile.
5. Tích hợp AI event và alarm.
6. Tích hợp network/cloud/NVR.
7. Thêm log, health check, watchdog.
8. Tích hợp OTA/local upgrade có checksum và rollback.
9. Hardening bảo mật mặc định: password, port, service, permission.
10. Chuẩn hóa factory provisioning: MAC, serial, license, calibration.
11. Chạy test dài hạn và sửa các lỗi vận hành.

## 7. Checklist

- [ ] App có cấu hình version rõ ràng.
- [ ] Không hard-code thông tin sản xuất như MAC/serial.
- [ ] App tự khởi động sau reboot.
- [ ] App restart không làm pipeline kẹt.
- [ ] Watchdog hoạt động đúng.
- [ ] OTA có kiểm tra integrity.
- [ ] Có rollback hoặc recovery.
- [ ] Tắt service debug không cần thiết.
- [ ] Log đủ nhưng không làm đầy flash.
- [ ] Factory data được bảo vệ.

## 8. Đầu Ra

- Product firmware architecture.
- App config spec.
- API/stream/event spec.
- OTA SOP.
- Security baseline.
- Factory provisioning spec.
- Field debug guide.

## 9. Tiêu Chí Đạt

- Thiết bị có thể chạy liên tục nhiều ngày với tính năng sản phẩm bật.
- Có thể update firmware mà không mất factory data.
- Có thể debug lỗi ngoài hiện trường bằng log và version.
- Người dùng/NVR/cloud nhận đúng stream và event.
- Không còn service debug nguy hiểm trong bản release.

## 10. Lỗi Thường Gặp

| Lỗi | Hậu quả | Cách phòng tránh |
|---|---|---|
| Cấu hình nằm rải rác | Khó bảo trì, OTA lỗi | Có config schema/version |
| Không giới hạn log | Đầy flash, treo app | Log rotation và mức log |
| OTA không rollback | Brick khi mất điện | Recovery/A-B/checksum |
| Password mặc định yếu | Rủi ro bảo mật | Bắt buộc đổi mật khẩu/provisioning |
| Factory test thủ công | Sai serial/MAC/license | Tool hóa và lưu report |
