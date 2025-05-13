import authSlice from "@/redux/slices/authSlice";
// import profileSlice from "@/redux/slices/profileSlice";
// import eventSlice from "@/redux/slices/profileSlice";
// import notificationSlice from "@/redux/slices/notificationSlice";
// import discussionBoardSlice from "@/redux/slices/discussionBoardSlice";
import statisticsSlice from "@/redux/slices/statisticsSlice";
import toastSlice from "@/redux/slices/toastSlice";
import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
    reducer: {
        auth: authSlice,
        // profile: profileSlice,
        // event: eventSlice,
        // notification: notificationSlice,
        // discussionBoard: discussionBoardSlice,
        statistics: statisticsSlice,
        toast: toastSlice,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
