const morgan = require('morgan');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

// 加载环境变量
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

// 确保日志目录存在
const logDirectory = path.resolve(__dirname, '../../logs');
if (!fs.existsSync(logDirectory)) {
  fs.mkdirSync(logDirectory, { recursive: true });
}

// 创建日志写入流
const accessLogStream = fs.createWriteStream(
  path.join(logDirectory, 'access.log'),
  { flags: 'a' }
);

const errorLogStream = fs.createWriteStream(
  path.join(logDirectory, 'error.log'),
  { flags: 'a' }
);

// 自定义日志格式
const logFormat = ':date[iso] :method :url :status :response-time ms - :res[content-length] :remote-addr';

/**
 * 开发环境日志中间件
 */
const devLogger = morgan('dev');

/**
 * 生产环境日志中间件
 */
const prodLogger = morgan(logFormat, {
  stream: accessLogStream,
  skip: (req, res) => res.statusCode < 400 // 只记录错误请求
});

/**
 * 自定义日志记录器
 */
const logger = {
  info: (message, data = {}) => {
    const logEntry = {
      level: 'info',
      message,
      data,
      timestamp: new Date().toISOString()
    };
    console.log(JSON.stringify(logEntry));
  },
  
  warn: (message, data = {}) => {
    const logEntry = {
      level: 'warn',
      message,
      data,
      timestamp: new Date().toISOString()
    };
    console.warn(JSON.stringify(logEntry));
  },
  
  error: (message, data = {}) => {
    const logEntry = {
      level: 'error',
      message,
      data,
      timestamp: new Date().toISOString()
    };
    console.error(JSON.stringify(logEntry));
    
    // 将错误日志写入文件
    errorLogStream.write(JSON.stringify(logEntry) + '\n');
  },
  
  debug: (message, data = {}) => {
    if (process.env.NODE_ENV !== 'production') {
      const logEntry = {
        level: 'debug',
        message,
        data,
        timestamp: new Date().toISOString()
      };
      console.debug(JSON.stringify(logEntry));
    }
  }
};

/**
 * 请求日志中间件 - 根据环境选择不同的日志格式
 */
const loggerMiddleware = (req, res, next) => {
  // 在请求开始时记录时间
  const start = Date.now();
  const originalUrl = req.originalUrl;
  const method = req.method;
  
  // 当响应完成时记录日志
  res.on('finish', () => {
    const duration = Date.now() - start;
    const status = res.statusCode;
    
    // 构建日志对象
    const logData = {
      method,
      url: originalUrl,
      status,
      duration: `${duration}ms`,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      timestamp: new Date().toISOString()
    };
    
    // 根据状态码选择日志级别
    if (status >= 500) {
      logger.error('服务器错误', logData);
    } else if (status >= 400) {
      logger.warn('客户端错误', logData);
    } else if (status >= 300) {
      logger.info('重定向', logData);
    } else {
      logger.debug('请求完成', logData);
    }
  });
  
  // 继续处理请求
  next();
};

/**
 * 请求体日志中间件 - 记录请求体内容（仅在开发环境使用）
 */
const requestBodyLogger = (req, res, next) => {
  if (process.env.NODE_ENV !== 'production' && req.body) {
    logger.debug('请求体内容', {
      path: req.path,
      method: req.method,
      body: req.body
    });
  }
  next();
};

/**
 * 响应日志中间件 - 记录响应内容（仅在开发环境使用）
 */
const responseLogger = (req, res, next) => {
  if (process.env.NODE_ENV !== 'production') {
    const originalSend = res.send;
    
    res.send = function(body) {
      logger.debug('响应内容', {
        path: req.path,
        method: req.method,
        status: res.statusCode,
        body: typeof body === 'string' ? body.substring(0, 500) + '...' : body
      });
      
      originalSend.call(this, body);
    };
  }
  
  next();
};

// 导出日志中间件
const getLoggerMiddleware = () => {
  // 根据环境选择合适的日志中间件
  return process.env.NODE_ENV === 'production' ? 
    [prodLogger, loggerMiddleware] : 
    [devLogger, loggerMiddleware, requestBodyLogger];
};

module.exports = {
  logger,
  getLoggerMiddleware,
  devLogger,
  prodLogger,
  loggerMiddleware,
  requestBodyLogger,
  responseLogger
};