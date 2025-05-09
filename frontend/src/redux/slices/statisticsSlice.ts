import { createSlice } from '@reduxjs/toolkit';

const statisticsSlice = createSlice({
  name: 'statistics',
  initialState: {
    totalUsers: 0,
    totalEvents: 0,
    totalRSVPs: 0,
  },
  reducers: {
    updateStatistics: (state, action) => {
      state.totalUsers = action.payload.totalUsers;
      state.totalEvents = action.payload.totalEvents;
      state.totalRSVPs = action.payload.totalRSVPs;
    },
  },
});

export const { updateStatistics } = statisticsSlice.actions;
export default statisticsSlice.reducer;
