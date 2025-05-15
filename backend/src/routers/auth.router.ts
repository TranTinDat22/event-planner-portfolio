import express from 'express';
import {
    forgotPasswordHandler,
    loginHandler,
    logoutHandler,
    refreshHandler,
    resetPasswordHandler,
    registerHandler,
} from "@/controllers/auth.controller";
import upload from "@/utils/multer";
// import { wrapRequestHandler } from "@/helpers/handlers";
import authenticate from "@/middleware/authenticate";
const router = express.Router();

// prefix: /auth/
// Register route
router.post("/register", upload.single("avatars"), registerHandler);

// Login route
router.post("/login", loginHandler);

// Logout route
router.post("/logout", logoutHandler);

// Refresh tokens route
router.post("/refresh", refreshHandler);

// Additional features
// router.get('/verify/:code', verifyEmailHandler);
router.post("/password/forgot", forgotPasswordHandler);
router.post("/password/reset", resetPasswordHandler);

export default router;
