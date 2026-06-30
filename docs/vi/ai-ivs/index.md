# 07. Pipeline AI, IVS Và Metadata

## 1. Mục Tiêu

Làm chủ AI trên camera edge: biết frame lấy từ đâu, model chạy ở đâu, dữ liệu vào/ra thế nào, kết quả được biến thành event/OSD/alarm ra sao và đánh giá bằng tiêu chí nào.

## 2. Bản Chất Kỹ Thuật

AI camera không chỉ là "nhúng model". Một pipeline AI đầy đủ gồm:

```text
Frame từ ISP/FrameSource
  -> chọn frame
  -> resize/crop/color convert
  -> normalize/layout
  -> inference
  -> postprocess
  -> tracking/event rule
  -> metadata
  -> OSD/alarm/cloud/app/NVR
```

Sai ở bất kỳ bước nào cũng làm AI kém: ảnh đầu vào sai màu, resize méo hình, threshold sai, NMS sai, mapping tọa độ sai, hoặc event rule quá nhạy.

## 3. Kiến Thức Chuyên Môn Cần Nắm

### 3.1 Chọn Frame Cho AI

Không nhất thiết frame nào cũng chạy AI. Có thể lấy 5 FPS AI trên stream 25 FPS để giảm tải. Cần xác định:

- AI lấy frame main stream hay sub stream.
- AI chạy trước hay sau OSD.
- AI có ảnh hưởng encoder không.
- Khi CPU/NPU cao thì drop frame hay tăng latency.

### 3.2 Preprocess

Preprocess phải khớp lúc train model:

- RGB hay BGR.
- NV12/YUV sang RGB thế nào.
- Resize giữ tỷ lệ hay kéo méo.
- Normalize theo mean/std hay scale 0..1.
- Layout NCHW hay NHWC.

### 3.3 Inference Runtime

Runtime có thể chạy trên CPU, NPU hoặc engine vendor. Cần biết model format, memory requirement, thread model, cách load/unload và giới hạn batch/input size.

### 3.4 Postprocess Và Event

Object detection cần decode box, class, confidence, NMS. Event thật cần thêm rule: vùng quan tâm, thời gian duy trì, hướng di chuyển, debounce, cooldown. Nếu thiếu event rule, AI rất dễ báo nhiễu.

## 4. Đầu Vào

- Gói thuật toán AI/IVS.
- Model và tài liệu input/output.
- Dataset test thực địa.
- Yêu cầu sản phẩm: người, xe, mặt, biển số, cháy, khóc, đếm người hoặc bài toán khác.
- Tiêu chí accuracy/latency/false alarm.

## 5. Công Cụ

- Tool convert/quantize model nếu có.
- Runtime sample của vendor.
- Script trích frame từ video test.
- Tool vẽ bounding box và so sánh ground truth.
- Log CPU/RAM/NPU/nhiệt.
- Bảng thống kê TP/FP/FN.

## 6. Thứ Tự Thực Hiện Thực Tế

1. Chạy demo AI gốc của vendor.
2. Xác định model format, runtime, input shape, output tensor.
3. Lưu frame input thật mà AI đang nhận.
4. So sánh preprocess với tài liệu model.
5. Chạy model trên dataset nhỏ đã gán nhãn để kiểm baseline.
6. Tích hợp AI vào pipeline live với FPS giới hạn.
7. Mapping tọa độ kết quả AI về ảnh gốc và OSD.
8. Xây event rule: threshold, ROI, debounce, cooldown, tracking.
9. Test song song với stream/record để đo ảnh hưởng tài nguyên.
10. Tạo báo cáo accuracy, latency, false positive, false negative.

## 7. Checklist

- [ ] Demo AI vendor chạy được.
- [ ] Biết input shape và color format.
- [ ] Biết model chạy CPU hay NPU.
- [ ] Có frame input AI lưu lại để kiểm.
- [ ] Postprocess đã kiểm bằng dữ liệu mẫu.
- [ ] Bounding box đúng vị trí trên ảnh gốc.
- [ ] Event rule không báo liên tục vô nghĩa.
- [ ] AI không làm stream chính tụt FPS quá ngưỡng.
- [ ] Có dataset test thực địa.
- [ ] Có báo cáo FP/FN/latency.

## 8. Đầu Ra

- AI pipeline diagram.
- Bảng model/runtime/input/output.
- Dataset test và ground truth.
- Báo cáo accuracy/latency/resource.
- Event rule spec.
- Known issues và hướng cải thiện model.

## 9. Tiêu Chí Đạt

- AI chạy ổn định cùng video stream/record ở profile sản phẩm.
- Latency AI nằm trong ngưỡng nghiệp vụ.
- False positive/false negative được đo bằng dataset thực tế.
- Event gửi ra cloud/app/NVR có timestamp, class, confidence và tọa độ đúng.
- Có thể bật/tắt AI mà không reboot camera.

## 10. Lỗi Thường Gặp

| Triệu chứng | Nguyên nhân có thể | Cách khoanh vùng |
|---|---|---|
| Box lệch vị trí | Resize/crop/mapping sai | Lưu frame input, kiểm scale/padding |
| Accuracy thấp | Preprocess sai, ISP noise, dataset lệch | Test offline từng frame |
| Latency cao | Chạy quá FPS, model nặng, queue dài | Giảm AI FPS, đo từng bước |
| Báo sai nhiều | Threshold/event rule yếu | Thêm ROI, debounce, cooldown |
| Stream giật khi bật AI | Tranh tài nguyên CPU/NPU/memory | Đo CPU/RAM/NPU, tách thread/queue |
