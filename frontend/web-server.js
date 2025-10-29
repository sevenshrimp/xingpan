const http = require('http');
const fs = require('fs');
const path = require('path');

// 创建HTML入口文件
const createIndexHtml = () => {
  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>占星应用</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      margin: 0;
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .container {
      text-align: center;
      background: rgba(255, 255, 255, 0.1);
      padding: 40px;
      border-radius: 15px;
      backdrop-filter: blur(10px);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    }
    h1 {
      margin-bottom: 20px;
      font-size: 2.5em;
    }
    p {
      font-size: 1.2em;
      margin-bottom: 30px;
    }
    .instructions {
      background: rgba(255, 255, 255, 0.2);
      padding: 20px;
      border-radius: 10px;
      text-align: left;
      max-width: 600px;
      margin: 20px 0;
    }
    .instructions h3 {
      margin-top: 0;
    }
    .instructions ol {
      margin-bottom: 0;
    }
    .button {
      background: white;
      color: #667eea;
      border: none;
      padding: 12px 24px;
      font-size: 1em;
      font-weight: bold;
      border-radius: 30px;
      cursor: pointer;
      transition: transform 0.3s;
      text-decoration: none;
      display: inline-block;
    }
    .button:hover {
      transform: scale(1.05);
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>占星应用</h1>
    <p>欢迎使用占星应用！正在准备您的体验...</p>
    
    <div class="instructions">
      <h3>使用指南：</h3>
      <ol>
        <li>开发服务器正在运行：<strong>http://localhost:8081</strong></li>
        <li>要运行完整应用，请使用以下方法之一：</li>
        <li>1. 使用Expo Go应用扫描开发服务器的二维码</li>
        <li>2. 在开发服务器终端按 'a' 启动Android模拟器</li>
        <li>3. 或按 'i' 启动iOS模拟器</li>
      </ol>
    </div>
    
    <p>提示：长期解决方案是将Node.js降级到v18 LTS版本</p>
    <a href="http://localhost:8081" class="button">访问开发服务器</a>
  </div>
</body>
</html>
  `;
  
  const htmlPath = path.join(__dirname, 'index.html');
  fs.writeFileSync(htmlPath, htmlContent.trim());
  console.log(`已创建HTML入口文件: ${htmlPath}`);
  return htmlPath;
};

// 启动简单的HTTP服务器
const startServer = (htmlPath) => {
  const server = http.createServer((req, res) => {
    if (req.url === '/') {
      // 提供HTML文件
      fs.readFile(htmlPath, (err, data) => {
        if (err) {
          res.writeHead(500);
          res.end('服务器错误');
          return;
        }
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
      });
    } else {
      res.writeHead(404);
      res.end('页面未找到');
    }
  });

  const PORT = 8082;
  server.listen(PORT, () => {
    console.log(`\n🎉 Web服务器已启动！`);
    console.log(`请在浏览器中访问: http://localhost:${PORT}`);
    console.log(`\n同时，您可以：`);
    console.log(`1. 运行: node start-without-expo.js 启动开发服务器`);
    console.log(`2. 然后在Expo Go应用中扫描二维码`);
    console.log(`\n注意：这是一个临时解决方案。长期解决方案是将Node.js降级到v18 LTS版本。`);
  });
};

// 主函数
console.log('启动占星应用Web服务...');
const htmlPath = createIndexHtml();
startServer(htmlPath);

// 同时提示用户启动开发服务器
console.log('\n建议：请在另一个终端窗口中运行开发服务器:');
console.log('cd frontend && node start-without-expo.js');