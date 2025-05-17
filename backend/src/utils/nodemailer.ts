import { PORT } from "@/constants/env";
import nodemailer from "nodemailer";

// Configure the Nodemailer transporter using Gmail service and environment variables
const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

/**
 * Sends a reset password or verification email to the specified address.
 * @param email - Recipient's email address
 * @param token - Verification or reset token
 * @param type - Type of email (e.g., 'Reset Password', 'Account')
 */
export const sendResetPasswordEmail = async (
    email: string,
    token: string,
    type: string
) => {
    // Construct the reset password URL
    const resetEmailURL = `localhost:${PORT}}/auth/reset-password`;

    // Send the email
    transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: `${type} Verification Code`,
        html: `<p>Verification website: <a>${resetEmailURL}?token=${token}</a></p>`,
    });
};
