# 10. Kiểm Thử Và Đánh Giá Toàn Diện

## 1. Mục Tiêu

Xây quy trình đánh giá sản phẩm Camera AI đủ chắc để ra thị trường: chức năng, hình ảnh, AI, hiệu năng, ổn định, môi trường, bảo mật, factory và trải nghiệm vận hành.

## 2. Bản Chất Kỹ Thuật

Camera là thiết bị chạy liên tục trong môi trường thật. Test chỉ bật lên thấy hình là chưa đủ. Cần kiểm theo ba lớp:

- Đúng chức năng.
- Đủ chất lượng.
- Bền khi bị stress, lỗi mạng, mất điện, nhiệt, lưu trữ, người dùng thao tác sai.

## 3. Nhóm Kiểm Thử

| Nhóm | Nội dung |
|---|---|
| Functional | Boot, stream, snapshot, record, audio, AI, OSD, reset, OTA |
| Image quality | Ngày, đêm, thiếu sáng, ngược sáng, chuyển sáng, màu, noise |
| AI quality | Accuracy, FP, FN, latency, event rule, dataset thực địa |
| Performance | CPU, RAM, NPU, bitrate, FPS, latency, nhiệt |
| Stability | Burn-in 24/72/168 giờ, reboot, reconnect, memory leak |
| Network | Wi-Fi/Ethernet, mất mạng, jitter, nhiều client, cloud reconnect |
| Storage | SD card, ghi đầy, rút thẻ, lỗi file, playback |
| Security | Port, account, API auth, firmware integrity, OTA |
| Environment | Nhiệt, ẩm, nguồn không ổn định, outdoor nếu có |
| Factory | Ghi firmware, serial, MAC, license, test line |

## 4. Đầu Vào

- Firmware candidate.
- Test plan.
- Board số lượng đủ để test song song.
- Môi trường test hình ảnh và AI.
- Dataset và ground truth.
- Thiết bị mạng, SD card, nguồn, nhiệt.

## 5. Công Cụ

- VLC/ffplay/NVR/ONVIF client.
- Script đo uptime, CPU, RAM, FPS, bitrate, nhiệt.
- Test chart, lux meter, IR test scene.
- Dataset labeling/evaluation tool.
- Port scanner/security checklist.
- Power cycle rig nếu có.

## 6. Thứ Tự Thực Hiện Thực Tế

1. Smoke test firmware candidate trong 30 phút.
2. Chạy functional test toàn bộ tính năng.
3. Chạy image quality test theo cảnh chuẩn.
4. Chạy AI test trên dataset thực địa.
5. Chạy performance test ở profile cao nhất.
6. Chạy network/storage stress.
7. Chạy burn-in tối thiểu 72 giờ cho bản gần release.
8. Chạy security baseline.
9. Chạy factory simulation.
10. Tổng hợp defect, phân loại severity, quyết định fix hoặc known issue.

## 7. Checklist

- [ ] Có test case và pass/fail rõ ràng.
- [ ] Có log cho mỗi vòng test.
- [ ] Có ảnh/video minh chứng chất lượng hình ảnh.
- [ ] Có báo cáo AI TP/FP/FN.
- [ ] Có biểu đồ CPU/RAM/nhiệt.
- [ ] Có kết quả burn-in.
- [ ] Có kết quả mất mạng/reconnect.
- [ ] Có kết quả OTA/factory reset.
- [ ] Có kết quả security baseline.
- [ ] Có danh sách known issues.

## 8. Đầu Ra

- Test plan.
- Test report.
- Defect list.
- Image quality report.
- AI evaluation report.
- Performance/stability report.
- Security report.
- Go/No-Go recommendation.

## 9. Tiêu Chí Đạt

- Không còn lỗi blocker/critical.
- Không crash/reboot bất thường trong burn-in mục tiêu.
- Stream/record/AI chạy đồng thời trong giới hạn CPU/RAM/nhiệt.
- AI đạt ngưỡng nghiệp vụ trên dataset thực địa.
- OTA và factory reset không làm mất dữ liệu quan trọng.
- Rủi ro còn lại được ghi rõ và được người quyết định release chấp nhận.

## 10. Lỗi Thường Gặp

| Lỗi test | Hậu quả | Cách cải thiện |
|---|---|---|
| Chỉ test trong phòng sáng đẹp | Ra hiện trường lỗi hình/AI | Bổ sung cảnh ngày/đêm/ngược sáng |
| Không test burn-in | Lỗi leak chỉ xuất hiện sau vài ngày | Bắt buộc burn-in trước release |
| Không lưu log | Không tái hiện lỗi | Chuẩn hóa log bundle |
| Không có dataset thật | AI demo tốt nhưng sản phẩm kém | Thu dữ liệu đúng môi trường mục tiêu |
| Không test OTA mất điện | Rủi ro brick hàng loạt | Test mất điện giữa quá trình update |
