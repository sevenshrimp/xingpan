// Windows兼容性修复启动脚本 - 处理React 19.2.0与Expo 50在Windows上的兼容性问题
const path = require('path');
const { execSync } = require('child_process');
const fs = require('fs');

console.log('启动React 19.2.0与Expo 50兼容性修复...');

// 修复Node.js的mkdir操作，处理node:sea路径问题
function patchFs() {
  const originalMkdir = fs.mkdir;
  const originalMkdirSync = fs.mkdirSync;
  
  // 重写异步mkdir
  fs.mkdir = function(...args) {
    // 检查是否是创建node:sea目录
    if (args[0] && typeof args[0] === 'string' && args[0].includes('node:sea')) {
      console.log(`拦截node:sea目录创建请求: ${args[0]}`);
      // 返回成功而不实际创建目录
      if (args.length > 2 && typeof args[args.length - 1] === 'function') {
        args[args.length - 1](null); // 回调版本
        return;
      } else if (args.length > 0 && !args[args.length - 1]?.recursive) {
        // Promise版本
        return Promise.resolve();
      }
    }
    // 其他情况使用原始方法
    return originalMkdir.apply(this, args);
  };
  
  // 重写同步mkdirSync
  fs.mkdirSync = function(...args) {
    // 检查是否是创建node:sea目录
    if (args[0] && typeof args[0] === 'string' && args[0].includes('node:sea')) {
      console.log(`拦截node:sea目录同步创建请求: ${args[0]}`);
      // 不实际创建目录，直接返回
      return '';
    }
    // 其他情况使用原始方法
    return originalMkdirSync.apply(this, args);
  };
  
  console.log('文件系统方法已成功修补');
}

// 设置必要的环境变量
function setupEnvironment() {
  // 禁用某些可能导致问题的特性
  process.env.EXPO_NO_CACHE = '1';
  process.env.NODE_OPTIONS = (process.env.NODE_OPTIONS || '') + ' --no-warnings';
  
  console.log('环境变量已配置');
}

// 创建必要的目录结构（使用Windows兼容的路径）
function createNecessaryDirectories() {
  const baseDir = path.join(__dirname, '.expo', 'metro', 'externals');
  
  try {
    // 只创建基础目录，不创建node:sea子目录
    if (!fs.existsSync(baseDir)) {
      fs.mkdirSync(baseDir, { recursive: true });
      console.log(`已创建基础目录: ${baseDir}`);
    }
    return true;
  } catch (error) {
    console.error('创建目录失败:', error);
    return false;
  }
}

// 启动Expo
function startExpo() {
  console.log('正在启动Expo...');
  
  try {
    // 使用execSync运行Expo启动命令
    execSync('npx expo start', { stdio: 'inherit' });
  } catch (error) {
    console.error('Expo启动失败:', error.message);
    process.exit(1);
  }
}

// 执行修复流程
console.log('=== React 19.2.0与Expo 50 Windows兼容性修复 ===');
console.log('Node.js版本:', process.version);

// 1. 设置环境变量
setupEnvironment();

// 2. 修补文件系统方法
patchFs();

// 3. 创建必要的目录
if (createNecessaryDirectories()) {
  console.log('准备工作完成，正在启动Expo...');
  // 4. 启动Expo
  startExpo();
} else {
  console.error('准备环境失败');
  process.exit(1);
}