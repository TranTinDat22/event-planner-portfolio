import { useState } from "react";
import { authApi } from "@/constants/api";
import { navigate } from "@/helpers/navigate";
import handleAxiosError from "@/errors/axiosErrors";
import { RoutePath } from "@/constants/route.constants";
import AvatarUpload from "@/components/auth/register/AvatarUpload";
import TextInput from "@/components/auth/register/TextInput";

export default function FormRegister() {
    const [username, setUsername] = useState("");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [birthDate, setBirthDate] = useState("");
    const [avatar, setAvatar] = useState<File | null>(null);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Handle avatar file input change
        if (e.target.files) {
            const file = e.target.files[0]; // Get the first file from the input
            if (file) {
                // Set the file to state
                setAvatar(file);
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        localStorage.clear();

        if (
            !username ||
            !fullName ||
            !email ||
            !password ||
            !confirmPassword ||
            !birthDate
        ) {
            setError("All fields are required!");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match!");
            return;
        }

        setIsLoading(true);
        setError("");

        const formData = new FormData();
        formData.append("username", username);
        formData.append("name", fullName);
        formData.append("email", email);
        formData.append("password", password);
        formData.append("confirmPassword", confirmPassword);
        formData.append("dateOfBirth", birthDate);
        if (avatar) formData.append("avatar", avatar);

        try {
            await authApi.post("/register", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
                withCredentials: true,
            });

            navigate("/login");

            // Clear form fields
            setUsername("");
            setFullName("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");
            setBirthDate("");
            setAvatar(null);
        } catch (err: any) {
            const { message } = handleAxiosError(err);
            setError(message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white bg-opacity-80 backdrop-blur-md rounded-2xl shadow-lg p-8 max-w-md w-full">
            {/* Logo/Title */}
            <h1 className="text-4xl text-center text-blue-400 font-bold mb-6">
                PlanBro?
            </h1>

            {/* Error Message */}
            {error && (
                <div className="mb-6 p-3 text-red-500 text-center bg-red-50 rounded-lg">
                    {error}
                </div>
            )}

            {/* Registration Form */}
            <form
                onSubmit={handleSubmit} // Handle form submission
                className="space-y-4"
            >
                {/* Avatar Upload */}
                <AvatarUpload
                    avatar={avatar}
                    handleAvatarChange={handleAvatarChange}
                />

                {/* Username */}
                <TextInput
                    id="username"
                    label="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Choose a username"
                    required
                />

                {/* Full Name */}
                <TextInput
                    id="fullName"
                    label="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    required
                />

                {/* Email */}
                <TextInput
                    id="email"
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    required
                />

                {/* Birth Date */}
                <TextInput
                    id="birthDate"
                    label="Date of Birth"
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    required
                />

                {/* Password */}
                <TextInput
                    id="password"
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    required
                    minLength={8}
                />

                {/* Confirm Password */}
                <TextInput
                    id="confirmPassword"
                    label="Confirm Password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    required
                    minLength={8}
                />

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isLoading}
                    onClick={handleSubmit}
                    className={`w-full bg-blue-400 hover:bg-blue-500 text-white font-medium py-2 rounded-lg transition mt-4 ${
                        isLoading ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                >
                    {isLoading ? "Creating account..." : "Create Account"}
                </button>
            </form>

            {/* Login Link */}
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
