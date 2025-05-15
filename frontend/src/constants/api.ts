import axios from "axios";
import { navigate } from "@/helpers/navigate"; // adjust path as needed
import { store } from "@/redux/store";
import { setToast } from "@/redux/slices/toastSlice";
import { RoutePath } from "./route.constants";

const baseURL = "http://localhost:4000/api";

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
export const requestsApi = createApiClient("/requests"); 
export const invitationsApi = createApiClient("/invitation"); 
export const groupApi = createApiClient("/groups")
export const settingApi = createApiClient("/setting")
export const settingsApi = createApiClient('/setting');
export const statApi = createApiClient('/admin/statistics');
export const notificationApi = createApiClient('/notification')

// Client used for refreshing tokens
const refreshClient = axios.create({
  baseURL,
  withCredentials: true,
});

// Function to handle error messages
const errorMessages: { [key: number]: string } = {
    7007: "ABC => Dung cho custom error message",
};

const notDisplayErrorToast = [6005, 8009]; // List of error codes that should not display a toast

// Interceptor logic
const attachResponseInterceptor = (
  apiInstance: ReturnType<typeof createApiClient>
) => {
    apiInstance.interceptors.response.use(
        (response) => response,
        async (error) => {
            const originalRequest = error.config;
            const { response } = error;

            const dispatch = store.dispatch;

            // Check for token expiration (401 + InvalidAccessToken)
            if (
                response?.status === 401 &&
                response.data?.errorCode === "InvalidAccessToken"
            ) {
                try {
                    // Attempt token refresh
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

// Attach interceptors to all clients
[authApi, userApi, discussionApi, messageApi, eventsApi].forEach(
  attachResponseInterceptor
);
