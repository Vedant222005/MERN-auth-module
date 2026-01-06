const express = require('express');
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const {
  register,
  login,
  updateProfile,
  changePassword,
} = require('../controllers/authController');

const router = express.Router();

const validate = (validations) => async (req, res, next) => {
  await Promise.all(validations.map((validation) => validation.run(req)));
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  return res.status(400).json({
    message: 'Validation failed',
    errors: errors.array().map((e) => ({ field: e.param, message: e.msg })),
  });
};

router.post(
  '/register',
  validate([
    body('name').isString().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  ]),
  register
);

router.post(
  '/login',
  validate([
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isString().withMessage('Password is required'),
  ]),
  login
);

router.patch(
  '/profile',
  auth,
  validate([
    body('name').optional().isString().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  ]),
  updateProfile
);

router.post(
  '/change-password',
  auth,
  validate([
    body('currentPassword').isString().withMessage('Current password is required'),
    body('newPassword').isLength({ min: 8 }).withMessage('New password must be at least 8 characters'),
  ]),
  changePassword
);

module.exports = router;