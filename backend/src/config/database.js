const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// 加载环境变量
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

// MongoDB连接配置
const mongoOptions = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  autoIndex: true, // 开发环境可以启用，生产环境建议关闭
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  family: 4 // 使用IPv4，避免IPv6连接问题
};

// 数据库连接函数
const connectDB = async () => {
  try {
    // 构建数据库连接字符串
    const mongoURI = process.env.MONGO_URI;
    
    // 连接数据库
    const connection = await mongoose.connect(mongoURI, mongoOptions);
    
    console.log(`MongoDB连接成功: ${connection.connection.host}`);
    console.log(`数据库名称: ${connection.connection.name}`);
    
    return connection;
  } catch (error) {
    console.error('MongoDB连接失败:', error.message);
    
    // 连接失败时的重试逻辑
    console.log('5秒后将重试连接...');
    setTimeout(connectDB, 5000);
    
    throw error;
  }
};

// 断开数据库连接
const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    console.log('MongoDB连接已断开');
  } catch (error) {
    console.error('断开MongoDB连接失败:', error.message);
    throw error;
  }
};

// 获取数据库连接状态
const getConnectionStatus = () => {
  const connection = mongoose.connection;
  
  return {
    readyState: connection.readyState,
    isConnected: connection.readyState === 1,
    host: connection.host || '未连接',
    port: connection.port || '未连接',
    name: connection.name || '未连接',
    status: connection.readyState === 1 ? '已连接' : '未连接'
  };
};

// 监听数据库连接事件
const setupConnectionEvents = () => {
  const connection = mongoose.connection;
  
  // 连接成功
  connection.on('connected', () => {
    console.log('✅ MongoDB数据库已连接');
  });
  
  // 连接断开
  connection.on('disconnected', () => {
    console.log('❌ MongoDB数据库连接已断开');
  });
  
  // 连接错误
  connection.on('error', (err) => {
    console.error('❌ MongoDB连接错误:', err.message);
  });
  
  // 重新连接
  connection.on('reconnected', () => {
    console.log('✅ MongoDB数据库已重新连接');
  });
};

// 初始化数据库
const initDB = async () => {
  setupConnectionEvents();
  await connectDB();
};

module.exports = {
  connectDB,
  disconnectDB,
  getConnectionStatus,
  initDB,
  mongoose // 导出mongoose实例，方便其他地方使用
};