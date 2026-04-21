# rn78Class

<p align="center">
  <a href="https://reactnative.dev/">
    <img src="https://img.shields.io/badge/React%20Native-0.78.0-61DAFB?logo=react&logoColor=white" alt="React Native" />
  </a>
  <a href="https://react.dev/">
    <img src="https://img.shields.io/badge/React-19.0.0-61DAFB?logo=react&logoColor=white" alt="React" />
  </a>
  <a href="https://www.typescriptlang.org/">
    <img src="https://img.shields.io/badge/TypeScript-5.0+-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  </a>
  <a href="https://opensource.org/licenses/MIT">
    <img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT" />
  </a>
</p>

<p align="center">
  <b>中国古典文学教育类移动应用</b>
</p>

## 📖 项目简介

**rn78Class** 是一款专注于中国古典文学教育的移动应用，旨在通过现代化的技术手段，让用户便捷地学习和欣赏中华传统文化瑰宝。应用涵盖诗词、诗人、朝代历史、成语故事、神话传说等丰富内容，并融入互动游戏元素，让学习变得更加生动有趣。

## ✨ 功能特性

### 📚 核心内容模块

| 模块 | 功能描述 |
|------|----------|
| **首页** | 展示各类文学内容入口，快速导航到不同学习模块 |
| **诗词模块** | 唐诗、宋词、元曲等古典诗词浏览与搜索，支持按朝代、诗人筛选 |
| **诗人模块** | 历代著名诗人详细介绍与生平作品展示 |
| **朝代模块** | 中国历史朝代演变与重大历史事件梳理 |
| **故事模块** | 成语故事、神话故事、童话故事（安徒生、格林等） |
| **游戏模块** | 成语游戏、魔塔等互动学习游戏，寓教于乐 |
| **学习模块** | 文学常识问答、试卷练习，巩固学习成果 |
| **个人中心** | 用户设置、主题切换、多语言支持 |

### 🎯 特色功能

- 🔍 **智能搜索** - 支持诗词、诗人、故事等多维度搜索
- 🔊 **语音朗读** - 集成 TTS 语音合成，支持诗词朗读
- 🌐 **多语言支持** - 支持中文、英文、西班牙文、印尼文、泰文
- 🎨 **主题切换** - 支持浅色/深色主题切换
- 📱 **响应式设计** - 适配各种屏幕尺寸

## 🛠️ 技术栈

### 核心框架
- **React Native** 0.78.0 - 跨平台移动应用框架
- **React** 19.0.0 - UI 组件库
- **TypeScript** - 类型安全的 JavaScript 超集

### 导航与状态管理
- **React Navigation** v7 - 应用导航解决方案
  - Stack Navigator - 页面堆栈导航
  - Bottom Tabs Navigator - 底部标签导航
  - Drawer Navigator - 侧边抽屉导航
- **Redux Toolkit** - 状态管理
- **Redux Persist** - 状态持久化

### UI 组件与样式
- **React Native Elements** - UI 组件库
- **React Native Vector Icons** - 矢量图标库
- **React Native SVG** - SVG 图形支持
- **React Native Linear Gradient** - 渐变效果

### 网络与数据
- **Axios** - HTTP 客户端
- **i18next** - 国际化解决方案

### 中文处理
- **cnchar** - 汉字处理库（笔画、部首、繁简转换）
- **pinyin-pro** - 拼音转换库

### 其他功能
- **React Native TTS** - 文字转语音
- **React Native WebView** - 网页浏览组件
- **React Native Animatable** - 动画效果

## 📁 项目结构

