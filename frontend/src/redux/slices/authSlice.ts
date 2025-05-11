// import { UserAuth } from "@/types/userAuth.type";
// // src/redux/slices/authSlice.ts
// // import { RootState } from "@/redux/store";
// import {
//     createSlice,
//     createAsyncThunk,
//     Dispatch,
//     PayloadAction,
// } from "@reduxjs/toolkit";
// import { authApi } from "@/constants/api";

// interface AuthState {
//     isAuthenticated: boolean;
//     user: UserAuth | null;
//     status: "idle" | "loading";
// }

// const initialState: AuthState = {
//     isAuthenticated: false,
//     user: null,
//     status: "idle",
// };

// export const introspectUser = createAsyncThunk(
//     "auth/introspectUser",
//     async (_, { rejectWithValue }) => {
//         try {
//             const res = await authApi.get("/introspect");
//             const { isAuthenticated, user } = res.data.result;

//             if (isAuthenticated && user) {
//                 return user;
//             }

//             return rejectWithValue("User is not authenticated");
//         } catch (err: any) {
//             return rejectWithValue(
//                 err?.response?.data?.message || "Auth error"
//             );
//         }
//     }
// );

// export const logOut = createAsyncThunk(
//     "auth/logOut",
//     async (_, { rejectWithValue }) => {
//         try {
//             const res = await authApi.post("/logout");
//             if (res.data.status === "success") {
//                 return true;
//             }
//             return rejectWithValue("Logout failed");
//         } catch (err) {
//             return rejectWithValue("Logout failed");
//         }
//     }
// );

// export const authSlice = createSlice({
//     name: "auth",
//     initialState,
//     reducers: {
//         logout: (state) => {
//             state.isAuthenticated = false;
//             state.user = null;
//         },
//         updateUser: (state, action: PayloadAction<Partial<UserAuth>>) => {
//             if (state.user) {
//                 state.user = {
//                     ...state.user,
//                     ...action.payload,
//                 };
//             }
//         },
//     },
//     extraReducers: (builder) => {
//         builder
//             .addCase(logOut.fulfilled, (state) => {
//                 state.isAuthenticated = false;
//                 state.user = null;
//             })
//             .addCase(introspectUser.pending, (state) => {
//                 state.status = "loading";
//             })
//             .addCase(introspectUser.fulfilled, (state, action) => {
//                 state.status = "idle";
//                 state.isAuthenticated = true;
//                 state.user = action.payload;
//             })
//             .addCase(introspectUser.rejected, (state) => {
//                 state.status = "idle";
//                 state.isAuthenticated = false;
//                 state.user = null;
//             });
//     },
// });

// export const { logout, updateUser } = authSlice.actions;

// export const getUserId = (state: any) => state.auth.user?._id || null;

// export default authSlice.reducer;

// import { fetchAPI } from "@/helpers/fetchAPI";
// // import { resetNotifications } from "@/redux/slices/notificationSlice";
// import { RootState } from "@/redux/store";
// import {
//     createSlice,
//     createAsyncThunk,
//     Dispatch,
//     PayloadAction,
// } from "@reduxjs/toolkit";

// interface AuthState {
//     isAuthenticated: boolean;
//     user: UserAuth | null;
//     status: "idle" | "loading"; // "idle": No requests are being processed, "loading": Processing a request
// }

// const initialState: AuthState = {
//     isAuthenticated: false,
//     user: null,
//     status: "idle",
// };

// export const introspectUser = createAsyncThunk(
//     "auth/introspectUser",
//     async (
//         payload: {
//             dispatch: Dispatch;
//         },
//         { rejectWithValue }
//     ) => {
//         const response = await fetchAPI<{
//             isAuthenticated: boolean;
//             user: UserAuth | null;
//         }>("/api/auth/introspect", "GET", payload.dispatch);

//         console.log(response);

//         if (
//             response.status === "success" &&
//             response.result.isAuthenticated === true &&
//             response.result.user
//         ) {
//             return response.result.user;
//         }

//         return rejectWithValue("User is not authenticated");
//     }
// );

// export const logOut = createAsyncThunk(
//     "auth/logOut",
//     async (
//         payload: {
//             dispatch: Dispatch;
//         },
//         { rejectWithValue }
//     ) => {
//         try {
//             const response = await fetchAPI(
//                 "/api/auth/logout",
//                 "POST",
//                 payload.dispatch
//             );
//             // payload.dispatch(resetNotifications());

//             if (response.status === "success") {
//                 return true;
//             }
//             return rejectWithValue("Failed to logout");
//         } catch (error) {
//             return rejectWithValue("Failed to logout");
//         }
//     }
// );

// export const authSlice = createSlice({
//     name: "auth",
//     initialState,
//     reducers: {
//         logout: (state) => {
//             state.isAuthenticated = false;
//             state.user = null;
//         },
//         updateUser: (state, action: PayloadAction<Partial<UserAuth>>) => {
//             if (state.user) {
//                 state.user = {
//                     ...state.user,
//                     ...action.payload,
//                 };
//             }
//         },
//     },
//     extraReducers: (builder) => {
//         builder
//             .addCase(logOut.fulfilled, (state) => {
//                 state.isAuthenticated = false;
//                 state.user = null;
//             })
//             .addCase(introspectUser.pending, (state) => {
//                 state.status = "loading"; // Đang tải thông tin người dùng
//             })
//             .addCase(introspectUser.fulfilled, (state, action) => {
//                 state.status = "idle"; // Kết thúc tải thông tin
//                 state.isAuthenticated = true;
//                 state.user = action.payload; // Cập nhật thông tin người dùng
//             })
//             .addCase(introspectUser.rejected, (state) => {
//                 state.status = "idle"; // Kết thúc tải thông tin
//                 state.isAuthenticated = false;
//                 state.user = null; // Thông tin người dùng là null khi không xác thực
//             });
//     },
// });

// export const getUserId = (state: RootState) => state.auth.user?._id || null;

// export const { logout, updateUser } = authSlice.actions;

// // export const selectAuthState = (state: RootState) => state.auth;

// export default authSlice.reducer;
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserRole } from "@/enums/user.enums";
import { RootState } from "@/redux/store";

interface User {
    _id: string;
    username: string;
    name: string;
    email: string;
    avatar?: string;
    dateOfBirth?: string;
    role: UserRole;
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

export const getUserId = (state: RootState) => state.auth.user?._id || null;

// export const selectAuthState = (state: RootState) => state.auth;

export default authSlice.reducer;
