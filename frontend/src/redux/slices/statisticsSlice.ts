import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { StatisticsType } from "@/types/statisticsType";
import { statApi } from "@/constants/api";

const initialState: {
  data: StatisticsType;
  loading: boolean;
  error: string | null;
} = {
  data: {
    totalEvents: 0,
    upcomingEvents: 0,
    pastEvents: 0,
    topEventOrganizers: [],
    mostAttendedEvents: [],
    totalInvitations: 0,
    acceptedInvitations: 0,
    declinedInvitations: 0,
    pendingInvitations: 0,
    averageResponseTime: 0,
    totalThreads: 0,
    topBoards: [],
    topContributors: [],
    totalNotifications: 0,
    unreadNotifications: 0,
    notificationTypes: {
      reminder: 0,
      update: 0,
      cancel: 0,
      general: 0,
    },

    totalUsers: 0,
    newUsersThisMonth: 0,
    roleDistribution: [],
  },
  loading: false,
  error: null,
};

// Thunk to fetch statistics data
export const fetchStatistics = createAsyncThunk(
  "statistics/fetchStatistics",
  async () => {
    const response = await statApi.get("/all");

    const raw = response.data;

    console.log("raw", raw);

    const mapped: StatisticsType = {
      totalEvents: raw.events.total,
      upcomingEvents: raw.events.upcoming,
      pastEvents: raw.events.past,

      topEventOrganizers:
        raw.events.topEventOrganizers.map((org: any) => ({
          count: org.count,
          organizerId: org.name,
        })) ?? [],

      mostAttendedEvents: raw.events.mostAttendedEvents ?? [],

      totalInvitations: raw.invitations.total,
      acceptedInvitations: raw.invitations.accepted,
      declinedInvitations: raw.invitations.declined,
      pendingInvitations: raw.invitations.pending,
      averageResponseTime: raw.invitations.averageResponseTime ?? 0,

      totalThreads: raw.discussions.totalThreads,
      topBoards: raw.discussions.topBoards ?? [],
      topContributors: raw.discussions.topContributors ?? [],

      totalNotifications: raw.notifications.total ?? 0,
      notificationTypes: raw.notifications.type ?? {
        reminder: 0,
        update: 0,
        cancel: 0,
        general: 0,
      },

      unreadNotifications: raw.notifications.unread ?? 0,

      totalUsers: raw.users.total,
      newUsersThisMonth: raw.users.newUsersThisMonth ?? 0,
      roleDistribution: raw.users.roleDistribution ?? [],
    };

    return mapped;
  }
);

// Slice to manage statistics state
const statisticsSlice = createSlice({
  name: "statistics",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStatistics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStatistics.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchStatistics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Unknown error";
      });
  },
});

export default statisticsSlice.reducer;
