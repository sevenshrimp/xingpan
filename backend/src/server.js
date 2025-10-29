const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const path = require('path');

// 加载环境变量
dotenv.config({ path: path.resolve(__dirname, '../.env') });

// 创建Express应用
const app = express();

// 中间件配置
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS.split(','),
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 日志中间件
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// 导入路由
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
// 导入路由
const constellationRoutes = require('./routes/constellationRoutes');
const fortuneRoutes = require('./routes/fortuneRoutes');
const tarotRoutes = require('./routes/tarotRoutes');
const compatibilityRoutes = require('./routes/compatibilityRoutes');
  // const divinationRoutes = require('./routes/divinationRoutes');
  // const feedbackRoutes = require('./routes/feedbackRoutes');
// const socialRoutes = require('./routes/socialRoutes');

// 注册路由
app.use('/api/auth', authRoutes);
  app.use('/api/user', userRoutes);
  // 使用路由
app.use('/api/constellations', constellationRoutes);
app.use('/api/fortunes', fortuneRoutes);
app.use('/api/tarot', tarotRoutes);
app.use('/api/compatibility', compatibilityRoutes);
  // app.use('/api/divination', divinationRoutes);
  // app.use('/api/feedback', feedbackRoutes);
// app.use('/api/social', socialRoutes);

// 健康检查路由
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'API服务运行正常',
    timestamp: new Date().toISOString()
  });
});

// 404处理
app.use((req, res, next) => {
  res.status(404).json({
    status: 'error',
    message: '请求的资源不存在'
  });
});

// 全局错误处理
app.use((err, req, res, next) => {
  console.error('全局错误:', err.stack);
  
  const statusCode = err.statusCode || 500;
  const message = err.message || '服务器内部错误';
  
  res.status(statusCode).json({
    status: 'error',
    message: process.env.NODE_ENV === 'development' ? message : '服务器内部错误',
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// 数据库连接
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('MongoDB数据库连接成功');
  } catch (error) {
    console.error('MongoDB数据库连接失败:', error.message);
    process.exit(1); // 连接失败时退出进程
  }
};

// 启动服务器
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();
    
    app.listen(PORT, () => {
      console.log(`服务器正在运行，监听端口 ${PORT}`);
      console.log(`API文档地址: http://localhost:${PORT}/api/health`);
      console.log(`环境: ${process.env.NODE_ENV}`);
    });
  } catch (error) {
    console.error('服务器启动失败:', error);
    process.exit(1);
  }
};

// 启动服务器
startServer();

// 处理未捕获的异常
process.on('uncaughtException', (err) => {
  console.error('未捕获的异常:', err);
  process.exit(1);
});

// 处理未处理的Promise拒绝
process.on('unhandledRejection', (reason, promise) => {
  console.error('未处理的Promise拒绝:', reason);
  process.exit(1);
});

module.exports = app; // 导出app供测试使用