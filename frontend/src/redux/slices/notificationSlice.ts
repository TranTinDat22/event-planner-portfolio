import { createSlice } from '@reduxjs/toolkit';

const notificationSlice = createSlice({
  name: 'notifications',
  initialState: {
    notifications: [],
    schedule: 'daily',
  },
  reducers: {
    setNotificationSchedule: (state, action) => {
      state.schedule = action.payload;
    },
    // sendSystemNotification: (state, action) => {
    //   state.notifications.push(action.payload);
    // }
  },
});

export const { setNotificationSchedule } = notificationSlice.actions;
// export const { setNotificationSchedule, sendSystemNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
