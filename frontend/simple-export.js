// 简化版Web导出脚本
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('=== React Native Web导出工具 ===');

// 确保导出目录存在
const exportDir = path.join(__dirname, 'dist');
console.log('导出目录:', exportDir);

// 清理旧的导出目录
if (fs.existsSync(exportDir)) {
  console.log('清理旧的导出目录...');
  fs.rmSync(exportDir, { recursive: true, force: true });
}
fs.mkdirSync(exportDir, { recursive: true });

// 直接使用React Native CLI的bundle命令
try {
  console.log('开始打包React Native应用...');
  
  // 直接在命令行中执行bundle命令
  const cmd = 'npx react-native bundle --platform web --dev false --entry-file node_modules/expo/AppEntry.js --bundle-output dist/bundle.js --assets-dest dist/assets';
  
  const bundleProcess = spawn(cmd, { shell: true, stdio: 'inherit' });
  
  bundleProcess.on('close', (code) => {
    if (code === 0) {
      console.log('✅ Bundle成功创建！');
      
      // 创建简单的HTML文件
      const htmlContent = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>占星大师</title>
  </head>
  <body>
    <div id="root"></div>
    <script>window.global = window;</script>
    <script src="./bundle.js"></script>
  </body>
</html>
      `;
      
      fs.writeFileSync(path.join(exportDir, 'index.html'), htmlContent.trim());
      console.log('\n✅ Web版本导出完成！');
      console.log(`输出目录: ${exportDir}`);
      console.log('可以通过HTTP服务器访问web版本。');
    } else {
      console.error('❌ Bundle命令失败，退出码:', code);
      console.log('\n尝试直接构建web版本...');
      
      // 如果bundle命令失败，尝试使用expo build:web（如果可用）
      console.log('尝试使用expo build:web...');
      const buildWebProcess = spawn('npx expo build:web', { shell: true, stdio: 'inherit' });
      
      buildWebProcess.on('close', (buildCode) => {
        if (buildCode === 0) {
          console.log('✅ Expo web构建成功！');
        } else {
          console.error('❌ Expo web构建也失败了');
          console.log('\n请尝试以下手动步骤：');
          console.log('1. 确保所有依赖都已安装: npm install --legacy-peer-deps');
          console.log('2. 尝试降级Node.js版本到v18或v20 LTS');
          console.log('3. 使用nvm管理Node.js版本: https://github.com/nvm-sh/nvm');
        }
      });
    }
  });
  
} catch (error) {
  console.error('❌ 执行过程中出错:', error.message);
  console.log('\n请检查Node.js和React Native环境配置。');
}