const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// 自定义配置以处理Node.js模块路径兼容性问题
config.resolver.resolveRequest = (context, moduleName, platform) => {
  // 处理node:sea模块路径
  if (moduleName === 'node:sea') {
    // 返回一个空模块
    return {
      type: 'empty',
    };
  }
  
  // 其他情况下使用默认解析器
  return context.resolveRequest(context, moduleName, platform);
};

// 配置资源扩展名
config.resolver.assetExts = [...config.resolver.assetExts, 'db', 'mp3', 'ttf', 'obj', 'png', 'jpg'];

module.exports = config;