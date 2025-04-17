import z from 'zod';

export const emailSchema = z.string().email().min(1).max(255);
const passwordSchema = z.string().min(6).max(255);
export const verificationCodeSchema = z.string().min(1).max(512);

// Create ZOD schema for user login
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
  userAgent: z.string().optional(),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

export const resetPasswordSchema = z.object({
  password: passwordSchema,
  verificationCode: verificationCodeSchema,
});
