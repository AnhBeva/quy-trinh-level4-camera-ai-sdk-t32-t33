# 05. Sensor, ISP Và Chất Lượng Hình Ảnh

## 1. Mục Tiêu

Làm chủ nguồn ảnh của camera: sensor được cấu hình đúng, ISP tạo ảnh ổn định, chất lượng hình ảnh đạt yêu cầu sản phẩm trong các điều kiện thực tế.

## 2. Bản Chất Kỹ Thuật

Sensor chỉ tạo dữ liệu thô. Ảnh đẹp là kết quả của cả chuỗi:

```text
Lens -> Sensor register -> MIPI/DVP -> Driver -> ISP -> FrameSource -> Encoder/display
```

Nếu sensor mode sai, frame có thể không ra. Nếu ISP sai, ảnh có thể tối, cháy sáng, sai màu, nhiễu, nhấp nháy. Nếu encoder bitrate quá thấp, ảnh có thể xấu dù ISP tốt. Vì vậy đánh giá hình ảnh phải tách được lỗi sensor/ISP và lỗi encode/network.

## 3. Kiến Thức Chuyên Môn Cần Nắm

### 3.1 Sensor Mode

Sensor mode là tổ hợp resolution, FPS, bit depth, interface, lane, clock, timing, crop/binning và exposure range. Khi đổi mode, cần kiểm cả:

- Sensor register table.
- Driver mode table.
- ISP input size.
- FrameSource output size.
- Encoder size.
- AI input pipeline.

### 3.2 Exposure Và Gain

Exposure tăng thời gian thu sáng nhưng có thể gây motion blur. Gain tăng độ sáng bằng khuếch đại tín hiệu nhưng làm noise tăng. Camera tốt không chỉ sáng hơn, mà phải cân bằng sáng, noise và chuyển động.

### 3.3 AWB Và Màu Sắc

AWB sai làm ảnh ám xanh, ám vàng hoặc da người sai màu. Cần test dưới nhiều nguồn sáng: nắng, bóng râm, đèn LED trắng, đèn vàng, ánh sáng yếu.

### 3.4 WDR/HDR

WDR cần cho cảnh ngược sáng, cửa ra vào, bãi xe, hành lang. Bật WDR có thể tăng noise hoặc giảm FPS tùy sensor/ISP. Không bật mặc định nếu sản phẩm không cần.

### 3.5 Day/Night Và IR-cut

Ban ngày cần IR-cut để màu đúng. Ban đêm cần bỏ IR-cut và bật IR LED. Lỗi thường gặp là chuyển ngày/đêm chậm, lặp qua lại, ảnh tím, ảnh mờ, overexposure vùng gần IR.

## 4. Đầu Vào

- Sensor datasheet.
- Lens spec.
- Driver sensor hiện có.
- ISP config/tuning file.
- Board có IR-cut/IR LED nếu sản phẩm dùng ban đêm.
- Bộ cảnh test: ngày, đêm, thiếu sáng, ngược sáng, chuyển sáng nhanh.

## 5. Công Cụ

- UART/app log để xem sensor/ISP init.
- I2C tool nếu có.
- VLC/ffplay/snapshot tool.
- Chart độ nét/màu nếu có.
- Lux meter, nguồn sáng điều chỉnh được.
- Script capture ảnh/video theo profile.

## 6. Thứ Tự Thực Hiện Thực Tế

1. Xác nhận sensor được nhận qua log driver/I2C.
2. Chạy mode gốc vendor, không đổi tham số vội.
3. Capture frame/snapshot ở resolution/FPS gốc.
4. Kiểm tra ảnh ngày: màu, nét, exposure, noise, méo lens.
5. Kiểm tra ảnh đêm: IR, noise, motion blur, vùng gần/xa.
6. Kiểm tra ngược sáng: mặt người, biển số, vùng cửa sổ, highlight.
7. Kiểm tra chuyển sáng: từ tối sang sáng, bật/tắt đèn, chuyển IR-cut.
8. Đổi từng tham số nhỏ và ghi lại tác động.
9. Cố định profile ISP theo sản phẩm: indoor/outdoor/day/night/WDR.
10. Lưu ảnh/video benchmark trước và sau tuning.

## 7. Checklist

- [ ] Sensor init ổn định sau nhiều lần reboot.
- [ ] Không có frame error đáng kể trong log.
- [ ] Đúng resolution và FPS.
- [ ] Ảnh ngày không ám màu nặng.
- [ ] Ảnh đêm thấy được đối tượng mục tiêu.
- [ ] IR-cut chuyển đúng.
- [ ] WDR hoạt động nếu sản phẩm cần.
- [ ] Không flicker rõ dưới đèn LED/AC.
- [ ] Không quá noise ở bitrate mục tiêu.
- [ ] AI vẫn đạt accuracy sau tuning ISP.

## 8. Đầu Ra

- Sensor profile.
- ISP tuning baseline.
- Bộ ảnh/video test theo cảnh.
- Báo cáo chất lượng hình ảnh.
- Danh sách known issues về hình ảnh.

## 9. Tiêu Chí Đạt

- Camera xuất hình ổn định trong mọi lần boot.
- Ảnh đạt yêu cầu ở cảnh mục tiêu, không chỉ cảnh phòng lab.
- Day/night chuyển đúng và không gây treo pipeline.
- Thay đổi FPS/resolution không phá encoder hoặc AI.
- Tuning có bằng chứng bằng ảnh/video trước-sau.

## 10. Lỗi Thường Gặp

| Triệu chứng | Nguyên nhân có thể | Cách khoanh vùng |
|---|---|---|
| Ảnh đen | Sensor chưa stream, ISP input sai, lens che | Kiểm log sensor, I2C, frame count |
| Ảnh sọc | MIPI timing/lane/clock sai | Kiểm sensor mode, lane, clock |
| Ảnh ám màu | AWB/tuning sai, IR-cut sai | Test nhiều nguồn sáng, kiểm IR-cut |
| Ảnh nhấp nháy | Anti-flicker sai 50/60Hz | Test dưới đèn AC, chỉnh flicker setting |
| AI kém sau tuning | Contrast/noise/resize thay đổi | Lưu frame input AI, test lại dataset |
