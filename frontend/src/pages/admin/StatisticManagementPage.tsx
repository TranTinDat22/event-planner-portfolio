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

  console.log(data.totalNotifications);
  console.log(data.unreadNotifications);
  console.log(data.notificationTypes);

  
  return (
    <>
      <section className="homepage-container">
        <div className="flex flex-col justify-center items-center space-y-5 py-5 lg:space-y-10 lg:py-10">
          <SystemSummary
            totalEvents={data.totalEvents}
            totalInvitations={data.totalInvitations}
            totalNotifications={data.totalNotifications}
            totalUsers={data.totalUsers}
          />

          <RoleDistribution roleDistribution={data.roleDistribution} />

          <EventInsight
            upcomingEvents={data.upcomingEvents}
            pastEvents={data.pastEvents}
            topOrganizers={data.topEventOrganizers}
          />

          <TopAttendedEvent mostAttendedEvents={data.mostAttendedEvents} />

          <InvitationInsights
            totalInvitations={data.totalInvitations}
            accepted={data.acceptedInvitations}
            declined={data.declinedInvitations}
            pending={data.pendingInvitations}
            averageTime={data.averageResponseTime}
          />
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
