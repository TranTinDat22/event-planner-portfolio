// Props interface for InvitationInsights component
interface InvitationInsightsProps {
  totalInvitations: number;
  accepted: number;
  declined: number;
  pending: number;
  averageTime: number;
}

// Main component for displaying invitation statistics
const InvitationInsights : React.FC<InvitationInsightsProps> = ({ totalInvitations, accepted, declined, pending, averageTime }) => {
  // Max height for the chart bars (in pixels)
  const maxHeight = 240;

  // Calculate bar heights proportionally to totalInvitations
  const acceptedHeight = (accepted / totalInvitations) * maxHeight;
  const declinedHeight = (declined / totalInvitations) * maxHeight;
  const pendingHeight = (pending / totalInvitations) * maxHeight;

  return (
    <>
      {/* Title */}
      <div className="text-center justify-center text-cyan-500 text-5xl font-bold font-['SF_Pro'] leading-none">
        Invitation Insights
      </div>
      <div className="w-[90vw] max-w-[1374px] bg-white rounded-2xl shadow-md border border-black/20 p-6 space-y-6">
        {/* Header row with total invitations and average response time */}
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

        {/* Chart bars for Accepted, Declined, and Pending */}
        <div className="flex justify-center gap-6">
          {/* Accepted bar */}
          <div className="w-1/3 h-60 relative">
            {/* Bar background */}
            <div className="absolute inset-0 bg-green-100/50 rounded-2xl" />
            {/* Bar foreground (actual value) */}
            <div
              className="absolute bottom-0 w-full bg-green-500 rounded-2xl"
              style={{ height: `${acceptedHeight}px` }}
            />
            {/* Value label at the top */}
            <div className="absolute top-4 w-full text-center text-3xl font-bold text-black">
              {accepted}
            </div>
            {/* Category label at the bottom */}
            <div className="absolute bottom-4 w-full text-center text-3xl font-bold text-blue-950">
              Accepted
            </div>
          </div>

          {/* Declined bar */}
          <div className="w-1/3 h-60 relative">
            {/* Bar background */}
            <div className="absolute inset-0 bg-rose-50/50 rounded-2xl" />
            {/* Bar foreground (actual value) */}
            <div
              className="absolute bottom-0 w-full bg-red-500 rounded-2xl"
              style={{ height: `${declinedHeight}px` }}
            />
            {/* Value label at the top */}
            <div className="absolute top-4 w-full text-center text-3xl font-bold text-black">
              {declined}
            </div>
            {/* Category label at the bottom */}
            <div className="absolute bottom-4 w-full text-center text-3xl font-bold text-blue-950">
              Declined
            </div>
          </div>

          {/* Pending bar */}
          <div className="w-1/3 h-60 relative">
            {/* Bar background */}
            <div className="absolute inset-0 bg-orange-100/50 rounded-2xl" />
            {/* Bar foreground (actual value) */}
            <div
              className="absolute bottom-0 w-full bg-amber-300 rounded-2xl"
              style={{ height: `${pendingHeight}px` }}
            />
            {/* Value label at the top */}
            <div className="absolute top-4 w-full text-center text-3xl font-bold text-black">
              {pending}
            </div>
            {/* Category label at the bottom */}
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