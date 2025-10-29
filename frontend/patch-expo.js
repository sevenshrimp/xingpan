// Expo CLI修补脚本 - 修复React 19.2.0与Expo 50在Windows上的node:sea兼容性问题
const fs = require('fs');
const path = require('path');

console.log('正在尝试修补Expo CLI以解决Windows上的node:sea路径问题...');

// 找到可能的Expo CLI文件位置
const possiblePaths = [
  path.join(__dirname, 'node_modules', '@expo', 'cli', 'build', 'start', 'server', 'metro', 'externals.js'),
  path.join(__dirname, 'node_modules', '@expo', 'cli', 'dist', 'start', 'server', 'metro', 'externals.js'),
  path.join(__dirname, 'node_modules', '@expo', 'cli', 'lib', 'start', 'server', 'metro', 'externals.js')
];

// 查找存在的文件
let targetFile = null;
for (const filePath of possiblePaths) {
  if (fs.existsSync(filePath)) {
    targetFile = filePath;
    break;
  }
}

if (!targetFile) {
  console.log('未找到Expo CLI的externals文件。创建一个启动器来绕过node:sea问题...');
  
  // 创建一个启动器脚本，直接启动React Native服务器
  const launcherContent = `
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
setTimeout(() => {
  console.log('\n===== 服务器信息 =====');
  console.log('React Native开发服务器正在运行在 http://localhost:8081');
  console.log('请使用Expo Go应用扫描此地址或在模拟器中运行应用。');
  console.log('======================\n');
}, 10000);
  `;
  
  const launcherPath = path.join(__dirname, 'start-without-expo.js');
  fs.writeFileSync(launcherPath, launcherContent);
  
  console.log(`已创建直接启动器: ${launcherPath}`);
  console.log('请运行: node start-without-expo.js 来启动开发服务器');
  
  process.exit(0);
}

console.log(`找到目标文件: ${targetFile}`);

// 读取文件内容
let content = fs.readFileSync(targetFile, 'utf8');

// 检查是否已经包含修复代码
if (content.includes('// Windows node:sea path fix')) {
  console.log('Expo CLI已经包含了修复代码');
  process.exit(0);
}

// 尝试修补文件
try {
  // 简单的替换策略 - 查找tapNodeShims函数并替换
  if (content.includes('tapNodeShims')) {
    // 替换整个函数或相关部分
    const originalFunctionRegex = /function\s+tapNodeShims[\s\S]+?\{[\s\S]+?\}/;
    const patchedFunction = `function tapNodeShims(directory) {
  // Windows node:sea path fix
  console.log('Patched tapNodeShims called');
  // 不创建node:sea目录
  return Promise.resolve();
}`;
    
    content = content.replace(originalFunctionRegex, patchedFunction);
    
    // 保存修改后的文件
    fs.writeFileSync(targetFile, content);
    console.log('Expo CLI修补成功！已禁用node:sea目录创建');
  } else {
    // 如果找不到函数，尝试添加修复代码到文件开头
    const patchCode = '// Windows node:sea path fix\n' +
                     '// 覆盖原始的mkdir操作\n' +
                     'const originalMkdir = require(\'fs\').promises.mkdir;\n' +
                     'require(\'fs\').promises.mkdir = async function(path, options) {\n' +
                     '  if (typeof path === \'string\' && path.includes(\'node:sea\')) {\n' +
                     '    console.log(`拦截node:sea目录创建请求: ${path}`);\n' +
                     '    return;\n' +
                     '  }\n' +
                     '  return originalMkdir.call(this, path, options);\n' +
                     '};\n\n';
    
    content = patchCode + content;
    fs.writeFileSync(targetFile, content);
    console.log('Expo CLI修补成功！已在文件开头添加node:sea路径拦截');
  }
  
  console.log('\n现在尝试运行: npx expo start');
} catch (error) {
  console.error('修补失败:', error.message);
  console.log('\n尝试另一种方法...');
  
  // 创建一个简单的启动脚本，使用React Native CLI而不是Expo CLI
  const fallbackLauncher = `
// React Native CLI启动器 - 作为Expo CLI的替代
const { spawn } = require('child_process');

console.log('正在使用React Native CLI启动开发服务器...');

const rnProcess = spawn(
  'npx',
  ['react-native', 'start'],
  {
    stdio: 'inherit',
    cwd: __dirname
  }
);

rnProcess.on('error', (err) => {
  console.error('启动失败:', err);
  process.exit(1);
});
  `;
  
  fs.writeFileSync(path.join(__dirname, 'rn-cli-start.js'), fallbackLauncher);
  console.log('已创建备用启动器: rn-cli-start.js');
  console.log('请尝试运行: node rn-cli-start.js');
}