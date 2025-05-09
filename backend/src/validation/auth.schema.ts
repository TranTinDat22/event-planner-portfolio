import z from 'zod';

export const emailSchema = z.string().email().min(1).max(255);
const passwordSchema = z.string().min(6).max(255);
export const verificationCodeSchema = z.string().min(1).max(512);

const dobSchema = z.coerce.date().refine(
  (date) => {
    const today = new Date();
    return date < today;
  },
  {
    message: 'Date of birth must be in the past.',
  }
);

// Create ZOD schema for user login
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
  userAgent: z.string().optional(),
});

// Create ZOD schema for user register
export const registerSchema = loginSchema
  .extend({
    username: z.string().min(8).max(255),
    name: z.string().min(8).max(255),
    confirmPassword: z.string().min(8).max(255),
    dateOfBirth: dobSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

export const resetPasswordSchema = z.object({
  password: passwordSchema,
  verificationCode: verificationCodeSchema,
});
