
// React Native直接启动器 - 绕过Expo CLI的node:sea问题
const { spawn } = require('child_process');
const path = require('path');

console.log('正在直接启动React Native开发服务器...');

// 查找Metro配置
const metroConfigPath = path.join(__dirname, 'metro.config.js');

// 启动Metro bundler
const metroProcess = spawn(
  'node',
  [
    require.resolve('metro/src/cli'),
    'start',
    '--config',
    metroConfigPath,
    '--port',
    '8081'
  ],
  {
    stdio: 'inherit',
    cwd: __dirname
  }
);

metroProcess.on('error', (err) => {
  console.error('启动Metro bundler失败:', err);
  process.exit(1);
});

metroProcess.on('close', (code) => {
  console.log('Metro bundler进程退出，代码: ' + code);
});

// 10秒后提示用户如何连接
setTimeout(function() {
  console.log('\n===== 服务器信息 =====');
  console.log('React Native开发服务器正在运行在 http://localhost:8081');
  console.log('请使用Expo Go应用扫描此地址或在模拟器中运行应用。');
  console.log('======================\n');
}, 10000);
  