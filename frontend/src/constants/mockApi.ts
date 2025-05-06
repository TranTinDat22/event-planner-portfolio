import axios from "axios";
import { navigate } from "../helpers/navigate";

const options = {
    baseURL: "http://localhost:5000/api", // API access point
    withCredentials: true,
};

const TokenRefreshClient = axios.create(options);
TokenRefreshClient.interceptors.response.use((response) => response);

const API = axios.create(options);

API.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        const { response } = error;
        const { status, data } = response || {};

        // Handle token expiration
        if (status === 401 && data?.errorCode === "InvalidAccessToken") {
            try {
                // Attempt to refresh token
                await TokenRefreshClient.post("/auth/refresh");

                // Retry the original request with new token
                return API(originalRequest);
            } catch (refreshError) {
                // Clear tokens and redirect to login with current path
                localStorage.removeItem("accessToken");
                navigate("/login", {
                    replace: true, // Prevent going back to expired session
                });
                return Promise.reject({
                    message: "Session expired. Please login again.",
                    code: "SESSION_EXPIRED",
                });
            }
        }

        // Handle other errors
        return Promise.reject(
            data || {
                message: "An unexpected error occurred",
                code: "UNKNOWN_ERROR",
            }
        );
    }
);

export default API;
