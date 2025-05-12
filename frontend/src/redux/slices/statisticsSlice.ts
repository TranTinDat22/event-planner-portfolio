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
        repliesPerBoard: [],
        topBoards: [],
        topContributors: [],
        totalNotifications: 0,
        notificationTypes: [],
        notificationEngagement: {
            opened: 0,
            ignored: 0,
        },
        totalUsers: 0,
        activeUsers7Days: 0,
        activeUsers30Days: 0,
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
        const response = await statApi.get("/");

        const raw = response.data;

        console.log("raw", raw);

        // Chuyển đổi dữ liệu về đúng dạng StatisticsType
        const mapped: StatisticsType = {
            totalEvents: raw.events.total,
            upcomingEvents: raw.events.upcoming,
            pastEvents: raw.events.past,

            topEventOrganizers: [],
            mostAttendedEvents: [],

            totalInvitations: raw.invitations.total,
            acceptedInvitations: raw.invitations.accepted,
            declinedInvitations: raw.invitations.declined,
            pendingInvitations: raw.invitations.pending,
            averageResponseTime: 0,

            totalThreads: raw.discussions.totalThreads,
            repliesPerBoard: [],
            topBoards: [],
            topContributors: [],

            totalNotifications: 0,
            notificationTypes: [],
            notificationEngagement: {
                opened: 0,
                ignored: 0,
            },

            totalUsers: raw.users.total,
            activeUsers7Days: raw.users.active,
            activeUsers30Days: 0,
            newUsersThisMonth: 0,
            roleDistribution: [],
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
