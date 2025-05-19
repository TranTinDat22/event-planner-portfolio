import { RegisterFormData } from "@/types/registerFormData";

export interface ValidationErrors {
    [key: string]: string;
}

export const validateRegisterForm = (formData: RegisterFormData): ValidationErrors => {
    const errors: ValidationErrors = {};

    const {
        username,
        name,
        email,
        password,
        confirmPassword,
        dateOfBirth,
    } = formData;

    if (!username.trim()) errors.username = "Username is required";
    if (!name.trim()) errors.name = "Full name is required";
    if (!email.trim()) errors.email = "Email is required";
    if (!password) errors.password = "Password is required";
    else if (password.length < 8)
        errors.password = "Password must be at least 8 characters";
    if (password !== confirmPassword)
        errors.confirmPassword = "Passwords do not match";

    if (!dateOfBirth) {
        errors.dateOfBirth = "Birth date is required";
    } else if (new Date(dateOfBirth) > new Date()) {
        errors.dateOfBirth = "Birth date cannot be in the future";
    }

    return errors;
};