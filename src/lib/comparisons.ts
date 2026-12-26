export interface CompareRow {
  metric: { zh: string; en: string };
  aether: { zh: string; en: string };
  altA: { zh: string; en: string };
  altB: { zh: string; en: string };
}

export interface MigrationStep {
  title: { zh: string; en: string };
  body: { zh: string; en: string };
}

export interface ComparisonSpec {
  slug: string;
  altAName: string;
  altBName: string;
  seoTitle: { zh: string; en: string };
  seoDesc: { zh: string; en: string };
  eyebrow: { zh: string; en: string };
  headline: { zh: string; en: string };
  lead: { zh: string; en: string };
  rows: CompareRow[];
  migrationTitle: { zh: string; en: string };
  migrationSteps: MigrationStep[];
  honestNote: { zh: string; en: string };
}

export const COMPARISONS: Record<string, ComparisonSpec> = {
  aetherroute: {
    slug: 'aetherroute',
    altAName: 'Clash Verge Rev',
    altBName: 'Surge Mac',
    seoTitle: {
      zh: 'AetherRoute 对比 Clash Verge 与 Surge Mac — 原生 macOS 代理替代与迁移指南',
      en: 'AetherRoute vs Clash Verge & Surge Mac — Native macOS Proxy Alternative & Migration Guide',
    },
    seoDesc: {
      zh: '寻找 Clash Verge 无 Electron 替代品或免费 Surge Mac 替代？对比内存、后台 CPU、Network Extension 权限与 Clash YAML 一键迁移步骤。',
      en: 'Looking for a lightweight Clash Verge alternative without Electron or a free Surge Mac alternative? Compare memory, idle CPU, Network Extension safety, and migrate your Clash YAML in 2 minutes.',
    },
    eyebrow: { zh: '对比与迁移 · CLASH VERGE / SURGE MAC 替代方案', en: 'Comparison & Migration · Clash Verge & Surge Alternative' },
    headline: {
      zh: 'AetherRoute 对比 Clash Verge 与 Surge Mac。',
      en: 'AetherRoute vs Clash Verge & Surge Mac.',
    },
    lead: {
      zh: '同样导入你已有的 Clash YAML 订阅与节点，不带 Chromium 浏览器壳，也不需要 Root Helper 或付费许可证。',
      en: 'Bring your existing Clash YAML subscriptions and nodes — with zero Chromium wrapper, no root helper daemon, and no paid license.',
    },
    rows: [
      {
        metric: { zh: '价格与授权', en: 'Pricing' },
        aether: { zh: '免费 · 无需注册账号', en: 'Free · No account required' },
        altA: { zh: '免费开源', en: 'Free & open source' },
        altB: { zh: '付费买断（按设备授权）', en: 'Paid license (per-Mac)' },
      },
      {
        metric: { zh: '界面与内核技术栈', en: 'Architecture' },
        aether: { zh: 'Swift 6 + SwiftUI + 静态链接 Rust', en: 'Swift 6 + SwiftUI + statically linked Rust' },
        altA: { zh: 'WebView / 跨平台壳 + Mihomo', en: 'WebView / cross-platform UI + Mihomo' },
        altB: { zh: 'AppKit / Swift + C 原生核心', en: 'Native AppKit / Swift + C core' },
      },
      {
        metric: { zh: '整体物理内存占用', en: 'Total memory footprint' },
        aether: { zh: '约 210 MB（宿主 ~90 MB + 扩展 ~120 MB）', en: '~210 MB (Host ~90 MB + Extension ~120 MB)' },
        altA: { zh: '常见 500–800 MB+（含渲染进程）', en: 'Typically 500–800 MB+ (with WebView/runtime)' },
        altB: { zh: '约 110–170 MB', en: '~110–170 MB' },
      },
      {
        metric: { zh: '后台静默 CPU', en: 'Background idle CPU' },
        aether: { zh: '0.0%–0.1%（面板收起线程深度休眠）', en: '0.0%–0.1% (deep thread sleep when collapsed)' },
        altA: { zh: '常见 2%–10%（定时唤醒与前端渲染）', en: 'Often 2%–10% (UI/timer wake-ups)' },
        altB: { zh: '< 0.5%', en: '< 0.5%' },
      },
      {
        metric: { zh: '系统权限与公司 VPN 兼容', en: 'Permissions & work VPN coexistence' },
        aether: { zh: 'Apple 官方用户态 Network Extension，不装 Root Helper', en: 'Apple user-space Network Extension, zero root helper' },
        altA: { zh: 'TUN 模式需提权服务 / 修改系统代理', en: 'TUN requires privileged service / system proxy changes' },
        altB: { zh: 'Apple 官方 Network Extension', en: 'Apple Network Extension' },
      },
      {
        metric: { zh: '支持协议与订阅格式', en: 'Protocols & import' },
        aether: { zh: '12 类协议 · 兼容 Clash YAML 与 Base64 链接', en: '12 protocols · Clash YAML & Base64 compatible' },
        altA: { zh: '支持 Clash / Mihomo YAML 生态', en: 'Full Clash / Mihomo YAML ecosystem' },
        altB: { zh: '独立 Surge 配置语法 + 模块系统', en: 'Surge config syntax & scripting modules' },
      },
    ],
    migrationTitle: { zh: '2 分钟从 Clash Verge 迁移到 AetherRoute', en: 'Migrate from Clash Verge to AetherRoute in 2 minutes' },
    migrationSteps: [
      {
        title: { zh: '1. 复制你现有的 Clash 订阅链接或本地 YAML', en: '1. Copy your existing Clash subscription URL or YAML' },
        body: {
          zh: '在 Clash Verge 的「订阅 / Profiles」里复制订阅地址（或导出本地 YAML 文件），无需手工改写节点格式。',
          en: 'Copy your subscription URL (or export your local YAML profile) from Clash Verge — no manual node rewriting needed.',
        },
      },
      {
        title: { zh: '2. 关闭旧客户端的系统代理 / TUN 接管', en: '2. Turn off system proxy / TUN in your previous client' },
        body: {
          zh: '先退出旧客户端，确认系统网络设置里没有残留的代理端口，避免两套代理工具互相抢占流量。',
          en: 'Quit your old client so no stale system proxy or virtual TUN interface conflicts with Apple’s Network Extension.',
        },
      },
      {
        title: { zh: '3. 导入配置并批准一次系统网络扩展', en: '3. Import profile & approve Network Extension once' },
        body: {
          zh: '打开 AetherRoute，粘贴订阅链接或拖入 YAML 文件，点击连接并在 macOS 弹窗里批准网络扩展即可生效；默认透明代理模式不会篡改系统 DNS。',
          en: 'Paste your subscription URL or drop the YAML into AetherRoute, click Connect, and approve macOS Network Extension once. Transparent Proxy leaves your system DNS untouched.',
        },
      },
    ],
    honestNote: {
      zh: '什么时候该继续用 Surge 或 Clash Verge？如果你重度依赖 Surge 的 JavaScript MitM 重写脚本、或是需要在 Intel Mac / Windows / Linux 跨平台运行，那么 Surge 或 Clash Verge 会更合适；如果你用 Apple 芯片 Mac 且追求免费、零 Electron、不装 Root 服务，AetherRoute 就是为你做的。',
      en: 'When to stick with Surge or Clash Verge: if you rely heavily on Surge’s JavaScript MitM scripting or need Intel Mac / Windows / Linux support, those tools remain great choices. If you run Apple silicon macOS and want a free, zero-Electron, user-space native client, AetherRoute is built for you.',
    },
  },

  aethermail: {
    slug: 'aethermail',
    altAName: 'Spark Mail',
    altBName: 'Apple Mail',
    seoTitle: {
      zh: 'AetherMail 对比 Spark 与 Apple Mail — 本地优先 Mac 邮件客户端替代与迁移指南',
      en: 'AetherMail vs Spark & Apple Mail — Local-First Native macOS Email Alternative',
    },
    seoDesc: {
      zh: '不想把邮件凭据托管到 Spark 云端中转，又觉得 Apple Mail 搜索慢？对比本地检索速度、隐私模型、验证码提取与多邮箱迁移步骤。',
      en: 'Don’t want your credentials on Spark’s cloud servers, and tired of slow Apple Mail search? Compare 0.55 ms Rust search, zero cloud relay, OTP extraction, and setup steps.',
    },
    eyebrow: { zh: '对比与迁移 · SPARK / APPLE MAIL 替代方案', en: 'Comparison & Migration · Spark & Apple Mail Alternative' },
    headline: {
      zh: 'AetherMail 对比 Spark 与 Apple Mail。',
      en: 'AetherMail vs Spark & Apple Mail.',
    },
    lead: {
      zh: '把 Spark 级的智能效率（验证码提取、多邮箱统一收件箱、稍后提醒）搬回 100% 本地 Rust 引擎，绝不把密码和邮件发往第三方中转服务器。',
      en: 'Modern inbox workflows (OTP extraction, unified inbox, Snooze, rules) running 100% locally in Rust — never sending your credentials or messages to a third-party cloud relay.',
    },
    rows: [
      {
        metric: { zh: '价格与账号要求', en: 'Pricing & account' },
        aether: { zh: '免费 · 无需注册软件账号', en: 'Free · No vendor account' },
        altA: { zh: '部分高级功能按年订阅 · 需登录账号', en: 'Subscription for pro features · Account required' },
        altB: { zh: 'macOS 内置免费', en: 'Built into macOS (Free)' },
      },
      {
        metric: { zh: '隐私架构（云端中转）', en: 'Privacy & cloud relay' },
        aether: { zh: '零云端中转，直连你的邮箱服务商 + 本地钥匙串', en: 'Zero cloud relay — direct to your mail providers + local Keychain' },
        altA: { zh: '推送与部分功能经云端服务器中转', en: 'Cloud servers process mail for push & smart features' },
        altB: { zh: '直连邮箱服务商', en: 'Direct to mail providers' },
      },
      {
        metric: { zh: '10 万封本地全文搜索', en: '100k full-text search' },
        aether: { zh: '0.553 ms P50（Rust Tantivy + 中文分词）', en: '0.553 ms P50 (Rust Tantivy + CJK tokenization)' },
        altA: { zh: '依赖服务端与本地缓存', en: 'Hybrid server/local cache' },
        altB: { zh: '依赖 Spotlight 索引，中英文混搜易漏', en: 'Depends on Spotlight index, slower on large archives' },
      },
      {
        metric: { zh: '验证码 / 账单 / 物流自动识别', en: 'OTP, invoice & parcel extraction' },
        aether: { zh: '内置纯本地提取 + 验证码一键复制', en: 'Built-in local extraction + one-click OTP copy' },
        altA: { zh: '分类收件箱，无专门验证码一键复制', en: 'Smart categories, no dedicated OTP bar' },
        altB: { zh: '仅 Safari 自动填验证码', en: 'Safari autofill only' },
      },
      {
        metric: { zh: '原生性能与内存', en: 'Runtime & idle memory' },
        aether: { zh: 'SwiftUI + Rust · 约 155 MB 静默内存', en: 'SwiftUI + Rust · ~155 MB idle memory' },
        altA: { zh: '新版跨平台 Electron 架构，内存占用更高', en: 'New desktop app uses Electron, heavier memory' },
        altB: { zh: 'AppKit 原生', en: 'Native AppKit' },
      },
    ],
    migrationTitle: { zh: '无痛切换到 AetherMail（不删旧客户端邮件）', en: 'Switch cleanly without touching existing mail' },
    migrationSteps: [
      {
        title: { zh: '1. 打开多邮箱零门槛接入向导', en: '1. Open the multi-mailbox onboarding wizard' },
        body: {
          zh: '输入 Gmail / Outlook / QQ / 163 / iCloud 或企业邮箱地址，自动识别 IMAP/SMTP 端口，也可只读发现本机已配置邮箱。',
          en: 'Enter any Gmail, Outlook, iCloud, or IMAP address — endpoints auto-detect, with PKCE OAuth2 for Gmail & Outlook.',
        },
      },
      {
        title: { zh: '2. 秒开收件箱，后台静默回填历史邮件', en: '2. Instant recent inbox, silent background backfill' },
        body: {
          zh: '优先拉取近期邮件马上可用，历史归档在后台按 50 封分批同步并自动建立 Tantivy 本地索引与 Zstd 压缩归档。',
          en: 'Recent mail loads immediately while older archives sync silently in the background and build your local Tantivy index.',
        },
      },
      {
        title: { zh: '3. 启用本地规则与稍后提醒（Snooze）', en: '3. Turn on local rules & Snooze' },
        body: {
          zh: '用 9 操作符本地规则自动归类验证码、账单和营销简报，邮件在本地和云端双向同步，随时可与 Apple Mail 并行使用。',
          en: 'Automate OTPs, invoices, and newsletters with local rules; read/archive actions sync bidirectionally so you can run alongside Apple Mail safely.',
        },
      },
    ],
    honestNote: {
      zh: '什么时候选 Apple Mail 或 Spark？如果你需要多人团队共享收件箱协作（Spark Teams）或必须在 iPhone/iPad 上使用同一套第三方邮件客户端，可以继续配合它们；如果你在 Mac 上需要极速本地检索、零云端中转与开箱即用的验证码/账单整理，AetherMail 会更合手。',
      en: 'When to stick with Spark or Apple Mail: if you rely on Spark Teams shared inboxes or need an iOS companion app today, keep them in your toolkit. For a blazing-fast, strictly local Mac email workspace, try AetherMail.',
    },
  },

  aetherterm: {
    slug: 'aetherterm',
    altAName: 'Termius',
    altBName: 'Tabby',
    seoTitle: {
      zh: 'AetherTerm 对比 Termius 与 Tabby — 免费原生 macOS SSH 与 SFTP 替代方案',
      en: 'AetherTerm vs Termius & Tabby — Free Native macOS SSH & SFTP Alternative',
    },
    seoDesc: {
      zh: '厌倦 Termius 的高价月费订阅和 Electron 客户端卡顿？了解 AetherTerm 纯 Swift 原生 SSH 终端、内置 SFTP 与实时服务器监控。',
      en: 'Tired of Termius monthly subscriptions and Electron terminal lag? Compare AetherTerm’s free native Swift 6 SSH terminal, SFTP manager, and live server telemetry.',
    },
    eyebrow: { zh: '对比与迁移 · TERMIUS / TABBY 替代方案', en: 'Comparison & Migration · Termius & Tabby Alternative' },
    headline: {
      zh: 'AetherTerm 对比 Termius 与 Tabby。',
      en: 'AetherTerm vs Termius & Tabby.',
    },
    lead: {
      zh: '把 SSH 终端、SFTP 双栏文件管理、实时服务器监控和钥匙串加密凭据放进一个纯原生 Mac 窗口，免费且零订阅。',
      en: 'SSH terminal, SFTP file browser, live server monitoring, and Keychain-encrypted credentials in one native Mac app — free, with no monthly subscription.',
    },
    rows: [
      {
        metric: { zh: '价格与商业模式', en: 'Pricing' },
        aether: { zh: '免费 · 无功能付费墙', en: 'Free · No feature paywalls' },
        altA: { zh: '基础免费，SFTP/同步/团队需按月付费订阅', en: 'Freemium — SFTP & sync behind monthly subscription' },
        altB: { zh: '免费开源', en: 'Free & open source' },
      },
      {
        metric: { zh: '底层技术栈', en: 'Technology stack' },
        aether: { zh: 'Swift 6 + SwiftUI 原生 macOS', en: 'Native Swift 6 + SwiftUI' },
        altA: { zh: 'Electron / 跨平台桌面封装', en: 'Electron cross-platform wrapper' },
        altB: { zh: 'Electron + Web 技术栈', en: 'Electron + web runtime' },
      },
      {
        metric: { zh: '内置 SFTP 与远程编辑', en: 'Built-in SFTP & editor' },
        aether: { zh: '原生集成 SFTP 文件面板与内置编辑器', en: 'Built-in native SFTP pane & remote code editor' },
        altA: { zh: '付费版解锁完整 SFTP', en: 'Full SFTP requires paid tier' },
        altB: { zh: '基础拖拽上传下载', en: 'Basic drag-and-drop SFTP' },
      },
      {
        metric: { zh: '服务器状态实时监控', en: 'Live server telemetry' },
        aether: { zh: '终端顶部原生集成 CPU / 内存 / 负载状态', en: 'Native CPU, RAM & load telemetry in the same window' },
        altA: { zh: '无内置轻量监控条', en: 'No built-in telemetry bar' },
        altB: { zh: '需插件扩展', en: 'Via third-party plugins' },
      },
      {
        metric: { zh: '凭据存储与隐私', en: 'Credentials & privacy' },
        aether: { zh: '100% 本地 macOS 钥匙串，零强制云账号', en: '100% local macOS Keychain, zero forced cloud account' },
        altA: { zh: '主打云端账号同步', en: 'Cloud account centered' },
        altB: { zh: '本地配置文件', en: 'Local config file' },
      },
    ],
    migrationTitle: { zh: '1 分钟导入你的现有主机配置', en: 'Bring your existing SSH hosts in 1 minute' },
    migrationSteps: [
      {
        title: { zh: '1. 直接复用本机 ~/.ssh/config 与私钥', en: '1. Reuse your existing ~/.ssh/config & keys' },
        body: {
          zh: '已有的 Ed25519 / RSA 密钥与 `~/.ssh/config` 主机别名无需重新生成，直接导入或新建会话即可连接。',
          en: 'Keep your existing Ed25519/RSA keys and `~/.ssh/config` aliases — import hosts directly and connect.',
        },
      },
      {
        title: { zh: '2. 挑选 12 套内置配色主题', en: '2. Pick from 12 built-in native themes' },
        body: {
          zh: '支持 Dracula、Gruvbox、Everforest、经典浅色等 12 套完整适配浅深色的原生主题，无需手写 CSS。',
          en: 'Switch cleanly between Dracula, Gruvbox, Everforest, Classic Light, and more with zero CSS hacking.',
        },
      },
      {
        title: { zh: '3. 在同一窗口完成终端、SFTP 与监控', en: '3. Run SSH, SFTP & telemetry in one window' },
        body: {
          zh: '连接服务器后即可直接打开侧边 SFTP 文件面板与顶部监控，不用在多个终端和 FTP 工具间来回切换。',
          en: 'Toggle the SFTP browser and server monitor right inside your active SSH tab.',
        },
      },
    ],
    honestNote: {
      zh: '如果你需要 Windows / Android / iOS 多平台云同步团队堡垒机，Termius 的跨端云同步仍有优势；如果你主力用 Apple 芯片 Mac 且希望告别订阅费与 Electron 内存开销，AetherTerm 是更轻快的日常主力。',
      en: 'If you need Windows/Android/iOS team vault sync, Termius remains strong. If your daily driver is an Apple silicon Mac and you want native speed without subscription fees, AetherTerm is built for you.',
    },
  },

  aetherdisk: {
    slug: 'aetherdisk',
    altAName: 'CleanMyMac',
    altBName: 'DaisyDisk',
    seoTitle: {
      zh: 'AetherDisk 对比 CleanMyMac 与 DaisyDisk — 免费原生 macOS 磁盘分析与安全清理替代',
      en: 'AetherDisk vs CleanMyMac & DaisyDisk — Free Native macOS Disk Cleaner Alternative',
    },
    seoDesc: {
      zh: '寻找 CleanMyMac 免费轻量替代品？对比只读安全扫描、空间透镜气泡图、应用本体保护与无订阅授权。',
      en: 'Looking for a free, safer CleanMyMac alternative on Apple silicon? Compare read-only scanning, Space Lens bubble maps, strict app-bundle protection, and zero subscription.',
    },
    eyebrow: { zh: '对比与迁移 · CLEANMYMAC / DAISYDISK 替代方案', en: 'Comparison & Migration · CleanMyMac & DaisyDisk Alternative' },
    headline: {
      zh: 'AetherDisk 对比 CleanMyMac 与 DaisyDisk。',
      en: 'AetherDisk vs CleanMyMac & DaisyDisk.',
    },
    lead: {
      zh: '既有直观的气泡空间透镜与智能护理体检，又坚持只读扫描、默认移入废纸篓、绝不绑架后台守护进程，完全免费。',
      en: 'Space Lens bubble maps and Smart Care diagnostics with a strict safety promise: read-only scanning, Trash-first moves, no aggressive background daemon, and 100% free.',
    },
    rows: [
      {
        metric: { zh: '价格', en: 'Pricing' },
        aether: { zh: '免费 · 无订阅无内购', en: 'Free · No subscription' },
        altA: { zh: '高价年费订阅或买断', en: 'Paid annual subscription / license' },
        altB: { zh: '付费买断', en: 'Paid one-time purchase' },
      },
      {
        metric: { zh: '清理安全边界', en: 'Deletion safety' },
        aether: { zh: '只读诊断，用户逐项确认后安全移入废纸篓', en: 'Read-only scan; moves only confirmed items to Trash' },
        altA: { zh: '一键深度清理，需留意误删项目缓存', en: 'One-click deep clean; requires careful review' },
        altB: { zh: '拖拽收集器后确认删除', en: 'Collector preview before deletion' },
      },
      {
        metric: { zh: '可视化空间分析', en: 'Visual disk map' },
        aether: { zh: '交互式空间透镜气泡图（支持双指捏合缩放）+ 树图', en: 'Interactive Space Lens bubble map (pinch zoom) + Treemap' },
        altA: { zh: '内置空间透镜', en: 'Built-in Space Lens' },
        altB: { zh: '招牌旭日环图', en: 'Signature sunburst map' },
      },
      {
        metric: { zh: '工程洞察与开发者缓存', en: 'Developer clutter insights' },
        aether: { zh: '原生识别 DerivedData / node_modules / target 等构建产物', en: 'Detects DerivedData, node_modules, target & caches safely' },
        altA: { zh: '侧重系统与通用用户垃圾', en: 'Focused on general system junk' },
        altB: { zh: '纯目录体积扫描', en: 'Pure directory size scanner' },
      },
    ],
    migrationTitle: { zh: '安全接管你的 Mac 空间体检', en: 'Run your first safe Mac storage checkup' },
    migrationSteps: [
      {
        title: { zh: '1. 运行智能护理（只读全维扫描）', en: '1. Run Smart Care (100% read-only)' },
        body: {
          zh: '首次打开点击扫描即可检出系统缓存、大文件、重复文件与久未使用应用，扫描过程绝不改动磁盘上的任何文件。',
          en: 'Run Smart Care to inspect caches, large files, duplicates, and stale apps — scanning never modifies your disk.',
        },
      },
      {
        title: { zh: '2. 用空间透镜定位大体积目录', en: '2. Drill down with Space Lens bubble map' },
        body: {
          zh: '点击任意气泡逐层下钻，或切到「工程洞察」单独清理 Xcode / Rust / Node 编译残留。',
          en: 'Click bubbles to drill down or switch to Engineering Insights to clear Xcode, Rust, and Node build caches.',
        },
      },
      {
        title: { zh: '3. 逐项审阅，确认后安全移入废纸篓', en: '3. Review each item, then move safely to Trash' },
        body: {
          zh: 'AetherDisk 自动排除源码、安装包与重要个人数据，确认后的缓存移入废纸篓，随时可反悔恢复。',
          en: 'Source trees, installers, and user data are protected; confirmed items move to Trash so nothing is irreversibly wiped.',
        },
      },
    ],
    honestNote: {
      zh: '需要说明的是：目录占用不等于可立即释放空间（受 APFS 快照与共享块影响）。如果你只需要纯粹的旭日图扫描，DaisyDisk 依然非常优雅；如果你想免费获得气泡透镜 + 智能护理 + 开发者构建缓存洞察，推荐试试 AetherDisk。',
      en: 'Note that APFS snapshots and clone blocks mean reported directory size does not always equal immediately reclaimable space. DaisyDisk’s sunburst UI remains lovely, while AetherDisk gives you Space Lens + Smart Care + developer cache insights for free.',
    },
  },

  aetherscreens: {
    slug: 'aetherscreens',
    altAName: 'Screens 5',
    altBName: 'RustDesk',
    seoTitle: {
      zh: 'AetherScreens 对比 Screens 5 与 RustDesk — 免费原生 macOS VNC/RDP 远程桌面替代',
      en: 'AetherScreens vs Screens 5 & RustDesk — Free Native macOS VNC & RDP Alternative',
    },
    seoDesc: {
      zh: '寻找 Screens 5 免费原生替代或免装被控端的远程桌面？对比 Metal GPU 渲染、macOS 屏幕共享 + Windows RDP、SSH 隧道与 Tailscale 直连。',
      en: 'Looking for a free native Screens 5 alternative or agentless remote desktop on Mac? Compare Metal rendering, macOS VNC + Windows RDP, SSH tunnels, and Tailscale integration.',
    },
    eyebrow: { zh: '对比与迁移 · SCREENS 5 / RUSTDESK 替代方案', en: 'Comparison & Migration · Screens 5 & RustDesk Alternative' },
    headline: {
      zh: 'AetherScreens 对比 Screens 5 与 RustDesk。',
      en: 'AetherScreens vs Screens 5 & RustDesk.',
    },
    lead: {
      zh: '无需在被控 Mac 或 Windows 上安装任何第三方代理软件，直接用系统自带屏幕共享（VNC）与 Windows RDP，走局域网、SSH 隧道或 Tailscale 加密直连。',
      en: 'No third-party remote agent needed — connect straight to built-in macOS Screen Sharing (VNC) and Windows RDP over LAN, SSH tunnel, or Tailscale.',
    },
    rows: [
      {
        metric: { zh: '价格', en: 'Pricing' },
        aether: { zh: '免费 · 无订阅限制', en: 'Free · No subscription' },
        altA: { zh: '付费订阅或买断', en: 'Paid subscription / lifetime unlock' },
        altB: { zh: '开源免费（自建中继或付费版）', en: 'Open source (self-host relay or paid pro)' },
      },
      {
        metric: { zh: '被控端是否要装额外软件', en: 'Remote agent required?' },
        aether: { zh: '不需要（直连系统 VNC / Windows RDP）', en: 'None (native macOS Screen Sharing & Windows RDP)' },
        altA: { zh: '外网穿透需安装 Screens Connect', en: 'Screens Connect needed for remote relay' },
        altB: { zh: '两端均须安装 RustDesk 客户端', en: 'Must install RustDesk on both machines' },
      },
      {
        metric: { zh: 'Windows RDP 原生支持', en: 'Windows RDP support' },
        aether: { zh: '内置 RDP（音频、驱动器挂载、双向文件剪贴板）', en: 'Built-in RDP (audio, drive mount, bidirectional file clipboard)' },
        altA: { zh: '仅支持 VNC / RFB', en: 'VNC / RFB only' },
        altB: { zh: '自有远程协议', en: 'Proprietary protocol' },
      },
      {
        metric: { zh: '渲染与多机并发', en: 'Rendering & multi-session' },
        aether: { zh: 'Metal GPU 零拷贝渲染 + 原生标签页 + ⌘K 快速切换', en: 'Metal GPU zero-copy + native tabs + ⌘K quick switcher' },
        altA: { zh: 'macOS 原生渲染', en: 'Native macOS rendering' },
        altB: { zh: 'Flutter 跨平台界面', en: 'Flutter cross-platform UI' },
      },
    ],
    migrationTitle: { zh: '3 步接入家里与机房的所有机器', en: 'Connect all your Macs, PCs & servers in 3 steps' },
    migrationSteps: [
      {
        title: { zh: '1. 在被控端开启系统自带共享', en: '1. Enable built-in sharing on remote hosts' },
        body: {
          zh: 'Mac 打开「系统设置 → 通用 → 共享 → 屏幕共享」；Windows 打开系统「远程桌面（RDP）」，全程零第三方常驻服务。',
          en: 'Turn on Screen Sharing on Mac or Remote Desktop on Windows — zero extra daemons to maintain.',
        },
      },
      {
        title: { zh: '2. 局域网自动发现或一键导入 Tailscale', en: '2. Auto-discover on LAN or import Tailscale' },
        body: {
          zh: '局域网主机通过 Bonjour 自动出现；跨外网只需填入 Tailscale API Token 即可批量导入整个 Tailnet，并支持 SSH 跳板隧道。',
          en: 'LAN Macs appear automatically via Bonjour; import your entire Tailnet with one Tailscale API token or add SSH jump tunnels.',
        },
      },
      {
        title: { zh: '3. 用 ⌘K 在多台 4K 远程主机间秒切', en: '3. Jump across machines with ⌘K' },
        body: {
          zh: '支持原生窗口标签页、仅观察模式（⌘⇧O）与断网保留末帧无感重连。',
          en: 'Use native window tabs, Observe Only mode (⌘⇧O), and seamless reconnect that keeps your last Metal frame intact.',
        },
      },
    ],
    honestNote: {
      zh: '如果你需要给非技术亲友提供「输入 9 位连接码即可协助」的临时远控，RustDesk 会更方便；如果你管理的是自己的 Mac、Windows 与 Linux 主机群，AetherScreens 免装被控端、同时通吃 VNC 与 RDP 且完全原生免费。',
      en: 'For ad-hoc remote help via 9-digit session codes, RustDesk is more convenient. For managing your own fleet of Macs, Windows PCs, and Linux hosts with zero remote agents, AetherScreens is faster and cleaner.',
    },
  },

  aethertransfer: {
    slug: 'aethertransfer',
    altAName: 'Transmit 5',
    altBName: 'Cyberduck',
    seoTitle: {
      zh: 'AetherTransfer 对比 Transmit 5 与 Cyberduck — 免费原生 macOS SFTP / S3 客户端替代',
      en: 'AetherTransfer vs Transmit 5 & Cyberduck — Free Native macOS SFTP & S3 Alternative',
    },
    seoDesc: {
      zh: '寻找 Transmit 5 的免费原生 macOS 替代品？对比 SFTP / FTPS / S3 / R2 / WebDAV 协议、双栏浏览、目录同步与 16 语言代码编辑器。',
      en: 'Looking for a free native Transmit 5 alternative on macOS? Compare SFTP, FTPS, S3, Cloudflare R2, WebDAV, dual-pane browsing, folder sync, and the built-in 16-language editor.',
    },
    eyebrow: { zh: '对比与迁移 · TRANSMIT 5 / CYBERDUCK 替代方案', en: 'Comparison & Migration · Transmit & Cyberduck Alternative' },
    headline: {
      zh: 'AetherTransfer 对比 Transmit 5 与 Cyberduck。',
      en: 'AetherTransfer vs Transmit 5 & Cyberduck.',
    },
    lead: {
      zh: '真正为现代 macOS 写的免费双栏文件传输工作台：原生 SwiftUI + AppKit、SFTP / FTPS / S3 / R2 / B2 / Azure 全协议覆盖、带干跑预览的安全目录同步。',
      en: 'A free, truly native dual-pane file transfer workspace for modern macOS — SFTP, FTPS, S3, Cloudflare R2, B2, Azure Blob, and safe folder sync with dry-run simulation.',
    },
    rows: [
      {
        metric: { zh: '价格', en: 'Pricing' },
        aether: { zh: '免费 · 无捐赠弹窗', en: 'Free · Zero nag dialogs' },
        altA: { zh: '付费买断（约 $45）', en: 'Paid license (~$45)' },
        altB: { zh: '免费（带捐赠提醒弹窗）', en: 'Free (donation nag dialogs)' },
      },
      {
        metric: { zh: '界面与架构', en: 'Architecture & UI' },
        aether: { zh: 'Swift 6 + SwiftUI + AppKit 原生双栏', en: 'Native Swift 6 + SwiftUI + AppKit dual-pane' },
        altA: { zh: 'AppKit 原生双栏', en: 'Native AppKit dual-pane' },
        altB: { zh: 'Java / Mono 桥接单栏窗口', en: 'Java runtime single-pane UI' },
      },
      {
        metric: { zh: '协议与云对象存储', en: 'Protocols & object storage' },
        aether: { zh: 'SFTP/FTPS/FTP/WebDAV/S3/R2/MinIO/B2/Azure/Swift', en: 'SFTP, FTPS, FTP, WebDAV, S3, R2, MinIO, B2, Azure & Swift' },
        altA: { zh: 'SFTP/FTP/S3/B2/网盘等丰富协议', en: 'Broad server + cloud drive protocols' },
        altB: { zh: 'SFTP/FTP/S3/网盘协议', en: 'SFTP, FTP, S3 & cloud drives' },
      },
      {
        metric: { zh: '目录同步与文件对比', en: 'Folder sync & file diff' },
        aether: { zh: '双向/单向同步 + Simulate 干跑 + 逐行文本/SHA-256 对比', en: '1/2-way sync + Simulate dry-run + line diff & SHA-256 compare' },
        altA: { zh: '内置强大的单向/双向同步', en: 'Built-in 1-way & 2-way sync' },
        altB: { zh: '基础同步功能', en: 'Basic synchronize dialog' },
      },
      {
        metric: { zh: '内置代码编辑', en: 'Built-in editor' },
        aether: { zh: '16 语言语法高亮原生编辑器（⌘L 跳行）', en: '16-language syntax-highlighted native editor (⌘L)' },
        altA: { zh: '基础文本编辑 + 外部编辑器集成', en: 'Basic text editor + external editors' },
        altB: { zh: '依赖外部编辑器', en: 'External editor only' },
      },
    ],
    migrationTitle: { zh: '快速导入你的现有服务器书签', en: 'Import your existing server bookmarks quickly' },
    migrationSteps: [
      {
        title: { zh: '1. 导入 ~/.ssh/config 与多客户端书签', en: '1. Import ~/.ssh/config & client bookmarks' },
        body: {
          zh: '支持从 `~/.ssh/config` 与主流客户端书签导入主机清单，并直接连接 SSH Agent 或生成 Ed25519 密钥。',
          en: 'Import hosts from `~/.ssh/config` and common bookmark formats, with native SSH Agent and Ed25519 key support.',
        },
      },
      {
        title: { zh: '2. 用云存储服务商预设接入 S3 / Cloudflare R2', en: '2. Connect S3 / Cloudflare R2 with presets' },
        body: {
          zh: '内置 Cloudflare R2、Amazon S3（含 STS AssumeRole）、MinIO、Backblaze B2 等预设，支持 Presigned URL 与上传请求头规则。',
          en: 'Use built-in presets for Cloudflare R2, Amazon S3 (including STS AssumeRole), MinIO, and Backblaze B2.',
        },
      },
      {
        title: { zh: '3. 同步前先 Simulate 干跑核对', en: '3. Preview sync plans with Simulate dry-run' },
        body: {
          zh: '用分类胶囊筛选上传/下载/删除/冲突项，确认无误再执行同步，每次传输都保留脱敏协议日志。',
          en: 'Filter upload, download, delete, and conflict items before running sync, with redacted protocol transcripts.',
        },
      },
    ],
    honestNote: {
      zh: '如果你依赖 Google Drive / Dropbox / OneDrive 消费级网盘挂载，Transmit 5 与 Cyberduck 支持更全；如果你主攻 SFTP 服务器与 S3 / Cloudflare R2 / B2 对象存储且想要免费的现代原生双栏体验，AetherTransfer 正合你意。',
      en: 'If you rely on consumer OAuth drives like Dropbox, Google Drive, or OneDrive, Transmit 5 and Cyberduck cover those today. For SFTP servers and S3/R2/B2 object storage in a fast, free native dual-pane Mac app, AetherTransfer is built for you.',
    },
  },
};

export const COMPARISON_SLUGS = Object.keys(COMPARISONS);
