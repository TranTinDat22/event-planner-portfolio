import z from 'zod';

export const emailSchema = z
  .string({ required_error: 'Email is required' })
  .email('Enter a valid email address')
  .min(1)
  .max(255);
const passwordSchema = z
  .string({ required_error: 'Password is required' })
  .min(6, { message: 'Password must be at least 6 characters' })
  .max(255);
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
  email: emailSchema,
  password: passwordSchema,
  userAgent: z.string().optional(),
});

// Create ZOD schema for user register
export const registerSchema = loginSchema
  .extend({
    username: z
      .string({ required_error: 'Username is required' })
      .min(6, { message: 'Username must be at least 6 characters' })
      .max(255, { message: 'Username must be less than 255 characters' }),
    name: z
      .string({ required_error: 'Name is required' })
      .min(6, { message: 'Name must be at least 6 characters' })
      .max(255, { message: 'Name must be less than 255 characters' }),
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
