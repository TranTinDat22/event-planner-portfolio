// This file is responsible for loading environment verification codes and providing them to the application.
const enum VerificationCodeType {
    EmailVerification = "email_verification",
    PasswordReset = "password_reset",
}

export default VerificationCodeType;
