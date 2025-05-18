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
import { RoutePath } from "@/constants/route.constants";
import LoginMainForm from "@/components/auth/login/LoginMainForm";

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

            // Check the user's role and redirect accordingly
            navigate(RoutePath.DASHBOARD);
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
            <LoginMainForm
                isLoading={isLoading}
                setEmail={setEmail}
                setPassword={setPassword}
                handleSubmit={handleSubmit}
            />

            {/* Register line */}
            <p className="text-center text-sm text-gray-600 mt-6">
                Don’t have an account?{" "}
                <a
                    onClick={() => navigate(RoutePath.REGISTER)}
                    className="text-blue-500 hover:underline cursor-pointer"
                >
                    Register here
                </a>
            </p>
        </div>
    );
}
