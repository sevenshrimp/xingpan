const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('开始Node.js v18降级流程...');
console.log('注意：请确保以管理员权限运行此脚本');

// 检测Windows系统
if (process.platform !== 'win32') {
  console.error('此脚本仅适用于Windows系统');
  process.exit(1);
}

try {
  // 检查nvm是否已安装
  try {
    console.log('检查nvm是否已安装...');
    execSync('nvm version', { stdio: 'inherit' });
    console.log('nvm已安装');
  } catch (e) {
    console.log('nvm未安装，开始安装nvm-windows...');
    // 创建临时目录
    const tempDir = path.join(process.env.TEMP, 'nvm-install');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir);
    }
    
    console.log('请手动下载并安装nvm-windows:');
    console.log('1. 访问 https://github.com/coreybutler/nvm-windows/releases');
    console.log('2. 下载最新的 nvm-setup.exe');
    console.log('3. 运行安装程序（使用默认设置即可）');
    console.log('4. 安装完成后重启命令提示符或PowerShell');
    console.log('5. 再次运行此脚本');
    process.exit(0);
  }
  
  // 安装Node.js v18 LTS
  console.log('安装Node.js v18 LTS...');
  execSync('nvm install 18', { stdio: 'inherit' });
  
  // 使用Node.js v18
  console.log('切换到Node.js v18...');
  execSync('nvm use 18', { stdio: 'inherit' });
  
  // 验证安装
  console.log('验证Node.js版本...');
  const nodeVersion = execSync('node -v', { encoding: 'utf8' }).trim();
  console.log(`当前Node.js版本: ${nodeVersion}`);
  
  console.log('\n🎉 降级成功！现在您正在使用Node.js v18版本');
  console.log('\n下一步操作建议：');
  console.log('1. 清除项目依赖并重新安装：');
  console.log('   cd frontend');
  console.log('   rm -rf node_modules package-lock.json');
  console.log('   npm install');
  console.log('2. 然后尝试正常运行项目：');
  console.log('   npm start');
  console.log('3. 尝试Web导出：');
  console.log('   npx expo export --platform web');
  
} catch (error) {
  console.error('降级过程中出现错误:', error.message);
  console.log('\n如果遇到问题，请尝试：');
  console.log('1. 确保以管理员权限运行命令提示符或PowerShell');
  console.log('2. 检查您的网络连接');
  console.log('3. 手动安装nvm-windows并执行以下命令：');
  console.log('   nvm install 18');
  console.log('   nvm use 18');
}