<div align="center">

<img src="logo.png" alt="MyJupasCalc" width="96" height="96">

# MyJupasCalc

### 香港五校 JUPAS 分数计算与收生分位对比 · 离线优先 PWA

输入 HKDSE 成绩，即时按各校官网规则逐专业计算加权分，并与收生分位直观对比。

[![Version](https://img.shields.io/badge/version-v1.5.35-7c3aed?style=flat-square)](https://github.com/qrltu/MyJupasCalc/releases)
[![PWA](https://img.shields.io/badge/PWA-ready-0ea5e9?style=flat-square)](https://qrltu.github.io/MyJupasCalc/)
[![Programs](https://img.shields.io/badge/262-programs-16a34a?style=flat-square)](https://qrltu.github.io/MyJupasCalc/)
[![Languages](https://img.shields.io/badge/3-languages-f59e0b?style=flat-square)](https://qrltu.github.io/MyJupasCalc/)
[![License](https://img.shields.io/badge/license-MIT-6b7280?style=flat-square)](./LICENSE)

<br>

[![▶ 在线使用](https://img.shields.io/badge/-%E5%9C%A8%E7%BA%BF%E4%BD%BF%E7%94%A8-1a3a5c?style=for-the-badge)](https://qrltu.github.io/MyJupasCalc/)
[![源码仓库](https://img.shields.io/badge/-%E6%BA%90%E7%A0%81%E4%BB%93%E5%BA%93-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/qrltu/MyJupasCalc)

© 2026 RTKG

</div>

---

## 界面预览

| 成绩输入 | 分数对比 |
|:---:|:---:|
| <img src="screenshots/home.png" alt="成绩输入" width="260"> | <img src="screenshots/grades.png" alt="分数对比" width="260"> |
| 核心四科 + 三科选修，等级 / 分数双输入 | 五校专业列表，分数与分位即时对比 |

| 专业详情 | 计算过程 |
|:---:|:---:|
| <img src="screenshots/detail.png" alt="专业详情" width="260"> | <img src="screenshots/calc.png" alt="计算过程" width="260"> |
| 官网简介、科目权重、入学要求、收生分位 | 逐科点数 × 权重 = 加权分，算式与总分一致 |

---

## 功能

- **五校精确计分** — HKU / CUHK / HKUST / PolyU / CityU，按各校官网计算器逐专业加权；计算过程可查（科目、点数、权重、加权分、是否计入）。
- **收生分位对比** — 2026 UQ / 中位数 / LQ，以官网及官方 PDF 为准，与你的分数即时对比。
- **276 个专业** — 五校全部 JUPAS 专业内置，离线可用。
- **双模式输入** — 等级制（5\*\* / 5\* / 5 / 4 …）与分数制（5\*\*=8.5、5\*=7、5=5.5）自由切换；核心四科 + 最多三科选修。
- **志愿管理** — Band A–E 排序、增删与防误触确认；整行点击直达专业详情。
- **收藏 / 忽略** — 收藏专业靠前、忽略专业置底，均可撤回。
- **日程日历** — 内置 JUPAS 官方日程与 2027 DSE 重要日期；临近事件高亮剩余天数，可忽略、可订阅。
- **个性化** — 自定义比较底色与 Band 配色、繁中 / English / 简体三语、浅色 / 深色 / 跟随系统。
- **备份转移** — 设置页一键导出 / 导入 JSON，完整保存颜色、成绩、志愿、收藏 / 忽略、语言与外观。
- **跨平台** — 适用于 iPhone / iPad / Mac / Windows 的 Safari / Chrome / Edge；可加入主屏幕，图标跟随品牌 Logo。

## 在线使用与下载

| 资源 | 地址 |
|:---|:---|
| 在线使用（GitHub Pages） | <https://qrltu.github.io/MyJupasCalc/> |
| 源码仓库 | <https://github.com/qrltu/MyJupasCalc> |
| JUPAS 日历订阅 | `webcal://www.jupas.edu.hk/tc/calendar/common/subscribe-JUPAS-Calendar.ics` |

**2026 收生分数 PDF** — App 内「各校」页签可直接下载，每份提供「服务器 / GitHub」两个来源：

| 学校 | 收生分数 | 其他 |
|:---:|:---|:---|
| HKU | [hku.pdf](https://raw.githubusercontent.com/qrltu/MyJupasCalc/main/pdf/hku.pdf) | — |
| CUHK | [cuhk.pdf](https://raw.githubusercontent.com/qrltu/MyJupasCalc/main/pdf/cuhk.pdf) | [面试安排](https://raw.githubusercontent.com/qrltu/MyJupasCalc/main/pdf/cuhk_interview.pdf) |
| HKUST | [hkust.pdf](https://raw.githubusercontent.com/qrltu/MyJupasCalc/main/pdf/hkust.pdf) | — |
| PolyU | [polyu.pdf](https://raw.githubusercontent.com/qrltu/MyJupasCalc/main/pdf/polyu.pdf) | — |
| CityU | [cityu.pdf](https://raw.githubusercontent.com/qrltu/MyJupasCalc/main/pdf/cityu.pdf) | — |

## 技术概览

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?style=flat-square&logo=pwa&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

</div>

纯静态站点，无后端；资料全部内置于 JS 档案，Service Worker 离线快取（`sw.js`），Manifest 支援安装（`manifest.json`）。

| 档案 | 用途 |
|:---|:---|
| `index.html` | 页面结构与页签 |
| `styles.css` | 样式、主题、响应式 |
| `app.js` | 状态管理、渲染、计算过程、备份导入导出 |
| `engine.js` / `hku_engine.js` | 五校计分引擎（HKU 引擎源自官网策略） |
| `data.js` / `data_i18n.js` / `data_programs.js` | 专业资料、三语翻译、官网简介 |
| `calendar.js` / `jupas-calendar.ics` | JUPAS 与 DSE 日程 |
| `i18n.js` | 三语字典、主题切换 |
| `pdf/` | 各校收生分数 PDF |

## 本地运行

```bash
cd jupas-pwa
python3 -m http.server 3000
# 浏览器打开 http://localhost:3000
```

> Service Worker 需通过 HTTP(S) 提供，直接用 `file://` 打开将无法离线缓存。部署详见 [DEPLOY.md](./DEPLOY.md)。

## 资料来源

- 各校官方 JUPAS 收生分数 PDF（见 `pdf/`）。
- [JUPAS 官方重要日程](https://www.jupas.edu.hk/tc/calendar/common/subscribe-JUPAS-Calendar.ics)。
- [香港考试及评核局 — 2027 HKDSE 重要日期](https://hkeaa.edu.hk/tc/hkdse/event_timetable/)（考试日期均为暂定，以考评局公布为准）。

## 授权

见 [LICENSE](./LICENSE)。PDF 属第三方官方资料，授权说明见 LICENSE 附注。

<details>
<summary>关于计分规则与数据准确性</summary>

- 计分规则与各专业科目权重依各校官网计算器；分位以官网 / 官方 PDF 为准。
- 2027 DSE 考试日期均为暂定，以考评局最终公布为准。
- 如遇数据更新，请以各校官方公布为最终依据。

</details>
