// 这个脚本用于解决Expo与Node.js v24和React 19.2.0的兼容性问题
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 创建必要的目录结构
function createNodeSeaDirectory() {
  const nodeSeaPath = path.join(__dirname, '.expo', 'metro', 'externals', 'node:sea');
  
  try {
    // 创建目录（如果不存在）
    if (!fs.existsSync(nodeSeaPath)) {
      fs.mkdirSync(nodeSeaPath, { recursive: true });
      console.log(`Created directory: ${nodeSeaPath}`);
    }
    
    // 创建一个空的package.json文件作为占位符
    const packageJsonPath = path.join(nodeSeaPath, 'package.json');
    if (!fs.existsSync(packageJsonPath)) {
      fs.writeFileSync(packageJsonPath, JSON.stringify({ name: 'node-sea', version: '1.0.0' }, null, 2));
      console.log(`Created package.json at: ${packageJsonPath}`);
    }
    
    return true;
  } catch (error) {
    console.error('Error creating node:sea directory:', error);
    return false;
  }
}

// 启动Expo
function startExpo() {
  console.log('Starting Expo with React 19.2.0 compatibility fix...');
  
  try {
    // 使用execSync运行Expo启动命令
    execSync('npx expo start', { stdio: 'inherit' });
  } catch (error) {
    console.error('Expo start failed:', error.message);
    process.exit(1);
  }
}

// 执行修复并启动
if (createNodeSeaDirectory()) {
  startExpo();
} else {
  console.error('Failed to prepare environment for Expo with React 19.2.0');
  process.exit(1);
}