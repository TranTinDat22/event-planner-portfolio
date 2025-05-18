import { useEffect, useState } from "react";
import { settingsApi } from "@/constants/api";
import handleAxiosError from "@/errors/axiosErrors";

interface InvitationInsightsProps {
  totalInvitations: number;
  accepted: number;
  declined: number;
  pending: number;
  averageTime: number;
}

const InvitationInsights : React.FC<InvitationInsightsProps> = ({ totalInvitations, accepted, declined, pending, averageTime }) => {
  // Max height for bars
  const maxHeight = 240;

  // const accepted = 800;
  // const declined = 300;
  // const pending = 700;
  // const averageTime = 200;
  // // Calculate bar heights proportionally (optional: normalize to totalInvitations)
  const acceptedHeight = (accepted / totalInvitations) * maxHeight;
  const declinedHeight = (declined / totalInvitations) * maxHeight;
  const pendingHeight = (pending / totalInvitations) * maxHeight;

  return (
    <>
      <div className="text-center justify-center text-cyan-500 text-5xl font-bold font-['SF_Pro'] leading-none">
        Invitation Insights
      </div>
      <div className="w-[90vw] max-w-[1374px] bg-white rounded-2xl shadow-md border border-black/20 p-6 space-y-6">
        {/* Header row */}
        <div className="flex justify-between text-2xl font-bold text-black">
          <div>
            Total Invitations:{" "}
            <span className="text-cyan-500">
              {totalInvitations.toLocaleString()}
            </span>
          </div>
          <div>
            Average Respond Time:{" "}
            <span className="text-zinc-500 font-normal">{averageTime}</span>
          </div>
        </div>

        {/* Chart bars */}
        <div className="flex justify-center gap-6">
          {/* Accepted */}
          <div className="w-1/3 h-60 relative">
            <div className="absolute inset-0 bg-green-100/50 rounded-2xl" />
            <div
              className="absolute bottom-0 w-full bg-green-500 rounded-2xl"
              style={{ height: `${acceptedHeight}px` }}
            />
            <div className="absolute top-4 w-full text-center text-3xl font-bold text-black">
              {accepted}
            </div>
            <div className="absolute bottom-4 w-full text-center text-3xl font-bold text-blue-950">
              Accepted
            </div>
          </div>

          {/* Declined */}
          <div className="w-1/3 h-60 relative">
            <div className="absolute inset-0 bg-rose-50/50 rounded-2xl" />
            <div
              className="absolute bottom-0 w-full bg-red-500 rounded-2xl"
              style={{ height: `${declinedHeight}px` }}
            />
            <div className="absolute top-4 w-full text-center text-3xl font-bold text-black">
              {declined}
            </div>
            <div className="absolute bottom-4 w-full text-center text-3xl font-bold text-blue-950">
              Declined
            </div>
          </div>

          {/* Pending */}
          <div className="w-1/3 h-60 relative">
            <div className="absolute inset-0 bg-orange-100/50 rounded-2xl" />
            <div
              className="absolute bottom-0 w-full bg-amber-300 rounded-2xl"
              style={{ height: `${pendingHeight}px` }}
            />
            <div className="absolute top-4 w-full text-center text-3xl font-bold text-black">
              {pending}
            </div>
            <div className="absolute bottom-4 w-full text-center text-3xl font-bold text-blue-950">
              Pending
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default InvitationInsights;