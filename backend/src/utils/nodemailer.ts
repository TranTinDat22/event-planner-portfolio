import { PORT } from "@/constants/env";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

export const sendResetPasswordEmail = async (
    email: string,
    token: string,
    type: string
) => {
    const resetEmailURL = `localhost:${PORT}}/auth/reset-password`;

    transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: `${type} Verification Code`,
        html: `<p>Verification website: <a>${resetEmailURL}?token=${token}</a></p>`,
    });
};
