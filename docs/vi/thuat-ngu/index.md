# 00. Thuật Ngữ Camera AI SDK

## 1. Nhóm Thuật Ngữ Tổng Quan

| Thuật ngữ | Giải thích dễ hiểu | Bản chất kỹ thuật | Vì sao quan trọng |
|---|---|---|---|
| SDK | Bộ công cụ phát triển do vendor cung cấp | Gồm tài liệu, toolchain, BSP, header, thư viện, sample, script build, tool flash | Là điểm bắt đầu để biến chip và board thành sản phẩm |
| Firmware | Phần mềm chạy trên thiết bị | Có thể gồm bootloader, kernel, rootfs, app, config, resource, recovery | Là gói cuối cùng nạp vào camera |
| Board bring-up | Làm board mới chạy được | Kiểm tra nguồn, boot, flash, RAM, sensor, network, audio, GPIO | Nếu bring-up sai thì app và AI không có nền ổn định |
| Productization | Biến demo thành sản phẩm | Tối ưu, kiểm thử, bảo mật, OTA, factory, tài liệu, release | Đây là khác biệt giữa chạy thử và bán được |
| Reference design | Thiết kế mẫu của vendor | Sơ đồ phần cứng, firmware, config, sample tương ứng | Là điểm neo để so sánh board thật |

## 2. Boot, BSP, Kernel, Rootfs

| Thuật ngữ | Giải thích | Bản chất |
|---|---|---|
| Boot ROM | Mã cố định trong chip, chạy đầu tiên | Tìm bootloader trong flash/SD/USB theo cơ chế của SoC |
| Bootloader | Chương trình nạp kernel | Khởi tạo DDR, flash, clock cơ bản, đọc kernel/rootfs, truyền boot args |
| U-Boot | Bootloader phổ biến | Có command line, môi trường boot, hỗ trợ flash/update/recovery |
| Kernel | Nhân Linux | Quản lý process, memory, driver, network, filesystem |
| BSP | Board Support Package | Tập hợp bootloader, kernel, driver, config, rootfs, script cho board cụ thể |
| Driver | Mã điều khiển phần cứng | Sensor, I2C, SPI, GPIO, PWM, flash, Ethernet, Wi-Fi, audio codec |
| Device tree | Mô tả phần cứng cho kernel | Cho kernel biết thiết bị nào nằm ở bus nào, dùng chân nào, clock nào |
| Rootfs | Hệ thống file gốc | Chứa `/bin`, `/lib`, `/etc`, app, config, script startup |
| Init script | Script khởi động service | Quyết định app nào chạy khi boot, thứ tự load module, mount filesystem |
| Partition layout | Bố cục vùng flash | Chia boot, kernel, rootfs, system, config, recovery, user data |
| Recovery | Cơ chế cứu thiết bị | Cho phép khôi phục firmware khi update lỗi hoặc app chính không chạy |

## 3. Sensor Và ISP

| Thuật ngữ | Giải thích | Bản chất |
|---|---|---|
| Sensor | Cảm biến ảnh | Biến ánh sáng thành dữ liệu ảnh thô |
| RAW/Bayer | Dữ liệu thô từ sensor | Mỗi pixel chỉ có một thành phần màu theo pattern RGGB/BGGR/GRBG/GBRG |
| MIPI CSI | Giao tiếp tốc độ cao từ sensor đến SoC | Dùng lane dữ liệu, clock, timing rất chặt |
| DVP | Giao tiếp song song camera cũ hơn | Dùng nhiều chân data, clock, sync |
| I2C | Bus điều khiển sensor | Ghi register sensor để set mode, gain, exposure, FPS |
| ISP | Image Signal Processor | Khối xử lý ảnh: demosaic, AE, AWB, DNR, sharpening, color, WDR |
| AE | Auto Exposure | Tự chỉnh exposure/gain để ảnh không quá tối/quá cháy |
| AWB | Auto White Balance | Tự cân bằng màu trắng theo nguồn sáng |
| WDR/HDR | Wide Dynamic Range | Giữ chi tiết ở vùng sáng và tối trong cảnh ngược sáng |
| IR-cut | Kính lọc hồng ngoại cơ khí | Ban ngày chặn IR để màu đúng; ban đêm bỏ lọc để nhìn với IR LED |
| Day/Night mode | Chế độ ngày/đêm | Chuyển color/black-white, IR, exposure, noise reduction |
| Tuning ISP | Cân chỉnh chất lượng ảnh | Điều chỉnh tham số để ảnh đẹp trong điều kiện mục tiêu |

