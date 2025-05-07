import express from "express";
import {
    forgotPasswordHandler,
    loginHandler,
    logoutHandler,
    refreshHandler,
    resetPasswordHandler,
    registerHandler,
} from "@/controllers/auth.controller";
import upload from "@/utils/multer";

const router = express.Router();

// prefix: /auth/
router.post("/register", upload.single("avatars"), registerHandler);
router.post("/login", loginHandler);
router.get("/logout", logoutHandler);
router.post("/refresh", refreshHandler);
// router.get('/verify/:code', verifyEmailHandler);
router.post("/password/forgot", forgotPasswordHandler);
router.post("/password/reset", resetPasswordHandler);

export default router;
