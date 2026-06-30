# 06. Media Pipeline, Encoder Và Stream

## 1. Mục Tiêu

Làm chủ đường đi frame sau ISP: FrameSource, bind, encoder, OSD, snapshot, stream, record. Đây là trung tâm của app camera.

## 2. Bản Chất Kỹ Thuật

Media pipeline là chuỗi module có vòng đời nghiêm ngặt:

```text
System init
  -> ISP/sensor init
  -> FrameSource create/config
  -> Encoder group/channel create
  -> Bind FrameSource -> Encoder/OSD/IVS
  -> Stream on
  -> Get stream loop
  -> Stream off
  -> Unbind/destroy/exit
```

Sai thứ tự init hoặc cleanup có thể gây lỗi chỉ xuất hiện sau vài lần restart app, không xuất hiện ở lần chạy đầu.

## 3. Kiến Thức Chuyên Môn Cần Nắm

### 3.1 FrameSource

FrameSource quyết định frame đưa vào pipeline: width, height, pixel format, FPS, crop/scaler. Nếu FrameSource không khớp sensor/ISP, encoder hoặc AI có thể lỗi.

### 3.2 Encoder

Encoder biến frame thành H.264/H.265/JPEG. Các tham số quan trọng:

- Codec: H.264 dễ tương thích, H.265 tiết kiệm bitrate hơn.
- Resolution/FPS: càng cao càng tốn bandwidth, CPU/NPU phụ trợ, nhiệt.
- Bitrate: thấp quá thì vỡ hình; cao quá thì nghẽn mạng/lưu trữ.
- GOP: ngắn giúp phục hồi nhanh nhưng tăng bitrate; dài tiết kiệm hơn nhưng seek/khôi phục kém.
- CBR/VBR: CBR ổn định băng thông; VBR giữ chất lượng theo cảnh.

### 3.3 Stream Output

RTSP/ONVIF/cloud không tự tạo chất lượng. Chúng chỉ vận chuyển dữ liệu đã encode. Nếu encoder lỗi, server RTSP cũng lỗi. Nếu network yếu, encoder vẫn có thể đúng nhưng client xem giật.

## 4. Đầu Vào

- Sample encoder/framesource/OSD/audio/IVS.
- Header và library media.
- Yêu cầu stream: main/sub stream, resolution, FPS, codec, bitrate.
- Yêu cầu snapshot/record/OSD.
- Yêu cầu tương thích NVR/mobile/cloud.

## 5. Công Cụ

- VLC/ffplay/ffprobe.
- Network monitor.
- App log và media log.
- Script đo FPS/bitrate/drop frame.
- Công cụ kiểm CPU/RAM/nhiệt.

## 6. Thứ Tự Thực Hiện Thực Tế

1. Chạy sample encoder gốc, lưu log và file output.
2. Vẽ pipeline sample: group/channel, device ID, bind source/destination.
3. Tạo cấu hình main stream và sub stream theo sản phẩm.
4. Kiểm encoder H.264/H.265/JPEG riêng trước khi đưa vào RTSP.
5. Kiểm snapshot độc lập với video stream.
6. Thêm OSD thời gian/logo nếu cần, kiểm không làm giảm FPS.
7. Tích hợp RTSP/ONVIF/cloud sau khi encode local ổn.
8. Test nhiều client cùng lúc.
9. Test mất mạng, reconnect, client disconnect, app restart.
10. Hoàn thiện cleanup: stop stream, release stream, unbind, destroy.

## 7. Checklist

- [ ] Sample encoder gốc chạy được.
- [ ] Có main stream và sub stream nếu sản phẩm cần.
- [ ] Bitrate đúng mục tiêu.
- [ ] FPS ổn định.
- [ ] Snapshot không làm treo video.
- [ ] OSD đúng vị trí, không che nội dung quan trọng.
- [ ] RTSP xem được bằng VLC/ffplay.
- [ ] NVR/ONVIF tương thích nếu yêu cầu.
- [ ] App restart nhiều lần không leak tài nguyên.
- [ ] Mất mạng rồi khôi phục không cần reboot camera.

## 8. Đầu Ra

- Media pipeline diagram.
- Bảng cấu hình stream.
- Log test encoder.
- File video/JPEG mẫu.
- Báo cáo latency/bitrate/FPS.
- Checklist cleanup tài nguyên.

## 9. Tiêu Chí Đạt

- Stream chạy ổn định tối thiểu 24 giờ ở profile mục tiêu.
- Bitrate/FPS nằm trong ngưỡng thiết kế.
- Client disconnect/reconnect không làm app crash.
- Snapshot và OSD hoạt động đồng thời với stream.
- Không có leak tài nguyên đáng kể sau nhiều vòng restart pipeline.

## 10. Lỗi Thường Gặp

| Triệu chứng | Nguyên nhân có thể | Cách khoanh vùng |
|---|---|---|
| Không có stream | Chưa bind, chưa stream on, encoder chưa create | Kiểm thứ tự init và return code |
| Stream giật | Bitrate cao, network yếu, buffer nhỏ, CPU cao | Test encode local, đo network/CPU |
| Delay cao | GOP/buffer/RTSP cache/app queue | Đo từng điểm: encoder output, server, client |
| Crash khi stop app | Cleanup sai thứ tự, thread chưa join | Review teardown và signal handling |
| Chạy lâu drop frame | Leak buffer, thread nghẽn, SD/network chậm | Theo dõi frame count, queue, RAM |
