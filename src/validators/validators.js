 
const { body } = require('express-validator');

const registerValidator = [
  body('username').isLength({ min: 3 }).withMessage('username at least 3 chars'),
  body('email').isEmail().withMessage('invalid email'),
  body('password').isLength({ min: 6 }).withMessage('password at least 6 chars')
];

const loginValidator = [
  body('email').isEmail().withMessage('invalid email'),
  body('password').exists().withMessage('password required')
];

const postCreateValidator = [
  body('title').notEmpty().withMessage('title required'),
  body('content').notEmpty().withMessage('content required')
];

const commentCreateValidator = [
  body('post').notEmpty().withMessage('post id required'),
  body('content').notEmpty().withMessage('content required')
];

module.exports = {
  registerValidator,
  loginValidator,
  postCreateValidator,
  commentCreateValidator
};