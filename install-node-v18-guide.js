const { execSync, exec } = require('child_process');
const fs = require('fs');
const path = require('path');
const https = require('https');

console.log('===== Node.js v18 LTS 安装指南 =====');
console.log('注意：请确保以管理员权限运行此脚本');
console.log('');

// 检测Windows系统
if (process.platform !== 'win32') {
  console.error('❌ 此脚本仅适用于Windows系统');
  process.exit(1);
}

// 注意：安装nvm时仍然需要管理员权限
console.log('⚠️  注意：安装nvm时请确保以管理员权限运行安装程序');
console.log('✅ 继续执行安装指南...')

// 获取最新的nvm-windows下载链接
async function getLatestNvmDownloadUrl() {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.github.com',
      path: '/repos/coreybutler/nvm-windows/releases/latest',
      headers: {
        'User-Agent': 'Node.js-Downloader'
      }
    };

    https.get(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const release = JSON.parse(data);
          const setupAsset = release.assets.find(asset => 
            asset.name.includes('nvm-setup.exe')
          );
          if (setupAsset) {
            resolve(setupAsset.browser_download_url);
          } else {
            reject(new Error('未找到nvm-setup.exe下载链接'));
          }
        } catch (error) {
          reject(error);
        }
      });
    }).on('error', (error) => {
      reject(error);
    });
  });
}

// 下载文件
function downloadFile(url, destination) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(destination);
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        fs.unlink(destination, () => {});
        reject(new Error(`下载失败: ${response.statusCode}`));
        return;
      }

      response.pipe(file);
      file.on('finish', () => {
        file.close(() => {
          resolve();
        });
      });
    }).on('error', (error) => {
      fs.unlink(destination, () => {});
      reject(error);
    });
  });
}

// 安装nvm-windows
function installNvm(installerPath) {
  return new Promise((resolve, reject) => {
    console.log('正在运行nvm-windows安装程序...');
    console.log('请按照安装向导提示完成安装（使用默认设置即可）');
    
    exec(`"${installerPath}"`, (error, stdout, stderr) => {
      if (error) {
        console.error('安装过程中出现错误:', error);
        reject(error);
        return;
      }
      resolve();
    });
  });
}

async function main() {
  try {
    // 创建临时目录
    const tempDir = path.join(process.env.TEMP, 'nvm-install');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir);
    }
    
    console.log('\n===== 步骤1：下载nvm-windows =====');
    try {
      console.log('正在获取最新的nvm-windows下载链接...');
      const downloadUrl = await getLatestNvmDownloadUrl();
      console.log(`找到下载链接: ${downloadUrl}`);
      
      const installerPath = path.join(tempDir, 'nvm-setup.exe');
      console.log(`正在下载nvm-setup.exe到: ${installerPath}`);
      await downloadFile(downloadUrl, installerPath);
      console.log('✅ nvm-setup.exe下载完成');
      
      console.log('\n===== 步骤2：安装nvm-windows =====');
      console.log('安装程序将自动启动，请按照向导完成安装');
      console.log('提示：安装时使用默认设置即可');
      await installNvm(installerPath);
      
    } catch (downloadError) {
      console.error('❌ 自动下载失败，提供手动下载指南：');
      console.log('1. 访问 https://github.com/coreybutler/nvm-windows/releases');
      console.log('2. 下载最新的 nvm-setup.exe');
      console.log('3. 运行安装程序（使用默认设置即可）');
      console.log('4. 安装完成后重启命令提示符或PowerShell');
      console.log('5. 然后执行以下命令安装Node.js v18:');
      console.log('   nvm install 18');
      console.log('   nvm use 18');
      console.log('6. 验证安装: node -v');
      return;
    }
    
    console.log('\n===== 步骤3：重启命令提示符 =====');
    console.log('请关闭当前命令提示符，然后以管理员身份重新打开');
    console.log('在新的命令提示符中，执行以下命令：');
    console.log('cd C:\\Users\\diaoh\\Desktop\\占星');
    console.log('node install-node-v18-guide.js --step4');
    
  } catch (error) {
    console.error('❌ 安装过程中出现错误:', error.message);
    console.log('\n请尝试手动安装：');
    console.log('1. 访问 https://github.com/coreybutler/nvm-windows/releases');
    console.log('2. 下载并安装nvm-windows');
    console.log('3. 运行命令: nvm install 18 && nvm use 18');
  }
}

// 检查是否是执行第4步
if (process.argv.includes('--step4')) {
  // 第4步：安装和使用Node.js v18
  try {
    console.log('===== 步骤4：安装Node.js v18 =====');
    
    // 验证nvm安装
    console.log('验证nvm安装...');
    execSync('nvm version', { stdio: 'inherit' });
    console.log('✅ nvm安装成功');
    
    // 安装Node.js v18 LTS
    console.log('\n安装Node.js v18 LTS...');
    execSync('nvm install 18', { stdio: 'inherit' });
    
    // 使用Node.js v18
    console.log('\n切换到Node.js v18...');
    execSync('nvm use 18', { stdio: 'inherit' });
    
    // 验证安装
    console.log('\n验证Node.js版本...');
    const nodeVersion = execSync('node -v', { encoding: 'utf8' }).trim();
    console.log(`✅ 当前Node.js版本: ${nodeVersion}`);
    
    console.log('\n🎉 Node.js v18 LTS安装和切换成功！');
    console.log('\n===== 下一步操作 =====');
    console.log('1. 清除项目依赖并重新安装：');
    console.log('   cd frontend');
    console.log('   rm -rf node_modules package-lock.json');
    console.log('   npm install');
    console.log('2. 然后尝试正常运行项目：');
    console.log('   npm start');
    console.log('3. 尝试Web导出：');
    console.log('   npx expo export --platform web');
    
  } catch (error) {
    console.error('❌ 第4步执行失败:', error.message);
    console.log('\n请手动执行以下命令：');
    console.log('1. nvm install 18');
    console.log('2. nvm use 18');
    console.log('3. node -v (验证版本)');
  }
} else {
  // 执行完整安装流程
  main();
}
