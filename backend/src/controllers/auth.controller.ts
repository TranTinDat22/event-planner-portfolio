import { z } from 'zod';
import catchErrors from '../utils/catchErrors';
import loginUser, { loginAccountParams } from '../services/auth.service';
import { Request, Response } from 'express';
import { OK } from '../constants/http';
import { setAuthCookies } from '../utils/cookies';
import { loginSchema } from './auth.schema';

// Validate Login function
export const loginHandler = catchErrors(async (req, res) => {
  const request = loginSchema.parse({
    ...req.body,
    userAgent: req.headers["user-agent"],
  });
  const { accessToken, refreshToken } = await loginUser(request);

  // set cookies
  return setAuthCookies({ res, accessToken, refreshToken })
    .status(OK)
    .json({ message: "Login successful" });
});
