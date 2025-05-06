import axios from "axios";
import { navigate } from "../helpers/navigate"; // adjust path as needed

const baseURL = "http://localhost:5000/api";

// Factory to create API clients with credentials
const createApiClient = (path: string) =>
    axios.create({
        baseURL: `${baseURL}${path}`,
        withCredentials: true,
    });

// API instances
export const authApi = createApiClient("/auth");
export const userApi = createApiClient("/users");
export const discussionApi = createApiClient("/discussions");
export const messageApi = createApiClient("/messages");
export const eventsApi = createApiClient("/events");

// Client used for refreshing tokens
const refreshClient = axios.create({
    baseURL,
    withCredentials: true,
});
refreshClient.interceptors.response.use((response) => response.data); // Prevents infinite loop and return response only from the refreshClient instance

// Interceptor logic
const attachResponseInterceptor = (
    apiInstance: ReturnType<typeof createApiClient>
) => {
    apiInstance.interceptors.response.use(
        (response) => response,
        async (error) => {
            const originalRequest = error.config;
            const { response } = error;

            // Check for token expiration (401 + InvalidAccessToken)
            if (
                response?.status === 401 &&
                response.data?.errorCode === "InvalidAccessToken"
            ) {
                try {
                    // Attempt token refresh
                    await refreshClient.get("/auth/refresh");

                    const newAccessToken = localStorage.getItem("accessToken");
                    if (newAccessToken) {
                        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                    }

                    // Retry the original request
                    return refreshClient(originalRequest);
                } catch (refreshError) {
                    // Clean up and redirect if refresh fails
                    localStorage.removeItem("accessToken");
                    navigate("/login", { replace: true });

                    return Promise.reject({
                        message: "Session expired. Please login again.",
                        code: "SESSION_EXPIRED",
                    });
                }
            }

            // Other errors pass through
            return Promise.reject(response?.data || error);
        }
    );
};

// Attach interceptors to all clients
[authApi, userApi, discussionApi, messageApi, eventsApi].forEach(
    attachResponseInterceptor
);
