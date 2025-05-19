import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStatistics } from "@/redux/slices/statisticsSlice";
import { RootState, AppDispatch } from "@/redux/store";
import SystemSummary from "@/components/statistics/SystemSummary";
import EventInsight from "@/components/statistics/EventInsight";
import TopAttendedEvent from "@/components/statistics/TopAttendedEvent";
import RoleDistribution from "@/components/statistics/RoleDistribution";
import InvitationInsights from "@/components/statistics/InvitationInsights";
import NotificationInsight from "@/components/statistics/NotificationInsight";

// StatisticManagementPage displays various statistics for the admin dashboard
const StatisticManagementPage = () => {
  const dispatch = useDispatch<AppDispatch>();

  // Select statistics state from Redux store
  const { data, loading, error } = useSelector(
    (state: RootState) => state.statistics
  );

  // Fetch statistics data on component mount
  useEffect(() => {
    dispatch(fetchStatistics());
  }, [dispatch]);

  // Show loading or error states
  if (loading) return <p>Loading statistics...</p>;
  if (error) return <p>Error: {error}</p>;

  // Debug logs for notification statistics
  console.log(data.totalNotifications);
  console.log(data.unreadNotifications);
  console.log(data.notificationTypes);

  return (
    <>
      <section className="homepage-container">
        <div className="flex flex-col justify-center items-center space-y-5 py-5 lg:space-y-10 lg:py-10">
          {/* System summary statistics */}
          <SystemSummary
            totalEvents={data.totalEvents}
            totalInvitations={data.totalInvitations}
            totalNotifications={data.totalNotifications}
            totalUsers={data.totalUsers}
          />

          {/* User role distribution */}
          <RoleDistribution roleDistribution={data.roleDistribution} />

          {/* Event insights */}
          <EventInsight
            upcomingEvents={data.upcomingEvents}
            pastEvents={data.pastEvents}
            topOrganizers={data.topEventOrganizers}
          />

          {/* Most attended events */}
          <TopAttendedEvent mostAttendedEvents={data.mostAttendedEvents} />

          {/* Invitation insights */}
          <InvitationInsights
            totalInvitations={data.totalInvitations}
            accepted={data.acceptedInvitations}
            declined={data.declinedInvitations}
            pending={data.pendingInvitations}
            averageTime={data.averageResponseTime}
          />

          {/* Notification insights */}
          <NotificationInsight
            totalNotifications={data.totalNotifications}
            unreadNotifications={data.unreadNotifications}
            notificationTypes={data.notificationTypes}
          />
        </div>
      </section>
    </>
  );
};

export default StatisticManagementPage;
