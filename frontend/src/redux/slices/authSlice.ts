import { fetchAPI } from "@/helpers/fetchAPI";
// import { resetNotifications } from "@/redux/slices/notificationSlice";
import { RootState } from "@/redux/store";
import {
    createSlice,
    createAsyncThunk,
    Dispatch,
    PayloadAction,
} from "@reduxjs/toolkit";
interface UserAuth {
    _id: string;
    username: string;
    name: string;
    email: string;
    avatar?: string;
    dateOfBirth?: string;
    isAdmin: boolean;
    verified?: boolean;
    createdAt?: string;
    updatedAt?: string;
    __v?: number;
}

interface AuthState {
    isAuthenticated: boolean;
    user: UserAuth | null;
    status: "idle" | "loading"; // "idle": No requests are being processed, "loading": Processing a request
}

const initialState: AuthState = {
    isAuthenticated: false,
    user: null,
    status: "idle",
};

export const introspectUser = createAsyncThunk(
    "auth/introspectUser",
    async (
        payload: {
            dispatch: Dispatch;
        },
        { rejectWithValue }
    ) => {
        const response = await fetchAPI<{
            isAuthenticated: boolean;
            user: UserAuth;
        }>("/api/auth/introspect", "GET", payload.dispatch);
        console.log(response);

        if (response.status === "success") {
            const userAuth = response.result;
            if (userAuth?.isAuthenticated) {
                return userAuth.user;
            }
        }

        return rejectWithValue("Failed to introspect user");
    }
);

export const logOut = createAsyncThunk(
    "auth/logOut",
    async (
        payload: {
            dispatch: Dispatch;
        },
        { rejectWithValue }
    ) => {
        try {
            const response = await fetchAPI(
                "/api/auth/logout",
                "POST",
                payload.dispatch
            );
            // payload.dispatch(resetNotifications());

            if (response.status === "success") {
                return true;
            }
            return rejectWithValue("Failed to logout");
        } catch (error) {
            return rejectWithValue("Failed to logout");
        }
    }
);

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state) => {
            state.isAuthenticated = false;
            state.user = null;
        },
        updateUser: (state, action: PayloadAction<Partial<UserAuth>>) => {
            if (state.user) {
                state.user = {
                    ...state.user,
                    ...action.payload,
                };
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(logOut.fulfilled, (state) => {
                state.isAuthenticated = false;
                state.user = null;
            })
            .addCase(introspectUser.pending, (state) => {
                state.status = "loading";
            })
            .addCase(introspectUser.fulfilled, (state, action) => {
                state.status = "idle";
                state.isAuthenticated = true;
                state.user = action.payload;
            })
            .addCase(introspectUser.rejected, (state) => {
                state.status = "idle";
                state.isAuthenticated = false;
                state.user = null;
            });
    },
});

export const getUserId = (state: RootState) => state.auth.user?._id || null;

export const { logout, updateUser } = authSlice.actions;

export const selectAuthState = (state: RootState) => state.auth;

export default authSlice.reducer;
