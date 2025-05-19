import React from "react";
import { NotificationTypesObject } from "@/types/statisticsType";
interface NotificationInsightProps {
  totalNotifications: number;
  unreadNotifications: number;
  notificationTypes: NotificationTypesObject;
}

const NotificationInsight: React.FC<NotificationInsightProps> = ({
  totalNotifications,
  unreadNotifications,
  notificationTypes,
}) => {
  return (
    <div className="w-[90vw] max-w-[1440px] mx-auto py-5 flex flex-col gap-6">
      <div className="flex flex-col items-center">
        <h2 className="text-cyan-500 text-5xl font-bold">
          Notification Insights
        </h2>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left Column */}
        <div className="flex flex-col gap-7 flex-1">
          {/* Total Notifications */}
          <div className="bg-cyan-100/50 p-6 rounded-2xl">
            <div className="bg-white px-4 py-6 rounded-2xl flex justify-between items-center">
              <div>
                <div className="text-blue-950 text-4xl font-bold">
                  Total Notifications
                </div>
                <div className="text-zinc-500 text-xl">Overall</div>
              </div>
              <div className="text-cyan-500 text-6xl font-bold">
                {totalNotifications}
              </div>
            </div>
          </div>

          {/* Notification Engagement */}
          <div className="bg-white border border-cyan-500 shadow-md rounded-2xl p-6 flex flex-col gap-4">
            <h3 className="text-blue-950 text-3xl font-bold ">
              Notification Engagement
            </h3>
            <div className="text-cyan-500 text-6xl font-bold mx-auto">
              {unreadNotifications}
            </div>
            <p className="text-zinc-500 text-xl mx-auto">
              Notifications Unread
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex-1 flex flex-col gap-5">
          <h3 className="text-blue-950 text-3xl font-bold">
            Notification Types
          </h3>
          {Object.entries(notificationTypes).map(([type, count], idx) => {
            const percent = (count / totalNotifications) * 100;

            return (
              <div
                key={idx}
                className="bg-neutral-100/50 rounded-2xl p-4 flex flex-col gap-2"
              >
                <div className="flex justify-between items-center px-1">
                  <span className="text-black text-xl">{type}</span>
                  <span className="text-black text-2xl">{count}</span>
                </div>
                <div className="relative w-full h-3.5 bg-cyan-200 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full bg-cyan-500 rounded-full"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default NotificationInsight;
