import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStatistics } from "@/redux/slices/statisticsSlice";
import { RootState, AppDispatch } from "@/redux/store";
import SystemSummary from "@/components/statistics/SystemSummary";

const StatisticManagementPage = () => {
    const dispatch = useDispatch<AppDispatch>();

    const { data, loading, error } = useSelector(
        (state: RootState) => state.statistics
    );

    useEffect(() => {
        dispatch(fetchStatistics());
    }, [dispatch]);

    if (loading) return <p>Loading statistics...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <>
            <SystemSummary
                totalEvents={data.totalEvents}
                totalInvitations={data.totalInvitations}
                totalNotifications={data.totalNotifications}
                totalUsers={data.totalUsers}
            />
        </>
    );
};

export default StatisticManagementPage;
