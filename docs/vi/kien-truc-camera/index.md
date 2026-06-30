# 03. Kiến Trúc Camera Nhúng

## 1. Mục Tiêu

Hiểu camera nhúng như một hệ thống hoàn chỉnh, không xem nó là một app đọc ảnh đơn giản. Sau chương này, đội R&D phải vẽ được đường đi của ánh sáng, dữ liệu ảnh, stream, âm thanh, AI metadata và event trong thiết bị.

## 2. Bản Chất Kỹ Thuật

Camera AI nhúng là tổ hợp của nhiều tầng:

```text
Ánh sáng thật
  -> Lens
  -> Sensor
  -> Sensor driver
  -> ISP
  -> FrameSource/media buffer
  -> Encoder / OSD / AI / Audio sync
  -> App sản phẩm
  -> Network / storage / cloud / mobile app / NVR
```

Mỗi tầng có tài nguyên riêng, lỗi riêng và thứ tự khởi tạo riêng. Nếu sensor chưa xuất frame, encoder không thể có stream. Nếu ISP tuning sai, AI có thể giảm accuracy. Nếu bitrate quá cao, mạng và SD card có thể nghẽn. Nếu app không cleanup đúng, firmware chạy lâu sẽ leak tài nguyên.

## 3. Các Tầng Cốt Lõi

| Tầng | Vai trò | Lỗi điển hình |
|---|---|---|
| Nguồn và clock | Cấp điện, reset, xung cho SoC/sensor | Boot chập chờn, sensor không nhận, crash ngẫu nhiên |
| Bootloader | Nạp kernel/rootfs | Không boot, sai partition, không recovery được |
| Kernel/driver | Điều khiển phần cứng | Không thấy sensor, mạng, audio, flash |
| Sensor/ISP | Tạo ảnh dùng được | Đen hình, sai màu, sọc, nháy, noise cao |
| Media pipeline | Tạo frame, encode, OSD, audio | Không stream, drop frame, latency cao |
| AI/IVS | Phân tích hình ảnh | Báo sai, bỏ sót, CPU/NPU cao |
| App sản phẩm | Logic camera | Cấu hình sai, event sai, crash, không OTA |
| Network/storage | Truyền/lưu dữ liệu | RTSP lag, mất gói, ghi SD lỗi |
| Factory/release | Sản xuất và cập nhật | Sai MAC/serial, update brick, không truy vết lỗi |

## 4. Đầu Vào

- Board/EVB có SDK tương ứng.
- Sơ đồ phần cứng hoặc ít nhất danh sách linh kiện chính.
- Log boot UART.
- Sample media vendor.
- Yêu cầu sản phẩm: resolution, FPS, codec, AI feature, storage, cloud, outdoor/indoor.

## 5. Công Cụ

- UART console để quan sát boot.
- SSH/Telnet để xem process, log, filesystem.
- VLC/ffplay để kiểm stream.
- Công cụ capture ảnh/video test.
- Đồng hồ đo nguồn, nhiệt kế, lux meter nếu có.
- Script thống kê CPU/RAM/NPU/bitrate.

## 6. Thứ Tự Thực Hiện Thực Tế

1. Vẽ sơ đồ phần cứng tối thiểu: SoC, RAM, flash, sensor, lens, network, audio, IR, button, LED.
2. Ghi lại boot flow: ROM, bootloader, kernel, rootfs, init, app.
3. Xác định sensor mode đầu tiên: resolution, FPS, interface, clock, I2C address.
4. Vẽ media pipeline: FrameSource, encoder, OSD, AI, audio, output.
5. Xác định app chính đang điều phối pipeline nào.
6. Xác định nơi lưu config, log, firmware version, factory data.
7. Ghi lại các điểm đo để debug: UART, dmesg, app log, stream URL, AI log, thermal log.

## 7. Checklist

- [ ] Có sơ đồ camera end-to-end.
- [ ] Biết frame đầu tiên sinh ra ở đâu.
- [ ] Biết module nào điều khiển sensor.
- [ ] Biết module nào bật ISP.
- [ ] Biết app lấy stream từ encoder hay từ server trung gian.
- [ ] Biết AI dùng frame trước hay sau encoder.
- [ ] Biết event AI đi tới đâu.
- [ ] Biết khi camera lỗi thì log đầu tiên cần xem ở đâu.

## 8. Đầu Ra

- `ARCHITECTURE_MAP.md` nội bộ cho dự án.
- Sơ đồ boot flow.
- Sơ đồ media pipeline.
- Bảng tầng lỗi và điểm đo.
- Danh sách rủi ro kiến trúc.

## 9. Tiêu Chí Đạt

- Kỹ sư có thể giải thích bằng lời đường đi từ ánh sáng đến RTSP stream.
- Khi gặp lỗi "không có hình", đội biết kiểm từ sensor/ISP/FrameSource trước khi đổ lỗi encoder.
- Khi gặp AI sai, đội biết kiểm cả dataset, ISP, preprocess, threshold và event logic.

## 10. Lỗi Thường Gặp

| Triệu chứng | Nguyên nhân có thể | Cách khoanh vùng |
|---|---|---|
| Boot được nhưng đen hình | Sensor chưa init, ISP sai, lens/IR-cut kẹt | Xem dmesg, I2C, log ISP, test sample sensor |
| Có hình nhưng stream giật | FPS/bitrate/network/buffer sai | Đo CPU, bitrate, drop frame, thử local encode |
| Hình đẹp nhưng AI kém | Preprocess sai, model không hợp cảnh, ISP quá noise | Lưu frame input AI, test offline dataset |
| Chạy vài giờ thì treo | Leak buffer, watchdog, nhiệt, memory fragmentation | Theo dõi RAM, fd, thread, nhiệt, core dump |
