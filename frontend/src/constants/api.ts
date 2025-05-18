import axios from "axios";
import { navigate } from "@/helpers/navigate"; // Adjust path as needed
import { store } from "@/redux/store";
import { setToast } from "@/redux/slices/toastSlice";
import { RoutePath } from "@/constants/route.constants";

// Base API URL
const BASE_URL = "http://localhost:4000/api";

// Factory function to create API clients with credentials
const createApiClient = (path: string) =>
    axios.create({
        baseURL: `${BASE_URL}${path}`,
        withCredentials: true,
        timeout: 10000, // 10 seconds timeout
    });

// API client instances
export const authApi = createApiClient("/auth");
export const userApi = createApiClient("/users");
export const discussionApi = createApiClient("/discussions");
export const messageApi = createApiClient("/messages");
export const eventsApi = createApiClient("/events");
export const requestsApi = createApiClient("/requests");
export const invitationsApi = createApiClient("/invitation");
export const groupApi = createApiClient("/groups");
export const sessionApi = createApiClient("/sessions");
export const settingsApi = createApiClient("/setting");
export const statApi = createApiClient("/stats");
export const notificationApi = createApiClient("/notification");

// Separate client for token refresh
const refreshClient = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
});

// Custom error messages by error code
const errorMessages: { [key: number]: string } = {
    7007: "Custom error message",
};

// Error codes that should not trigger a toast notification
const notDisplayErrorToast: number[] = [6005, 8009];

/**
 * Attaches a response interceptor to handle errors and token refresh logic.
 * @param apiInstance Axios instance to attach the interceptor to.
 */
const attachResponseInterceptor = (
    apiInstance: ReturnType<typeof createApiClient>
): void => {
    apiInstance.interceptors.response.use(
        (response) => response,
        async (error) => {
            const originalRequest = error.config;
            const { response } = error;
            const dispatch = store.dispatch;

            // Handle token expiration and attempt refresh
            if (
                response?.status === 401 &&
                response.data?.errorCode === "InvalidAccessToken"
            ) {
                try {
                    await refreshClient.post("/auth/refresh");
                    const newAccessToken = localStorage.getItem("accessToken");
                    if (newAccessToken) {
                        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                    }
                    // Retry the original request
                    return apiInstance(originalRequest);
                } catch (refreshError) {
                    // Clean up and redirect if refresh fails
                    localStorage.removeItem("accessToken");
                    navigate(RoutePath.LOGIN, { replace: true });
                    dispatch(
                        setToast({
                            type: "error",
                            message: "Session expired. Please login again.",
                        })
                    );
                    return Promise.reject({
                        message: "Session expired. Please login again.",
                        code: "SESSION_EXPIRED",
                    });
                }
            }

            // Handle other errors and display toast if appropriate
            const errorCode = response?.data?.errorCode;
            const message = response?.data?.message;

            if (errorCode && !notDisplayErrorToast.includes(errorCode)) {
                const msg =
                    errorMessages[errorCode] || message || "An error occurred.";
                dispatch(
                    setToast({
                        type: "error",
                        message: msg,
                    })
                );
            }

            return Promise.reject(error);
        }
    );
};

// Attach interceptors to selected API clients
[authApi, userApi, discussionApi, messageApi, eventsApi].forEach(
    attachResponseInterceptor
);
