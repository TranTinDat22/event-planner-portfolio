// import z from "zod";

// /**
//  * Email validation schema
//  * - Required
//  * - Must be a valid email address
//  * - Length: 1-255 characters
//  */
// export const emailSchema = z
//     .string({ required_error: "Email is required" })
//     .email("Enter a valid email address")
//     .min(1)
//     .max(255);

// /**
//  * Password validation schema
//  * - Required
//  * - Length: 8-255 characters
//  * - Must include uppercase, lowercase, number
//  */
// const passwordSchema = z
//     .string({ required_error: "Password is required" })
//     .min(8, { message: "Password must be at least 8 characters" })
//     .max(255)
//     .refine(
//         (val) =>
//             /[a-z]/.test(val) && // at least one lowercase letter
//             /[A-Z]/.test(val) && // at least one uppercase letter
//             /\d/.test(val) && { // at least one digit
//                 message:
//                     "Password must include uppercase, lowercase and number",
//             }
//     );

// /**
//  * Username validation schema
//  * - Required
//  * - Alphanumeric and underscores only
//  * - Length: 6-255 characters
//  */
// const usernameSchema = z
//     .string({ required_error: "Username is required" })
//     .min(6, { message: "Username must be at least 6 characters" })
//     .max(255, { message: "Username must be less than 255 characters" })
//     .regex(/^[a-zA-Z0-9_]+$/, {
//         message: "Username can only contain letters, numbers, and underscores",
//     });

// /**
//  * Full name validation schema
//  * - Required
//  * - Letters, spaces, and basic punctuation allowed
//  * - Length: 6-255 characters
//  */
// const fullNameSchema = z
//     .string({ required_error: "Full name is required" })
//     .min(6, { message: "Full name must be at least 6 characters" })
//     .max(255, { message: "Full name must be less than 255 characters" })
//     .regex(/^[\p{L} .'-]+$/u, {
//         message: "Full name can only contain letters and basic punctuation",
//     });

// /**
//  * Verification code validation schema
//  * - Required
//  * - Length: 1-512 characters
//  */
// export const verificationCodeSchema = z.string().min(1).max(512);

// /**
//  * Date of birth validation schema
//  * - Required
//  * - Must be a valid date
//  * - Must be in the past
//  */
// const dateOfBirthSchema = z.coerce.date().refine(
//     (date) => {
//         const today = new Date();
//         return date < today;
//     },
//     {
//         message: "Date of birth must be in the past.",
//     }
// );

// /**
//  * Login schema
//  */
// export const loginSchema = z.object({
//     email: emailSchema,
//     password: passwordSchema,
//     userAgent: z.string().optional(),
// });

// /**
//  * Register schema
//  * - Extends login schema
//  * - Adds username, name, dateOfBirth, and confirmPassword fields
//  * - Ensures password and confirmPassword match
//  */
// export const registerSchema = loginSchema
//     .extend({
//         username: usernameSchema,
//         name: fullNameSchema,
//         dateOfBirth: dateOfBirthSchema,
//         confirmPassword: z.string().min(8).max(255),
//     })
//     .refine((data) => data.password === data.confirmPassword, {
//         message: "Passwords do not match",
//         path: ["confirmPassword"],
//     });

// /**
//  * Forgot password schema
//  */
// export const forgotPasswordSchema = z.object({
//     email: emailSchema,
// });

// /**
//  * Reset password schema
//  */
// export const resetPasswordSchema = z.object({
//     password: passwordSchema,
//     verificationCode: verificationCodeSchema,
// });

import z from "zod";

export const emailSchema = z
    .string({ required_error: "Email is required" })
    .email("Enter a valid email address")
    .min(1)
    .max(255);
const passwordSchema = z
    .string({ required_error: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters" })
    .max(255);
export const verificationCodeSchema = z.string().min(1).max(512);

const dobSchema = z.coerce.date().refine(
    (date) => {
        const today = new Date();
        return date < today;
    },
    {
        message: "Date of birth must be in the past.",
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
            .string({ required_error: "Username is required" })
            .min(6, { message: "Username must be at least 6 characters" })
            .max(255, { message: "Username must be less than 255 characters" }),
        name: z
            .string({ required_error: "Name is required" })
            .min(6, { message: "Name must be at least 6 characters" })
            .max(255, { message: "Name must be less than 255 characters" }),
        confirmPassword: z.string().min(8).max(255),
        dateOfBirth: dobSchema,
        avatar: z.string().optional(), // <-- Add this
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

export const forgotPasswordSchema = z.object({
    email: z.string().email(),
});

export const resetPasswordSchema = z.object({
    password: passwordSchema,
    verificationCode: verificationCodeSchema,
});