```
RN78ClassDemo/
├── android/                 # Android 原生代码
├── ios/                     # iOS 原生代码
├── src/
│   ├── assets/              # 图片、SVG 资源
│   │   ├── images/          # 图片资源
│   │   └── svgs/            # SVG 图标
│   ├── common/              # 通用组件和服务
│   │   ├── AutoIndentParagraph.tsx
│   │   ├── CommonService.tsx
│   │   ├── HttpService.tsx
│   │   ├── NavigationService.tsx
│   │   └── SvgIcon.tsx
│   ├── config/              # 配置文件
│   │   └── platform.tsx
│   ├── constant/            # 常量定义
│   │   └── constants.tsx
│   ├── data/                # 静态数据（JSON）
│   │   ├── poetrySongsAndLiterary/  # 诗词文学作品
│   │   ├── poets/           # 诗人数据
│   │   ├── stories/         # 故事数据
│   │   └── questions/       # 题库数据
│   ├── locales/             # 国际化语言包
│   │   └── languages/       # 多语言 JSON 文件
│   ├── pages/               # 页面组件
│   │   ├── base/            # 各功能模块页面
│   │   │   ├── appGuide/    # 引导页
│   │   │   ├── category/    # 分类
│   │   │   ├── dynasty/     # 朝代
│   │   │   ├── games/       # 游戏
│   │   │   ├── home/        # 首页
│   │   │   ├── login/       # 登录
│   │   │   ├── my/          # 个人中心
│   │   │   ├── poetry/      # 诗词
│   │   │   ├── question/    # 学习问答
│   │   │   ├── stories/     # 故事
│   │   │   └── system/      # 系统设置
│   │   └── tabs/            # 底部导航页面
│   ├── store/               # Redux 状态管理
│   │   └── slices/          # Redux Slice
│   └── styles/              # 公共样式
├── package.json             # 项目依赖
├── tsconfig.json            # TypeScript 配置
├── babel.config.js          # Babel 配置
└── metro.config.js          # Metro 配置
```

## 🚀 快速开始

### 环境要求

- **Node.js** >= 18
- **React Native CLI**
- **Android Studio**（Android 开发）
- **Xcode** >= 14（iOS 开发，仅 macOS）
- **CocoaPods**（iOS 依赖管理）

### 安装步骤

1. **克隆项目**

```bash
git clone <repository-url>
cd RN78ClassDemo
```

2. **安装依赖**

```bash
npm install
```

3. **iOS 额外配置**（仅 macOS）

```bash
cd ios && pod install && cd ..
```

### 运行应用

#### Android

```bash
# 启动 Metro 服务
npm start

# 新终端窗口 - 运行 Android 应用
npm run android
```

#### iOS（仅 macOS）

```bash
# 启动 Metro 服务
npm start

# 新终端窗口 - 运行 iOS 应用（iPhone 15 Pro 模拟器）
npm run ios
```

## 📜 可用脚本

| 脚本 | 说明 |
|------|------|
| `npm start` | 启动 Metro 打包服务 |
| `npm run android` | 运行 Android 应用 |
| `npm run ios` | 运行 iOS 应用（iPhone 15 Pro 模拟器） |
| `npm run pod` | 重新安装 iOS Pods |
| `npm run build-android` | 构建 Android Release 包 |
| `npm run build-svg` | 构建 SVG 资源 |
| `npm test` | 运行测试 |
| `npm run lint` | 运行 ESLint 检查 |

## 🌍 国际化支持

应用支持以下语言：

- 🇨🇳 简体中文 (zh-CN)
- 🇺🇸 英语 (en-US)
- 🇪🇸 西班牙语 (es-MX)
- 🇮🇩 印尼语 (id-ID)
- 🇹🇭 泰语 (th-TH)

语言文件位于 [`src/locales/languages/`](./src/locales/languages/) 目录下。

## 📱 应用截图

<p align="center">
  <img src="./src/assets/images/banner1.png" alt="首页" width="200"/>
  <img src="./src/assets/images/banner2.jpg" alt="诗词" width="200"/>
  <img src="./src/assets/images/banner3.jpg" alt="故事" width="200"/>
</p>

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request 来帮助改进项目。

1. Fork 本仓库
2. 创建您的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交您的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个 Pull Request

## 📄 许可证

本项目基于 [MIT](LICENSE) 许可证开源。

## 📞 联系我们

如有任何问题或建议，欢迎通过以下方式联系我们：

- 邮箱：<your-email@example.com>
- 项目主页：[GitHub Repository](<repository-url>)

---

<p align="center">
  Made with ❤️ for Chinese Classical Literature
</p>
