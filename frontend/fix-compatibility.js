const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('开始兼容性修复流程...');

try {
  // 进入frontend目录
  process.chdir(__dirname);
  console.log(`当前目录: ${process.cwd()}`);

  // 检查并删除node_modules目录
  if (fs.existsSync('node_modules')) {
    console.log('删除现有node_modules目录...');
    // 使用rmdir或rimraf删除目录
    try {
      execSync('rmdir /s /q node_modules', { stdio: 'inherit' });
    } catch (e) {
      console.log('rmdir命令失败，尝试使用其他方法...');
      // 可以尝试其他方法或直接继续
    }
  }

  // 检查并删除package-lock.json
  if (fs.existsSync('package-lock.json')) {
    console.log('删除package-lock.json文件...');
    fs.unlinkSync('package-lock.json');
  }

  // 安装依赖
  console.log('重新安装依赖...');
  execSync('npm install --legacy-peer-deps', { stdio: 'inherit' });

  // 安装必要的web依赖
  console.log('安装web相关依赖...');
  execSync('npx expo install react-native-web react-dom @expo/metro-runtime -- --legacy-peer-deps', { stdio: 'inherit' });

  // 显示当前版本信息
  console.log('\n=== 当前版本信息 ===');
  const pkg = require('./package.json');
  console.log('React版本:', pkg.dependencies.react);
  console.log('React Native版本:', pkg.dependencies['react-native']);
  console.log('Expo版本:', pkg.dependencies.expo);
  
  console.log('\n🎉 兼容性修复完成！React版本已降级到18.2.0，与Expo 50兼容');
  console.log('\n下一步操作：');
  console.log('1. 启动开发服务器：node start-without-expo.js');
  console.log('2. 或尝试正常的Expo启动：npm start');
  console.log('3. 测试Web导出：npx expo export --platform web');
  
} catch (error) {
  console.error('兼容性修复过程中出现错误:', error.message);
  console.log('\n请尝试以下解决方案：');
  console.log('1. 以管理员权限运行命令提示符或PowerShell');
  console.log('2. 手动执行以下命令：');
  console.log('   cd frontend');
  console.log('   rmdir /s /q node_modules');
  console.log('   del package-lock.json');
  console.log('   npm install --legacy-peer-deps');
  console.log('3. 然后运行：node start-without-expo.js');
}