// 自定义Web导出脚本 - 绕过Expo CLI的node:sea问题
const { spawnSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('正在准备React Native Web导出...');

// 确保必要的依赖已安装
function ensureDependencies() {
  console.log('检查必要的web依赖...');
  
  const result = spawnSync(
    'npm',
    ['list', '--depth=0', 'react-native-web', 'react-dom', '@expo/metro-runtime'],
    { encoding: 'utf8' }
  );
  
  // 如果缺少依赖，尝试安装
  if ((result.stderr && result.stderr.includes('not found')) || (result.stdout && result.stdout.includes('empty')) ||
      (result.stdout && result.stdout.includes('empty'))) {
    console.log('安装必要的web依赖...');
    const installResult = spawnSync(
      'npm',
      ['install', '--save', 'react-native-web', 'react-dom', '@expo/metro-runtime', '--legacy-peer-deps'],
      { stdio: 'inherit' }
    );
    
    if (installResult.status !== 0) {
      console.error('安装依赖失败');
      process.exit(1);
    }
  }
}

// 清理旧的导出目录
function cleanExportDir() {
  const exportDir = path.join(__dirname, 'dist');
  if (fs.existsSync(exportDir)) {
    console.log('清理旧的导出目录...');
    fs.rmSync(exportDir, { recursive: true, force: true });
  }
  return exportDir;
}

// 创建必要的配置文件
function createConfigFiles() {
  console.log('创建必要的配置文件...');
  
  // 创建webpack配置文件（简化版）
  const webpackConfig = `
const createExpoWebpackConfigAsync = require('@expo/webpack-config');

module.exports = async function(env, argv) {
  const config = await createExpoWebpackConfigAsync(
    { ...env, babel: { dangerouslyAddModulePathsToTranspile: ['@expo/vector-icons'] } },
    argv
  );
  return config;
};
  `;
  
  fs.writeFileSync(path.join(__dirname, 'webpack.config.js'), webpackConfig.trim());
}

// 使用React Native CLI导出
function exportWithReactNative() {
  console.log('使用React Native CLI导出web版本...');
  
  // 由于直接导出可能有问题，我们尝试使用npx react-native-webpack-bundle
  console.log('尝试使用webpack构建...');
  
  try {
    // 首先尝试安装webpack依赖
    console.log('安装webpack依赖...');
    spawnSync(
      'npm',
      ['install', '--save-dev', '@expo/webpack-config', 'webpack', 'webpack-cli', '--legacy-peer-deps'],
      { stdio: 'inherit' }
    );
    
    // 然后运行webpack构建
    console.log('运行webpack构建...');
    const buildResult = spawnSync(
      'npx',
      ['webpack-cli', '--config', 'webpack.config.js'],
      { stdio: 'inherit' }
    );
    
    if (buildResult.status === 0) {
      console.log('Web版本导出成功！');
    } else {
      console.log('webpack构建失败，尝试另一种方法...');
      fallbackExport();
    }
  } catch (error) {
    console.error('构建过程中出错:', error);
    fallbackExport();
  }
}

// 备用导出方法
function fallbackExport() {
  console.log('使用备用方法导出...');
  
  // 创建一个简单的HTML文件和打包命令
  const htmlContent = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
    <meta name="theme-color" content="#000000">
    <title>占星大师</title>
  </head>
  <body>
    <noscript>您需要启用JavaScript来运行此应用。</noscript>
    <div id="root"></div>
    <script>window.global = window;</script>
    <script src="./bundle.js"></script>
  </body>
</html>
  `;
  
  const exportDir = cleanExportDir();
  fs.mkdirSync(exportDir, { recursive: true });
  fs.writeFileSync(path.join(exportDir, 'index.html'), htmlContent.trim());
  
  console.log('创建了基本的HTML文件。请运行以下命令完成打包：');
  console.log('1. npx react-native bundle --platform web --dev false --entry-file node_modules/expo/AppEntry.js --bundle-output dist/bundle.js --assets-dest dist/assets');
  console.log('2. 然后可以在dist目录中找到web版本');
}

// 执行导出流程
ensureDependencies();
createConfigFiles();

// 尝试直接运行React Native的bundle命令
const exportDir = cleanExportDir();
console.log('正在运行bundle命令...');

const bundleProcess = spawn(
  'npx',
  [
    'react-native', 
    'bundle', 
    '--platform', 'web', 
    '--dev', 'false', 
    '--entry-file', 'node_modules/expo/AppEntry.js', 
    '--bundle-output', path.join(exportDir, 'bundle.js'), 
    '--assets-dest', path.join(exportDir, 'assets')
  ],
  { stdio: 'inherit' }
);

bundleProcess.on('close', (code) => {
  if (code === 0) {
    console.log('Bundle成功创建！');
    
    // 创建index.html文件
    const htmlContent = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
    <meta name="theme-color" content="#000000">
    <title>占星大师</title>
  </head>
  <body>
    <noscript>您需要启用JavaScript来运行此应用。</noscript>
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
    console.error('Bundle命令失败，退出码:', code);
    fallbackExport();
  }
});

bundleProcess.on('error', (err) => {
  console.error('启动bundle命令失败:', err);
  fallbackExport();
});