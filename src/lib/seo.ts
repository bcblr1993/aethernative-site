import type { Lang } from './i18n';

export interface AppSeoMeta {
  title: { zh: string; en: string };
  description: { zh: string; en: string };
  heroKeywords: { zh: string; en: string };
  category: string;
}

export const APP_SEO: Record<string, AppSeoMeta> = {
  aetherroute: {
    title: {
      zh: 'AetherRoute — Apple 芯片原生 macOS 代理客户端（无 Electron）| 免费下载',
      en: 'AetherRoute — Native macOS Proxy Client for Apple Silicon | Free',
    },
    description: {
      zh: '免费原生 macOS 网络代理客户端，专为 Apple M 系列芯片打造。SwiftUI + Rust 内核，支持 VLESS/Trojan/Hysteria2/WireGuard 等 12 类协议，内存约 210 MB、后台 CPU 0.1%，Clash Verge / Surge Mac 原生替代方案。',
      en: 'Free native macOS proxy client built with SwiftUI + Rust for Apple silicon. 12 protocols (VLESS, Trojan, Hysteria 2, WireGuard), ~210 MB RAM, 0.1% idle CPU, zero Electron. A lightweight alternative to Clash Verge and Surge.',
    },
    heroKeywords: {
      zh: 'Apple 芯片原生 macOS 代理客户端 · 12 类协议 · 透明代理 / TUN · 零 Electron · 免费。',
      en: 'Native macOS proxy client for Apple silicon — 12 protocols, Transparent Proxy & TUN, zero Electron, free.',
    },
    category: 'NetworkingApplication',
  },
  aethermail: {
    title: {
      zh: 'AetherMail — 本地优先的原生 macOS 邮件客户端（Rust + SwiftUI）| 免费',
      en: 'AetherMail — Fast Local-First Native macOS Email Client | Free',
    },
    description: {
      zh: '免费原生 Mac 多邮箱客户端，Rust + SQLite + Tantivy 驱动。10 万封邮件 0.55 ms 本地检索，支持 Gmail / Outlook / QQ / 163 / iCloud / IMAP，自动提取验证码与账单，零云端中转。',
      en: 'Free local-first native macOS email client powered by Rust, SQLite, and Tantivy. 0.55 ms search across 100k messages, unified Gmail/Outlook/iCloud/IMAP, automatic OTP extraction, zero cloud relay.',
    },
    heroKeywords: {
      zh: '本地优先的原生 macOS 多邮箱客户端 · Rust + Tantivy 毫秒检索 · 自动提取验证码 · 零云端中转 · 免费。',
      en: 'Local-first native macOS email client — 0.55 ms Rust search, unified IMAP/Gmail/Outlook, zero cloud relay, free.',
    },
    category: 'CommunicationApplication',
  },
  aetherterm: {
    title: {
      zh: 'AetherTerm — Apple 芯片原生 macOS SSH 终端与 SFTP 客户端 | 免费',
      en: 'AetherTerm — Native macOS SSH Terminal & SFTP Client for Apple Silicon | Free',
    },
    description: {
      zh: '免费原生 Mac SSH 终端、SFTP 文件管理与服务器实时监控工作台。Swift 6 + SwiftUI 构建，12 套内置配色主题、钥匙串凭据加密，无订阅限制。',
      en: 'Free native macOS SSH terminal, SFTP browser, and live server monitor built in Swift 6 & SwiftUI. 12 built-in themes, Keychain vault, zero subscription lock-in.',
    },
    heroKeywords: {
      zh: '原生 macOS SSH 终端、SFTP 文件浏览与服务器监控工作台 · 12 套主题 · 零订阅 · 免费。',
      en: 'Native macOS SSH terminal, SFTP file manager, and server monitor — 12 themes, zero subscriptions, free.',
    },
    category: 'DeveloperApplication',
  },
  notchquota: {
    title: {
      zh: 'AetherNotchQuota — Mac 刘海栏 AI 订阅额度监控（Claude / Codex）| 免费',
      en: 'AetherNotchQuota — macOS Notch AI Quota Monitor for Claude & Codex | Free',
    },
    description: {
      zh: '免费原生 macOS 刘海栏与菜单栏 AI 额度看板，实时查看 Claude、Codex、Antigravity 剩余额度与重置倒计时，支持桌面灵宠与侧边条模式。',
      en: 'Free native macOS notch and menu bar AI usage dashboard for Claude, Codex, and Antigravity — track remaining quotas and reset timers at a glance.',
    },
    heroKeywords: {
      zh: '原生 macOS 刘海栏与菜单栏 AI 订阅额度监控 · 支持 Claude / Codex / Antigravity · 免费。',
      en: 'Native macOS notch & menu bar AI quota monitor for Claude, Codex, and Antigravity — free.',
    },
    category: 'UtilitiesApplication',
  },
  aetherswitch: {
    title: {
      zh: 'AetherSwitch — 轻量 macOS 菜单栏系统监控与快捷开关（14 MB）| 免费',
      en: 'AetherSwitch — Lightweight macOS Menu Bar System Monitor (14 MB) | Free',
    },
    description: {
      zh: '免费轻量 macOS 菜单栏硬件监控与系统快捷开关，实时展示 CPU / GPU / 内存 / 磁盘 / 网速与电池，折叠时常驻内存仅约 14 MB。',
      en: 'Free lightweight macOS menu bar hardware monitor and quick toggles for CPU, GPU, RAM, disk, network, and battery — ~14 MB idle footprint.',
    },
    heroKeywords: {
      zh: '极轻量 macOS 菜单栏硬件监控与快捷开关 · CPU / GPU / 内存 / 网速 · 约 14 MB 常驻 · 免费。',
      en: 'Ultra-light macOS menu bar system monitor & quick toggles — ~14 MB idle memory, free.',
    },
    category: 'UtilitiesApplication',
  },
  aethernote: {
    title: {
      zh: 'AetherNote — 极简 macOS 每周便签与菜单栏速记工具 | 免费',
      en: 'AetherNote — Minimal Native macOS Weekly Notes & Menu Bar Capture | Free',
    },
    description: {
      zh: '免费原生 macOS 极简每周便签应用，按 ⌃⌥N 菜单栏秒开速记，七天彩色周轨回顾这一周完成的小事，纯本地存储无账号。',
      en: 'Free minimal native macOS weekly notes app with ⌃⌥N menu bar quick capture and a 7-day timeline view. Local-only, no account needed.',
    },
    heroKeywords: {
      zh: '极简原生 macOS 每周便签与菜单栏速记工具 · ⌃⌥N 秒记 · 纯本地存储 · 免费。',
      en: 'Minimal native macOS weekly notes & ⌃⌥N menu bar quick capture — strictly local, free.',
    },
    category: 'ProductivityApplication',
  },
  'antigravity-multiplexer': {
    title: {
      zh: 'Antigravity Multiplexer — macOS Antigravity 多开隔离管理工具 | 免费',
      en: 'Antigravity Multiplexer — Native macOS Multi-Instance Manager | Free',
    },
    description: {
      zh: '免费原生 macOS Antigravity 多实例管理工具，为每个分身隔离独立账号、工作区与数据目录，一键同步升级主应用版本。',
      en: 'Free native macOS manager for running multiple isolated Antigravity instances with separate accounts, workspaces, and one-click version sync.',
    },
    heroKeywords: {
      zh: '原生 macOS Antigravity 多实例隔离与同步管理工具 · 独立账号数据 · 免费。',
      en: 'Native macOS multi-instance manager for Antigravity — isolated accounts & workspaces, free.',
    },
    category: 'DeveloperApplication',
  },
  aetherscreens: {
    title: {
      zh: 'AetherScreens — 原生 macOS 远程桌面客户端（VNC / RDP / Tailscale）| 免费',
      en: 'AetherScreens — Native macOS Remote Desktop Client (VNC, RDP & Tailscale) | Free',
    },
    description: {
      zh: '免费 Apple 芯片原生远程桌面客户端，Metal GPU 渲染，直连 macOS 屏幕共享（VNC）、Windows RDP 与 Linux，内置 SSH 隧道与 Tailscale 导入。',
      en: 'Free Apple silicon native remote desktop client with Metal GPU rendering. Connect to macOS Screen Sharing (VNC), Windows RDP, and Linux over LAN, SSH tunnel, or Tailscale.',
    },
    heroKeywords: {
      zh: 'Apple 芯片原生 macOS 远程桌面客户端 · Metal 渲染 · VNC / Windows RDP / SSH 隧道 / Tailscale · 免费。',
      en: 'Native macOS remote desktop client with Metal rendering — VNC, Windows RDP, SSH tunnel & Tailscale, free.',
    },
    category: 'NetworkingApplication',
  },
  aethertransfer: {
    title: {
      zh: 'AetherTransfer — 原生 macOS SFTP / FTPS / S3 / R2 文件传输客户端 | 免费',
      en: 'AetherTransfer — Native macOS SFTP, FTPS & S3/R2 File Transfer Client | Free',
    },
    description: {
      zh: '免费原生 macOS 双栏文件与对象存储传输工作台，支持 SFTP / FTPS / WebDAV / Amazon S3 / Cloudflare R2 / B2 / Azure Blob，Transmit 原生替代方案。',
      en: 'Free native macOS dual-pane file & cloud storage client supporting SFTP, FTPS, WebDAV, Amazon S3, Cloudflare R2, Backblaze B2, and Azure Blob.',
    },
    heroKeywords: {
      zh: '原生 macOS 双栏文件传输与云存储客户端 · SFTP / FTPS / S3 / R2 / WebDAV · 目录同步 · 免费。',
      en: 'Native macOS dual-pane SFTP, FTPS, WebDAV & S3/R2 file transfer client with folder sync — free.',
    },
    category: 'UtilitiesApplication',
  },
  aetherdisk: {
    title: {
      zh: 'AetherDisk — 原生 macOS 磁盘空间分析与智能清理工具 | 免费',
      en: 'AetherDisk — Native macOS Disk Space Analyzer & Smart Cleaner | Free',
    },
    description: {
      zh: '免费原生 macOS 磁盘空间可视化分析与只读诊断工具，气泡透镜、智能护理与缓存审阅，确认前绝不擅自删除文件，CleanMyMac 安全轻量替代。',
      en: 'Free native macOS disk space analyzer and read-only cleaner with Space Lens bubble maps and Smart Care. Reviews caches safely before touching a single file.',
    },
    heroKeywords: {
      zh: '原生 macOS 磁盘空间分析与安全清理工具 · 气泡透镜 · 只读诊断 · 确认后再入废纸篓 · 免费。',
      en: 'Native macOS disk space analyzer & safe cleaner with Space Lens bubble maps — read-only scan, free.',
    },
    category: 'UtilitiesApplication',
  },
  aetherkey: {
    title: {
      zh: 'AetherKey — 离线零联网原生 macOS 中文拼音与双拼输入法 | 免费',
      en: 'AetherKey — Offline Native macOS Chinese Pinyin Input Method | Free',
    },
    description: {
      zh: '免费完全离线运行的原生 macOS 拼音输入法，支持全拼、小鹤双拼与微软双拼，内置 25 万+ 本地词库，绝不联网上传击键记录。',
      en: 'Free 100% offline native macOS Chinese Pinyin input method supporting Full Pinyin, Flypy, and Microsoft Shuangpin with 250k+ local entries and zero telemetry.',
    },
    heroKeywords: {
      zh: '纯离线零联网原生 macOS 中文拼音输入法 · 全拼 / 小鹤 / 微软双拼 · 25 万+ 本地词库 · 免费。',
      en: '100% offline native macOS Chinese Pinyin & Shuangpin input method — zero network telemetry, free.',
    },
    category: 'UtilitiesApplication',
  },
  aetherzip: {
    title: {
      zh: 'AetherZip — 原生 macOS 访达解压缩与加密归档工具 | 免费',
      en: 'AetherZip — Native macOS Archive Extractor & Encrypted Zip Tool | Free',
    },
    description: {
      zh: '免费原生 macOS 解压缩工具，集成访达右键菜单，支持 ZIP / 7z / TAR / RAR 预览解压与 AES 加密压缩包创建，轻量无广告。',
      en: 'Free native macOS archive utility integrated with Finder for previewing, extracting, and creating AES-encrypted archives with zero ads.',
    },
    heroKeywords: {
      zh: '原生 macOS 访达解压缩与 AES 加密归档工具 · 无广告 · 免费。',
      en: 'Native macOS Finder archive extractor & AES-encrypted zip utility — zero ads, free.',
    },
    category: 'UtilitiesApplication',
  },
  aetherfilm: {
    title: {
      zh: 'AetherFilm — 原生 macOS 本地与 SMB/WebDAV NAS 视频播放器 | 免费',
      en: 'AetherFilm — Native macOS Local & SMB/WebDAV NAS Video Player | Free',
    },
    description: {
      zh: '免费原生 macOS 私人影院播放器，直连本地视频与 SMB / WebDAV NAS 共享边下边播，支持 H.264 / HEVC 硬件解码与外挂字幕自动转码。',
      en: 'Free native macOS video player streaming local media and SMB / WebDAV NAS shares with H.264/HEVC hardware decoding and subtitle normalization.',
    },
    heroKeywords: {
      zh: '原生 macOS 本地与 SMB / WebDAV NAS 影片播放器 · 硬件解码 · 无需搭建媒体服务器 · 免费。',
      en: 'Native macOS local & SMB/WebDAV NAS video player with hardware decoding — no server required, free.',
    },
    category: 'MultimediaApplication',
  },
  aetherguard: {
    title: {
      zh: 'AetherGuard — iPhone 靠近解锁 Mac、离开自动锁屏（开发中）',
      en: 'AetherGuard — Unlock Your Mac by Walking Up with iPhone (In Development)',
    },
    description: {
      zh: '开发中的原生 macOS + iPhone 配套工具：带着 iPhone 靠近自动解锁 Mac，离开自动锁屏，有人触碰时手机收到带照片提醒。蓝牙签名测距，零第三方服务器，macOS 26+。',
      en: 'Native macOS + iPhone proximity tool in development: walk up with your iPhone to unlock your Mac, walk away to lock it, get photo alerts if someone touches it. Signed Bluetooth ranging, zero third-party servers.',
    },
    heroKeywords: {
      zh: '原生 macOS + iPhone 靠近解锁、离开锁屏与抓拍提醒 · 蓝牙签名测距 · 开发中。',
      en: 'Native macOS + iPhone proximity unlock, away lock and photo alerts — signed Bluetooth ranging, in development.',
    },
    category: 'UtilitiesApplication',
  },
};

