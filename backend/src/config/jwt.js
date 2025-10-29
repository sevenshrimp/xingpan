const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const path = require('path');

// 加载环境变量
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

// JWT配置
const jwtConfig = {
  accessToken: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '24h'
  },
  refreshToken: {
    secret: process.env.JWT_REFRESH_SECRET,
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d'
  }
};

/**
 * 生成访问令牌
 * @param {Object} payload - 要包含在令牌中的数据
 * @returns {Promise<string>} - 返回生成的JWT令牌
 */
const generateAccessToken = async (payload) => {
  try {
    const token = jwt.sign(
      payload, 
      jwtConfig.accessToken.secret, 
      { expiresIn: jwtConfig.accessToken.expiresIn }
    );
    return token;
  } catch (error) {
    console.error('生成访问令牌失败:', error.message);
    throw new Error('生成访问令牌失败');
  }
};

/**
 * 生成刷新令牌
 * @param {Object} payload - 要包含在令牌中的数据
 * @returns {Promise<string>} - 返回生成的刷新令牌
 */
const generateRefreshToken = async (payload) => {
  try {
    const token = jwt.sign(
      payload, 
      jwtConfig.refreshToken.secret, 
      { expiresIn: jwtConfig.refreshToken.expiresIn }
    );
    return token;
  } catch (error) {
    console.error('生成刷新令牌失败:', error.message);
    throw new Error('生成刷新令牌失败');
  }
};

/**
 * 验证访问令牌
 * @param {string} token - 要验证的JWT令牌
 * @returns {Promise<Object>} - 返回解码后的令牌数据
 */
const verifyAccessToken = async (token) => {
  try {
    const decoded = jwt.verify(token, jwtConfig.accessToken.secret);
    return decoded;
  } catch (error) {
    console.error('验证访问令牌失败:', error.message);
    throw new Error('无效的访问令牌');
  }
};

/**
 * 验证刷新令牌
 * @param {string} token - 要验证的刷新令牌
 * @returns {Promise<Object>} - 返回解码后的令牌数据
 */
const verifyRefreshToken = async (token) => {
  try {
    const decoded = jwt.verify(token, jwtConfig.refreshToken.secret);
    return decoded;
  } catch (error) {
    console.error('验证刷新令牌失败:', error.message);
    throw new Error('无效的刷新令牌');
  }
};

/**
 * 从授权头获取令牌
 * @param {Object} req - Express请求对象
 * @returns {string|null} - 返回提取的令牌或null
 */
const getTokenFromHeader = (req) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  
  // 提取令牌部分（去除'Bearer '前缀）
  const token = authHeader.split(' ')[1];
  return token;
};

/**
 * 刷新访问令牌
 * @param {string} refreshToken - 刷新令牌
 * @returns {Promise<Object>} - 返回包含新访问令牌和刷新令牌的对象
 */
const refreshTokens = async (refreshToken) => {
  try {
    // 验证刷新令牌
    const decoded = await verifyRefreshToken(refreshToken);
    
    // 提取用户信息
    const { userId, email } = decoded;
    
    // 生成新的访问令牌
    const newAccessToken = await generateAccessToken({ userId, email });
    
    // 生成新的刷新令牌（可选）
    const newRefreshToken = await generateRefreshToken({ userId, email });
    
    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken
    };
  } catch (error) {
    console.error('刷新令牌失败:', error.message);
    throw new Error('刷新令牌失败');
  }
};

/**
 * 检查令牌是否过期
 * @param {string} token - JWT令牌
 * @returns {Promise<boolean>} - 如果令牌过期返回true，否则返回false
 */
const isTokenExpired = async (token) => {
  try {
    const decoded = jwt.decode(token);
    return decoded && decoded.exp && Date.now() >= decoded.exp * 1000;
  } catch (error) {
    return true; // 解码失败视为过期
  }
};

module.exports = {
  jwtConfig,
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  getTokenFromHeader,
  refreshTokens,
  isTokenExpired
};