# 占星大师APP - 前端项目

这是占星大师APP的React Native前端项目。本项目使用Expo框架开发，支持iOS、Android和Web平台。

## 技术栈

- React Native
- Expo
- Redux Toolkit
- React Navigation
- NativeBase

## 安装指南

### 前置要求

- Node.js (18.x 或更高版本)
- npm 或 yarn
- Expo CLI

### 安装步骤

1. 安装Node.js依赖

```bash
npm install
# 或
yarn install
```

2. 安装Expo CLI

```bash
npm install -g expo-cli
```

3. 启动开发服务器

```bash
npx expo start
```

4. 运行项目

- 使用Expo Go应用扫描二维码在真机上运行
- 按 `i` 在iOS模拟器中运行（需要macOS）
- 按 `a` 在Android模拟器中运行
- 按 `w` 在Web浏览器中运行

## 项目结构

```
frontend/
├── assets/            # 静态资源文件
├── src/
│   ├── components/    # 可复用组件
│   ├── screens/       # 页面组件
│   ├── navigation/    # 导航配置
│   ├── store/         # Redux store配置
│   ├── services/      # API服务
│   ├── hooks/         # 自定义Hooks
│   ├── utils/         # 工具函数
│   └── theme/         # 主题配置
├── App.js             # 应用入口
├── package.json       # 项目配置和依赖
└── app.json           # Expo配置
```

## 开发注意事项

1. 确保所有组件都适配不同屏幕尺寸
2. 使用Redux管理全局状态
3. 遵循React Native最佳实践
4. 定期运行 `npx expo install --fix --  --legacy-peer-deps` 来修复依赖问题

## 构建生产版本

### Web版本

```bash
npx expo export --platform web
```

### iOS/Android版本

请参考 [Expo文档](https://docs.expo.dev/build/introduction/) 进行EAS Build配置。
## 部署到 GitHub Pages

### 前置条件
- 确保 Node.js 版本为 v18 LTS（推荐使用 nvm）
- 项目已初始化 Git 仓库

### 部署步骤

1. 安装依赖并修复兼容性问题：
npx expo install --fix -- --legacy-peer-deps && npx expo install react-native-web react-dom @expo/metro-runtime

2. 导出 Web 版本：
npx expo export --platform web

3. 将代码推送到 GitHub：
git init  # 如果尚未初始化仓库
git add .
git commit -m "初始提交"
git remote add origin https://github.com/您的用户名/您的仓库名.git
git push -u origin main

4. 配置 GitHub Pages：
   - 进入 GitHub 仓库设置
   - 找到 "Pages" 部分
   - 选择 "main" 分支和 "/web-build" 目录
   - 点击 "Save" 保存设置

5. 等待几分钟后，您的应用将可以通过 https://您的用户名.github.io/您的仓库名/ 访问
