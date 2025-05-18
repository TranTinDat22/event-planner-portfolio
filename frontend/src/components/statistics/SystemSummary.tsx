import React from "react";
import SummaryCard from "@/components/statistics/SystemSummaryCard";

interface SystemSummaryProps {
  totalEvents: number;
  totalInvitations: number;
  totalNotifications: number;
  totalUsers: number;
}

const SystemSummary: React.FC<SystemSummaryProps> = ({
  totalEvents,
  totalInvitations,
  totalNotifications,
  totalUsers,
}) => {
  return (
    <div className="w-[90vw] max-w-screen-xl mx-auto py-6">
      <div className="bg-neutral-50 rounded-2xl shadow-md p-6 space-y-12">
        <h2 className="text-5xl font-bold text-center text-blue-950">System Summary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#D0EBFF] rounded-2xl p-6 flex justify-center items-center">
            <SummaryCard data={totalEvents} label="Total Events" />
          </div>
          <div className="bg-[#B2F0E7] rounded-2xl p-6 flex justify-center items-center">
            <SummaryCard data={totalInvitations} label="Total Invitations" />
          </div>
          <div className="bg-[#FFE7D9] rounded-2xl p-6 flex justify-center items-center">
            <SummaryCard data={totalNotifications} label="Total Notifications" />
          </div>
          <div className="bg-[#FFF5D1] rounded-2xl p-6 flex justify-center items-center">
            <SummaryCard data={totalUsers} label="Total Users" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSummary;
