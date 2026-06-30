# 04. Boot, BSP, Rootfs Và Firmware

## 1. Mục Tiêu

Làm chủ nền firmware: thiết bị boot thế nào, kernel nhận phần cứng thế nào, rootfs chạy service nào, firmware image được ghép ra sao và recovery hoạt động thế nào.

## 2. Bản Chất Kỹ Thuật

Firmware camera không phải một file đơn giản. Nó thường là nhiều vùng được đóng gói:

```text
Bootloader -> Tag/config -> Kernel/uImage -> Rootfs -> System/App -> Config -> Recovery -> User data
```

Bootloader nạp kernel. Kernel mount rootfs. Init script load driver, bật network, mount partition và chạy app. App sau đó dựng camera pipeline. Nếu một tầng sai, tầng sau có thể lỗi dây chuyền.

## 3. Đầu Vào

- Script build firmware.
- Prebuilt firmware/vendor image.
- Board có UART.
- Partition layout hoặc log boot.
- Rootfs/resource/system folder.
- Kernel/driver archive nếu cần build sâu.

## 4. Công Cụ

- UART console.
- Flash tool/vendor USB cloner.
- `dmesg`, `ps`, `mount`, `df`, `cat /proc/mtd`, `cat /proc/cmdline`.
- Tool giải nén image nếu được phép.
- Tool đo nguồn khi flash/boot.

## 5. Thứ Tự Thực Hiện Thực Tế

1. Flash firmware gốc hoặc dùng image gốc của vendor.
2. Lưu toàn bộ UART log từ lúc cấp nguồn đến lúc app chạy ổn định.
3. Xác định bootloader version, kernel version, command line, rootfs type.
4. Đọc partition map từ log hoặc `/proc/mtd`.
5. Xác định service startup: init script, rcS, app launcher, watchdog.
6. Xác định driver/module được load: sensor, ISP, audio, network, Wi-Fi.
7. Xác định nơi chứa app chính, config, log, factory data.
8. Build lại firmware gốc bằng script vendor, so sánh kích thước/image layout.
9. Tạo quy trình flash và recovery an toàn.
10. Ghi tài liệu rollback khi firmware mới không boot hoặc app crash.

## 6. Checklist

- [ ] Có log UART boot đầy đủ.
- [ ] Có version bootloader/kernel/rootfs.
- [ ] Có partition map.
- [ ] Có danh sách init script và service.
- [ ] Có danh sách module/driver load khi boot.
- [ ] Có vị trí app chính.
- [ ] Có vị trí config/factory data.
- [ ] Có phương án recovery.
- [ ] Có hướng dẫn flash an toàn.
- [ ] Có tiêu chí xác nhận boot đạt.

## 7. Đầu Ra

- Boot flow diagram.
- Partition map.
- Rootfs map.
- Startup service map.
- Firmware build/flash SOP.
- Recovery/rollback SOP.

## 8. Tiêu Chí Đạt

- Board boot ổn định sau ít nhất 20 lần power cycle.
- Có thể flash lại firmware gốc và khôi phục thiết bị.
- Đội biết app được gọi từ script nào.
- Đội biết vùng nào không được ghi đè vì chứa MAC/serial/factory data.
- Firmware build từ source/script có thể chạy tương đương image gốc ở mức smoke test.

## 9. Lỗi Thường Gặp

| Triệu chứng | Nguyên nhân có thể | Cách xử lý |
|---|---|---|
| Không có log UART | Sai baud, sai chân, boot không chạy | Kiểm baud, TX/RX/GND, đo nguồn |
| Kernel panic | Rootfs sai, driver lỗi, cmdline sai | Lưu log, kiểm partition, boot args |
| App không tự chạy | Init script sai, permission sai, thiếu lib | Kiểm rcS, chmod, runtime library |
| Mất MAC/serial | Ghi đè partition factory/config | Backup factory data trước khi flash |
| Update brick | Không có rollback/recovery | Thiết kế A/B hoặc recovery image nếu nền tảng hỗ trợ |

## 10. Ghi Chú Chuyên Gia

Trước khi tối ưu app, hãy làm firmware gốc boot ổn định và có recovery. Một sản phẩm camera ngoài thị trường không chỉ cần chạy, mà phải có đường sống khi update lỗi, mất điện giữa chừng hoặc cấu hình sai.
