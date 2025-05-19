import React from "react";
import SummaryCard from "@/components/statistics/SystemSummaryCard";

// Props interface for the SystemSummary component
interface SystemSummaryProps {
  totalEvents: number;
  totalInvitations: number;
  totalNotifications: number;
  totalUsers: number;
}

// SystemSummary displays a summary of system statistics using SummaryCard components
const SystemSummary: React.FC<SystemSummaryProps> = ({
  totalEvents,
  totalInvitations,
  totalNotifications,
  totalUsers,
}) => {
  return (
    // Container for the summary section, centered and responsive
    <div className="w-[90vw] max-w-screen-xl mx-auto py-6">
      <div className="bg-neutral-50 rounded-2xl shadow-md p-6 space-y-12">
        {/* Section title */}
        <h2 className="text-5xl font-bold text-center text-blue-950">System Summary</h2>
        {/* Grid layout for summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Events Card */}
          <div className="bg-[#D0EBFF] rounded-2xl p-6 flex justify-center items-center">
            <SummaryCard data={totalEvents} label="Total Events" />
          </div>
          {/* Total Invitations Card */}
          <div className="bg-[#B2F0E7] rounded-2xl p-6 flex justify-center items-center">
            <SummaryCard data={totalInvitations} label="Total Invitations" />
          </div>
          {/* Total Notifications Card */}
          <div className="bg-[#FFE7D9] rounded-2xl p-6 flex justify-center items-center">
            <SummaryCard data={totalNotifications} label="Total Notifications" />
          </div>
          {/* Total Users Card */}
          <div className="bg-[#FFF5D1] rounded-2xl p-6 flex justify-center items-center">
            <SummaryCard data={totalUsers} label="Total Users" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSummary;
