import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
    _id: string;
    username: string;
    name: string;
    email: string;
    avatar?: string;
    dateOfBirth?: string;
    verified?: boolean;
    createdAt?: string;
    updatedAt?: string;
    __v?: number;
}

interface AuthState {
    user: User | null;
    isLoading: boolean;
    error: string | null;
}

// Safe initialization from localStorage
const getInitialUser = (): User | null => {
    try {
        const userData = localStorage.getItem("user");
        if (!userData) return null;

        const parsed = JSON.parse(userData);
        // Validate basic user structure
        return parsed &&
            typeof parsed === "object" &&
            "_id" in parsed &&
            "email" in parsed
            ? parsed
            : null;
    } catch (error) {
        console.error("Failed to parse user data from localStorage:", error);
        localStorage.removeItem("user"); // Clean up invalid data
        return null;
    }
};

const initialState: AuthState = {
    user: getInitialUser(),
    isLoading: false,
    error: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loginStart(state) {
            state.isLoading = true;
            state.error = null;
        },
        loginSuccess(state, action: PayloadAction<User>) {
            state.isLoading = false;
            state.user = action.payload;
            state.error = null;
        },
        loginFailure(state, action: PayloadAction<string>) {
            state.isLoading = false;
            state.error = action.payload;
        },
        logout(state) {
            state.user = null;
            localStorage.removeItem("user");

            // Note: Cookie clearing should be handled by your backend
            // via an API call to a /logout endpoint
        },
    },
});

export const { loginStart, loginSuccess, loginFailure, logout } =
    authSlice.actions;
export default authSlice.reducer;
