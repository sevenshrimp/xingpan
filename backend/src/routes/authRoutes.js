const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/authMiddleware');
const { 
  registerUser,
  loginUser,
  refreshToken,
  logoutUser,
  forgotPassword,
  resetPassword
} = require('../controllers/userController');
const { 
  validateLogin,
  validateRegister,
  validateRefreshToken,
  validateForgotPassword,
  validateResetPassword
} = require('../middleware/validationMiddleware');

/**
 * 认证相关路由
 */

// 用户注册
router.post('/register', validateRegister, registerUser);

// 用户登录
router.post('/login', validateLogin, loginUser);

// 刷新令牌
router.post('/refresh-token', validateRefreshToken, refreshToken);

// 用户登出（需要认证）
router.post('/logout', authMiddleware, logoutUser);

// 忘记密码 - 发送重置链接
router.post('/forgot-password', validateForgotPassword, forgotPassword);

// 重置密码
router.post('/reset-password', validateResetPassword, resetPassword);

// 验证用户状态（需要认证）
router.get('/verify', authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: '已认证',
    user: {
      id: req.user.id,
      role: req.user.role
    }
  });
});

module.exports = router;