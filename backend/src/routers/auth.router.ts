import express from 'express';
import {
  forgotPasswordHandler,
  loginHandler,
  logoutHandler,
  refreshHandler,
  resetPasswordHandler,
  registerHandler,
} from '@/controllers/auth.controller';
import upload from '@/utils/multer';

const router = express.Router();

// Prefix: /auth/

// @route   POST /auth/register
// @desc    Register a new user
router.post('/register', upload.single('avatar'), registerHandler);

// @route   POST /auth/login
// @desc    Login user and return tokens
router.post('/login', loginHandler);

// @route   POST /auth/logout
// @desc    Logout user and clear tokens
router.post('/logout', logoutHandler);

// @route   POST /auth/refresh
// @desc    Refresh authentication tokens
router.post('/refresh', refreshHandler);

// @route   POST /auth/password/forgot
// @desc    Send password reset email
router.post('/password/forgot', forgotPasswordHandler);

// @route   POST /auth/password/reset
// @desc    Reset user password
router.post('/password/reset', resetPasswordHandler);

export default router;
