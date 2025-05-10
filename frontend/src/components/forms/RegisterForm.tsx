import { useState } from "react";
// import {
//     loginFailure,
//     loginStart,
//     loginSuccess,
// } from "@/redux/slices/authSlice";
import { introspectUser } from "@/redux/slices/authSlice";
import { useAppDispatch } from "@/hooks/useAuth";
import { authApi } from "@/constants/api";
import { navigate } from "@/helpers/navigate";
import handleAxiosError from "@/errors/axiosErrors";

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
    const dispatch = useAppDispatch(); // Redux dispatch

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

        // dispatch(loginStart()); // Begin Redux auth state update
        dispatch(introspectUser({ dispatch })); // Clear previous user data
        setIsLoading(true);
        setError("");

        const formData = new FormData();
        formData.append("username", username);
        formData.append("name", fullName);
        formData.append("email", email);
        formData.append("password", password);
        formData.append("confirmPassword", confirmPassword);
        formData.append("dateOfBirth", birthDate);
        if (avatar) formData.append("avatars", avatar);

        try {
            const response = await authApi.post("/register", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
                withCredentials: true,
            });

            console.log(response.data);
            const user = response.data;

            localStorage.setItem("user", JSON.stringify(user));

            console.log("Data being dispatched: ", user);

            // dispatch(loginSuccess(user)); // Dispatch User and set isLoading to false
            dispatch(introspectUser({ dispatch })); // Dispatch action to set user data in Redux store
            navigate("/");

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
            // dispatch(loginFailure(message));
            dispatch(introspectUser({ dispatch }));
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
                <div className="flex flex-col items-center mb-6">
                    <div className="w-24 h-24 rounded-full bg-gray-200 mb-2 overflow-hidden">
                        {avatar ? (
                            <img
                                src={URL.createObjectURL(avatar)}
                                alt="Avatar preview"
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-12 w-12"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                    />
                                </svg>
                            </div>
                        )}
                    </div>
                    <label className="cursor-pointer mt-4">
                        <span className="bg-blue-400 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
                            Upload Avatar
                        </span>
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleAvatarChange}
                        />
                    </label>
                </div>

                {/* Username */}
                <div>
                    <label
                        htmlFor="username"
                        className="block text-blue-500 mb-1"
                    >
                        Username *
                    </label>
                    <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Choose a username"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                        required
                    />
                </div>

                {/* Full Name */}
                <div>
                    <label
                        htmlFor="fullName"
                        className="block text-blue-500 mb-1"
                    >
                        Full Name *
                    </label>
                    <input
                        id="fullName"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                        required
                    />
                </div>

                {/* Email */}
                <div>
                    <label htmlFor="email" className="block text-blue-500 mb-1">
                        Email *
                    </label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your email address"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                        required
                    />
                </div>

                {/* Birth Date */}
                <div>
                    <label
                        htmlFor="birthDate"
                        className="block text-blue-500 mb-1"
                    >
                        Date of Birth *
                    </label>
                    <input
                        id="birthDate"
                        type="date"
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                        required
                    />
                </div>

                {/* Password */}
                <div>
                    <label
                        htmlFor="password"
                        className="block text-blue-500 mb-1"
                    >
                        Password *
                    </label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Create a password"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                        required
                        minLength={8}
                    />
                </div>

                {/* Confirm Password */}
                <div>
                    <label
                        htmlFor="confirmPassword"
                        className="block text-blue-500 mb-1"
                    >
                        Confirm Password *
                    </label>
                    <input
                        id="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm your password"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                        required
                        minLength={8}
                    />
                </div>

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
                    onClick={() => navigate("/login")}
                    className="text-blue-500 hover:underline cursor-pointer"
                >
                    Login here
                </a>
            </p>
        </div>
    );
}
