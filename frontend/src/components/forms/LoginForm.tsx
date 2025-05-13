import { useState } from "react";
import { useAppDispatch } from "@/hooks/useAuth";
import {
    loginStart,
    loginSuccess,
    loginFailure,
} from "@/redux/slices/authSlice";
import { authApi } from "@/constants/api";
import { navigate } from "@/helpers/navigate";
import handleAxiosError from "@/errors/axiosErrors";
import { AdminNavigation, AdminNavigationPage } from "@/enums/admin.enums";
import { UserNavigation, UserNavigationPage } from "@/enums/user.enums";

export default function FormLogin() {
    // State management for form fields and UI
    const [email, setEmail] = useState(""); // Stores email input value
    const [password, setPassword] = useState(""); // Stores password input value
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false); // Tracks loading state
    const dispatch = useAppDispatch(); // Hook to access Redux dispatch function

    // Form submission handler
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); // Prevent default form submission behavior
        localStorage.clear();

        // Validate inputs before submission
        if (!email || !password) {
            setError("Missing email or password!");
            return;
        }

        dispatch(loginStart());
        setIsLoading(true); // Start loading indicator

        try {
            // API request to login endpoint
            const response = await authApi.post(
                "/login",
                { email, password },
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                    withCredentials: true, // Include credentials for cookies
                }
            );

            console.log(response.data);
            const user = response.data;

            localStorage.setItem("user", JSON.stringify(user));

            console.log("Data being dispatched: ", user);

            dispatch(loginSuccess(user)); // Pass user data into redux auth slice for processing and usage throughout the app

            // Check the user"s role and redirect accordingly
            // if (user.role === "admin") {
            //     navigate(AdminNavigationPage.HOME.path); // Redirect to admin homepage
            // } else {
            //     navigate(UserNavigationPage.HOME.path); // Redirect to default homepage for non-admin users
            // }
            if (user.role === "admin") {
                navigate(AdminNavigation.HOME.path); // Redirect to admin homepage
            } else {
                navigate(UserNavigation.HOME.path); // Redirect to default homepage for non-admin users
            }
        } catch (err: any) {
            const { message } = handleAxiosError(err);
            setError(message);
            dispatch(loginFailure(message));
        } finally {
            setIsLoading(false); // Stop loading indicator regardless of outcome
        }
    };

    return (
        <div className="bg-white bg-opacity-80 backdrop-blur-md rounded-2xl shadow-lg p-8 max-w-md w-full">
            {/* Logo */}
            <h1 className="text-4xl text-center text-blue-400 font-bold mb-6">
                PlanBro?
            </h1>
            {error && (
                <div className="mb-4 p-3 text-red-500 text-center bg-red-50 rounded-lg">
                    {error}
                </div>
            )}

            {/* Form */}
            <form
                onSubmit={handleSubmit} // Handle form submission
                className="space-y-6"
            >
                <div>
                    <label htmlFor="email" className="block text-blue-500 mb-1">
                        Email
                    </label>
                    <input
                        id="email"
                        type="text"
                        placeholder="Enter your email"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                        onChange={(e) => setEmail(e.target.value)} // Update email state on input change
                        required
                    />
                </div>

                <div>
                    <label
                        htmlFor="password"
                        className="block text-blue-500 mb-1"
                    >
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Enter password"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                        onChange={(e) => setPassword(e.target.value)} // Update password state on input change
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={isLoading} // Disable button if loading
                    className={`w-full bg-blue-400 hover:bg-blue-500 text-white font-medium py-2 rounded-lg transition
            ${
                isLoading ? "opacity-50 cursor-not-allowed" : "" // Disable button if loading
            }`}
                >
                    {isLoading ? "Signing in..." : "Sign in"}
                </button>
            </form>

            {/* Links */}
            <div className="flex justify-between text-sm text-blue-500 mt-4">
                <a href="#" className="hover:underline">
                    Forgot password?
                </a>
            </div>

            {/* Register line */}
            <p className="text-center text-sm text-gray-600 mt-6">
                Don’t have an account?{" "}
                <a
                    onClick={() => navigate("/register")}
                    className="text-blue-500 hover:underline cursor-pointer"
                >
                    Register here
                </a>
            </p>
        </div>
    );
}
