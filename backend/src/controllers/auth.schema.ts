import z from "zod";

const emailSchema = z.string().email().min(1).max(255);
const passwordSchema = z.string().min(6).max(255);

// Create ZOD schema for user login
export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
    userAgent: z.string().optional(),
  });
