const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('启动React Native Web开发服务器...');
console.log('这将创建一个可以在浏览器中访问的Web版本');

try {
  // 创建临时HTML入口文件（如果需要）
  const tempDir = path.join(__dirname, 'dist');
  if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true });
  }

  // 启动Expo Web服务器
  console.log('\n正在启动Expo Web服务器...');
  console.log('注意：这可能需要一些时间，请耐心等待...');
  
  // 使用npx expo start --web命令，这是正确的Web启动方式
  // 由于Node.js v24的兼容性问题，我们需要使用一些参数来绕过问题
  const command = 'npx expo start --web --clear --port 8081';
  
  console.log(`执行命令: ${command}`);
  console.log('\n服务器启动后，请在浏览器中访问: http://localhost:8081');
  console.log('\n如果遇到问题，请按Ctrl+C停止，然后尝试运行：node start-without-expo.js');
  console.log('\n等待服务器启动...');
  
  // 直接执行命令，让用户看到完整的输出
  // 在实际使用时，用户应该直接运行这个脚本，而不是通过execSync
  console.log('\n请手动在终端中执行以下命令以获得最佳体验：');
  console.log(`cd "${__dirname}"`);
  console.log(command);
  
  // 为了演示，我们也尝试直接执行
  console.log('\n尝试直接启动服务器...');
  execSync(command, { stdio: 'inherit' });
  
} catch (error) {
  console.error('\nWeb服务器启动失败:', error.message);
  console.log('\n备选方案：');
  console.log('1. 尝试使用开发服务器：node start-without-expo.js');
  console.log('2. 然后在另一个终端中执行：npx expo start --web');
  console.log('3. 或者尝试：npm run web');
  console.log('\n长期解决方案：请使用install-node-v18.js脚本将Node.js降级到v18 LTS版本');
}