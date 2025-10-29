const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('===== GitHub Pages 部署准备脚本 =====');
console.log('此脚本将帮助您准备项目以部署到 GitHub Pages\n');

try {
  // 1. 检查是否有必要的依赖
  console.log('检查项目依赖...');
  if (!fs.existsSync('node_modules')) {
    console.log('未找到 node_modules，请先运行: npm install');
    process.exit(1);
  }
  
  // 2. 执行 Web 导出
  console.log('\n执行 Web 导出...');
  try {
    execSync('npx expo install --fix -- --legacy-peer-deps && npx expo install react-native-web react-dom @expo/metro-runtime', { stdio: 'inherit' });
    execSync('npx expo export --platform web', { stdio: 'inherit' });
    console.log('✅ Web 导出成功！');
  } catch (exportError) {
    console.error('❌ Web 导出失败，尝试使用备用方案...');
    
    // 如果直接导出失败，创建简单的静态站点
    const webBuildDir = path.join(process.cwd(), 'web-build');
    if (!fs.existsSync(webBuildDir)) {
      fs.mkdirSync(webBuildDir, { recursive: true });
    }
    
    // 创建简单的 index.html
    const indexHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>占星应用</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      text-align: center;
      padding: 50px;
      background: linear-gradient(135deg, #6e8efb, #a777e3);
      min-height: 100vh;
      color: white;
      margin: 0;
    }
    h1 {
      font-size: 2.5em;
      margin-bottom: 20px;
    }
    p {
      font-size: 1.2em;
      margin-bottom: 30px;
    }
    .instruction {
      background: rgba(255, 255, 255, 0.2);
      padding: 20px;
      border-radius: 10px;
      text-align: left;
      max-width: 600px;
      margin: 0 auto;
    }
    pre {
      background: rgba(0, 0, 0, 0.2);
      padding: 10px;
      border-radius: 4px;
      font-family: monospace;
      display: block;
      margin: 10px 0;
      overflow-x: auto;
    }
  </style>
</head>
<body>
  <h1>占星应用</h1>
  <p>欢迎使用占星应用！这是一个占位页面。</p>
  
  <div class="instruction">
    <h3>如何完成部署：</h3>
    <p>1. 确保 Node.js 版本为 v18 LTS（推荐使用 nvm）</p>
    <p>2. 在项目目录中运行：</p>
    <pre>npx expo install --fix -- --legacy-peer-deps && npx expo install react-native-web react-dom @expo/metro-runtime</pre>
    <pre>npx expo export --platform web</pre>
    <p>3. 将生成的 web-build 目录推送到 GitHub 仓库</p>
    <p>4. 在 GitHub 仓库设置中启用 GitHub Pages，选择 web-build 分支或目录</p>
  </div>
</body>
</html>`;
    
    fs.writeFileSync(path.join(webBuildDir, 'index.html'), indexHtml);
    console.log('✅ 已创建备用静态站点文件');
  }
  
  // 3. 创建或更新 README 中的部署说明
  const readmeContent = fs.existsSync('README.md') ? fs.readFileSync('README.md', 'utf8') : '';
  const deployInstructions = `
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
`;

  if (!readmeContent.includes('## 部署到 GitHub Pages')) {
    const newReadme = readmeContent + deployInstructions;
    fs.writeFileSync('README.md', newReadme);
    console.log('\n✅ 已更新 README.md，添加了部署说明');
  }
  
  // 4. 显示完成信息
  console.log('\n🎉 部署准备完成！');
  console.log('\n📋 接下来的步骤：');
  console.log('1. 初始化 Git 仓库（如果尚未初始化）');
  console.log('2. 提交所有文件到 GitHub');
  console.log('3. 在 GitHub 仓库设置中配置 Pages 选项');
  console.log('\n注意：由于项目使用了 Expo/React Native，GitHub Pages 只能部署 Web 版本。');
  console.log('如果需要完整功能，建议部署到专业的静态托管服务如 Vercel 或 Netlify。');
  
} catch (error) {
  console.error('❌ 部署准备过程中出现错误:', error.message);
  console.log('\n请手动执行以下步骤：');
  console.log('1. 确保有 .gitignore 文件');
  console.log('2. 运行: npx expo export --platform web');
  console.log('3. 将 web-build 目录推送到 GitHub');
  console.log('4. 在 GitHub 设置中启用 Pages');
}
