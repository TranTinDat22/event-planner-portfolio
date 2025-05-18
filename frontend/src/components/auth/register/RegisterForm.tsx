import React, { useState } from "react";
import { authApi } from "@/constants/api";
import { navigate } from "@/helpers/navigate";
import handleAxiosError from "@/errors/axiosErrors";
import { RoutePath } from "@/constants/route.constants";
import AvatarUpload from "@/components/auth/register/AvatarUpload";
import TextInput from "@/components/auth/register/TextInput";

interface ValidationErrors {
    [key: string]: string;
}

const fields = [
    { id: "username", label: "Username", type: "text" },
    { id: "name", label: "Full Name", type: "text" },
    { id: "email", label: "Email", type: "email" },
    { id: "dateOfBirth", label: "Date of Birth", type: "date" },
    { id: "password", label: "Password", type: "password" },
    {
        id: "confirmPassword",
        label: "Confirm Password",
        type: "password",
    },
];

function convertToBase64(file: File): Promise<string | ArrayBuffer | null> {
    return new Promise((resolve, reject) => {
        const fileReader = new FileReader();
        fileReader.readAsDataURL(file);
        fileReader.onload = () => resolve(fileReader.result);
        fileReader.onerror = (error) => reject(error);
    });
}

export default function FormRegister() {
    const [formData, setFormData] = useState({
        username: "",
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        dateOfBirth: "", // changed from birthDate
        avatar: "",
    });

    const [errors, setErrors] = useState<ValidationErrors>({});
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleAvatarChange = async (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];
        if (file) {
            const maxSizeInMB = 5;
            const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
            if (file.size > maxSizeInBytes) {
                alert(`Image too large! Maximum size is ${maxSizeInMB}MB.`);
                return;
            }

            try {
                const base64 = await convertToBase64(file);
                setFormData((prev) => ({ ...prev, avatar: base64 as string }));
            } catch (err) {
                alert("Failed to read file.");
                console.error("File conversion error:", err);
            }
        }
    };

    const validate = () => {
        const newErrors: ValidationErrors = {};
        const {
            username,
            name,
            email,
            password,
            confirmPassword,
            dateOfBirth,
        } = formData;

        if (!username.trim()) newErrors.username = "Username is required";
        if (!name.trim()) newErrors.name = "Full name is required";
        if (!email.trim()) newErrors.email = "Email is required";
        if (!password) newErrors.password = "Password is required";
        else if (password.length < 8)
            newErrors.password = "Password must be at least 8 characters";
        if (password !== confirmPassword)
            newErrors.confirmPassword = "Passwords do not match";
        if (!dateOfBirth) {
            newErrors.dateOfBirth = "Birth date is required";
        } else if (new Date(dateOfBirth) > new Date()) {
            newErrors.dateOfBirth = "Birth date cannot be in the future";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        localStorage.clear();

        if (!validate()) return;

        setIsLoading(true);
        setError("");

        try {
            // Construct payload matching backend user model
            const payload = {
                username: formData.username,
                name: formData.name,
                email: formData.email,
                password: formData.password,
                confirmPassword: formData.confirmPassword,
                dateOfBirth: new Date(formData.dateOfBirth),
                avatar: formData.avatar || undefined,
            };

            await authApi.post("/register", payload, {
                headers: { "Content-Type": "application/json" },
            });

            navigate(RoutePath.LOGIN);

            setFormData({
                username: "",
                name: "",
                email: "",
                password: "",
                confirmPassword: "",
                dateOfBirth: "",
                avatar: "",
            });
        } catch (err: any) {
            const { message } = handleAxiosError(err);
            setError(message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white bg-opacity-80 backdrop-blur-md rounded-2xl shadow-lg p-8 max-w-md w-full">
            <h1 className="text-4xl text-center text-blue-400 font-bold mb-6">
                PlanBro?
            </h1>

            {error && (
                <div className="mb-6 p-3 text-red-500 text-center bg-red-50 rounded-lg">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <AvatarUpload
                    avatar={formData.avatar}
                    handleAvatarChange={handleAvatarChange}
                />

                {/* Input Fields */}
                {fields.map((field) => (
                    <TextInput
                        key={field.id}
                        id={field.id}
                        label={field.label}
                        type={field.type}
                        value={formData[field.id as keyof typeof formData]}
                        onChange={handleChange}
                        error={errors[field.id as keyof ValidationErrors]}
                    />
                ))}

                <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full bg-blue-400 hover:bg-blue-500 text-white font-medium py-2 rounded-lg transition mt-4 ${
                        isLoading ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                >
                    {isLoading ? "Creating account..." : "Create Account"}
                </button>
            </form>

            <p className="text-center text-sm text-gray-600 mt-6">
                Already have an account?{" "}
                <a
                    onClick={() => navigate(RoutePath.LOGIN)}
                    className="text-blue-500 hover:underline cursor-pointer"
                >
                    Login here
                </a>
            </p>
        </div>
    );
}
