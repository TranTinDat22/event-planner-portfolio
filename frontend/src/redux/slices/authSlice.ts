import { UserRole, UserStatus } from "@/enums/user.enums";
import { fetchAPI } from "@/helpers/fetchAPI";
// import { resetNotifications } from "@/redux/slices/notificationSlice";
import { RootState } from "@/redux/store";
import {
  getUserFromLocalStorage,
  saveUserToLocalStorage,
  removeUserFromLocalStorage,
} from "@/utils/localStorage";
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
  user: UserAuth | null;
  isLoading: boolean;
  error: string | null;
}

// Safe initialization from localStorage
const getInitialUser = (): UserAuth | null => getUserFromLocalStorage();

const initialState: AuthState = {
  user: getInitialUser(),
  isLoading: false,
  error: null,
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

// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     loginStart(state) {
//       state.isLoading = true;
//       state.error = null;
//     },
//     loginSuccess(state, action: PayloadAction<User>) {
//       state.isLoading = false;
//       state.user = action.payload;
//       state.error = null;
//       saveUserToLocalStorage(action.payload);
//     },
//     loginFailure(state, action: PayloadAction<string>) {
//       state.isLoading = false;
//       state.error = action.payload;
//     },
//     logout(state) {
//       state.user = null;
//       removeUserFromLocalStorage();
//       // Note: Cookie clearing should be handled by your backend
//       // via an API call to a /logout endpoint
//     },
//   },
// });

// export const { loginStart, loginSuccess, loginFailure, logout } =
//   authSlice.actions;
// export default authSlice.reducer;



export const logOut = createAsyncThunk(
  "auth/logOut",
  async (
    payload: {
      dispatch: Dispatch;
    },
    { rejectWithValue }
  ) => {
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
  }
);

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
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

export const { updateUser } = authSlice.actions;

export const selectAuthState = (state: RootState) => state.auth;

export default authSlice.reducer;
