# React Native Counter Demo（Expo）

## 简介

用 **Expo + React Native** 做一个最简 **Counter**：只用 React 自带的 `useState` 和 React Native 内置组件（`View`、`Text`、`Pressable`），不引入状态管理或 UI 库。同一套代码可通过脚本在 **iOS、Android、Web** 上开发与打包。

## 快速开始

### 环境要求

- **Node.js**（建议 current LTS）
- **pnpm**（本仓库默认包管理器）
- **iOS**：macOS + Xcode（模拟器或真机）
- **Android**：Android Studio / SDK、模拟器或真机
- **Web**：无额外系统要求（静态产物在 `dist/`）

### 安装与开发运行

```bash
cd react-native-counter-demo
pnpm install
pnpm start
```

在 Metro 终端里按 `i` 打开 iOS、`a` 打开 Android，或直接用：

```bash
pnpm run ios
pnpm run android
pnpm run web
```

以上命令会拉起 **开发模式**（Metro 打包 + 热更新）。

## 编译 / 打包到各平台

**Web（静态资源）**：导出到 `dist/`，可部署到任意静态站点。

```bash
pnpm run build:web
```

**iOS（Release）**：首次会在本机生成 `ios/` 原生工程（需 macOS + Xcode），再编译 Release。默认面向模拟器；若要真机请在 Xcode 里配置签名。

```bash
pnpm run prebuild   # 可选：仅生成原生目录，不立刻运行
pnpm run build:ios
```

**Android（release）**：首次会生成 `android/`，再打出 release 变体。需本机已配置 JDK 与 Android SDK；签名与分发按你团队规范在 `android/app` 里配置。

```bash
pnpm run build:android
```

**Android APK 文件**：若本机已有 `android/` 目录（没有则先执行一次 `pnpm run prebuild` 或 `CI=1 pnpm exec expo prebuild --platform android`），可用 Gradle 直接打出 **`.apk`**：

```bash
pnpm run build:apk
```

成功后安装包路径为 **`android/app/build/outputs/apk/release/app-release.apk`**（当前为默认模板签名，仅供自测；上架需按文档配置 release 签名）。

说明：`build:ios` / `build:android` 使用的是 `expo run:*` 的 **Release** 配置，适合「本机打出可安装包」；若要用云端统一构建，可再接入 **EAS Build**（本 Demo 未强制）。

## 代码说明（Counter 逻辑）

核心就是一个状态与三个按钮：

```tsx
const [count, setCount] = useState(0);
// 减一 / 归零 / 加一
```

`Pressable` 提供按下态（`pressed`）便于反馈；数字用 `fontVariant: ['tabular-nums']` 减少宽度跳动。无第三方业务库。

## 概念讲解

### 为什么是 Expo

Expo 在 React Native 之上提供统一的项目配置、开发客户端与 `expo export` / `expo run:*` 等命令，**一套业务代码**可以同时面向 iOS、Android 和 Web（Web 需 `react-dom` 与 `react-native-web`，由 Expo 按 SDK 版本对齐，属于平台层依赖，不是 Counter 功能上的第三方库）。

### 开发命令与构建命令的区别

**`pnpm run ios` / `android` / `web`**：连到 Metro，改代码即刷新，适合日常开发。

**`pnpm run build:web`**：打出静态文件，不跑开发服务器。

**`pnpm run build:ios` / `build:android`**：走原生工具链的 **Release** 构建，用于接近上架包的体验；首次会生成 `ios/`、`android/`（若 `.gitignore` 里忽略了它们，请勿误删本地构建缓存时把未备份的签名配置删掉）。

## 完整讲解（中文）

这个 Demo 要证明的事情只有一件：**用最少的依赖写出一个可用的计数器，并能在多平台跑起来**。界面中间是当前的数字，下面三个按钮分别是减一、归零、加一；数字存在组件自己的 `useState` 里，所以不用 Redux 之类的库。

运行和打包时，你面对的是两层东西：一层是 **JavaScript/TypeScript 业务**（这里就是 `App.tsx`），另一层是 **各平台的原生壳与打包工具**（Xcode、Gradle、以及 Web 上的静态导出）。Expo 把第二层尽量藏进命令里：`expo start` 管开发，`expo export -p web` 管 Web 静态站，`expo run:ios` / `run:android` 在需要时生成原生工程并调用 Xcode / Gradle 做 **Release** 构建。你只要记住：**改 Counter 只动 React 代码**；遇到「第一次编译很慢」「要签名」之类问题，到对应平台的原生文档里处理即可。

## 注意事项

- Web 的 `build:web` 产物在 **`dist/`**，已通过 `.gitignore` 忽略。
- 若你只关心移动端，可以不跑 `build:web`，也不必在生产环境部署 Web。
- Release 构建前请确保本机工具链版本与 Expo SDK 文档一致；升级 Expo 时优先用 `expo install` 对齐依赖版本。