export function getAppSeo(appId: string, fallbackName: string, fallbackDesc: string) {
  const entry = APP_SEO[appId];
  if (entry) return entry;
  return {
    title: {
      zh: `${fallbackName} — Apple 芯片原生 macOS 工具 | 免费下载`,
      en: `${fallbackName} — Native macOS App for Apple Silicon | Free`,
    },
    description: { zh: fallbackDesc, en: fallbackDesc },
    heroKeywords: { zh: fallbackDesc, en: fallbackDesc },
    category: 'UtilitiesApplication',
  };
}

export function buildSoftwareJsonLd(opts: {
  name: string;
  description: string;
  url: string;
  version?: string;
  minOs?: string;
  category: string;
  downloadUrl?: string;
  image?: string;
  lang: Lang;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    applicationCategory: opts.category,
    operatingSystem: opts.minOs ? `macOS ${opts.minOs}+ (Apple Silicon)` : 'macOS (Apple Silicon)',
    ...(opts.version ? { softwareVersion: opts.version } : {}),
    ...(opts.downloadUrl ? { downloadUrl: opts.downloadUrl } : {}),
    ...(opts.image ? { image: opts.image } : {}),
    inLanguage: opts.lang === 'zh' ? 'zh-CN' : 'en',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Organization',
      name: 'Aether Native',
      url: 'https://aethernative.com',
    },
  };
}