## 4. Media Pipeline

| Thuật ngữ | Giải thích | Bản chất |
|---|---|---|
| IMP | Media framework của Ingenic | API quản lý ISP, FrameSource, Encoder, OSD, Audio, IVS |
| FrameSource | Nguồn frame cho pipeline | Tạo frame đã qua ISP theo resolution/FPS/pixel format |
| Pixel format | Định dạng dữ liệu ảnh | Ví dụ NV12/YUV420 dùng cho encoder và AI |
| Bind | Nối module trong pipeline | Cho frame đi từ FrameSource sang Encoder, OSD, IVS |
| Encoder | Bộ nén ảnh/video | Tạo H.264, H.265, JPEG từ frame |
| H.264/H.265 | Chuẩn nén video | H.265 tiết kiệm bitrate hơn nhưng cần tương thích client |
| JPEG | Ảnh nén tĩnh | Dùng cho snapshot |
| GOP | Khoảng cách giữa I-frame | Ảnh hưởng seek, latency, bitrate, khả năng phục hồi stream |
| Bitrate | Lượng dữ liệu video mỗi giây | Quyết định chất lượng, băng thông, dung lượng lưu trữ |
| CBR/VBR | Chế độ điều khiển bitrate | CBR giữ bitrate gần cố định; VBR thay đổi theo cảnh |
| OSD | Overlay Screen Display | Chèn thời gian, logo, text, box AI lên hình |
| RTSP | Giao thức stream video | Dùng phổ biến cho NVR/VLC/app nội bộ |
| ONVIF | Chuẩn tương thích camera IP | Cho NVR tìm, cấu hình, lấy stream và event |

## 5. AI, IVS Và Metadata

| Thuật ngữ | Giải thích | Bản chất |
|---|---|---|
| IVS | Intelligent Video Surveillance | Nhóm thuật toán phân tích video như motion, line crossing, face |
| AI model | Mô hình học máy | File trọng số và cấu trúc mạng đã train |
| Runtime | Bộ chạy model | Thực hiện inference trên CPU/NPU/DSP theo định dạng vendor hỗ trợ |
| NPU | Neural Processing Unit | Phần cứng tăng tốc AI |
| Preprocess | Tiền xử lý ảnh | Resize, crop, normalize, đổi màu, đổi layout dữ liệu |
| Inference | Chạy model | Tính toán đầu ra từ input tensor |
| Postprocess | Hậu xử lý | Decode output, NMS, threshold, tracking, mapping tọa độ |
| Metadata | Dữ liệu mô tả kết quả AI | Bounding box, class, confidence, event, timestamp, track ID |
| False Positive | Báo sai có đối tượng/sự kiện | Làm phiền người dùng, gây mất niềm tin |
| False Negative | Bỏ sót đối tượng/sự kiện | Nguy hiểm với bài toán an ninh |
| Latency AI | Độ trễ xử lý AI | Từ lúc frame xuất hiện đến lúc có event |
| Dataset thực địa | Bộ dữ liệu quay từ môi trường thật | Cần để đánh giá đúng sản phẩm, không chỉ test trong phòng lab |

## 6. Build, Debug, Release

| Thuật ngữ | Giải thích | Bản chất |
|---|---|---|
| Toolchain | Compiler/linker cho target | Build binary MIPS từ máy host |
| Cross-compile | Biên dịch chéo | Build trên PC nhưng chạy trên camera |
| ABI | Quy ước binary | Quyết định cách gọi hàm, link thư viện, layout runtime |
| glibc/uClibc | Thư viện C runtime | Phải khớp với toolchain, SDK lib và rootfs |
| UART console | Cổng log/debug thấp nhất | Dùng khi network chưa chạy hoặc board boot lỗi |
| SSH/Telnet | Truy cập shell qua mạng | Debug khi network đã hoạt động |
| Core dump | File dump khi app crash | Dùng truy lỗi segmentation fault, abort, illegal instruction |
| Watchdog | Cơ chế tự reset khi treo | Cần cho sản phẩm chạy lâu ngoài hiện trường |
| OTA | Update firmware từ xa | Phải có checksum/signature/rollback để tránh brick |
| Factory test | Kiểm thử trong sản xuất | Kiểm tra nhanh camera, sensor, Wi-Fi, audio, IR, MAC, serial |
| Go/No-Go | Quyết định release | Dựa trên checklist kỹ thuật, QA, bảo mật, sản xuất và rủi ro |
