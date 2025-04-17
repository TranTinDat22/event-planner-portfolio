import express from 'express';
import { forgotPasswordHandler, loginHandler, logoutHandler, refreshHandler, resetPasswordHandler } from '../controllers/auth.controller';

const router = express.Router();

// prefix: /auth/
router.post('/login', loginHandler);
router.get('/logout', logoutHandler);
router.get('/refresh', refreshHandler);
// router.get('/verify/:code', verifyEmailHandler);
router.post('/password/forgot', forgotPasswordHandler);
router.post('/password/reset', resetPasswordHandler);


export default router;
