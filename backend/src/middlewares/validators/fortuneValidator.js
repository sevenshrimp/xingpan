const { check, validationResult } = require('express-validator');
const { FortuneType, FortuneScore } = require('../../models/FortuneModel');

/**
 * 验证创建运势数据的请求
 */
exports.validateCreateFortune = [
  // 验证运势类型
  check('type')
    .isString()
    .withMessage('运势类型必须是字符串')
    .notEmpty()
    .withMessage('运势类型不能为空')
    .isIn(Object.values(FortuneType))
    .withMessage('无效的运势类型'),
  
  // 根据运势类型验证对应的日期字段
  check('date')
    .if((value, { req }) => req.body.type === FortuneType.DAILY)
    .isISO8601()
    .withMessage('日运必须提供有效的日期'),
  
  check('week')
    .if((value, { req }) => req.body.type === FortuneType.WEEKLY)
    .isString()
    .withMessage('周运必须提供周标识')
    .matches(/^\d{4}-W\d{1,2}$/)
    .withMessage('周运格式必须为YYYY-WW'),
  
  check('month')
    .if((value, { req }) => req.body.type === FortuneType.MONTHLY)
    .isString()
    .withMessage('月运必须提供月份标识')
    .matches(/^\d{4}-\d{2}$/)
    .withMessage('月运格式必须为YYYY-MM'),
  
  // 验证标题
  check('title')
    .isString()
    .withMessage('标题必须是字符串')
    .notEmpty()
    .withMessage('标题不能为空')
    .trim()
    .isLength({ max: 100 })
    .withMessage('标题长度不能超过100个字符'),
  
  // 验证概述
  check('overview')
    .isString()
    .withMessage('概述必须是字符串')
    .notEmpty()
    .withMessage('概述不能为空')
    .trim(),
  
  // 验证详情
  check('details')
    .isObject()
    .withMessage('详情必须是对象')
    .notEmpty()
    .withMessage('详情不能为空'),
  
  // 验证各方面运势评分
  check('details.love.score')
    .isInt({ min: 1, max: 5 })
    .withMessage('爱情运势评分必须在1-5之间')
    .custom(value => Object.values(FortuneScore).includes(value))
    .withMessage('爱情运势评分无效'),
  
  check('details.love.description')
    .isString()
    .withMessage('爱情运势描述必须是字符串')
    .notEmpty()
    .withMessage('爱情运势描述不能为空'),
  
  check('details.career.score')
    .isInt({ min: 1, max: 5 })
    .withMessage('事业运势评分必须在1-5之间')
    .custom(value => Object.values(FortuneScore).includes(value))
    .withMessage('事业运势评分无效'),
  
  check('details.career.description')
    .isString()
    .withMessage('事业运势描述必须是字符串')
    .notEmpty()
    .withMessage('事业运势描述不能为空'),
  
  check('details.money.score')
    .isInt({ min: 1, max: 5 })
    .withMessage('财运评分必须在1-5之间')
    .custom(value => Object.values(FortuneScore).includes(value))
    .withMessage('财运评分无效'),
  
  check('details.money.description')
    .isString()
    .withMessage('财运描述必须是字符串')
    .notEmpty()
    .withMessage('财运描述不能为空'),
  
  check('details.health.score')
    .isInt({ min: 1, max: 5 })
    .withMessage('健康运势评分必须在1-5之间')
    .custom(value => Object.values(FortuneScore).includes(value))
    .withMessage('健康运势评分无效'),
  
  check('details.health.description')
    .isString()
    .withMessage('健康运势描述必须是字符串')
    .notEmpty()
    .withMessage('健康运势描述不能为空'),
  
  check('details.overall.score')
    .isInt({ min: 1, max: 5 })
    .withMessage('总体运势评分必须在1-5之间')
    .custom(value => Object.values(FortuneScore).includes(value))
    .withMessage('总体运势评分无效'),
  
  check('details.overall.description')
    .isString()
    .withMessage('总体运势描述必须是字符串')
    .notEmpty()
    .withMessage('总体运势描述不能为空'),
  
  // 验证幸运数字
  check('luckyNumbers')
    .isArray()
    .withMessage('幸运数字必须是数组')
    .custom((value) => {
      if (!value || value.length === 0) return true;
      return value.every(num => Number.isInteger(num) && num >= 1 && num <= 100);
    })
    .withMessage('幸运数字必须是1-100之间的整数'),
  
  // 验证幸运颜色
  check('luckyColor')
    .isString()
    .withMessage('幸运颜色必须是字符串')
    .notEmpty()
    .withMessage('幸运颜色不能为空')
    .trim(),
  
  // 验证建议
  check('advice')
    .isString()
    .withMessage('建议必须是字符串')
    .notEmpty()
    .withMessage('建议不能为空')
    .trim(),
  
  // 处理验证结果
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map(error => ({
          field: error.param,
          message: error.msg
        }))
      });
    }
    next();
  }
];

