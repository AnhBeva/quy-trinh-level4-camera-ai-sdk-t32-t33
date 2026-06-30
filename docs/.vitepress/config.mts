/// <reference types="node" />
import { defineConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";

const docsBase = "/quy-trinh-level4-camera-ai-sdk-t32-t33/";
const brandLogo = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23D95C41" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5h5.2L12 5l2.8 3.5H20v9H4z"/><circle cx="12" cy="13" r="3.2"/><path d="M7 18.5l-2 2.5M17 18.5l2 2.5"/></svg>';

const mainItems = [
  { text: "Tổng quan", link: "/vi/" },
  { text: "Thuật ngữ", link: "/vi/thuat-ngu/" },
  { text: "Bản đồ quy trình", link: "/vi/ban-do-quy-trinh/" }
];

const foundationItems = [
  { text: "Hiểu toàn bộ SDK", link: "/vi/hieu-sdk/" },
  { text: "Kiến trúc camera nhúng", link: "/vi/kien-truc-camera/" },
  { text: "Boot, BSP, Rootfs, Firmware", link: "/vi/boot-bsp-rootfs/" }
];

const pipelineItems = [
  { text: "Sensor, ISP, chất lượng hình ảnh", link: "/vi/sensor-isp/" },
  { text: "Media pipeline, encoder, stream", link: "/vi/media-pipeline/" },
  { text: "AI, IVS và metadata", link: "/vi/ai-ivs/" }
];

const productItems = [
  { text: "Build, flash và debug", link: "/vi/build-flash-debug/" },
  { text: "Làm chủ giải pháp sản phẩm", link: "/vi/lam-chu-giai-phap/" },
  { text: "Kiểm thử và đánh giá toàn diện", link: "/vi/kiem-thu/" },
  { text: "Factory, release và Go/No-Go", link: "/vi/factory-release/" }
];

const resourceItems = [
  { text: "Checklist tổng hợp", link: "/vi/checklist/" },
  { text: "Mẫu biểu báo cáo", link: "/vi/mau-bieu/" }
];

const sidebar = [
  { text: "Khởi Động", items: mainItems },
  { text: "Nền Tảng SDK", items: foundationItems },
  { text: "Pipeline Camera AI", items: pipelineItems },
  { text: "Triển Khai Sản Phẩm", items: productItems },
  { text: "Tài Nguyên Dự Án", items: resourceItems }
];

const nav = [
  { text: "Tổng quan", link: "/vi/", activeMatch: "^/vi/$" },
  { text: "SDK", link: "/vi/hieu-sdk/", activeMatch: "^/vi/(hieu-sdk|kien-truc-camera|boot-bsp-rootfs)/" },
  { text: "Pipeline", link: "/vi/sensor-isp/", activeMatch: "^/vi/(sensor-isp|media-pipeline|ai-ivs)/" },
  { text: "Release", link: "/vi/kiem-thu/", activeMatch: "^/vi/(build-flash-debug|lam-chu-giai-phap|kiem-thu|factory-release)/" },
  { text: "Checklist", link: "/vi/checklist/", activeMatch: "^/vi/(checklist|mau-bieu)/" }
];

const viThemeConfig = {
  nav,
  search: {
    provider: "local"
  },
  sidebar: {
    "/vi/": sidebar
  },
  outline: { level: [2, 3], label: "Trong trang này" },
  docFooter: { prev: "Trang trước", next: "Trang sau" },
  lastUpdated: { text: "Cập nhật lần cuối" },
  returnToTopLabel: "Trở lên trên cùng",
  sidebarMenuLabel: "Menu",
  darkModeSwitchLabel: "Giao diện",
  lightModeSwitchTitle: "Chuyển sang chế độ sáng",
  darkModeSwitchTitle: "Chuyển sang chế độ tối"
};

export default withMermaid(
  defineConfig({
    title: "Quy Trình Level 4 Camera AI SDK T32/T33",
    description: "Cổng tài liệu R&D để làm chủ SDK Camera AI T32/T33 từ SDK ban đầu đến firmware thương mại.",
    base: docsBase,
    cleanUrls: true,
    lastUpdated: true,
    appearance: true,
    ignoreDeadLinks: false,
    srcExclude: ["README.md", "vi/projects/**", "vi/resources/**", "vi/skills/**", "vi/lectures/**"],
    head: [
      ["link", { rel: "icon", type: "image/svg+xml", href: brandLogo }],
      ["meta", { name: "theme-color", content: "#D95C41" }]
    ],
    markdown: {
      theme: { light: "github-light", dark: "github-dark" },
      lineNumbers: false
    },
    locales: {
      root: {
        label: "Tiếng Việt",
        lang: "vi-VN",
        link: "/vi/",
        themeConfig: viThemeConfig
      },
      en: {
        label: "English",
        lang: "en-US",
        link: "/en/",
        themeConfig: {
          nav: [{ text: "Tiếng Việt", link: "/vi/" }],
          sidebar: { "/en/": [{ text: "English", items: [{ text: "Overview", link: "/en/" }] }] },
          search: { provider: "local" }
        }
      }
    },
    themeConfig: {
      logo: brandLogo,
      siteTitle: "Camera AI SDK T32/T33",
      search: {
        provider: "local"
      },
      ...viThemeConfig
    },
    mermaid: {
      theme: "base",
      themeVariables: {
        primaryColor: "#D95C41",
        primaryTextColor: "#ffffff",
        primaryBorderColor: "#C14E36",
        lineColor: "#757575",
        secondaryColor: "#F4F3EE",
        tertiaryColor: "#FAF9F5",
        fontFamily: "Inter, sans-serif"
      }
    }
  })
);
