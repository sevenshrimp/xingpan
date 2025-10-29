const { body, param, query, validationResult } = require('express-validator');
const { ValidationError } = require('./errorMiddleware');

/**
 * 通用验证结果处理中间件
 * @param {Object} req - Express请求对象
 * @param {Object} res - Express响应对象
 * @param {Function} next - Express下一个中间件函数
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    // 构建错误详情对象
    const errorDetails = errors.array().reduce((acc, error) => {
      if (!acc[error.param]) {
        acc[error.param] = [];
      }
      acc[error.param].push(error.msg);
      return acc;
    }, {});
    
    // 抛出验证错误
    return next(new ValidationError('请求数据验证失败', errorDetails));
  }
  
  // 验证通过，继续处理请求
  next();
};

/**
 * 用户登录验证规则
 */
const loginValidationRules = [
  body('email')
    .isEmail().withMessage('请提供有效的电子邮箱')
    .normalizeEmail(),
  body('password')
    .trim()
    .isLength({ min: 6 }).withMessage('密码长度至少为6个字符')
];

/**
 * 用户注册验证规则
 */
const registerValidationRules = [
  body('email')
    .isEmail().withMessage('请提供有效的电子邮箱')
    .normalizeEmail(),
  body('password')
    .trim()
    .isLength({ min: 6 }).withMessage('密码长度至少为6个字符')
    .matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/)
    .withMessage('密码必须包含字母和数字'),
  body('username')
    .trim()
    .isLength({ min: 2, max: 30 }).withMessage('用户名长度必须在2到30个字符之间'),
  body('constellation')
    .trim()
    .notEmpty().withMessage('请选择星座'),
  body('birthDate')
    .isISO8601().withMessage('请提供有效的出生日期')
    .toDate()
];

/**
 * 更新用户信息验证规则
 */
const updateUserValidationRules = [
  body('username')
    .optional()
    .trim()
    .isLength({ min: 2, max: 30 }).withMessage('用户名长度必须在2到30个字符之间'),
  body('avatar')
    .optional()
    .isURL().withMessage('请提供有效的头像URL'),
  body('gender')
    .optional()
    .isIn(['male', 'female', 'other']).withMessage('性别必须是male、female或other'),
  body('bio')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('个人简介不能超过200个字符')
];

/**
 * ID参数验证规则
 * @param {string} paramName - 参数名，默认为'id'
 */
const idValidationRule = (paramName = 'id') => [
  param(paramName)
    .isMongoId().withMessage(`无效的${paramName}参数，必须是有效的MongoDB ID`)
];

/**
 * 星座ID验证规则
 */
const constellationValidationRules = [
  param('id')
    .isMongoId().withMessage('无效的星座ID')
];

/**
 * 运势查询验证规则
 */
const fortuneQueryValidationRules = [
  param('constellationId')
    .isMongoId().withMessage('无效的星座ID'),
  query('date')
    .optional()
    .isISO8601().withMessage('请提供有效的日期格式')
];

/**
 * 塔罗牌占卜验证规则
 */
const tarotReadingValidationRules = [
  body('question')
    .trim()
    .notEmpty().withMessage('请输入占卜问题')
    .isLength({ max: 200 }).withMessage('问题描述不能超过200个字符'),
  body('spreadType')
    .trim()
    .isIn(['simple', 'three-card', 'celtic-cross'])
    .withMessage('请选择有效的牌阵类型')
];

/**
 * 星座配对验证规则
 */
const constellationMatchValidationRules = [
  body('constellation1')
    .trim()
    .notEmpty().withMessage('请选择第一个星座'),
  body('constellation2')
    .trim()
    .notEmpty().withMessage('请选择第二个星座')
];

/**
 * 心理测试验证规则
 */
const psychologyTestValidationRules = [
  param('testId')
    .isMongoId().withMessage('无效的测试ID'),
  body('answers')
    .isArray().withMessage('答案必须是数组格式')
    .notEmpty().withMessage('请提供答案')
];

/**
 * 解梦分析验证规则
 */
const dreamAnalysisValidationRules = [
  body('content')
    .trim()
    .notEmpty().withMessage('请描述您的梦境')
    .isLength({ max: 1000 }).withMessage('梦境描述不能超过1000个字符')
];

/**
 * 用户反馈验证规则
 */
const feedbackValidationRules = [
  body('type')
    .trim()
    .isIn(['suggestion', 'bug', 'question', 'other'])
    .withMessage('请选择有效的反馈类型'),
  body('content')
    .trim()
    .notEmpty().withMessage('请输入反馈内容')
    .isLength({ max: 1000 }).withMessage('反馈内容不能超过1000个字符'),
  body('contact')
    .optional()
    .isEmail().withMessage('请提供有效的联系方式')
    .normalizeEmail()
];

module.exports = {
  handleValidationErrors,
  // 用户相关验证规则
  loginValidation: [...loginValidationRules, handleValidationErrors],
  registerValidation: [...registerValidationRules, handleValidationErrors],
  updateUserValidation: [...updateUserValidationRules, handleValidationErrors],
  
  // 通用验证规则
  idValidation: (paramName) => [...idValidationRule(paramName), handleValidationErrors],
  
  // 星座相关验证规则
  constellationValidation: [...constellationValidationRules, handleValidationErrors],
  fortuneQueryValidation: [...fortuneQueryValidationRules, handleValidationErrors],
  
  // 占卜相关验证规则
  tarotReadingValidation: [...tarotReadingValidationRules, handleValidationErrors],
  constellationMatchValidation: [...constellationMatchValidationRules, handleValidationErrors],
  psychologyTestValidation: [...psychologyTestValidationRules, handleValidationErrors],
  dreamAnalysisValidation: [...dreamAnalysisValidationRules, handleValidationErrors],
  
  // 反馈相关验证规则
  feedbackValidation: [...feedbackValidationRules, handleValidationErrors]
};