/**
 * 验证更新运势数据的请求
 */
exports.validateUpdateFortune = [
  // 标题（可选，但如果提供则验证）
  check('title')
    .optional()
    .isString()
    .withMessage('标题必须是字符串')
    .trim()
    .isLength({ max: 100 })
    .withMessage('标题长度不能超过100个字符'),
  
  // 概述（可选，但如果提供则验证）
  check('overview')
    .optional()
    .isString()
    .withMessage('概述必须是字符串')
    .trim(),
  
  // 详情（可选，但如果提供则验证）
  check('details')
    .optional()
    .isObject()
    .withMessage('详情必须是对象'),
  
  // 如果提供了详情，验证各方面运势评分
  check('details.love.score')
    .if((value, { req }) => req.body.details && req.body.details.love)
    .isInt({ min: 1, max: 5 })
    .withMessage('爱情运势评分必须在1-5之间')
    .custom(value => Object.values(FortuneScore).includes(value))
    .withMessage('爱情运势评分无效'),
  
  check('details.love.description')
    .if((value, { req }) => req.body.details && req.body.details.love)
    .isString()
    .withMessage('爱情运势描述必须是字符串')
    .notEmpty()
    .withMessage('爱情运势描述不能为空'),
  
  check('details.career.score')
    .if((value, { req }) => req.body.details && req.body.details.career)
    .isInt({ min: 1, max: 5 })
    .withMessage('事业运势评分必须在1-5之间')
    .custom(value => Object.values(FortuneScore).includes(value))
    .withMessage('事业运势评分无效'),
  
  check('details.career.description')
    .if((value, { req }) => req.body.details && req.body.details.career)
    .isString()
    .withMessage('事业运势描述必须是字符串')
    .notEmpty()
    .withMessage('事业运势描述不能为空'),
  
  check('details.money.score')
    .if((value, { req }) => req.body.details && req.body.details.money)
    .isInt({ min: 1, max: 5 })
    .withMessage('财运评分必须在1-5之间')
    .custom(value => Object.values(FortuneScore).includes(value))
    .withMessage('财运评分无效'),
  
  check('details.money.description')
    .if((value, { req }) => req.body.details && req.body.details.money)
    .isString()
    .withMessage('财运描述必须是字符串')
    .notEmpty()
    .withMessage('财运描述不能为空'),
  
  check('details.health.score')
    .if((value, { req }) => req.body.details && req.body.details.health)
    .isInt({ min: 1, max: 5 })
    .withMessage('健康运势评分必须在1-5之间')
    .custom(value => Object.values(FortuneScore).includes(value))
    .withMessage('健康运势评分无效'),
  
  check('details.health.description')
    .if((value, { req }) => req.body.details && req.body.details.health)
    .isString()
    .withMessage('健康运势描述必须是字符串')
    .notEmpty()
    .withMessage('健康运势描述不能为空'),
  
  check('details.overall.score')
    .if((value, { req }) => req.body.details && req.body.details.overall)
    .isInt({ min: 1, max: 5 })
    .withMessage('总体运势评分必须在1-5之间')
    .custom(value => Object.values(FortuneScore).includes(value))
    .withMessage('总体运势评分无效'),
  
  check('details.overall.description')
    .if((value, { req }) => req.body.details && req.body.details.overall)
    .isString()
    .withMessage('总体运势描述必须是字符串')
    .notEmpty()
    .withMessage('总体运势描述不能为空'),
  
  // 幸运数字（可选，但如果提供则验证）
  check('luckyNumbers')
    .optional()
    .isArray()
    .withMessage('幸运数字必须是数组')
    .custom((value) => {
      if (!value || value.length === 0) return true;
      return value.every(num => Number.isInteger(num) && num >= 1 && num <= 100);
    })
    .withMessage('幸运数字必须是1-100之间的整数'),
  
  // 幸运颜色（可选，但如果提供则验证）
  check('luckyColor')
    .optional()
    .isString()
    .withMessage('幸运颜色必须是字符串')
    .trim(),
  
  // 建议（可选，但如果提供则验证）
  check('advice')
    .optional()
    .isString()
    .withMessage('建议必须是字符串')
    .trim(),
  
  // 处理验证结果
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map(error => ({
          field: error.param,
          message: error.msg
        }))
      });
    }
    next();
  }
];