import express from 'express';
import {
    forgotPasswordHandler,
    loginHandler,
    logoutHandler,
    refreshHandler,
    resetPasswordHandler,
    registerHandler,
    introspectUser,
} from "@/controllers/auth.controller";
import upload from "@/utils/multer";
import { wrapRequestHandler } from "@/helpers/handlers";
import authenticate from "@/middleware/authenticate";
const router = express.Router();

// prefix: /auth/
router.post("/register", upload.single("avatars"), registerHandler);
router.post("/login", loginHandler);
router.post("/logout", logoutHandler);
router.post("/refresh", refreshHandler);
// router.get('/verify/:code', verifyEmailHandler);
router.post("/password/forgot", forgotPasswordHandler);
router.post("/password/reset", resetPasswordHandler);
router.get('/introspect', authenticate, introspectUser);

export default router;
