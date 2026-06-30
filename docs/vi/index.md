---
layout: home

hero:
  name: "Camera AI SDK T32/T33"
  text: "Quy trình Level 4 để làm chủ SDK, firmware và sản phẩm"
  tagline: "Cổng tài liệu R&D từ tiếp nhận SDK ban đầu, hiểu kiến trúc, bring-up, triển khai firmware, tích hợp AI, kiểm thử toàn diện đến Go/No-Go ra thị trường."
  actions:
    - theme: brand
      text: "Bắt đầu với bản đồ quy trình"
      link: /vi/ban-do-quy-trinh/
    - theme: alt
      text: "Xem checklist tổng hợp"
      link: /vi/checklist/

features:
  - title: "Hiểu SDK có hệ thống"
    details: "Đi từ inventory SDK, toolchain, BSP, media API, sample và gói AI đến bản đồ kỹ thuật dùng chung cho đội R&D."
    link: /vi/hieu-sdk/
  - title: "Làm chủ pipeline camera"
    details: "Giải thích bản chất sensor, ISP, FrameSource, encoder, OSD, stream và AI metadata theo đúng thứ tự vận hành."
    link: /vi/media-pipeline/
  - title: "Triển khai firmware thương mại"
    details: "Bao phủ build, flash, debug, app lifecycle, OTA, watchdog, bảo mật, factory data và release package."
    link: /vi/build-flash-debug/
  - title: "Kiểm thử trước khi ra thị trường"
    details: "Có test plan cho chức năng, hình ảnh, AI, hiệu năng, ổn định, môi trường, bảo mật, factory và Go/No-Go."
    link: /vi/kiem-thu/
---

## Lộ Trình Đọc Nhanh

<div class="card-grid">
  <a href="./thuat-ngu/" class="card">
    <h3>Thuật ngữ nền</h3>
    <p>Chuẩn hóa cách hiểu về SDK, BSP, ISP, IMP, AI, OTA, factory và release.</p>
  </a>
  <a href="./kien-truc-camera/" class="card">
    <h3>Kiến trúc camera nhúng</h3>
    <p>Nhìn camera như một hệ thống từ ánh sáng, sensor, ISP, media pipeline đến cloud/NVR.</p>
  </a>
  <a href="./ai-ivs/" class="card">
    <h3>AI và metadata</h3>
    <p>Làm rõ preprocess, inference, postprocess, event rule, false alarm và latency trên edge.</p>
  </a>
</div>

## Dòng Công Việc R&D

```mermaid
flowchart LR
  A["Tiếp nhận SDK"] --> B["Hiểu kiến trúc"]
  B --> C["Build và flash gốc"]
  C --> D["Bring-up board"]
  D --> E["Làm chủ pipeline camera"]
  E --> F["Tích hợp AI"]
  F --> G["Tối ưu sản phẩm"]
  G --> H["Kiểm thử toàn diện"]
  H --> I["Factory và Go/No-Go"]

  classDef primary fill:#D95C41,stroke:#C14E36,color:#fff,font-weight:bold;
  classDef normal fill:#F4F3EE,stroke:#D1D1D1,color:#1A1A1A;
  class A,I primary;
  class B,C,D,E,F,G,H normal;
```

## Đầu Ra Mong Muốn

<ul class="index-list">
  <li><strong>Bản đồ SDK và firmware</strong>: biết mỗi thành phần nằm ở đâu và sửa tầng nào khi có lỗi.</li>
  <li><strong>Firmware build được, flash được, rollback được</strong>: có log, quy trình và tiêu chí xác nhận.</li>
  <li><strong>Pipeline camera AI được làm chủ</strong>: hình ảnh, stream, OSD, AI metadata và event chạy đồng thời.</li>
  <li><strong>Hồ sơ release đầy đủ</strong>: test report, known issues, factory SOP, release note và quyết định Go/No-Go.</li>
</ul>
