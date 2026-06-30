# 08. Build, Flash Và Debug Firmware

## 1. Mục Tiêu

Tạo quy trình build và debug tái lập được: build sample, build app, build firmware, flash an toàn, lấy log đúng tầng và xử lý lỗi có hệ thống.

## 2. Bản Chất Kỹ Thuật

Build firmware camera có nhiều mức:

- Build app đơn lẻ để chạy trên rootfs hiện có.
- Build thư viện/module phụ trợ.
- Build rootfs/system có app và config.
- Build full firmware image gồm boot/kernel/rootfs/system/recovery.

Debug cũng có nhiều tầng: compile, link, runtime library, permission, init script, driver, media API, network, storage, watchdog.

## 3. Đầu Vào

- Toolchain đúng nhánh libc.
- SDK lib/header.
- Script build firmware.
- Board có UART và phương án flash/recovery.
- App/sample cần build.

## 4. Công Cụ

- Shell build environment.
- Cross compiler MIPS.
- `make`, script vendor.
- `file`, `readelf`, `strings`.
- UART, SSH/Telnet, scp/tftp.
- `dmesg`, app log, core dump, system monitor.

## 5. Thứ Tự Thực Hiện Thực Tế

1. Ghi lại host OS, shell, dependency, path toolchain.
2. Kiểm compiler prefix và version.
3. Build sample vendor nguyên bản.
4. Kiểm binary bằng `file` để chắc chắn là target MIPS.
5. Deploy binary lên board, chạy thủ công, lấy log.
6. Kiểm runtime lib: thiếu `.so`, sai libc, sai permission.
7. Build app tùy biến dựa trên sample đã chạy.
8. Tích hợp app vào rootfs/system.
9. Build firmware image bằng script chính thức.
10. Flash firmware, lưu log boot và log app.
11. Test power cycle, app restart, factory reset, recovery.

## 6. Checklist

- [ ] Toolchain path rõ ràng.
- [ ] Biết dùng glibc hay uClibc.
- [ ] Sample gốc build được.
- [ ] Binary đúng kiến trúc target.
- [ ] App chạy thủ công được trên board.
- [ ] Không thiếu runtime library.
- [ ] Firmware image build được.
- [ ] Flash thành công.
- [ ] Có log boot sau flash.
- [ ] Có quy trình rollback.

## 7. Đầu Ra

- Build guide.
- Build log chuẩn.
- App binary.
- Firmware image.
- Flash SOP.
- Debug playbook.
- Danh sách lỗi build/runtime thường gặp.

## 8. Tiêu Chí Đạt

- Một máy build sạch có thể dựng lại môi trường theo tài liệu.
- Build app và firmware cho kết quả tái lập.
- Board flash xong boot được và chạy app chính.
- Lỗi runtime có log đủ để khoanh vùng trong một tầng cụ thể.
- Có phương án quay về firmware ổn định.

## 9. Lỗi Thường Gặp

| Triệu chứng | Nguyên nhân có thể | Cách xử lý |
|---|---|---|
| Build lỗi compiler not found | PATH/toolchain chưa đúng | Ghi export path vào script env |
| Link lỗi undefined reference | Thiếu lib hoặc sai thứ tự link | Kiểm Makefile và SDK lib |
| Chạy báo not found dù file tồn tại | Sai dynamic loader/libc | Kiểm `file`, interpreter, rootfs libc |
| Illegal instruction | Build sai CPU/ISA | Kiểm toolchain target |
| App chạy tay được nhưng boot không chạy | Init script/env/permission khác | So sánh môi trường chạy thủ công và startup |

## 10. Ghi Chú Chuyên Gia

Đừng đưa app vào firmware trước khi app chạy thủ công ổn định trên board. Đừng debug RTSP khi binary còn sai libc. Đừng debug AI khi FrameSource chưa ổn. Luôn kéo lỗi về tầng thấp nhất có thể kiểm chứng.
